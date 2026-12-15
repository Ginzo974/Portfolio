# Portfolio Quentin Louis

Site statique (HTML, CSS, JS sans framework ni build). En ligne : https://portfolio-quentin-louis.vercel.app
Chaque push sur `main` (dépôt Ginzo974/Portfolio) republie le site sur Vercel en quelques secondes.

## Travailler sur deux PC

- Toujours `git pull` avant de commencer, commit + push en fin de session.
- Aperçu local : `python -m http.server 5178` à la racine, puis http://localhost:5178 (et /brand/).

## Structure

- `index.html` : édition principale. `brand/index.html` : édition « UI/UX & Brand Designer », même code avec `<html data-edition="brand" data-root="/">` et des URL absolues.
- `projects.js` : contenu des fiches projet. `window.PROJECT_ORDER.brand` fixe l'ordre de l'édition brand ; un projet marqué `only: 'brand'` n'apparaît que là.
- `main.js` lit EDITION et ROOT ; les images sont dans `assets/projects/<id>/`.
- Polices (Anybody à axe wdth, Martian Mono) et Lenis auto-hébergés dans `assets/fonts` et `assets/vendor` : aucune requête externe, à garder ainsi.
- Les liens CSS/JS portent un `?v=AAAAMMJJ` : le changer dans les deux HTML à chaque modification de style.css, main.js ou projects.js.
- `tests/` : Playwright Python sur Edge (`channel="msedge"`). `smoke.py` (long, filtre `SMOKE_ONLY`) et `brand_smoke.py`. Exclu du site par `.vercelignore`. Pour une petite retouche, ne pas relancer toute la suite.

## Règles

- Textes en français avec typographie française : espace fine insécable (U+202F) avant « : ; ? ! », insécable entre nombre et unité.
- Pas d'emojis, pas de tirets cadratins, pas de tournures génériques « IA ».
- Accessibilité RGAA/WCAG : axe-core sans violation, mouvement réduit respecté.
- Garder les fins de ligne CRLF de index.html, main.js et projects.js lors d'éditions par script.
- Garde-fou volontaire dans main.js : `navigator.webdriver` bloque les liens mailto pendant les tests. À conserver.
- CV PDF dans `assets/` : après remplacement, mettre à jour la taille affichée (Ko) et l'aperçu `cv-apercu-*`. Si le PDF s'ouvre sur le panneau des pièces jointes, retirer la pièce jointe « Content Credentials » et mettre /PageMode /UseNone.
