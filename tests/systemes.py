"""Design systems de Veto, Doublure et WEI & GO : fabrique proto/<nom>/tokens.css depuis tokens.json, puis vérifie.
python tests/systemes.py            vérifie (contrastes, CSS à jour, valeurs restées en dur dans les prototypes)
python tests/systemes.py ecrire     réécrit les trois tokens.css"""
import json, re, sys
from pathlib import Path
sys.stdout.reconfigure(encoding='utf-8')
P = Path(__file__).resolve().parent.parent / 'proto'; NOMS = ('veto', 'doublure', 'wei-go')
# (texte, fond, minimum) : les paires que chaque interface affiche vraiment
COMMUN = [('text', 'surface', 4.5), ('text', 'sunken', 4.5), ('text-muted', 'surface', 4.5), ('text-muted', 'sunken', 4.5), ('on-voice', 'voice', 4.5), ('on-action', 'action', 4.5), ('on-action', 'action-hover', 4.5), ('action', 'surface', 3)]
PAIRES = {'veto': COMMUN + [('text', 'voice-soft', 4.5)], 'doublure': COMMUN + [('voice', 'surface', 4.5), ('voice-press', 'surface', 4.5), ('success', 'surface', 4.5), ('on-voice', 'voice-press', 4.5)],
          'wei-go': [('ink', 'background', 4.5), ('ink', 'cream', 4.5), ('muted-foreground', 'background', 4.5), ('muted-foreground', 'cream', 4.5), ('brand', 'background', 4.5), ('brand', 'cream', 4.5), ('background', 'brand', 4.5), ('brand-deep', 'wag-sun', 4.5), ('brand-deep', 'wag-sun-hover', 4.5), ('wag-electric', 'brand-deep', 3), ('amber', 'green-dark', 4.5), ('title-on-dark', 'green-dark', 3), ('title-on-brand', 'brand', 3)]}
# en dur, et voulu : {valeur: raison}
EXC = {'80px': 'titre de fin de Veto', '17px': 'barre d’état du téléphone', '900ms': 'étiquette qui se balance', '800ms': 'roue d’attente', '1300ms': 'attente d’une annonce', '80ms': 'décalage entre deux images'}


def css(v, t):
    if t in ('dimension', 'duration'): return f"{v['value']}{v['unit']}"
    if t == 'color': return v['hex']
    if t == 'cubicBezier': return 'cubic-bezier(' + ','.join(f'{x:g}' for x in v) + ')'
    if t == 'fontFamily': return ','.join(f'"{x}"' if ' ' in x else x for x in v)
    return str(v)


def plat(g, nom='', t=None):
    t = g.get('$type', t)
    if '$value' in g: yield nom, css(g['$value'], t); return
    for k, v in g.items():
        if not k.startswith('$'): yield from plat(v, f'{nom}-{k}' if nom else k, t)


def feuille(m):
    return '/* Écrit par tests/systemes.py depuis tokens.json : ne pas modifier à la main. */\n:root{\n' + ''.join(f'  --{n}:{v};\n' for n, v in plat(lire(m))) + '}\n'


lire = lambda m: json.loads((P / m / 'tokens.json').read_text(encoding='utf-8'))


def lum(h):
    c = [int(h[i:i + 2], 16) / 255 for i in (1, 3, 5)]; c = [x / 12.92 if x <= .04045 else ((x + .055) / 1.055) ** 2.4 for x in c]
    return .2126 * c[0] + .7152 * c[1] + .0722 * c[2]


def ratio(a, b): x, y = sorted((lum(a), lum(b)), reverse=True); return (x + .05) / (y + .05)


def en_dur(m):
    t = re.sub(r'/\*[\s\S]*?\*/', '', (P / m / 'style.css').read_text(encoding='utf-8')); v = set()
    for d in re.findall(r'font(?:-size)?:[^;}]*', t): v |= set(re.findall(r'(?<![\w.-])\d*\.?\d+px', d.split('/')[0]))
    for d in re.findall(r'(?:transition|animation)[a-z-]*:[^;}]*', t): v |= {f"{float(x[:-2]):g}ms" if x.endswith('ms') else f"{float(x[:-1]) * 1000:g}ms" for x in re.findall(r'(?<![\w.])\d*\.?\d+m?s\b', d)}
    return v - {'0ms', '1ms'} - set(EXC)


if __name__ == '__main__':
    bad = []
    for m in NOMS:
        f = P / m / 'tokens.css'
        if 'ecrire' in sys.argv: f.write_text(feuille(m), encoding='utf-8', newline='\n')
        if f.read_text(encoding='utf-8') != feuille(m): bad.append(f'{m} : tokens.css n’est pas à jour')
        c = {k: v['$value']['hex'] for k, v in lire(m)['color'].items() if not k.startswith('$')}
        for a, b, s in PAIRES[m]:
            r = ratio(c[a], c[b]); print(f'  {m:9} {a} sur {b} : {r:.2f}'); bad += [f'{m} {a}/{b} {r:.2f} < {s}'] if r < s else []
        if m != 'wei-go' and en_dur(m): bad.append(f'{m} : valeurs en dur {sorted(en_dur(m))}')
    print('Design systems :', 'OK' if not bad else bad); sys.exit(bool(bad))
