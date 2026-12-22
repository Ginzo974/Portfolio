"""Prototype Veto : axe-core et débordement horizontal sur chaque écran, ordinateur et téléphone.
Passe aussi par le bouton « Passer cette attente ». python tests/veto_axe.py"""
from concurrent.futures import ProcessPoolExecutor
from playwright.sync_api import sync_playwright
from _serveur import start

AXE = 'https://cdn.jsdelivr.net/npm/axe-core@4.10.2/axe.min.js'   # même version que brand_smoke.py
RULES = "{runOnly:['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa','best-practice']}"


def run(a):
    vp, B = a
    out, err = [], []
    with sync_playwright() as p:
        b = p.chromium.launch(channel='msedge')
        g = b.new_context(viewport={'width': vp[0], 'height': vp[1]}, reduced_motion='reduce').new_page()
        g.on('pageerror', lambda e: err.append(str(e)))
        g.goto(B + '/proto/veto/?test=2'); g.add_script_tag(url=AXE)

        def chk(n):
            v = g.evaluate("async()=>(await axe.run(document," + RULES + ")).violations.map(v=>v.id+' : '+v.nodes.slice(0,3).map(n=>n.target+' '+(n.any[0]?n.any[0].message:'')).join(' | '))")
            out.append((n, g.evaluate('document.documentElement.scrollWidth-innerWidth'), v))

        def busy(s): g.wait_for_function(f"window.V&&V.S.busy==='{s}'", timeout=15000); g.wait_for_selector('[data-a=skip]'); chk(s)
        def skip(): g.click('[data-a=skip]')
        def step(s): g.wait_for_function(f"window.V&&V.S.step==='{s}'&&!V.S.busy", timeout=15000); chk(s)

        step('ideas')
        for i in range(3): g.locator('.idea input').nth(i).click()
        g.click('[data-a=go]'); busy('bounce'); skip(); step('script')
        g.click('[data-a=no]'); chk('raison'); g.locator('[data-why]').first.click(); busy('rewrite'); skip(); step('script')
        g.click('[data-a=go]'); busy('check3'); skip(); step('shots')
        for i in range(3): g.locator('.flag').nth(i).locator('[data-d=keep]').click()
        g.click('[data-a=go]'); busy('film'); skip(); step('end')
        for q in ('stats', 'rules'): g.click(f'[data-page={q}]'); chk(q)
        b.close()
    return vp, out, err


if __name__ == '__main__':
    bad = n = 0; B = start()
    with ProcessPoolExecutor(3) as x:
        for vp, out, err in x.map(run, [(c, B) for c in [(1440, 810), (390, 844), (320, 640)]]):
            for name, o, v in out:
                n += 1
                if o > 0 or v: bad += 1; print(vp, name, 'débordement', o, v)
            if err: bad += 1; print(vp, 'erreurs', err)
    print(f'{n} écrans contrôlés :', 'OK' if not bad else f'{bad} à revoir')
