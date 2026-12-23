"""Édition anglaise (/en/) : textes à jour, aucune erreur, rien qui dépasse, axe, passage d'une langue à l'autre. python tests/anglais.py"""
import re, subprocess, sys
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from playwright.sync_api import sync_playwright
from _serveur import start
sys.stdout.reconfigure(encoding='utf-8')
R = Path(__file__).resolve().parent.parent; B = start()
AXE = 'https://cdn.jsdelivr.net/npm/axe-core@4.10.2/axe.min.js'
IDS = ['veto', 'doublure', 'wei', 'quasar', 'lezgo', 'one-piece', 'livre-blanc', 'lco']
# textes visibles et noms lus : ni mot outil français, ni lettre accentuée hors noms propres et titres cités
FR = re.compile(r"\b(le|les|des|une|est|dans|avec|pour|sur|votre|vous|je|ouvrir|fiche|projet|voir|lien|fermer|retour|suivant|outils|année|lecture|agrandir)\b", re.I)
CITE = re.compile(r"“[^”]*”|Du logo à la scène|du-logo-a-la-scene\S*|Les Dieux|Mission Locale|Version française")
TXT = """r => { const o = [], w = document.createTreeWalker(document.querySelector(r), 5, n => n.nodeType === 1 && /^(SCRIPT|STYLE|NOSCRIPT)$/.test(n.tagName) ? 2 : 1);
  while (w.nextNode()) { const n = w.currentNode; if (n.nodeType === 3) { if (n.data.trim() && !n.parentElement.closest('[lang=fr]')) o.push(n.data.trim()); }
    else ['aria-label', 'title', 'alt'].forEach(a => n.getAttribute(a) && o.push(n.getAttribute(a))); } return o; }"""


def vue(w, h, ids):
    out = []
    with sync_playwright() as p:
        b = p.chromium.launch(channel='msedge'); c = b.new_context(viewport={'width': w, 'height': h}, reduced_motion='reduce', bypass_csp=True)
        g = c.new_page(); err = []; g.on('pageerror', lambda e: err.append(str(e)))
        g.on('response', lambda r: r.status >= 400 and err.append(f'{r.status} {r.url}'))
        for i in ids:
            g.goto('about:blank'); g.goto(f'{B}/en/' + (f'#{i}' if i else '')); g.wait_for_timeout(1100)
            r = '.case' if i else 'body'
            bad = [t[:70] for t in g.evaluate(TXT, r) if FR.search(CITE.sub('', t))]
            dep = g.evaluate("r => { const e = r === 'body' ? document.documentElement : document.querySelector('.case-sheet'); return e.scrollWidth - e.clientWidth; }", r)
            out += [(f'{i or "accueil"} {w} : textes', not bad, bad[:6]), (f'{i or "accueil"} {w} : largeur', dep <= 0, dep)]
            if i in ('', 'veto', 'wei'):
                g.add_script_tag(url=AXE)
                v = g.evaluate("axe.run(document, {runOnly: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice']}).then(r => r.violations.map(v => v.id + ' ' + v.nodes[0].target))")
                out.append((f'{i or "accueil"} {w} : axe', not v, v))
        out.append((f'{w} : erreurs', not err, err[:4]))
        if '' in ids:   # le lien de langue garde la fiche, et l'adresse revient à la bonne édition
            g.goto(f'{B}/en/'); g.wait_for_timeout(700); a = g.evaluate("[document.documentElement.lang, document.querySelector('.lang-btn').getBoundingClientRect().width]")
            g.click('.lang-btn'); g.wait_for_timeout(900); d = g.evaluate("[document.documentElement.lang, location.pathname, document.querySelector('.work-list .card-summary').textContent]")
            out.append((f'{w} : anglais vers français', a[0] == 'en' and d[0] == 'fr' and d[1] == '/' and 'Je garde' in d[2], [a, d]))
        b.close()
    return out


if __name__ == '__main__':
    ok = all([subprocess.run(c, cwd=R).returncode == 0 for c in ([sys.executable, 'tests/page_en.py'], ['node', 'tests/projets_en.mjs'])])
    J = [(1440, 900, ['', *IDS[:3]]), (1440, 900, IDS[3:]), (390, 844, ['', *IDS[:3]]), (390, 844, IDS[3:])]
    with ThreadPoolExecutor(4) as x: L = [r for j in x.map(lambda a: vue(*a), J) for r in j]
    bad = [(n, d) for n, v, d in L if not v]; [print('  à revoir', n, d) for n, d in bad]
    print(f'{len(L)} contrôles :', 'OK' if ok and not bad else f'{len(bad)} à revoir'); sys.exit(not ok or bool(bad))
