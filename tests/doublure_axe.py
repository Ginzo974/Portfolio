"""Prototype Doublure : axe-core et débordement sur chaque écran (ordinateur, téléphone, petit téléphone), puis le comportement :
réponses visibles sans défiler, corrections gardées, photo retirée, coupure de connexion, clavier, retour pendant l'écriture. python tests/doublure_axe.py"""
from concurrent.futures import ProcessPoolExecutor
from playwright.sync_api import sync_playwright
from _serveur import start

AXE = 'https://cdn.jsdelivr.net/npm/axe-core@4.10.2/axe.min.js'
RULES = "{runOnly:['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa','best-practice']}"
P = '.page:not([inert]) '
LIVE = "/en ligne$/.test(document.querySelector('#t-lot').textContent)"


def screens(a):
    vp, B = a; out, err = [], []
    with sync_playwright() as p:
        b = p.chromium.launch(channel='msedge')
        g = b.new_context(viewport={'width': vp[0], 'height': vp[1]}, reduced_motion='reduce').new_page()
        g.on('pageerror', lambda e: err.append(str(e))); g.goto(B + '/proto/doublure/?test'); g.add_script_tag(url=AXE)

        def chk(n):
            g.wait_for_timeout(150)
            v = g.evaluate("async()=>(await axe.run(document," + RULES + ")).violations.map(v=>v.id+' : '+v.nodes.slice(0,3).map(n=>n.target+' '+(n.any[0]?n.any[0].message:'')).join(' | '))")
            o = g.evaluate("()=>{const s=document.querySelector('.screen');return Math.max(document.documentElement.scrollWidth-innerWidth,s.scrollWidth-s.clientWidth)}"); out.append((n, o, v))
        def fits(n):   # toutes les réponses tiennent à l'écran, sans défiler
            ok = g.evaluate("()=>{const p=document.querySelector('.page:not([inert])'),r=p.getBoundingClientRect();return [...p.querySelectorAll('.solo .chip')].every(c=>c.getBoundingClientRect().bottom<=r.bottom+1)}"); out.append((n + ', réponses visibles', 0, [] if ok else ['réponses sous le pli']))
        chk('accueil'); g.click('#b-add'); chk('photos'); g.click('#b-write'); g.wait_for_timeout(150); chk('écriture'); g.wait_for_function('!D.st().wait'); chk('annonces écrites'); g.click('#f-lot .btn')
        for i, k in enumerate((3, 2, 1)):
            chk(f'question {i + 1}'); fits(f'question {i + 1}'); g.click(P + f'.solo .chip >> nth={k}'); chk(f'réponse {i + 1}')
            if i == 0: g.click(P + '.line >> nth=1'); chk('doublure de la taille'); g.click(P + '.line >> nth=2'); chk('doublure de la marque'); g.click(P + '.price'); chk('prix')
            g.click('#b-ok')
        chk('dernière annonce'); g.click(P + '[data-photo] >> nth=0'); chk('photo en entier'); g.click('#b-viewer'); g.click('#b-ok'); chk('tout est prêt')
        g.click('#f-lot .btn'); chk('relier'); g.click('#b-link'); g.wait_for_timeout(300); chk('publication'); g.wait_for_function(LIVE); chk('en ligne'); g.click('#b-unpub'); chk('retirer'); b.close()
    return vp, out, err


def behave(a):
    k, B = a; err = []
    with sync_playwright() as p:
        b = p.chromium.launch(channel='msedge'); g = b.new_page(viewport={'width': 390, 'height': 790}); g.on('pageerror', lambda e: err.append(str(e)))
        g.goto(B + '/proto/doublure/?test' + ('&echec' if k == 'coupure' else '')); T = lambda s: g.locator(s).inner_text(); on = lambda: g.evaluate("document.querySelector('.view.on').id")
        if k == 'parcours en mouvement':
            n = 0
            def tap(s): nonlocal n; n += 1; g.click(s); g.wait_for_timeout(650)
            tap('#b-add'); tap('#b-write'); g.wait_for_function('!D.st().wait'); tap('#f-lot .btn'); tap(P + '.chip >> nth=2'); tap('#b-ok'); tap(P + '.chip >> nth=2'); tap('#b-ok'); tap(P + '.chip >> nth=0'); tap('#b-ok'); tap('#b-ok'); tap('#f-lot .btn'); tap('#b-link')
            g.wait_for_function(LIVE); ok = T('#t-lot') == '4 annonces en ligne'; print('appuis du début à la mise en ligne :', n)
        elif k == 'corrections gardées':
            g.evaluate("D.check('tshirt')"); g.wait_for_timeout(500); g.fill(P + '.ti', 'T-shirt noir'); g.click(P + '.line >> nth=1'); g.wait_for_timeout(400); g.click(P + '.row.open .chip >> nth=1'); g.click(P + '.line >> nth=2'); g.wait_for_timeout(400); g.fill(P + '.mk', 'Pull & Bear'); g.click(P + '.price'); g.wait_for_timeout(400); g.click(P + '[data-d="1"]'); g.click('#b-ok'); g.wait_for_timeout(600)
            g.evaluate("D.check('tshirt')"); g.wait_for_timeout(500); ok = g.input_value(P + '.ti') == 'T-shirt noir' and [T(P + f'.line >> nth={i} >> b') for i in (1, 2)] == ['M', 'Pull & Bear'] and T(P + '.price .n') == '9\u00a0€'
        elif k == 'titre vide':
            g.evaluate("D.check('tshirt')"); g.wait_for_timeout(500); g.fill(P + '.ti', ''); g.click('#b-ok'); g.wait_for_timeout(200); ok = on() == 'v-check' and g.is_visible(P + '.oops') and g.evaluate("document.activeElement.className") == 'ti'
        elif k == 'photo retirée':
            g.click('#b-add'); g.click('[data-n=tshirt-3]'); [g.click(f'[data-n=puma-{i}]') for i in (1, 2, 3, 4)]; g.click('#b-write'); g.wait_for_function('!D.st().wait'); n = g.locator('.item').count(); g.click('.item >> nth=2'); g.wait_for_timeout(500); ok = n == 3 and T(P + '.solo h3').startswith('Taille')
        elif k == 'photo plus tard':
            g.evaluate("D.go('lot')"); g.evaluate("D.check('puma')"); g.wait_for_timeout(500); g.click(P + '.line >> nth=0'); g.wait_for_timeout(400); g.click(P + '.row.open .chip >> nth=1'); g.click('#b-ok'); g.wait_for_timeout(500); g.click('#f-lot .btn'); g.click('#b-link'); g.wait_for_function(LIVE); ok = T('#t-lot') == '3 annonces en ligne' and 'Attend sa photo' in T('#grid')
        elif k == 'coupure':
            g.evaluate("D.go('lot')"); g.wait_for_timeout(500); g.click('#f-lot .btn'); g.click('#b-link'); g.wait_for_selector('.state.err'); g.wait_for_function("/attente/.test(document.querySelector('#t-lot').textContent)"); g.click('#f-lot .btn'); g.wait_for_function(LIVE); ok = T('#t-lot') == '4 annonces en ligne'
        elif k == 'retour pendant l’écriture':
            g.click('#b-add'); g.click('#b-write'); g.wait_for_timeout(500); g.click('#b-lot-back'); g.wait_for_timeout(4500); ok = on() == 'v-start' and not g.is_visible('#b-resume')
        elif k == 'clavier':
            g.focus('#b-add'); g.keyboard.press('Enter'); g.wait_for_timeout(500); inside = g.evaluate("document.activeElement.closest('#sh-pick')!==null"); g.keyboard.press('Shift+Tab'); inside &= g.evaluate("document.activeElement.id") == 'b-write'; g.keyboard.press('Tab'); inside &= g.evaluate("document.activeElement.closest('#sh-pick')!==null"); g.keyboard.press('Escape'); g.wait_for_timeout(400); ok = inside and g.evaluate("document.activeElement.id") == 'b-add'
        elif k == 'panneau refermé':   # un panneau ouvert ne doit pas rester visible sur l'écran suivant
            g.evaluate("D.go('lot')"); g.evaluate("D.check('tshirt')"); g.wait_for_timeout(500); g.click(P + '.line >> nth=1'); g.wait_for_timeout(500); seen = g.is_visible(P + '.row.open .face'); g.click('#b-check-back'); g.wait_for_timeout(700); ok = seen and g.evaluate("getComputedStyle(document.querySelector('.row.open .face')).visibility") == 'hidden'
        elif k == 'glisser':
            g.evaluate("D.check('hoodie')"); g.wait_for_timeout(500); g.evaluate("document.querySelector('#pager').scrollTo({left:390*2,behavior:'instant'})"); g.wait_for_timeout(300); a1 = T('#nb'); g.click('#b-check-back'); g.wait_for_timeout(500); g.evaluate("D.go('pick')"); g.wait_for_timeout(500); m = g.locator('#sh-pick .grab').bounding_box(); x, y = m['x'] + 195, m['y'] + 12; g.mouse.move(x, y); g.mouse.down(); g.mouse.move(x, y + 90, steps=4); g.mouse.move(x, y + 200, steps=4); g.mouse.up(); g.wait_for_timeout(500); ok = a1.startswith('3') and not g.is_visible('#sh-pick')
        s = g.evaluate("[document.querySelector('.screen').scrollLeft,document.querySelector('.screen').scrollWidth]"); b.close()
    return k, ok and not err and s == [0, 390], err or s


if __name__ == '__main__':
    bad = n = 0; B = start(); K = ['parcours en mouvement', 'corrections gardées', 'titre vide', 'photo retirée', 'photo plus tard', 'coupure', 'retour pendant l’écriture', 'clavier', 'panneau refermé', 'glisser']
    with ProcessPoolExecutor(4) as x:
        S = [x.submit(screens, (v, B)) for v in [(1440, 960), (390, 790), (320, 640)]]; H = [x.submit(behave, (k, B)) for k in K]
        for f in S:
            vp, out, err = f.result()
            for name, o, v in out:
                n += 1
                if o > 0 or v: bad += 1; print(vp, name, 'débordement', o, v)
            if err: bad += 1; print(vp, 'erreurs', err)
        for f, k in zip(H, K):
            n += 1
            try: _, ok, why = f.result()
            except Exception as e: ok, why = False, str(e)[:300]
            if not ok: bad += 1; print('comportement :', k, why)
    print(f'{n} contrôles :', 'OK' if not bad else f'{bad} à revoir')
