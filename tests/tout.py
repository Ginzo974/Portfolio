"""Toute la suite, en parallèle : les contrôles de smoke.py répartis en 5 lots, plus brand_smoke.py en 2 lots. python tests/tout.py"""
import os, re, subprocess, sys, time
from concurrent.futures import ThreadPoolExecutor
from _serveur import start

D = os.path.dirname(os.path.abspath(__file__)); B = start() + '/'
noms = lambda f: [n[1] or n[2] for n in re.findall(r"""^\s*check\((f?)(?:'((?:[^'\\]|\\.)*)'|"((?:[^"\\]|\\.)*)")""", open(f'{D}/{f}', encoding='utf-8').read(), re.M)]
NAMES, BRAND = noms('smoke.py'), noms('brand_smoke.py')
N = 5


def go(job):
    f, names = job; t0 = time.time()
    r = subprocess.run([sys.executable, f'{D}/{f}', B], capture_output=True, text=True, encoding='utf-8',
                       env={**os.environ, 'PYTHONIOENCODING': 'utf-8', 'SMOKE_ONLY': '||'.join(names)})
    return f'{f} {time.time() - t0:.0f} s', r.returncode, r.stdout + r.stderr[-1500:]


if __name__ == '__main__':
    jobs = [('smoke.py', NAMES[i::N]) for i in range(N)] + [('brand_smoke.py', BRAND[i::2]) for i in range(2)]; seen = set(); bad = 0
    with ThreadPoolExecutor(7) as x:
        for f, code, out in x.map(go, jobs):
            L = out.splitlines(); bad += code != 0
            if f.startswith('smoke.py'): seen |= {n for n in NAMES if n in out}
            print(f, '|', L[-1] if L else 'rien'); [print('   ', l[:600]) for l in L if 'FAIL' in l]
            if code and not any('FAIL' in l for l in L): print(out[-1500:])
    miss = [n for n in NAMES if n not in seen]; print(f'smoke : {len(seen)}/{len(NAMES)} contrôles lancés', miss)
    sys.exit(1 if bad or miss else 0)
