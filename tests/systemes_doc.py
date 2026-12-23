"""Les trois documentations de design system : erreurs, débordement, axe, états, code, copie, clavier, mouvement réduit.
python tests/systemes_doc.py [veto|doublure|wei-go]   (les trois en parallèle sans argument)"""
import subprocess, sys
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from _serveur import start

sys.stdout.reconfigure(encoding='utf-8')   # la console de Windows n'écrit pas les accents en utf-8
R = Path(__file__).resolve().parent.parent; TOUS = ('veto', 'doublure', 'wei-go')
AXE = 'https://cdn.jsdelivr.net/npm/axe-core@4.10.2/axe.min.js'   # même version que veto_axe.py


def un(m):
    from playwright.sync_api import sync_playwright
    bad = []; ok = lambda n, c, d='': (print(f'  {"ok  " if c else "FAIL"} {m} : {n} {d if not c else ""}'), bad.append(n) if not c else None)
    U = f'{start()}/proto/{m}/design-system/'
    with sync_playwright() as p:
        b = p.chromium.launch(channel='msedge')
        for w, h in ((1440, 900), (390, 844), (2300, 1200)):
            x = b.new_context(viewport={'width': w, 'height': h}, reduced_motion='reduce', permissions=['clipboard-read', 'clipboard-write']); g = x.new_page(); err, dehors = [], []
            g.on('pageerror', lambda e: err.append(str(e))); g.on('console', lambda c: err.append(c.text) if c.type == 'error' else None)
            g.on('response', lambda r: err.append(f'{r.status} {r.url}') if r.status >= 400 else None); g.on('request', lambda r: dehors.append(r.url) if not r.url.startswith((U.split('/proto')[0], 'data:', 'blob:')) else None)
            g.goto(U); g.wait_for_selector('html[data-pret]', timeout=15000); g.wait_for_timeout(300)
            ok(f'{w} aucune erreur', not err, err[:3]); ok(f'{w} aucune requête externe', not dehors, dehors[:3])
            ok(f'{w} pas de débordement', g.evaluate('document.documentElement.scrollWidth-innerWidth') <= 0)
            petites = g.evaluate('''()=>[...document.querySelectorAll('button,nav a,.index a,summary')].filter(e=>e.offsetParent&&!e.closest('.vue')&&!e.matches('.jeton,.saut')).map(e=>[e.textContent.trim().slice(0,30),Math.round(e.getBoundingClientRect().height)]).filter(x=>x[1]<24)''')
            ok(f'{w} zones à toucher', not petites, petites[:4])
            # chaque état de chaque composant s'affiche, sans vide ni débordement ; axe passe sur chacun
            etats = g.evaluate('''()=>{const out=[];for(const c of document.querySelectorAll('.comp')){const B=[...c.querySelectorAll('.etats button')];for(const b of B.length?[...B.slice(1),B[0]]:[null]){if(b){b.click();if(b.getAttribute('aria-pressed')!=='true')out.push(c.id+' : état non pris')}
              const v=c.querySelector('.vue'),r=v&&v.shadowRoot;if(!r||!r.querySelector('*:not(style)')||v.offsetHeight<20)out.push(c.id+' : aperçu vide');if(v&&v.scrollWidth>v.clientWidth+8)out.push(c.id+' : aperçu trop large '+(b?b.textContent:''))}}return out}''')
            ok(f'{w} états des composants', not etats, etats)
            if w != 2300:
                g.add_script_tag(url=AXE)
                if g.evaluate('!!window.axe'):
                    for tour in range(2):
                        v = g.evaluate('''async()=>(await axe.run(document,{resultTypes:['violations']})).violations.map(v=>v.id+' : '+v.nodes.slice(0,3).map(n=>[].concat(...n.target).join(' ')+' '+((n.any[0]||{}).message||'').slice(0,150)).join(' | '))''')
                        ok(f'{w} axe, {"premier" if not tour else "dernier"} état', not v, v)
                        g.evaluate('''()=>document.querySelectorAll('.comp .etats').forEach(e=>e.lastElementChild.click())'''); g.wait_for_timeout(150)
                else: ok('axe disponible', False)
            if w == 1440:
                g.locator('[data-copier]').first.click(); g.wait_for_timeout(150)
                ok('copie une variable', 'var(--' in g.evaluate('navigator.clipboard.readText()'))
                g.locator('.comp summary').first.click(); ok('le code se lit', len(g.locator('.comp pre').first.inner_text()) > 40)
                h = g.evaluate('''()=>{const o=[];for(const a of document.querySelectorAll('a[href^="#"]')){if(a.getAttribute('href').length>1&&!document.getElementById(a.getAttribute('href').slice(1)))o.push(a.getAttribute('href'))}return o}'''); ok('liens internes', not h, h)
                g.evaluate('scrollTo(0,0)'); g.evaluate('document.activeElement.blur()'); vus = []
                for _ in range(12):
                    g.keyboard.press('Tab'); vus.append(g.evaluate('''()=>{let e=document.activeElement;while(e.shadowRoot&&e.shadowRoot.activeElement)e=e.shadowRoot.activeElement;const s=getComputedStyle(e);return e===document.body||s.outlineStyle!=='none'||s.boxShadow!=='none'||e.tagName+'.'+e.className+' '+e.textContent.trim().slice(0,30)}'''))
                ok('le focus se voit', all(x is True for x in vus), [x for x in vus if x is not True])
            x.close()
        b.close()
    return bad


if __name__ == '__main__':
    if len(sys.argv) > 1: sys.exit(1 if un(sys.argv[1]) else 0)
    with ThreadPoolExecutor(3) as x:
        L = list(x.map(lambda m: subprocess.run([sys.executable, __file__, m], capture_output=True, text=True, encoding='utf-8'), TOUS))
    for m, r in zip(TOUS, L):
        F = [l for l in r.stdout.splitlines() if 'FAIL' in l]; print(f'{m} : {"OK" if not r.returncode else "à revoir"}, {r.stdout.count("ok  ")} contrôles passés'); [print(l[:900]) for l in F]
        if r.returncode and not F: print(r.stderr[-900:])
    sys.exit(any(r.returncode for r in L))
