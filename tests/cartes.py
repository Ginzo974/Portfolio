"""Le mouvement des trois cartes de l'accueil : préparé sans être vu, joué une fois, retiré, jamais en mouvement réduit,
et ses calques posés pile sur l'image.
python tests/cartes.py"""
import io, sys
from concurrent.futures import ThreadPoolExecutor
from PIL import Image, ImageChops
from playwright.sync_api import sync_playwright
from _serveur import start

B = start(); sys.stdout.reconfigure(encoding='utf-8')
C = "document.querySelectorAll('.card-cover')"
NB = "document.querySelectorAll('.mv').length"


# journal de chaque carte : était-elle visible quand son calque est arrivé, combien de fois a-t-elle joué
SUIVI = """window.J = []; new MutationObserver(l => l.forEach(m => {
  const c = m.target.closest && m.target.closest('.card-cover'); if (!c) return; const k = [...document.querySelectorAll('.card-cover')].indexOf(c), r = c.getBoundingClientRect(), vue = r.top < innerHeight && r.bottom > 0;
  if (m.type === 'childList') m.addedNodes.forEach(n => n.classList && n.classList.contains('mv') && J.push([k, vue ? 'posé à vue' : 'prêt']));
  else if (m.target.classList.contains('mv') && m.target.classList.contains('is-go') && !(m.oldValue || '').includes('is-go')) J.push([k, vue ? 'joué' : 'joué hors écran']);
})).observe(document, { childList: true, subtree: true, attributes: true, attributeFilter: ['class'], attributeOldValue: true });"""


def essai(w, h, mode, page):
    R = []; ok = lambda n, v: R.append((f'/{page} {w} {mode} : {n}', bool(v)))
    with sync_playwright() as p:
        b = p.chromium.launch(channel='msedge'); g = b.new_page(viewport={'width': w, 'height': h}, reduced_motion='reduce' if mode else 'no-preference'); err = []
        g.on('pageerror', lambda e: err.append(str(e))); g.add_init_script(SUIVI); g.goto(f'{B}/{page}'); g.wait_for_timeout(1200)
        vues = g.evaluate(f"[...{C}].map(c => c.getBoundingClientRect().top < innerHeight)"); ok('trois cartes', len(vues) == 3)
        for sens in (1, -1):   # descendre puis remonter toute la page, à la vitesse d'une lecture
            for _ in range(int(g.evaluate('document.body.scrollHeight') / h * 2)): g.evaluate(f"scrollBy({{ top: {sens * h // 2}, behavior: 'instant' }})"); g.wait_for_timeout(260)
        g.wait_for_timeout(1500); J = g.evaluate('J')
        for k in range(3):
            j = [x for n, x in J if n == k]; attendu = [] if mode or vues[k] else ['prêt', 'joué']   # carte déjà visible au chargement : elle ne bouge pas
            ok(f'carte {k} : {j} au lieu de {attendu}', j == attendu)
        ok('plus aucun calque', g.evaluate(NB) == 0); ok(f'aucune erreur {err}', not err); b.close()
    return R


def pose(w, h, decale=''):
    """À la dernière image du mouvement, les calques tombent sur l'image de la carte. Comparé au quart de la taille : le lissage des lettres ne compte pas."""
    R = []
    with sync_playwright() as p:
        b = p.chromium.launch(channel='msedge')
        for k in range(3):
            g = b.new_page(viewport={'width': w, 'height': h}); g.goto(B + '/'); g.wait_for_timeout(900); r = g.locator('.card-cover').nth(k)
            if decale: g.add_style_tag(content=decale)
            g.evaluate(f"k => scrollTo({{ top: scrollY + {C}[k].getBoundingClientRect().top - innerHeight - 40, behavior: 'instant' }})", k); g.wait_for_timeout(600); g.evaluate(f"k => {C}[k].scrollIntoView({{ block: 'center', behavior: 'instant' }})", k)
            g.wait_for_function(f"k => {{ const m = {C}[k].querySelector('.mv.is-go'), a = m ? m.getAnimations({{ subtree: true }}) : []; a.forEach(x => {{ x.pause(); x.currentTime = x.effect.getComputedTiming().endTime - .01; }}); window.A = a; return a.length > 0; }}", arg=k); g.wait_for_timeout(100)
            vue = lambda: (lambda i: i.resize((i.width // 4, i.height // 4), Image.BOX))(Image.open(io.BytesIO(r.screenshot())).convert('L')); a = vue(); g.evaluate('A.forEach(x => x.play())'); g.wait_for_timeout(900); d = ImageChops.difference(a, vue()).histogram(); n = sum(d[41:]) / sum(d) * 100
            R.append((f'{w} carte {k} : calques bien posés ({n:.2f} % d’écart)', n < .8))   # lissage normal : 0,4 % au plus ; calque décalé de 2 % : 1,9 % au moins; g.close()
        b.close()
    return R


def bords(_):
    """Cas limites : clic pendant le mouvement, fenêtre qui change de format, lien direct, édition Brand."""
    R = []; ok = lambda n, v: R.append((n, bool(v)))
    with sync_playwright() as p:
        b = p.chromium.launch(channel='msedge'); neuf = lambda u, w=1440: (lambda g: (g.goto(B + u), g.wait_for_timeout(1200), g)[2])(b.new_page(viewport={'width': w, 'height': 900}))
        g = neuf('/'); g.evaluate(f"{C}[0].scrollIntoView({{ block: 'center', behavior: 'instant' }})"); g.wait_for_timeout(120); g.locator('.card-cover').first.click(); g.wait_for_timeout(1200)
        ok('clic pendant le mouvement : la fiche s’ouvre', g.evaluate("location.hash") == '#veto'); g.keyboard.press('Escape'); g.wait_for_timeout(1500); ok('puis plus aucun calque sur les cartes vues', g.evaluate("[...document.querySelectorAll('.mv.is-go')].length") == 0); g.close()
        g = neuf('/'); g.evaluate("scrollTo({ top: 300, behavior: 'instant' })"); g.wait_for_timeout(600); n = g.evaluate(NB); g.set_viewport_size({'width': 700, 'height': 900}); g.wait_for_timeout(300); ok(f'fenêtre rétrécie : les {n} calques prêts sont retirés', n and g.evaluate(NB) == 0); g.close()
        g = neuf('/#veto'); g.keyboard.press('Escape'); g.wait_for_timeout(1500); vus = g.evaluate(f"[...{C}].filter(c => c.querySelector('.mv') && c.getBoundingClientRect().top < innerHeight && c.getBoundingClientRect().bottom > 0 && !c.querySelector('.is-go')).length"); ok('lien direct puis fermeture : aucune carte visible bloquée au départ', vus == 0); g.close()
        g = neuf('/brand/'); g.evaluate("scrollTo({ top: 900, behavior: 'instant' })"); g.wait_for_timeout(500); ok('édition Brand : aucun calque', g.evaluate(NB) == 0); b.close()
    return R


if __name__ == '__main__':
    J = [(1440, 900, '', ''), (390, 844, '', ''), (2300, 1300, '', ''), (1440, 900, 'mouvement réduit', ''), (820, 1180, '', 'en/')]
    with ThreadPoolExecutor(5) as x: L = [x.submit(essai, *a) for a in J] + [x.submit(bords, 0), x.submit(pose, 1440, 900), x.submit(pose, 390, 844)]; R = [r for f in L for r in f.result()]
    bad = [n for n, v in R if not v]; [print('  à revoir', n) for n in bad]
    print(f'{len(R)} contrôles :', 'OK' if not bad else f'{len(bad)} à revoir'); sys.exit(bool(bad))
