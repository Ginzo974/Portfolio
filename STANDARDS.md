# Standards du portfolio

Validés par Quentin le 24 décembre 2026. À respecter à chaque modification ; la colonne « Vérifier » donne la commande.

## Qualité

| | Standard | Vérifier |
|---|---|---|
| Q1 | Tous les tests passent. Un test ne se désactive pas pour faire passer une retouche | `python tests/tout.py` |
| Q2 | Aucun défaut d'affichage de 320 à 2300 px, zones à cliquer d'au moins 24 px | `python tests/ecrans.py` |
| Q3 | Une retouche ne change que ce qu'elle vise : comparer au site en ligne avant de publier | `python tests/visuel.py` |
| Q4 | Aucun code, image ou test inutilisé | relecture |
| Q5 | Accessibilité : aucune erreur axe-core | compris dans `tout.py` |

## Sécurité

| | Standard | Vérifier |
|---|---|---|
| S1 | Aucun mot de passe, clé ou jeton dans le dépôt, qui est public | relecture avant chaque commit |
| S2 | Cinq protections envoyées au navigateur : HSTS, CSP, nosniff, Referrer-Policy, anti-cadre | `python tests/entetes.py`, puis `--en-ligne` après publication |
| S3 | Rien venant de l'adresse de la page ou d'une saisie n'est affiché sans contrôle | relecture |
| S4 | Aucun service extérieur : polices, scripts et images sont dans le dépôt | compris dans `tout.py` |
| S5 | Aucune donnée personnelle hors e-mail et CV | relecture |

## Performance

Téléphone simulé : processeur 4 fois plus lent, 1,6 Mbit/s, 150 ms d'aller-retour. `python tests/vitesse.py`, sans rien d'autre qui tourne.

| | Standard | Départ | Cible |
|---|---|---|---|
| P1 | Accueil, affichage du plus grand élément | 1812 ms | pas plus |
| P2 | Lien direct vers une fiche (`/#veto`), même mesure | 3476 ms | 2500 ms |
| P3 | Saut de page, et blocage de la page | 0, et 136 à 342 ms | 0, et 200 ms au plus |
| P4 | Poids de l'accueil et de la fiche Veto | 581 et 948 Ko | 581 et 800 Ko au plus |
| P5 | Les fichiers qui ne changent pas sont gardés par le navigateur | aucun | polices et fichiers versionnés |

## Ce qui ne bouge pas sans l'accord de Quentin

- Les textes visibles, mot pour mot.
- Le style général, les parcours de Veto et de Doublure.
- La publication : rien ne part sur `main` sans son accord, à chaque fois.
