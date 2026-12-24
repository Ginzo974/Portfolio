"""Réglages envoyés au navigateur par vercel.json : protections et durée de garde des fichiers.
python tests/entetes.py             en local : aucun script dans les pages, rien de bloqué, bonnes durées, versions à jour
python tests/entetes.py --en-ligne  après publication : lit les en-têtes du vrai site"""
import json, os, re, subprocess, sys, threading, urllib.error, urllib.request
from concurrent.futures import ThreadPoolExecutor
from functools import partial
from urllib.parse import parse_qs, urlsplit
from playwright.sync_api import sync_playwright
from _serveur import ROOT, H, S

sys.stdout.reconfigure(encoding='utf-8'); os.chdir(ROOT); R = []
ok = lambda n, v: R.append((n, bool(v)))
REGLES = json.load(open('vercel.json', encoding='utf-8'))['headers']
PROTEGE = ('content-security-policy', 'x-content-type-options', 'referrer-policy', 'x-frame-options')
LONG = 'max-age=31536000, immutable'


def entetes(url):
    """Ce que Vercel ajoute à cette adresse. Deux règles qui donnent le même en-tête : erreur, l'ordre n'est pas garanti."""
    u = urlsplit(url); q = parse_qs(u.query, keep_blank_values=True); o = {}
    for r in REGLES:
        if not re.fullmatch(r['source'], u.path): continue
        if any(c['key'] not in q for c in r.get('has', [])) or any(c['key'] in q for c in r.get('missing', [])): continue
        for h in r['headers']:
            assert h['key'].lower() not in o, f'{h["key"]} donné deux fois pour {url}'
            o[h['key'].lower()] = h['value']
    return o


class HE(H):
    def end_headers(self):
        for k, v in entetes(self.path).items(): self.send_header(k, v)
        super().end_headers()
    def send_error(self, code, *a, **k):
        if code != 404: return super().send_error(code, *a, **k)
        b = open('404.html', 'rb').read(); self.send_response(404); self.send_header('Content-Type', 'text/html; charset=utf-8'); self.send_header('Content-Length', str(len(b))); self.end_headers(); self.wfile.write(b)


HTML = [f.replace('\\', '/') for f in subprocess.run(['git', 'ls-files', '*.html'], capture_output=True, text=True, encoding='utf-8').stdout.split() if not f.startswith('tests/')]


def pages():
    for f in HTML:
        s = re.sub(r'<!--[\s\S]*?-->', '', open(f, encoding='utf-8').read())
        ok(f"{f} : aucun script écrit dans la page, aucun « on…= »", not re.search(r'<script(?![^>]*\bsrc=)(?![^>]*ld\+json)', s) and not re.search(r'<[^>]+\son\w+\s*=', s) and 'javascript:' not in s)


def versions():
    """Un fichier modifié depuis la version en ligne doit changer de « ?v= » : sinon un visiteur garderait l'ancien un an."""
    git = lambda *a: subprocess.run(['git', *a], capture_output=True).stdout
    change = {l for l in git('diff', '--name-only', 'origin/main').decode().split('\n') if l}; oubli = []
    for f in [*HTML, *(x for x in git('ls-files', '*.js').decode().split() if not x.startswith('tests/'))]:
        s = open(f, encoding='utf-8').read(); avant = git('show', f'origin/main:{f}').decode('utf-8', 'replace')
        for ref, v in re.findall(r'''["'(]([\w./-]+\.\w+)\?v=([\w-]+)''', s):
            c = os.path.normpath(ref.lstrip('/') if ref[0] == '/' else os.path.join(os.path.dirname(f), ref)).replace('\\', '/')
            if c in change and f'{ref}?v={v}' in avant: oubli.append(f'{f} -> {c}')
    ok(f'fichiers modifiés : leur version « ?v= » a changé aussi {oubli}', not oubli)


def visite(lot):
    s = S(('127.0.0.1', 0), partial(HE, directory=ROOT)); threading.Thread(target=s.serve_forever, daemon=True).start(); B = f'http://127.0.0.1:{s.server_port}/'; L = []
    with sync_playwright() as p:
        b = p.chromium.launch(channel='msedge'); c = b.new_context(viewport={'width': 1440, 'height': 900}); err = []
        c.add_init_script("window.__v=[];document.addEventListener('securitypolicyviolation',e=>__v.push(e.effectiveDirective+' '+e.blockedURI.slice(0,60)))")
        for u, geste in lot:
            g = c.new_page(); g.on('pageerror', lambda e: err.append(str(e)[:120])); g.goto(B + u); g.wait_for_timeout(1300)
            if geste: g.evaluate(geste); g.wait_for_timeout(900)
            g.evaluate("async () => { const s = document.querySelector('.case:not([hidden]) .case-sheet') || document.scrollingElement; for (let y = 0; y < s.scrollHeight; y += 900) { s.scrollTo({ top: y, behavior: 'instant' }); await new Promise(r => setTimeout(r, 30)); } }"); g.wait_for_timeout(300)
            v = g.evaluate('__v'); vide = g.evaluate("document.body.innerText.trim().length"); L.append((f'/{u} : rien de bloqué, aucune erreur {sorted(set(v))[:4]} {err}', not v and not err and vide > 10)); err.clear(); g.close()
        b.close()
    return L


CLIC = "(s => document.querySelector(s).click())"
LOTS = [[('', f"{CLIC}('.theme-btn'); {CLIC}('.inspect-btn')"), ('en/', None), ('brand/', None), ('404.html', None), ('nexiste/pas', None)],
        [('#veto', f"{CLIC}('.g-zoom')"), ('#doublure', None), ('#wei', None), ('#lezgo', None), ('#lco', None), ('#livre-blanc', None)],
        [('proto/veto/', None), ('proto/doublure/', None), ('proto/veto/design-system/', None), ('proto/doublure/design-system/', None), ('proto/wei-go/design-system/', None), ('en/#veto', None)]]


def garde():
    if not any('cache-control' in {h['key'].lower() for h in r['headers']} for r in REGLES): return
    c = lambda u: entetes(u).get('cache-control', '')
    for u in ('/style.css?v=1', '/main.js?v=1', '/projects.en.js?v=1', '/assets/CV_Quentin_LOUIS.pdf?v=1', '/proto/veto/app.js?v=1', '/assets/fonts/anybody-latin.woff2', '/assets/cv-apercu-400.webp?v=1', '/proto/veto/fonts/archivo-latin.woff2'): ok(f'{u} : gardé un an', LONG in c(u))
    for u in ('/', '/en/', '/?v=1', '/brand/', '/proto/veto/', '/404.html', '/proto/doc.js', '/proto/veto/tokens.json', '/assets/CV-Quentin-Louis.pdf', '/style.css'): ok(f'{u} : redemandé à chaque visite', not c(u))
    for u in ('/assets/projects/veto/card-cover-808.webp', '/assets/projects/veto/demo.mp4', '/assets/favicon.svg'): ok(f'{u} : gardé un jour', c(u).startswith('public, max-age=86400'))


def en_ligne():
    B = 'https://portfolio-quentin-louis.vercel.app'
    for u in ('/', '/en/', '/brand/', '/#veto', '/404.html', '/nexiste/pas', '/proto/veto/', '/style.css?v=controle', '/assets/fonts/anybody-latin.woff2', '/assets/projects/veto/card-cover-808.webp', '/assets/CV_Quentin_LOUIS.pdf'):
        q = urllib.request.Request(B + u.split('#')[0], method='HEAD')
        try: h = urllib.request.urlopen(q, timeout=20).headers
        except urllib.error.HTTPError as e: h = e.headers
        ok(f'{u} : cinq protections', 'strict-transport-security' in h and all(h.get(k) == entetes(u.split("#")[0])[k] for k in PROTEGE))
        v = entetes(u.split('#')[0]).get('cache-control')
        if v and u != '/nexiste/pas': ok(f'{u} : garde « {h.get("cache-control")} »', h.get('cache-control') == v)


if __name__ == '__main__':
    if '--en-ligne' in sys.argv: en_ligne()
    else:
        ok('les quatre protections ajoutées sur toute adresse', all(k in entetes(u) for u in ('/', '/nexiste', '/main.js?v=1') for k in PROTEGE)); pages(); versions(); garde()
        with ThreadPoolExecutor(3) as x: [R.extend(l) for l in x.map(visite, LOTS)]
    bad = [n for n, v in R if not v]; [print('  à revoir', n) for n in bad]
    print(f'{len(R)} contrôles :', 'OK' if not bad else f'{len(bad)} à revoir'); sys.exit(bool(bad))
