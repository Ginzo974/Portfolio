"""Lien direct vers une fiche (/#veto) : ce qui attend derrière arrive bien ensuite, même si on ferme tout de suite.
python tests/lien_direct.py"""
import sys
from concurrent.futures import ThreadPoolExecutor
from playwright.sync_api import sync_playwright
from _serveur import start

B = start(); sys.stdout.reconfigure(encoding='utf-8')
CARTES = "[...document.querySelectorAll('.work-list--grid .card-cover img')].map(i => [!!i.getAttribute('src'), !!i.getAttribute('srcset'), !document.querySelector('.work-list--grid [data-src], .work-list--grid [data-srcset]')])"
FERMEE = "[document.querySelector('.case').hidden, document.querySelector('.case').className, location.hash, document.body.classList.contains('no-scroll')]"
# mesures de la page derrière : largeurs verrouillées, taille de l'adresse mail, repère du menu
MESURES = "[document.querySelector('.mail').style.cssText, document.querySelector('.mail').getBoundingClientRect().height | 0, [...document.querySelectorAll('.live a, .links a')].map(a => a.style.width).join()]"


def essai(w, h, fermer):
    R = []; ok = lambda n, v: R.append((f'{w} {fermer} : {n}', bool(v))); tel = w < 700
    with sync_playwright() as p:
        b = p.chromium.launch(channel='msedge'); c = b.new_context(viewport={'width': w, 'height': h}, has_touch=tel, is_mobile=tel); err = []
        g = c.new_page(); g.on('pageerror', lambda e: err.append(str(e))); g.goto(B); g.wait_for_timeout(2600); temoin = g.evaluate(MESURES)
        g = c.new_page(); g.on('pageerror', lambda e: err.append(str(e))); vu = []; g.on('request', lambda r: vu.append(r.url.split('/')[-1]))
        g.goto(B + '/#veto'); g.wait_for_selector('.case.is-open')
        if fermer == 'lecture':
            g.wait_for_timeout(1900)
            ok('texte lisible, entrée finie', g.evaluate("getComputedStyle(document.querySelector('.pitch').parentElement).opacity === '1' && !document.querySelector('.case').classList.contains('is-direct')"))
            ok(f"les cartes et les affiches plus bas attendent {[u for u in vu if 'card-cover' in u or 'choix' in u]}", not any('card-cover' in u or 'choix' in u for u in vu))
            g.evaluate("async () => { const s = document.querySelector('.case-sheet'); for (let y = 0; y < s.scrollHeight; y += 500) { s.scrollTo({ top: y, behavior: 'instant' }); await new Promise(r => setTimeout(r, 40)); } }"); g.wait_for_timeout(500)
            ok('en lisant : toutes les affiches sont là', g.evaluate("[...document.querySelectorAll('.case video')].every(v => v.poster)"))
            ok('en bas de la fiche : les cartes se chargent', all(map(all, g.evaluate(CARTES))))
            g.keyboard.press('Escape')
        elif fermer == 'tout de suite': g.keyboard.press('Escape')
        elif fermer == 'glissement':
            g.wait_for_timeout(700); x, y = g.evaluate("(() => { const r = document.querySelector('.case-idx').getBoundingClientRect(); return [r.x + 5, r.y + 5]; })()")
            g.mouse.move(x, y); g.mouse.down(); [(g.mouse.move(x, y + k * h / 12), g.wait_for_timeout(16)) for k in range(1, 9)]; g.mouse.up()
        g.wait_for_timeout(1300); f = g.evaluate(FERMEE); ok(f'fiche fermée, page libre {f}', f == [True, 'case', '', False])
        ok('images des cartes rétablies', all(map(all, g.evaluate(CARTES))))
        m = g.evaluate(MESURES); ok(f'page derrière mesurée comme à une ouverture normale {m} {temoin}', m == temoin)
        ok('horloges à l’heure', g.evaluate("[...document.querySelectorAll('[data-clock]')].every(c => /^\\d\\d:\\d\\d$/.test(c.textContent))"))
        g.evaluate("document.querySelector('.work-row').click()"); g.wait_for_timeout(1300); ok('une fiche se rouvre normalement', g.evaluate("document.querySelector('.case').className === 'case is-open'"))
        ok(f'aucune erreur {err}', not err); b.close()
    return R


if __name__ == '__main__':
    J = [(1440, 900, 'lecture'), (1440, 900, 'tout de suite'), (1440, 900, 'glissement'), (390, 844, 'lecture'), (390, 844, 'tout de suite')]
    with ThreadPoolExecutor(5) as x: R = [r for l in x.map(lambda a: essai(*a), J) for r in l]
    bad = [n for n, v in R if not v]; [print('  à revoir', n) for n in bad]
    print(f'{len(R)} contrôles :', 'OK' if not bad else f'{len(bad)} à revoir'); sys.exit(bool(bad))
