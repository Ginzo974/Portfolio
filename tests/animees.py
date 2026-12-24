"""Images animées des fiches (LCO, puis les deux de Brand) : vidéo légère posée sur l'image fixe, seulement quand elle sert.
python tests/animees.py"""
import sys
from concurrent.futures import ThreadPoolExecutor
from playwright.sync_api import sync_playwright
from _serveur import start

B = start(); sys.stdout.reconfigure(encoding='utf-8')
ETAT = "(() => { const e = document.querySelector('.g-anim'), v = e.querySelector('video'), a = e.querySelector('img').getBoundingClientRect(), b = v && v.getBoundingClientRect(); return { src: v && v.src.split('/').pop(), lue: !!v && !v.paused && v.currentTime > 0, visible: !!v && getComputedStyle(v).opacity === '1', place: !v || Math.abs(a.left - b.left) + Math.abs(a.top - b.top) + Math.abs(a.width - b.width) + Math.abs(a.height - b.height) < 2, btn: e.querySelector('.g-play-lbl').textContent }; })()"


def essai(u, w, h, mode, fichier):
    R = []; ok = lambda n, v: R.append((f'{u} {w} {mode} : {n}', bool(v)))
    with sync_playwright() as p:
        b = p.chromium.launch(channel='msedge'); g = b.new_page(viewport={'width': w, 'height': h}, reduced_motion='reduce' if mode == 'mouvement réduit' else 'no-preference'); vu, err = [], []
        g.on('request', lambda r: vu.append(r.url.split('/')[-1])); g.on('pageerror', lambda e: err.append(str(e)))
        if mode == 'économie de données': g.add_init_script("Object.defineProperty(navigator, 'connection', { value: { saveData: true } })")
        g.goto(f'{B}/{u}'); g.wait_for_selector('.g-anim'); g.evaluate("document.querySelector('.g-anim').scrollIntoView({ block: 'center', behavior: 'instant' })"); g.wait_for_timeout(2500); e = g.evaluate(ETAT)
        if mode:
            ok(f'rien ne part tout seul {e}', e['src'] is None and not any('.anim' in x for x in vu))
            g.locator('.g-anim .g-play').first.click(); g.wait_for_timeout(1500); ok('le bouton lance la lecture', g.evaluate(ETAT)['lue'])
        else:
            ok(f'bonne vidéo, lue, à la place exacte de l’image {e}', e['src'] == fichier and e['lue'] and e['visible'] and e['place'] and e['btn'] == 'Pause')
            poster = next(i for i, x in enumerate(vu) if 'poster' in x); ok('image fixe demandée avant', poster < vu.index(fichier))
            g.locator('.g-anim .g-play').first.click(); g.wait_for_timeout(200); e = g.evaluate(ETAT); ok('Pause arrête', not e['lue'] and e['btn'] == 'Lecture')
            g.locator('.g-anim .g-play').first.click(); g.wait_for_timeout(400); ok('Lecture reprend', g.evaluate(ETAT)['lue'])
            g.evaluate("document.querySelector('.case-sheet').scrollTo({ top: 1e6, behavior: 'instant' })"); g.wait_for_timeout(500)
            if u == '#lco': ok('hors de l’écran : arrêtée', not g.evaluate(ETAT)['lue'])
        if u == '#lco' and not mode:
            g.evaluate("document.querySelector('.g-anim').scrollIntoView({ block: 'center', behavior: 'instant' })"); g.wait_for_timeout(500); g.keyboard.press('Escape'); g.wait_for_timeout(1200)
            ok('fiche fermée : plus aucune vidéo ne tourne', g.evaluate("[...document.querySelectorAll('.case video')].every(v => v.paused)"))
        ok(f'aucune erreur {err}', not err); b.close()
    return R


def refus(_):
    """Lecture automatique refusée, comme sur un iPhone en économie d'énergie : le bouton dit « Lecture », et une touche suffit."""
    with sync_playwright() as p:
        b = p.chromium.launch(channel='msedge'); g = b.new_page(viewport={'width': 390, 'height': 844})
        g.add_init_script("const vrai = HTMLMediaElement.prototype.play; window.refuse = true; HTMLMediaElement.prototype.play = function () { return window.refuse ? Promise.reject(new DOMException('non', 'NotAllowedError')) : vrai.call(this); }")
        g.goto(f'{B}/#lco'); g.wait_for_selector('.g-anim'); g.evaluate("document.querySelector('.g-anim').scrollIntoView({ block: 'center', behavior: 'instant' })"); g.wait_for_timeout(2000)
        R = [('lecture refusée : le bouton propose « Lecture »', g.evaluate(ETAT)['btn'] == 'Lecture')]; g.evaluate('window.refuse = false'); g.locator('.g-anim .g-play').first.click(); g.wait_for_timeout(700); e = g.evaluate(ETAT)
        R.append(('puis une seule touche la lance', e['lue'] and e['btn'] == 'Pause')); b.close()
    return R


if __name__ == '__main__':
    L, S = '01-logo-anime-hd.anim.mp4', '01-logo-anime-hd.anim-s.mp4'
    J = [('#lco', 1440, 900, '', L), ('#lco', 390, 844, '', S), ('#lco', 1440, 900, 'mouvement réduit', L), ('#lco', 390, 844, 'économie de données', S), ('brand/#meoow', 1440, 900, '', '04-saveurs-anime.anim.mp4'), ('brand/#pop-mart-bumi', 390, 844, '', '02-figurines-anime.anim.mp4')]
    with ThreadPoolExecutor(6) as x: F = [x.submit(essai, *a) for a in J] + [x.submit(refus, 0)]; R = [r for f in F for r in f.result()]
    bad = [n for n, v in R if not v]; [print('  à revoir', n) for n in bad]
    print(f'{len(R)} contrôles :', 'OK' if not bad else f'{len(bad)} à revoir'); sys.exit(bool(bad))
