"""Fiches Veto et Doublure : axe-core en sombre et en clair, vidéos qui se lancent à l'écran et se mettent en pause, mouvement réduit respecté.
python tests/veto_fiche.py [veto|doublure] [dossier de captures]"""
import sys
from concurrent.futures import ProcessPoolExecutor
from playwright.sync_api import sync_playwright
from _serveur import start

AXE = 'https://cdn.jsdelivr.net/npm/axe-core@4.10.2/axe.min.js'
ID = next((a for a in sys.argv[1:] if a in ('veto', 'doublure')), 'veto'); N = {'veto': 5, 'doublure': 4}[ID]
OUT = next((a for a in sys.argv[1:] if a != ID), None)


def run(a):
    w, h, reduce, theme, B = a; R = []
    with sync_playwright() as p:
        b = p.chromium.launch(channel='msedge')
        g = b.new_context(viewport={'width': w, 'height': h}, reduced_motion='reduce' if reduce else 'no-preference').new_page(); err = []
        g.on('pageerror', lambda e: err.append(str(e))); g.on('response', lambda r: r.status >= 400 and err.append(f'{r.status} {r.url}'))
        g.add_init_script(f"try{{localStorage.setItem('theme','{theme}')}}catch(e){{}}")
        g.goto(f'{B}/#{ID}'); g.wait_for_selector('.case-title'); g.evaluate(f"document.documentElement.dataset.theme='{theme}'"); g.wait_for_timeout(900)
        V = g.locator('.vid video'); n = V.count(); R.append((f'{N} vidéos', n == N))
        for i in range(n):
            v = V.nth(i); v.scroll_into_view_if_needed(); g.wait_for_timeout(700)
            v.evaluate("v=>v.closest('.vid').scrollIntoView({block:'center'})"); g.wait_for_timeout(900)
            on = v.evaluate('v=>!v.paused'); R.append((f'vidéo {i + 1} ' + ('fixe' if reduce else 'en lecture'), on != reduce))
            t = v.evaluate("v=>{const a=v.getBoundingClientRect(),b=v.nextElementSibling.getBoundingClientRect();return [b.top>=a.bottom,b.height]}")
            R.append((f'bouton {i + 1} sous la vidéo', t[0]))
            v.evaluate("v=>v.nextElementSibling.click()"); g.wait_for_timeout(250); R.append((f'bouton {i + 1} change la lecture', v.evaluate('v=>!v.paused') != on))
            if OUT: g.screenshot(path=f'{OUT}/{ID}-{w}-{theme}-{i}.png')
        if OUT and ID == 'veto': g.locator('.g-team').scroll_into_view_if_needed(); g.evaluate("document.querySelector('.g-team').scrollIntoView({block:'center'})"); g.wait_for_timeout(500); g.screenshot(path=f'{OUT}/{ID}-{w}-{theme}-equipe.png')
        g.add_script_tag(url=AXE)
        x = g.evaluate("async()=>(await axe.run(document,{resultTypes:['violations']})).violations.map(v=>v.id+' : '+v.nodes.slice(0,3).map(n=>n.target+' '+(n.any[0]?n.any[0].message:'')).join(' | '))")
        R += [('axe ' + ' ; '.join(x), not x), ('erreurs ' + ' ; '.join(err), not err)]; b.close()
    return a, R


if __name__ == '__main__':
    bad = n = 0; B = start()
    with ProcessPoolExecutor(4) as x:
        for a, R in x.map(run, [c + (B,) for c in [(1440, 900, False, 'dark'), (390, 844, False, 'light'), (900, 1100, True, 'dark'), (1440, 900, True, 'light')]]):
            for k, ok in R:
                n += 1
                if not ok: bad += 1; print(a[:4], k)
    print(f'{n} contrôles :', 'OK' if not bad else f'{bad} à revoir')
