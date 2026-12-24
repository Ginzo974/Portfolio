"""Toutes les suites en une commande : smoke.py (5 lots) et brand_smoke.py (2 lots), plus les autres suites ci-dessous.
python tests/tout.py            tout
python tests/tout.py accueil    smoke et brand_smoke seulement
python tests/tout.py reste      les autres seulement
La comparaison d'images se lance à part : python tests/visuel.py"""
import os, re, subprocess, sys, time
from concurrent.futures import ThreadPoolExecutor
from _serveur import start

D = os.path.dirname(os.path.abspath(__file__)); B = start() + '/'
noms = lambda f: [n[1] or n[2] for n in re.findall(r"""^\s*check\((f?)(?:'((?:[^'\\]|\\.)*)'|"((?:[^"\\]|\\.)*)")""", open(f'{D}/{f}', encoding='utf-8').read(), re.M)]
NAMES, BRAND = noms('smoke.py'), noms('brand_smoke.py')
N = 5
RESTE = [('anglais.py',), ('systemes.py',), ('systemes_doc.py',), ('veto_fiche.py', 'veto'), ('veto_fiche.py', 'doublure'), ('agrandir.py',), ('lien_direct.py',), ('entetes.py',), ('animees.py',), ('cartes.py',), ('veto_axe.py',), ('doublure_axe.py',)]


def go(job):
    f, names = job; t0 = time.time()
    r = subprocess.run([sys.executable, f'{D}/{f}', B], capture_output=True, text=True, encoding='utf-8',
                       env={**os.environ, 'PYTHONIOENCODING': 'utf-8', 'SMOKE_ONLY': '||'.join(names)})
    return f'{f} {time.time() - t0:.0f} s', r.returncode, r.stdout + r.stderr[-1500:]


def autre(cmd):
    t0 = time.time(); r = subprocess.run([sys.executable, f'{D}/{cmd[0]}', *cmd[1:]], capture_output=True, text=True, encoding='utf-8', env={**os.environ, 'PYTHONIOENCODING': 'utf-8'}, cwd=os.path.dirname(D))
    return f"{' '.join(cmd)} {time.time() - t0:.0f} s", r.returncode, (r.stdout + r.stderr[-1500:]).strip()


def reste():
    bad = 0
    with ThreadPoolExecutor(5) as x:
        for f, code, out in x.map(autre, RESTE):
            bad += code != 0; print(f, '| ÉCHEC\n' + out[-2000:] if code else '| ' + (out.splitlines() or ['OK'])[-1][:160])
    return bad


if __name__ == '__main__':
    quoi = sys.argv[1] if len(sys.argv) > 1 else ''; sys.stdout.reconfigure(encoding='utf-8')
    if quoi == 'reste': sys.exit(1 if reste() else 0)
    jobs = [('smoke.py', NAMES[i::N]) for i in range(N)] + [('brand_smoke.py', BRAND[i::2]) for i in range(2)]; seen = set(); bad = 0
    with ThreadPoolExecutor(7) as x:
        for f, code, out in x.map(go, jobs):
            L = out.splitlines(); bad += code != 0
            if f.startswith('smoke.py'): seen |= {n for n in NAMES if n in out}
            print(f, '|', L[-1] if L else 'rien'); [print('   ', l[:600]) for l in L if 'FAIL' in l]
            if code and not any('FAIL' in l for l in L): print(out[-1500:])
    miss = [n for n in NAMES if n not in seen]; print(f'smoke : {len(seen)}/{len(NAMES)} contrôles lancés', miss)
    if quoi != 'accueil': bad += reste()
    sys.exit(1 if bad or miss else 0)
