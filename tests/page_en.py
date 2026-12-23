"""Édition anglaise de l'accueil : index.html -> en/index.html
   python tests/page_en.py          vérifie que en/index.html suit index.html
   python tests/page_en.py ecrire   le réécrit
Chaque morceau français doit se trouver dans index.html : une phrase changée sans sa traduction fait échouer le contrôle."""
import re, sys
from pathlib import Path
sys.stdout.reconfigure(encoding='utf-8')
R = Path(__file__).resolve().parent.parent
F = '\u202f'
PAIRES = [l.split(' => ') for l in (R / 'tests/page.en.txt').read_text(encoding='utf-8').split('\n') if ' => ' in l]
s = (R / 'index.html').read_bytes().decode('utf-8')
faute = []
plat = lambda x: re.sub('[\u202f\u00a0]', ' ', x)
# les espaces insécables comptent comme des espaces dans la recherche ; longueur identique, donc mêmes positions
for a, b in PAIRES:
    p, n = plat(s), 0
    a = plat(a)
    i = p.find(a)
    while i >= 0:
        s = s[:i] + b + s[i + len(a):]; n += 1
        p = plat(s); i = p.find(a, i + len(b))
    if not n: faute.append('introuvable : ' + a[:80])
# adresses absolues, puis réglages de l'édition
s = re.sub(r'(href|src|srcset|imagesrcset)="(?=assets/|style\.css|projects\.js|main\.js)', r'\1="/', s)
s = re.sub(r'(, )(?=assets/)', r'\1/', s)
s = s.replace('<html lang="fr">', '<html lang="en" data-root="/">').replace('/projects.js?', '/projects.en.js?')
reste = [m for m in re.findall(r'>([^<>]*[éèàêùçÉÀœ][^<>]*)<', re.sub(r'<!--[\s\S]*?-->|<script[\s\S]*?</script>|<style[\s\S]*?</style>', '', s))
         if not re.fullmatch(r'\s*(Du logo à la scène|Version française|From Réunion|to Bordeaux|École.*)\s*', m) and not re.search(r'Réunion', m)]
if reste: faute.append(f'encore en français : {reste[:12]}')
cible = R / 'en/index.html'
if 'ecrire' in sys.argv:
    cible.parent.mkdir(exist_ok=True); cible.write_bytes(s.encode('utf-8'))
if not cible.exists() or cible.read_bytes().decode('utf-8') != s: faute.append('en/index.html est à réécrire')
print('\n'.join(faute) or f'Page anglaise : {len(PAIRES)} morceaux à jour'); sys.exit(bool(faute))
