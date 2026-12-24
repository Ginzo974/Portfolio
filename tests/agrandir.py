"""Le nom garde sa largeur sous la souris, et les images d'une fiche s'agrandissent sur place :
ouverture, flèches, Échap et retour du navigateur (l'image d'abord, puis la fiche), focus rendu, axe-core ;
les onze fiches : une seule colonne, images d'un bord à l'autre ou centrées, légendes dessous. python tests/agrandir.py"""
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
        # à l'arrivée, le masque de LOUIS s'arrête avant la fiche candidat, sans rogner les lettres au repos
        m = g.evaluate("""() => { const l = document.querySelector('.name-line--2'), fs = parseFloat(getComputedStyle(l).fontSize), bas = l.getBoundingClientRect().bottom - parseFloat(getComputedStyle(l).clipPath.split(' ')[2]);
          return [bas - document.querySelector('.name-photo').getBoundingClientRect().bottom, document.querySelector('.brief').getBoundingClientRect().top - bas, fs]; }""")
        b.close(); return [(f'{w} : LOUIS arrive sans passer sur la fiche candidat {m}', m[1] >= 0 and m[0] >= .012 * m[2])] + [(f'{w} : les lettres suivent la souris', bouge), (f'{w} : la ligne garde sa largeur (écart {pire:.1f} px)', pire <= 2)]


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
        E = "[document.querySelector('.zoom').open, !document.querySelector('.case').hidden, location.hash]"
        def rouvre(): g.evaluate("document.querySelectorAll('.g-zoom')[1].click()"); g.wait_for_timeout(600)
        rouvre(); g.go_back(); g.wait_for_timeout(600); ok("retour du navigateur : l'image se ferme, la fiche reste", g.evaluate(E) == [False, True, '#wei'])
        g.go_forward(); g.wait_for_timeout(500); ok('suivant : la fiche reste devant', g.evaluate(E) == [False, True, '#wei'])
        # sans animation, l'image est fermée dès le premier Échap : le second est alors pour la fiche
        if not reduce: rouvre(); g.keyboard.press('Escape'); g.keyboard.press('Escape'); g.wait_for_timeout(600); ok("deux Échap rapides : l'image se ferme, pas la fiche", g.evaluate(E) == [False, True, '#wei'])
        g.keyboard.press('Escape'); g.wait_for_timeout(1000); ok('second Échap ferme la fiche', g.evaluate("document.querySelector('.case').hidden")); ok(f'aucune erreur {err}', not err); b.close()
    return R


def retours():
    """Fiche ouverte depuis l'accueil : un retour ferme l'image, le suivant ferme la fiche ; « Fermer » marche aussi après une image."""
    R = []
    with sync_playwright() as p:
        b = p.chromium.launch(channel='msedge'); g = b.new_page(viewport={'width': 1440, 'height': 900}); g.goto(B); g.wait_for_timeout(2500)
        E = "[!!document.querySelector('.zoom[open]'), !document.querySelector('.case').hidden, location.hash]"
        def ouvre(): g.locator('.work-row[data-i]').nth(2).click(); g.wait_for_timeout(1200); g.evaluate("document.querySelector('.g-zoom').click()"); g.wait_for_timeout(600)
        ouvre(); g.go_back(); g.wait_for_timeout(500); a = g.evaluate(E); g.go_back(); g.wait_for_timeout(1100); c = g.evaluate(E)
        R.append((f'deux retours : image, puis fiche {a} {c}', a[:2] == [False, True] and a[2] and c == [False, False, '']))
        ouvre(); g.keyboard.press('Escape'); g.wait_for_timeout(600); g.locator('button.case-close').first.click(); g.wait_for_timeout(1100); c = g.evaluate(E)
        R.append((f"image fermée, puis bouton Fermer : retour à l'accueil {c}", c == [False, False, '']))
        # image fermée, projet suivant, puis « suivant » du navigateur : « Fermer » ferme du premier coup
        g.locator('.work-row[data-i]').first.click(); g.wait_for_timeout(1200); g.evaluate("document.querySelector('.g-zoom').click()"); g.wait_for_timeout(600); g.keyboard.press('Escape'); g.wait_for_timeout(600)
        g.keyboard.press('ArrowRight'); g.wait_for_timeout(900); g.evaluate('history.forward()'); g.wait_for_timeout(1000); a = g.evaluate(E); g.locator('button.case-close').first.click(); g.wait_for_timeout(1100); c = g.evaluate(E)
        R.append((f"« suivant » vers une image fermée, puis Fermer : du premier coup {a} {c}", a[1] and c == [False, False, '']))
        # deux retours presque ensemble : le focus revient à la carte
        ouvre(); g.evaluate('history.back()'); g.wait_for_timeout(60); g.evaluate('history.back()'); g.wait_for_timeout(1500); c = g.evaluate(E); f = g.evaluate("document.activeElement.className")
        R.append((f"deux retours très rapides : tout est fermé, focus sur la carte {c} « {f} »", c == [False, False, ''] and 'work-row' in f)); b.close()
    return R


def grand(ids):
    """Une seule colonne, à 2300 et à 1440 px : la fiche est centrée ; chaque image va d'un bord à l'autre ou est
    centrée ; sa légende est dessous, jamais à côté ; le texte du chapitre est face au titre et assez grand."""
    R = []
    with sync_playwright() as p:
        b = p.chromium.launch(channel='msedge')
        for i in ids:
            for w, h in ((2300, 1180), (1440, 900)):
                g = b.new_page(viewport={'width': w, 'height': h}, reduced_motion='reduce'); g.goto(f"{B}/{'brand/' if i in ('pop-mart-bumi', 'meoow', 'les-dieux') else ''}#{i}"); g.wait_for_selector('.case-title'); g.wait_for_timeout(900)
                bad = g.evaluate("""() => { const R = e => e.getBoundingClientRect(), bad = [], body = document.querySelector('.case-body'), sheet = R(document.querySelector('.case-sheet')), cs = getComputedStyle(body);
                  const L = R(body).left + parseFloat(cs.paddingLeft), D = R(body).right - parseFloat(cs.paddingRight), sw = document.querySelector('.case-sheet').clientWidth;
                  if (Math.abs((L - sheet.left) - (sheet.left + sw - D)) > 2) bad.push('fiche décentrée');
                  document.querySelectorAll('.case-hero, .case .g-item:not(.g-third), .case .case-video').forEach(f => { const m = [...f.querySelectorAll('img, video, .phone, .browser')].map(R).filter(r => r.width > 60), c = f.querySelector('figcaption'), n = c ? c.textContent.slice(0, 30) : 'visuel du haut';
                    const l = Math.min(...m.map(r => r.left)), r = Math.max(...m.map(r => r.right)), bas = Math.max(...m.map(r => r.bottom)), haut = Math.min(...m.map(r => r.top));
                    if (Math.abs((l - L) - (D - r)) > 3) bad.push(`image décentrée ${Math.round(l - L)}/${Math.round(D - r)} : ${n}`);
                    if (c && getComputedStyle(c).textAlign === 'center' && Math.abs(R(c).left + R(c).right - L - D) > 4) bad.push('légende décentrée : ' + n);
                    if (c && R(c).top < bas - 1 && R(c).bottom > haut + 1) bad.push('légende à côté : ' + n); });
                  document.querySelectorAll('.g-chap').forEach(c => { const t = c.querySelector('.g-text'); if (t && Math.abs(R(t).top - R(c.firstElementChild).top) > 4) bad.push('texte sous le titre : ' + c.firstElementChild.textContent); });
                  if (innerWidth > 1900) document.querySelectorAll('.g-text p, .g-txt, .case-cols p, .g-brief dd, .g-item figcaption.label').forEach(e => { if (parseFloat(getComputedStyle(e).fontSize) < 20) bad.push('petit texte : ' + e.textContent.slice(0, 30)); });
                  return bad; }""")
                R.append((f'{w} {i} : {bad}', not bad)); g.close()
        b.close()
    return R


def marges(w, h, u):
    """Chaque bouton bordé ou plein a la même marge à gauche et à droite, avant et après « Copié »."""
    R = []
    JS = """() => { const bad = []; document.querySelectorAll('.btn, .case-nav > *, .links a, .inspect-btn, .mail-copy, .lab-copy, .g-play, .demo-btn').forEach(e => {
      const r = e.getBoundingClientRect(); if (!r.width || getComputedStyle(e).visibility === 'hidden') return;
      let l = 1e9, d = -1e9, n; const vu = q => { if (q.width > 1) { l = Math.min(l, q.left); d = Math.max(d, q.right); } }, w = document.createTreeWalker(e, NodeFilter.SHOW_TEXT);
      while (n = w.nextNode()) { if (!n.data.trim()) continue; const c = getComputedStyle(n.parentElement); if (c.clipPath !== 'none' || c.position === 'absolute' || c.display === 'none') continue;
        const g = document.createRange(); g.selectNodeContents(n); [...g.getClientRects()].forEach(vu); }
      e.querySelectorAll('svg, kbd, .dot, i').forEach(s => { if (getComputedStyle(s).display !== 'none') vu(s.getBoundingClientRect()); });
      const a = l - r.left, b = r.right - d; if (l < 1e8 && (Math.abs(a - b) > 1.5 || a < 5)) bad.push(`${e.innerText.trim().slice(0, 24) || e.className} ${a.toFixed(1)}/${b.toFixed(1)}`); }); return bad; }"""
    X = "[...document.querySelectorAll('.case-nav > *')].map(e => Math.round(e.getBoundingClientRect().left))"
    with sync_playwright() as p:
        b = p.chromium.launch(channel='msedge'); c = b.new_context(viewport={'width': w, 'height': h}, reduced_motion='reduce', has_touch=w < 700, is_mobile=w < 700, permissions=['clipboard-read', 'clipboard-write'])
        g = c.new_page(); g.goto(B + u); g.wait_for_timeout(1500); bad = g.evaluate(JS); R.append((f'{w} {u} marges des boutons {bad}', not bad))
        if '#' in u and w > 700:
            x = g.evaluate(X); g.click('.case-share'); g.wait_for_timeout(200); bad = g.evaluate(JS); y = g.evaluate(X)
            R.append((f'{w} {u} « Copié » : marges égales, rien ne bouge {bad} {x} {y}', not bad and x == y and g.text_content('.case-share-lbl') == 'Copié'))
        b.close()
    return R


if __name__ == '__main__':
    with ThreadPoolExecutor(5) as x:
        J = [x.submit(retours), x.submit(nom, 1440, 900), x.submit(nom, 2560, 1279), x.submit(image, 1440, 900, False), x.submit(image, 390, 844, False), x.submit(image, 1440, 900, True),
             *[x.submit(marges, *a) for a in ((2300, 1180, '/'), (2300, 1180, '/#veto'), (1440, 900, '/#wei'), (1440, 900, '/brand/'), (390, 844, '/'), (390, 844, '/#doublure'))],
             *[x.submit(grand, i) for i in (['veto', 'doublure', 'wei'], ['quasar', 'one-piece', 'lezgo', 'livre-blanc'], ['lco', 'pop-mart-bumi', 'meoow', 'les-dieux'])]]
        R = [r for j in J for r in j.result()]
    bad = [n for n, v in R if not v]; [print('  à revoir', n) for n in bad]
    print(f'{len(R)} contrôles :', 'OK' if not bad else f'{len(bad)} à revoir'); sys.exit(bool(bad))
