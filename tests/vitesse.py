"""Vitesse d'affichage, 3 passages, valeur du milieu. python tests/vitesse.py [nom] [filtre]   (rien d'autre ne doit tourner en même temps)
Serveur local avec compression gzip, cache vide à chaque passage. Téléphone : 4x moins de processeur, 1,6 Mbit/s, 150 ms d'aller-retour. Portable : 10 Mbit/s, 40 ms.
Départ au 24 décembre 2026 et cibles : STANDARDS.md. Avec un nom, garde aussi le résultat dans mise-a-niveau/ (hors de git)."""
import gzip, json, os, statistics as st, sys, threading
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from playwright.sync_api import sync_playwright
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); os.chdir(R); sys.stdout.reconfigure(encoding='utf-8')
Z = {}
class H(SimpleHTTPRequestHandler):
    protocol_version = 'HTTP/1.1'
    def log_message(s, *a): pass
    def do_GET(s):
        p = s.translate_path(s.path); p = os.path.join(p, 'index.html') if os.path.isdir(p) else p
        if not os.path.isfile(p): return s.send_error(404)
        t = s.guess_type(p); z = p.endswith(('.html', '.js', '.css', '.svg', '.json'))
        if p not in Z: b = open(p, 'rb').read(); Z[p] = gzip.compress(b, 9) if z else b
        s.send_response(200); s.send_header('Content-Type', t); s.send_header('Content-Length', str(len(Z[p])))
        if z: s.send_header('Content-Encoding', 'gzip')
        s.end_headers()
        try: s.wfile.write(Z[p])
        except OSError: pass
class S(ThreadingHTTPServer): request_queue_size = 256; daemon_threads = True
s = S(('127.0.0.1', 0), H); threading.Thread(target=s.serve_forever, daemon=True).start(); B = f'http://127.0.0.1:{s.server_port}/'
OBS = """window.__m={cls:0,tbt:0,lcp:0,el:''};new PerformanceObserver(l=>l.getEntries().forEach(e=>{if(!e.hadRecentInput)__m.cls+=e.value})).observe({type:'layout-shift',buffered:true});
new PerformanceObserver(l=>l.getEntries().forEach(e=>{__m.tbt+=Math.max(0,e.duration-50)})).observe({type:'longtask',buffered:true});
new PerformanceObserver(l=>l.getEntries().forEach(e=>{__m.lcp=e.startTime;__m.el=(e.element?e.element.tagName+'.'+e.element.className:'')+' '+(e.url||'').split('/').pop()})).observe({type:'largest-contentful-paint',buffered:true});"""
CAS = [('telephone accueil', '', 1), ('telephone fiche veto', '#veto', 1), ('portable accueil', '', 0), ('portable fiche veto', '#veto', 0)]
res = {}
with sync_playwright() as p:
    b = p.chromium.launch(channel='msedge')
    for n, u, tel in [c for c in CAS if (sys.argv[2] if len(sys.argv) > 2 else '') in c[0]]:
        L = []
        for _ in range(3):
            c = b.new_context(viewport={'width': 390, 'height': 844} if tel else {'width': 1440, 'height': 900}, device_scale_factor=2.6 if tel else 1, is_mobile=bool(tel), has_touch=bool(tel)); g = c.new_page(); g.add_init_script(OBS)
            d = c.new_cdp_session(g); d.send('Network.enable'); poids = {'n': 0, 'o': 0}
            d.on('Network.loadingFinished', lambda e: poids.update(n=poids['n'] + 1, o=poids['o'] + e['encodedDataLength']))
            d.send('Network.emulateNetworkConditions', dict(offline=False, latency=150 if tel else 40, downloadThroughput=(1.6 if tel else 10) * 125000, uploadThroughput=93750))
            if tel: d.send('Emulation.setCPUThrottlingRate', {'rate': 4})
            g.goto(B + u, wait_until='commit'); g.wait_for_timeout(6500 if tel else 3000)
            m = g.evaluate("()=>({...__m,fcp:performance.getEntriesByName('first-contentful-paint')[0]?.startTime||0})"); L.append({**m, 'ko': poids['o'] / 1024, 'req': poids['n']}); c.close()
        res[n] = {k: round(st.median(x[k] for x in L), 3) for k in ('fcp', 'lcp', 'cls', 'tbt', 'ko', 'req')}
        print(n, res[n], '| écarts lcp', [round(x['lcp']) for x in L], 'tbt', [round(x['tbt']) for x in L], '|', L[1]['el'])
    b.close()
if len(sys.argv) > 1: os.makedirs('mise-a-niveau', exist_ok=True); json.dump(res, open(f'mise-a-niveau/mesure-{sys.argv[1]}.json', 'w'), indent=1)
