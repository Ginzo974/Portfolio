# Portfolio Quentin Louis

Site statique (HTML, CSS, JS sans framework ni build). En ligne : https://portfolio-quentin-louis.vercel.app
Chaque push sur `main` (dépôt Ginzo974/Portfolio) republie le site sur Vercel en quelques secondes.

Standards à respecter à chaque modification, avec les commandes pour les vérifier : `STANDARDS.md`.

## Travailler sur deux PC

- Toujours `git pull` avant de commencer. Commit local à chaque étape ; **push seulement après l’accord de Quentin, redemandé à chaque fois** : un push met le site en ligne.
- Aperçu local : `python -m http.server 5178` à la racine, puis http://localhost:5178 (et /brand/).

## Structure

- `index.html` : édition principale. `brand/index.html` : édition « UI/UX & Brand Designer », même code avec `<html data-edition="brand" data-root="/">` et des URL absolues.
- `projects.js` : contenu des fiches projet. `window.PROJECT_ORDER.brand` fixe l'ordre de l'édition brand ; un projet marqué `only: 'brand'` n'apparaît que là.
- `en/index.html` et `projects.en.js` : édition anglaise, **générée, ne pas modifier à la main**. Après tout changement de texte dans index.html ou projects.js : compléter `tests/page.en.txt` ou `tests/textes.en.json`, puis `python tests/page_en.py ecrire` et `node tests/projets_en.mjs ecrire`. Textes de l'interface : `tr('français', 'anglais')` dans main.js. Contrôle : `python tests/anglais.py`.
- Veto, Doublure et WEI & GO ont chacun leur design system, indépendant : un chapitre dans la fiche (images `ds-*`) et une documentation, ouverte par le bouton du chapitre (`cta: { href, label }` à côté de `text` dans projects.js).
- Documentations : `proto/<veto|doublure|wei-go>/design-system/`. `proto/doc.js` porte le comportement commun (aperçus, états, code, copie), sans aucun style : chaque page a sa DA. Veto et Doublure affichent les composants avec le vrai `style.css` du prototype ; ceux de WEI & GO sont recréés dans `composants.css` d'après les mesures du site en ligne. Contrôle : `python tests/systemes_doc.py`.
- Valeurs : `proto/<projet>/tokens.json` est la source, `python tests/systemes.py ecrire` génère `tokens.css` et vérifie les contrastes.
- Accueil : 3 cartes, la dernière en pleine largeur (`cover.wide`, `card-wide-*`). Chacune a un mouvement joué une fois (main.js, `cardMoves` ; style.css, `.mv`) : des calques découpés dans l’image de la carte. **Refaire une image de carte = recaler ses découpes et ses couleurs**, puis `python tests/cartes.py`.
- `main.js` lit EDITION et ROOT ; les images sont dans `assets/projects/<id>/`.
- Polices (Anybody à axe wdth, Martian Mono) et Lenis auto-hébergés dans `assets/fonts` et `assets/vendor` : aucune requête externe, à garder ainsi.
- Les liens CSS/JS portent un `?v=AAAAMMJJ` : le changer dans index.html et brand/index.html à chaque modification de style.css, main.js ou projects.js, puis régénérer en/.
- `vercel.json` : protections du navigateur et durée de garde des fichiers. Un fichier appelé avec `?v=` est gardé un an chez le visiteur : toujours changer ce numéro quand le fichier change, prototypes et documentations compris (contrôlé par `tests/entetes.py`). Une image remplacée sous le même nom peut rester ancienne un jour. Aucun script écrit dans une page : la CSP le bloque, le mettre dans un fichier (`assets/depart.js`, `assets/404.js`).
- `tests/` : Playwright Python sur Edge (`channel="msedge"`). `smoke.py` (long, filtre `SMOKE_ONLY`) et `brand_smoke.py`. Exclu du site par `.vercelignore`. Tout lancer : `python tests/tout.py` (`accueil` ou `reste` pour une moitié). Comparer les écrans avant et après : `python tests/visuel.py`. Débordements de 320 à 2300 px : `python tests/ecrans.py`. Vitesse, sans rien d’autre en cours : `python tests/vitesse.py`. Pour une petite retouche, ne lancer que les suites concernées.

## Règles

- Textes en français avec typographie française : espace fine insécable (U+202F) avant « : ; ? ! », insécable entre nombre et unité.
- Pas d'emojis, pas de tirets cadratins, pas de tournures génériques « IA ».
- Accessibilité RGAA/WCAG : axe-core sans violation, mouvement réduit respecté.
- Garder les fins de ligne CRLF de index.html, brand/index.html, en/index.html, 404.html, main.js, style.css, projects.js et projects.en.js lors d'éditions par script (Python avec `newline=''`, jamais `sed -i`).
- Dépôt public : `brouillons/`, `reports/`, `research_notes/` et `mise-a-niveau/` restent sur le PC (`.gitignore`). Ajouter les fichiers un par un, jamais `git add -A`.
- Garde-fou volontaire dans main.js : `navigator.webdriver` bloque les liens mailto pendant les tests. À conserver.
- CV PDF dans `assets/` : après remplacement, mettre à jour la taille affichée (Ko) et l'aperçu `cv-apercu-*`. Si le PDF s'ouvre sur le panneau des pièces jointes, retirer la pièce jointe « Content Credentials » et mettre /PageMode /UseNone.
