"""Compare chaque page à une autre version du site, image par image : une retouche ne doit rien changer ailleurs.
python tests/visuel.py [version] [filtre]   version : origin/main par défaut (le site en ligne), ou un commit, HEAD… ; filtre : « veto », « @390 »…
Les différences s'affichent en liste ; les planches avant / après vont dans le dossier temporaire indiqué. Code 1 s'il y en a."""
import io, os, subprocess, sys, tarfile, tempfile, time
from concurrent.futures import ThreadPoolExecutor
from PIL import Image, ImageChops
from playwright.sync_api import sync_playwright
from _serveur import ROOT, start

sys.stdout.reconfigure(encoding='utf-8')
REF = sys.argv[1] if len(sys.argv) > 1 else 'origin/main'; FILTRE = sys.argv[2] if len(sys.argv) > 2 else ''
PAGES = {'accueil': '', 'anglais': 'en/', 'brand': 'brand/', '404': '404.html', 'fiche-veto': '#veto', 'fiche-doublure': '#doublure', 'fiche-wei': '#wei', 'fiche-lezgo': '#lezgo', 'fiche-lco': '#lco',
         'app-veto': 'proto/veto/', 'app-doublure': 'proto/doublure/', 'ds-veto': 'proto/veto/design-system/', 'ds-doublure': 'proto/doublure/design-system/', 'ds-wei': 'proto/wei-go/design-system/'}
LARGEURS = (390, 820, 1440, 2300)
# fiche dépliée dans la page (elle défile dans un panneau), rien en mouvement
FIGE = """*,*::before,*::after{animation:none!important;transition:none!important;caret-color:transparent!important}
body.no-scroll{overflow:visible!important;position:static!important;height:auto!important}
.case:not([hidden]){position:absolute!important;inset:0 0 auto!important;height:auto!important}.case:not([hidden]) .case-sheet{position:relative!important;overflow:visible!important;height:auto!important}
.case:not([hidden]) .case-body>*{opacity:1!important;transform:none!important}"""
PRET = r"""async () => { document.querySelectorAll('[data-clock]').forEach(c => c.textContent = '00:00');
  const w = document.createTreeWalker(document.body, 4); while (w.nextNode()) if (/127\.0\.0\.1:\d+/.test(w.currentNode.data)) w.currentNode.data = w.currentNode.data.replace(/127\.0\.0\.1:\d+/, 'site');   // adresse du serveur d'essai
  const L = [...document.images].filter(i => i.currentSrc || i.src); L.forEach(i => { i.loading = 'eager'; });
  document.querySelectorAll('video[data-poster]').forEach(v => { v.poster = v.dataset.poster; });
  await Promise.race([Promise.all([document.fonts.ready, ...L.map(i => i.decode().catch(() => {}))]), new Promise(r => setTimeout(r, 6000))]); }"""


def capture(b, base, url, w):
    g = b.new_page(viewport={'width': w, 'height': 844 if w < 500 else 900}, reduced_motion='reduce')
    g.goto(base + '/' + url); g.wait_for_timeout(700); g.add_style_tag(content=FIGE); g.evaluate(PRET); g.wait_for_timeout(250)
    im = Image.open(io.BytesIO(g.screenshot(full_page=True))).convert('RGB'); g.close(); return im


def go(lot):
    out = []
    with sync_playwright() as p:
        b = p.chromium.launch(channel='msedge')
        for nom, w in lot:
            for essai in range(2):   # une vraie différence reste à la seconde capture, un chargement en retard non
                a, n = capture(b, AVANT, PAGES[nom], w), capture(b, APRES, PAGES[nom], w); t = (w, max(a.height, n.height))
                A, N = Image.new('RGB', t), Image.new('RGB', t); A.paste(a); N.paste(n)
                d = ImageChops.difference(A, N).convert('L').point(lambda v: 255 if v > 20 else 0); bb = d.getbbox(); pareil = a.size == n.size and not bb
                if pareil: break
            if pareil: out.append((nom, w, None)); continue
            part = d.histogram()[255] / (t[0] * t[1]) * 100
            y0 = max(0, (bb or (0, 0, 0, 0))[1] - 60); z = min(t[1], y0 + 1400); q = Image.new('RGB', (w * 2 + 20, z - y0), '#f0f')
            q.paste(A.crop((0, y0, w, z))); q.paste(N.crop((0, y0, w, z)), (w + 20, 0)); q.thumbnail((2000, 2000)); q.save(f'{DOS}/{nom}-{w}.png')
            out.append((nom, w, f'{part:.2f} % des points, zone {bb}, hauteur {a.height} -> {n.height}'))
        b.close()
    return out


if __name__ == '__main__':
    t0 = time.time(); ref = tempfile.TemporaryDirectory(ignore_cleanup_errors=True); DOS = os.path.join(tempfile.gettempdir(), 'portfolio-visuel'); os.makedirs(DOS, exist_ok=True)
    for f in os.listdir(DOS): os.remove(f'{DOS}/{f}')
    tarfile.open(fileobj=io.BytesIO(subprocess.run(['git', 'archive', REF], cwd=ROOT, capture_output=True, check=True).stdout)).extractall(ref.name, filter='data')
    AVANT, APRES = start(ref.name), start()
    J = [(n, w) for n in PAGES for w in LARGEURS if FILTRE in f'{n}@{w}']; N = min(6, len(J))
    with ThreadPoolExecutor(N) as x: R = [r for l in x.map(go, [J[i::N] for i in range(N)]) for r in l]
    D = sorted(r for r in R if r[2]); [print(f'  {n}@{w} : {i}') for n, w, i in D]
    print(f'{len(R)} écrans comparés à {REF}, {len(D)} différents, {time.time() - t0:.0f} s' + (f'\nPlanches avant / après : {DOS}' if D else '')); sys.exit(1 if D else 0)
