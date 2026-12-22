"""Toute la suite, en parallèle : les contrôles de smoke.py répartis en 5 lots, plus brand_smoke.py. python tests/tout.py"""
import os, re, subprocess, sys
from concurrent.futures import ThreadPoolExecutor
from _serveur import start

D = os.path.dirname(os.path.abspath(__file__)); B = start() + '/'
NAMES = [n[1] or n[2] for n in re.findall(r"""^\s*check\((f?)(?:'((?:[^'\\]|\\.)*)'|"((?:[^"\\]|\\.)*)")""", open(f'{D}/smoke.py', encoding='utf-8').read(), re.M)]
N = 5


def go(job):
    f, names = job
    r = subprocess.run([sys.executable, f'{D}/{f}', B], capture_output=True, text=True, encoding='utf-8',
                       env={**os.environ, 'PYTHONIOENCODING': 'utf-8', 'SMOKE_ONLY': '||'.join(names)})
    return f, r.returncode, r.stdout + r.stderr[-1500:]


if __name__ == '__main__':
    jobs = [('smoke.py', NAMES[i::N]) for i in range(N)] + [('brand_smoke.py', [])]; seen = set(); bad = 0
    with ThreadPoolExecutor(N + 1) as x:
        for f, code, out in x.map(go, jobs):
            L = out.splitlines(); bad += code != 0
            if f == 'smoke.py': seen |= {n for n in NAMES if n in out}
            print(f, '|', L[-1] if L else 'rien'); [print('   ', l[:600]) for l in L if 'FAIL' in l]
            if code and not any('FAIL' in l for l in L): print(out[-1500:])
    miss = [n for n in NAMES if n not in seen]; print(f'smoke : {len(seen)}/{len(NAMES)} contrôles lancés', miss)
    sys.exit(1 if bad or miss else 0)
