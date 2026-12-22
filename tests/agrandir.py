"""Le nom garde sa largeur sous la souris, et les images d'une fiche s'agrandissent sur place :
ouverture, flèches, Échap (l'image d'abord, puis la fiche), focus rendu, axe-core ;
sur grand écran, images larges et légendes collées. python tests/agrandir.py"""
import sys
from concurrent.futures import ThreadPoolExecutor
from playwright.sync_api import sync_playwright
from _serveur import start

AXE = 'https://cdn.jsdelivr.net/npm/axe-core@4.10.2/axe.min.js'; B = start()


def nom(w, h):
    with sync_playwright() as p:
        b = p.chromium.launch(channel='msedge'); g = b.new_page(viewport={'width': w, 'height': h}); g.goto(B); g.wait_for_timeout(3000)
        W = "[...document.querySelectorAll('.name-line')].map(l => { const c = [...l.querySelectorAll('.ch')]; return c.at(-1).getBoundingClientRect().right - c[0].getBoundingClientRect().left; })"
        repos = g.evaluate(W); pire = 0; bouge = False
        for i in range(12):
            g.mouse.move(*g.evaluate("i => { const r = document.querySelectorAll('.name .ch')[i].getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; }", i))
            for _ in range(5):
                g.wait_for_timeout(80); pire = max([pire] + [abs(x - y) for x, y in zip(g.evaluate(W), repos)])
            bouge = bouge or g.evaluate("[...document.querySelectorAll('.name .ch')].some(c => +(c.style.getPropertyValue('--w') || 100) > 110)")
        b.close(); return [(f'{w} : les lettres suivent la souris', bouge), (f'{w} : la ligne garde sa largeur (écart {pire:.1f} px)', pire <= 2)]


def image(w, h, reduce):
    R = []; ok = lambda n, v: R.append((f'{w}{" mouvement réduit" if reduce else ""} : {n}', bool(v)))
    with sync_playwright() as p:
        b = p.chromium.launch(channel='msedge')
        g = b.new_context(viewport={'width': w, 'height': h}, has_touch=w < 700, is_mobile=w < 700, reduced_motion='reduce' if reduce else 'no-preference').new_page(); err = []
        g.on('pageerror', lambda e: err.append(str(e))); g.goto(B + '/#wei'); g.wait_for_selector('.g-zoom'); g.wait_for_timeout(900)
        z = g.locator('.g-zoom').nth(1); z.scroll_into_view_if_needed(); g.wait_for_timeout(400); (z.tap if w < 700 else z.click)(); g.wait_for_timeout(700)
        ok('fenêtre ouverte', g.evaluate("document.querySelector('.zoom').open"))
        ok("image entière au-dessus de la barre", g.evaluate("(() => { const i = document.querySelector('.zoom img').getBoundingClientRect(); return i.width > 100 && i.left >= 0 && i.right <= innerWidth && i.top >= 0 && i.bottom <= document.querySelector('.zoom-bar').getBoundingClientRect().top; })()"))
        g.add_script_tag(url=AXE); x = g.evaluate("async () => (await axe.run(document.querySelector('.zoom'), { resultTypes: ['violations'] })).violations.map(v => v.id)"); ok(f'axe {x}', not x)
        g.keyboard.press('ArrowRight'); g.wait_for_timeout(350); ok('flèche : image suivante, même fiche', g.evaluate("document.querySelector('.zoom-n').textContent.startsWith('3 ') && location.hash === '#wei'"))
        g.keyboard.press('Escape'); g.wait_for_timeout(500); ok("Échap ferme l'image, pas la fiche", g.evaluate("!document.querySelector('.zoom').open && location.hash === '#wei'"))
        ok("focus rendu à l'image", g.evaluate("document.activeElement === document.querySelectorAll('.g-zoom')[2]"))
        g.keyboard.press('Escape'); g.wait_for_timeout(1000); ok('second Échap ferme la fiche', g.evaluate("document.querySelector('.case').hidden")); ok(f'aucune erreur {err}', not err); b.close()
    return R


def grand(ids):
    """Écran de 2300 px : images larges, légende collée, texte du chapitre à côté du titre et assez grand."""
    R = []
    with sync_playwright() as p:
        b = p.chromium.launch(channel='msedge')
        for i in ids:
            g = b.new_page(viewport={'width': 2300, 'height': 1180}, reduced_motion='reduce'); g.goto(f'{B}/#{i}'); g.wait_for_selector('.case-title'); g.wait_for_timeout(900)
            bad = g.evaluate("""() => { const R = e => e.getBoundingClientRect(), bad = [];
              document.querySelectorAll('.case .g-item, .case .case-video').forEach(f => { const m = R(f.firstElementChild), c = R(f.querySelector('figcaption')), w = R(f).width, n = f.querySelector('figcaption').textContent.slice(0, 30);
                if (f.matches('.g-full, .g-inset, .g-browser') && m.width < w * .74) bad.push('image étroite : ' + n);
                if (c.left - m.right > 130 || c.top - m.bottom > 60) bad.push('légende loin : ' + n); });
              document.querySelectorAll('.g-chap').forEach(c => { const t = c.querySelector('.g-text'); if (t && Math.abs(R(t).top - R(c.firstElementChild).top) > 4) bad.push('texte sous le titre : ' + c.firstElementChild.textContent); });
              document.querySelectorAll('.g-text p, .g-txt, .case-cols p, .g-brief dd').forEach(e => { if (parseFloat(getComputedStyle(e).fontSize) < 21) bad.push('petit texte : ' + e.textContent.slice(0, 30)); });
              return bad; }""")
            R.append((f'2300 {i} : {bad}', not bad)); g.close()
        b.close()
    return R


if __name__ == '__main__':
    with ThreadPoolExecutor(4) as x:
        J = [x.submit(nom, 1440, 900), x.submit(nom, 2560, 1279), x.submit(image, 1440, 900, False), x.submit(image, 390, 844, False), x.submit(image, 1440, 900, True),
             x.submit(grand, ['veto', 'doublure', 'wei', 'quasar']), x.submit(grand, ['one-piece', 'lezgo', 'livre-blanc', 'lco'])]
        R = [r for j in J for r in j.result()]
    bad = [n for n, v in R if not v]; [print('  à revoir', n) for n in bad]
    print(f'{len(R)} contrôles :', 'OK' if not bad else f'{len(bad)} à revoir'); sys.exit(bool(bad))
