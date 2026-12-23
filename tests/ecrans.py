"""Défauts visibles mesurables, de 320 à 2300 px : page qui glisse de côté, image cassée, texte coupé, zone à cliquer sous 24 px,
liens qui se superposent, téléphones d'une même rangée de tailles différentes, erreur. python tests/ecrans.py [filtre]   Code 1 s'il y en a."""
import os, sys; sys.stdout.reconfigure(encoding='utf-8')
from _serveur import start; from concurrent.futures import ThreadPoolExecutor; from playwright.sync_api import sync_playwright
B = start() + '/'; W = (320, 360, 390, 768, 800, 1024, 1366, 1440, 2300)
P = ['', '#veto', '#doublure', '#wei', '#lezgo', '#livre-blanc', '#quasar', '#lco', 'en/', 'en/#veto', 'brand/', '404.html', 'proto/veto/', 'proto/doublure/', *(f'proto/{m}/design-system/' for m in ('veto', 'doublure', 'wei-go'))]
P = [u for u in P if (sys.argv[1] if len(sys.argv) > 1 else '') in (u or 'accueil')]
JS = """()=>{const o={deb:document.documentElement.scrollWidth-document.documentElement.clientWidth,img:[],coupe:[],cible:[],sur:[],tel:[]},vis=e=>{const r=e.getBoundingClientRect(),s=getComputedStyle(e);return r.width>1&&r.height>1&&s.visibility!='hidden'&&+s.opacity>.05&&!e.closest('[hidden],[inert],.sr-only,[aria-hidden=true]')};
document.querySelectorAll('img').forEach(i=>{if(i.complete&&!i.naturalWidth&&i.currentSrc)o.img.push(i.currentSrc)});
document.querySelectorAll('h1,h2,h3,p,li,a,button,dd,dt,figcaption,span').forEach(e=>{if(!vis(e))return;const s=getComputedStyle(e);const t=[...e.childNodes].some(n=>n.nodeType==3&&n.data.trim());if(!t)return;
if(['hidden','clip'].includes(s.overflowX)&&e.scrollWidth>e.clientWidth+2&&s.display!='inline')o.coupe.push(e.tagName+'.'+e.className+' '+e.textContent.trim().slice(0,30));
 const r=e.getBoundingClientRect();if(r.right>innerWidth+2&&!e.closest('[class*=rail],[class*=strip],[class*=scroll],[class*=marquee]')&&s.position!='fixed')o.coupe.push('sort '+e.tagName+'.'+e.className+' '+e.textContent.trim().slice(0,30))});
document.querySelectorAll('a,button').forEach(e=>{if(!vis(e))return;const q=e.getBoundingClientRect(),z=getComputedStyle(e,'::after'),x=z.content!='none'&&z.position=='absolute',r={width:Math.max(q.width,x?parseFloat(z.width)||0:0),height:Math.max(q.height,x?parseFloat(z.height)||0:0)};if(r.width<24||r.height<24){if(getComputedStyle(e).display!='inline')o.cible.push(e.tagName+'.'+e.className+' '+Math.round(r.width)+'x'+Math.round(r.height))}});
for(const z of document.querySelectorAll('.foot,.topbar')){const v=[...z.querySelectorAll('a,button')].filter(e=>vis(e)&&!e.querySelector('a,button')).map(e=>[e,e.getBoundingClientRect()]);v.forEach(([a,r],i)=>v.slice(i+1).forEach(([c,q])=>{const x=Math.min(r.right,q.right)-Math.max(r.left,q.left),y=Math.min(r.bottom,q.bottom)-Math.max(r.top,q.top);if(x>0&&y>0)o.sur.push(a.textContent.trim().slice(0,18)+' / '+c.textContent.trim().slice(0,18)+' '+Math.round(x)+' px')}))}
document.querySelectorAll('.case:not([hidden]) .g-phone-row').forEach(l=>{const t=[...l.querySelectorAll('.phone')].map(e=>Math.round(e.getBoundingClientRect().width));if(Math.max(...t)-Math.min(...t)>2)o.tel.push(t.join(' et ')+' px')});
o.coupe=[...new Set(o.coupe)].slice(0,4);o.cible=[...new Set(o.cible)].slice(0,4);return o}"""
def go(u):
    L = []
    with sync_playwright() as p:
        b = p.chromium.launch(channel='msedge'); g = b.new_page(reduced_motion='reduce'); err = []
        g.on('pageerror', lambda e: err.append(str(e)[:90])); g.on('response', lambda r: err.append(f'{r.status} {r.url}') if r.status >= 400 else None)
        for w in W:
            g.set_viewport_size({'width': w, 'height': 844 if w < 500 else 900}); g.goto('about:blank'); g.goto(B + u); g.wait_for_timeout(500)
            g.evaluate("async()=>{const s=document.querySelector('.case:not([hidden])')||document.scrollingElement;for(let y=0;y<s.scrollHeight;y+=1400){s.scrollTo({top:y,behavior:'instant'});scrollTo({top:y,behavior:'instant'});await new Promise(r=>setTimeout(r,35))}}")
            o = g.evaluate(JS)
            if o['deb'] > 0 or o['img'] or o['coupe'] or o['cible'] or o['sur'] or o['tel']: L.append((w, {k: v for k, v in o.items() if v and not (k == 'deb' and v <= 0)}))
        b.close()
    return u or 'accueil', L, err
def page404():
    """La page 404 recopie les valeurs de l'accueil : même place du logo, même bouton."""
    J = "s => { const b = document.querySelector(s), c = getComputedStyle(b); return [Math.round(document.querySelector('.brand').getBoundingClientRect().left), c.paddingLeft, c.columnGap, c.fontWeight, c.fontSize]; }"; L = []
    with sync_playwright() as p:
        b = p.chromium.launch(channel='msedge'); g = b.new_page()
        for w, h in ((390, 844), (1440, 900), (1920, 1080), (2300, 1180), (2560, 1279)):
            g.set_viewport_size({'width': w, 'height': h}); g.goto('about:blank'); g.goto(B + '#wei'); g.wait_for_selector('.case .btn:not(.btn--sm)'); g.wait_for_timeout(400); a = g.evaluate(J, '.case .btn:not(.btn--sm)'); g.goto(B + '404.html'); g.wait_for_timeout(200); c = g.evaluate(J, '.btn')
            if a != c: L.append((w, {'accueil': a, '404': c}))
        b.close()
    return '404 comme accueil', L, []


bad = 0
with ThreadPoolExecutor(6) as x:
    for u, L, err in [*x.map(go, P), *([page404()] if '404.html' in P else [])]:
        bad += len(L) + len(set(err)); print('==', u, *(['erreurs', sorted(set(err))] if err else []), '' if L or err else 'OK'); [print('  ', *l) for l in L]
print(f'{len(P)} pages, {len(W)} largeurs :', f'{bad} défauts' if bad else 'OK'); sys.exit(1 if bad else 0)
