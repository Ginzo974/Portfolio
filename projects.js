(() => {
/* Données des projets, dans l’ordre de la liste. Les images sont dans
   assets/projects/<id>/ en WebP, une largeur par fichier : « <nom>-<largeur>.webp ».
   Couverture (aperçu, vignettes, projet suivant) : cover-200/400/800, en 4:5.
   Galerie : groupes { layout, head?, caption?, items } ; layout vaut full, pair,
   inset, aside, browser, browser-pair ou phones (main.js, gallery()). Une image
   animée (anim) a son image fixe (poster) : c’est elle qu’on voit d’abord, et
   la seule en mouvement réduit.
   À tenir à jour avec index.html, section Travaux : le titre (« Six projets »),
   la note et la liste de secours du noscript ; de même pour
   brand/index.html (« Neuf projets »). only : projet réservé à une édition. */
  // image : nom de fichier sans largeur, dimensions de la plus grande, largeurs disponibles, alternative
  const im = (src, w, h, widths, alt, more) => Object.assign({ src, w, h, widths, alt }, more);
  const D = [800, 1600], M = [390, 780];

window.PROJECTS = [
  {
    id: 'wei',
    summary: 'Refaire le site des voyages étudiants WEI & GO, de la direction graphique à la demande de devis.',
    title: 'WEI & GO',
    tag: 'Live',
    kind: 'Refonte de site',
    role: 'Product design · Intégration',
    year: '2026',
    tools: 'Lovable, Claude Code, React, WordPress',
    link: 'https://wei-go.fr',
    linkLabel: 'Voir wei-go.fr',
    cover: { w: 800, tint: '#272f22', card: true },
    hero: { type: 'browser', ...im('hd-accueil', 2880, 1602, [1440, 2880], "Page d’accueil du site WEI & GO sur ordinateur : titre « Ton WEI, inoubliable. » sur une photo d’étudiants en rouge qui font la fête, boutons « Demander un devis » et « Voir nos séjours », bandeau de destinations."),
      phone: im('hd-accueil-mobile-full', 1170, 2532, [780, 1170], "Accueil du site WEI & GO sur mobile : titre « Ton WEI, inoubliable » en blanc et vert, bouton vert « Demander un devis » et bouton « Voir nos séjours ».", { full: true }) },
    pitch: "En bref : l’ancien site de WEI & GO, la marque de voyages étudiants du groupe LEZGO, avait vieilli : quatre polices dont deux manuscrites, un vert fluo, et une demande de devis rangée dans la page Contact, entre la présentation de l’équipe et les mentions légales. J’ai refait tout le site, de la direction graphique au parcours, pour qu’un BDE demande son devis depuis l’accueil, en sachant ce qui est inclus et ce qui se passe ensuite. Prototypé dans Lovable, intégré avec Claude Code, le site est en ligne.",
    facts: [['Client', 'Groupe LEZGO'], ['Rôle', 'Product design, prototypage, intégration'], ['Outils', 'Lovable, Claude Code, React, WordPress'], ['Contexte', 'Alternance']],
    cols: [
      [
            "Le problème",
            "Le bouton « Demande de devis » menait à la page Contact. Le formulaire y côtoyait la présentation de l’équipe et les mentions légales, sans dire quoi préparer ni ce qui se passait après l’envoi. Sur l’accueil, un carrousel faisait défiler six messages, et les offres tenaient en cinq tuiles titrées."
      ],
      [
            "Pour qui",
            "Les membres d’un BDE qui organisent le week-end d’intégration de leur école. Ils comparent plusieurs agences, souvent depuis leur téléphone, et rendent des comptes à leur bureau : il leur faut un prix, et la certitude que tout est prévu."
      ],
      [
            "Mon rôle et les contraintes",
            "Seul au design, de la direction graphique à la mise en ligne. Le site devait rester dans le WordPress du groupe, avec son back-office, pour que l’équipe garde la main sur les contenus. Je l’ai intégré via un thème enfant."
      ],
      [
            "Ma méthode : prototyper dans le code",
            "Pas de maquette Figma sur ce projet. J’ai prototypé directement dans Lovable, pour juger le parcours dans un vrai navigateur et sur téléphone, et comparer plusieurs versions d’une section en quelques minutes. Une fois la direction validée, j’ai repris le code avec Claude Code (modèle Opus) pour l’intégrer au WordPress."
      ],
      [
            "Le résultat",
            "La refonte a été validée par l’équipe et mise en ligne sur wei-go.fr : accueil, séjours, animations, devis, contact et blog. Pour en mesurer l’effet, je suivrais deux chiffres : la part des visites qui aboutissent à une demande de devis, et le taux d’abandon du formulaire."
      ],
      [
            "Ce que je referais autrement",
            "Prototyper dans le code m’a fait gagner du temps, mais je n’ai pas testé le formulaire avec des BDE avant la mise en ligne. Aujourd’hui, je ferais cinq sessions courtes sur téléphone, pour vérifier que chaque champ se remplit sans hésitation."
      ]
],
    gallery: [
      { head: 'Avant, après' },
      { layout: 'browser-pair', caption: 'L’accueil, avant puis après : six messages en carrousel, remplacés par une promesse et deux actions', items: [
        im('hd-avant-desktop', 2400, 1335, [800, 1600, 2400], "Ancien accueil de WEI and GO, capturé sur la Wayback Machine : menu sur fond gris clair, slogan en écriture manuscrite, photo d’un étudiant au mégaphone et titre « Week-End De Désintégration » en lettres manuscrites, avec un petit bouton « Demande de devis »."),
        im('hd-accueil', 2880, 1602, [1440, 2880], "Nouvel accueil : titre « Ton WEI, inoubliable. » sur une photo d’étudiants qui font la fête, boutons « Demander un devis » et « Voir nos séjours ».")] },
      { layout: 'phones', caption: 'Sur téléphone, avant puis après', items: [
        im('hd-avant-mobile', 1170, 2532, [780, 1170], "Ancien accueil sur mobile : logo, slogan manuscrit sur deux lignes et fil d’Ariane, puis une photo de piste de ski avec le bouton « Demande de devis ».", { sb: '#f2f2f2' }),
        im('hd-accueil-mobile-full', 1170, 2532, [780, 1170], "Nouvel accueil sur mobile : titre « Ton WEI, inoubliable » en blanc et vert, bouton vert « Demander un devis » et bouton « Voir nos séjours ».", { full: true })] },
      { head: 'Quatre décisions' },
      { layout: 'aside', caption: '1. Une identité qui parle à des étudiants', text: "L’ancien site mélangeait quatre polices, dont deux manuscrites, sur un vert fluo. J’ai gardé une seule famille, Plus Jakarta Sans, du medium à l’extra-gras : le titre passe de 16 à 112 pixels et porte la promesse. Nouvelles couleurs : un vert forêt et un crème pour l’ambiance, un jaune réservé au devis. Des animations donnent du rythme à la page, et l’accueil passe de seize à huit sections.", items: [
        im('hd-direction', 1500, 1260, [800, 1500], "Haut du nouvel accueil en gros plan : logo WAG, étiquette « Spécialiste voyages étudiants depuis 2016 », titre « Ton WEI, inoubliable. » en très grandes lettres blanches et vertes, bouton jaune « Demander un devis » et bouton « Voir nos séjours ».")] },
      { layout: 'aside', caption: '2. Le devis devient une destination', text: "Il a sa propre section, accessible depuis l’accueil, au lieu de se perdre dans la page Contact. Le formulaire demande ce dont l’équipe a besoin pour chiffrer : école, type de séjour, ville de départ, nombre de participants, dates et budget. C’est plus de champs qu’avant, mais chacun évite un aller-retour par e-mail.", items: [
        im('hd-devis-desktop', 2400, 2192, [800, 1600, 2400], "Section « Devis gratuit. » : formulaire blanc sur fond vert avec les champs nom, téléphone, e-mail, école, type de séjour, ville de départ, nombre de participants, dates et budget, et un bouton « Soumettre ».")] },
      { layout: 'aside', caption: '3. Dire ce qui est inclus avant qu’on le demande', text: "L’ancienne formule tenait en six paragraphes. Je l’ai ramenée à six blocs, hébergement, restauration, transport, animations, organisation et sécurité, lisibles d’un coup d’œil. Un BDE peut rassurer son bureau sans appeler l’agence.", items: [
        im('hd-inclus-desktop', 2400, 1325, [800, 1600, 2400], "Section « Tout est inclus. » sur fond vert foncé : six blocs avec icônes pour l’hébergement, la restauration, le transport, les animations, l’organisation et la sécurité.")] },
      { layout: 'aside', caption: '4. Annoncer la suite', text: "« C’est simple. » présente le parcours en quatre étapes, de la demande au départ, avec les délais annoncés par la marque. Le tutoiement remplace le vouvoiement : on parle à des étudiants.", items: [
        im('hd-etapes-desktop', 2400, 1092, [800, 1600, 2400], "Section « C’est simple. » sur fond beige : quatre étapes numérotées avec icônes, de « Tu remplis le devis » à « Tu profites », avec leurs délais.")] },
      { head: 'Les écrans' },
      { layout: 'browser', caption: 'Les séjours, présentés par format', items: [
        im('hd-sejours-desktop', 2400, 2683, [800, 1600, 2400], "Section « Construis le séjour qui te ressemble » : grande carte verte présentant le format WEI / WED avec une photo de piscine, puis trois cartes photo Animations, Séjour Ski et City Trip.")] },
      { layout: 'phones', caption: 'Les séjours et les étapes, sur téléphone', items: [
        im('hd-sejours-mobile', 1170, 2532, [780, 1170], "Début de la section des séjours sur mobile : titre « Construis le séjour qui te ressemble », texte d’introduction et carte « Le classique » avec une photo de piscine.", { sb: '#ffffff' }),
        im('hd-etapes-mobile', 1170, 2532, [780, 1170], "Section « C’est simple. » sur mobile : les quatre étapes empilées verticalement avec leurs icônes vertes.", { sb: '#f5f2ec' })] }
    ]
  },
  {
    id: 'quasar',
    summary: 'Faire d’une leçon d’astronomie un jeu de progression, pour des adolescents.',
    title: 'QUASAR',
    kind: 'Application éducative',
    role: 'Product design · UI',
    year: '2025',
    tools: 'Figma, Illustrator, Photoshop',
    link: 'https://www.behance.net/gallery/227402211/QUASAR-Application-ducative',
    linkLabel: 'Voir sur Behance',
    cover: { source: 'behance', w: 800, tint: '#241d47' },
    hero: { type: 'image', ...im('04-accueil', 1920, 1450, [800, 1600, 1920], "Trois écrans de QUASAR : la progression sur la Terre puis Mars, les niveaux verrouillés et la navigation de l’application.") },
    pitch: "En bref : une application pour faire découvrir le système solaire aux adolescents, sur un brief d’école pour Acadomia. Le défi : qu’apprendre ressemble à jouer. J’ai conçu une progression planète par planète, trois mécaniques de mini-jeux avec leurs états de réussite et d’échec, puis repris mes propres écrans après relecture.",
    facts: [['Contexte', 'Projet d’école, brief fictif'], ['Marque', 'Acadomia'], ['Cible', 'Adolescents'], ['Livrables', 'Logo, écrans mobiles, mini-jeux'], ['Outils', 'Figma, Illustrator, Photoshop']],
    cols: [
      [
            "Le brief et le problème",
            "Un projet d’école sur un brief fictif pour Acadomia : concevoir une application éducative sur le sujet de notre choix. J’ai choisi le système solaire, pour des adolescents. Le risque : un contenu scolaire vécu comme une corvée, qu’on lâche dès qu’on ne voit plus où l’on va."
      ],
      [
            "Mon rôle",
            "Seul sur le projet, de l’identité aux écrans, dans Figma, Illustrator et Photoshop. Les illustrations des planètes viennent d’une bibliothèque (Rizalmotret, The Noun Project), adaptées à l’univers."
      ],
      [
            "La décision structurante",
            "Une carte de progression plutôt qu’un sommaire de chapitres. Chaque planète devient un monde, avec ses niveaux à débloquer. Les cadenas montrent ce qui reste à faire, les étoiles ce qui est acquis : on sait toujours où l’on en est. La cible connaît déjà ce modèle par les jeux mobiles."
      ],
      [
            "Trois gestes, une même boucle",
            "Répondre à un quiz, placer les lunes de Mars sur leur orbite, trier les planètes rocheuses et gazeuses. Chaque mini-jeu change de geste pour garder l’attention, mais suit la même boucle : une consigne courte, une action, puis un écran de réussite ou d’échec avec une seule suite, Suivant ou Recommencer."
      ],
      [
            "Ce que je referais autrement",
            "Je n’ai pas testé l’application avec des adolescents. Ce serait la première étape : observer si la carte suffit à comprendre où aller, sans explication. Je prototyperais aussi le glisser-déposer dans Figma, pour régler la taille des cibles au doigt."
      ]
],
    gallery: [
      { head: 'Les écrans' },
      { layout: 'inset', caption: 'L’écran de chargement', items: [
        im('02-chargement', 1920, 2345, [800, 1600, 1920], "Écran de chargement de l’application Quasar sur deux maquettes d’iPhone, avec le mot « Loading... » en très grand.")] },
      { layout: 'inset', caption: 'Le menu principal et sa barre de navigation', items: [
        im('03-menu', 1920, 1410, [800, 1600, 1920], "Écran « Menu » : la Terre au centre de l’écran et la barre de navigation annotée Accueil, Progression, Cours academia et Paramètre.")] },
      { layout: 'inset', caption: 'L’identité de QUASAR', items: [
        im('hero', 1920, 1250, [800, 1600, 1920], "Logo QUASAR, une orbite blanche traversée par une étoile, sur un fond spatial violet.")] },
      { layout: 'inset', caption: 'La carte des niveaux à débloquer', items: [
        im('05-maps', 1920, 1830, [800, 1600, 1920], "Deux écrans « Maps » : un chemin illustré au milieu d’une forêt relie les niveaux, dont « Quizz cosmique » et « Astéroïde ».")] },
      { head: 'Les mini-jeux' },
      { layout: 'aside', caption: 'Le quiz, puis le niveau terminé', text: "L’écran de réussite n’existait pas dans ma première version. En relisant mes écrans à froid, j’ai noté cinq corrections : placer les étoiles sous les niveaux, créer cet écran, foncer une icône trop claire, revoir la typographie et remplacer les images pixellisées. Un niveau doit se terminer sur une récompense visible, pas sur un retour silencieux à la carte.", items: [
        im('06-niveaux-quiz', 1920, 1470, [800, 1600, 1920], "Écrans de niveau « Niveaux » : question sur la plus grosse planète du système solaire avec quatre réponses illustrées, et écran de niveau terminé avec trois étoiles.")] },
      { layout: 'inset', caption: 'Placer les lunes de Mars sur leur orbite', items: [
        im('07-niveaux-lunes', 1920, 1050, [800, 1600, 1920], "Mini-jeu où il faut placer les lunes de Mars, Phobos et Deimos, sur leurs orbites, en quatre états successifs.")] },
      { layout: 'inset', caption: 'Trier les planètes, rocheuses ou gazeuses', items: [
        im('08-niveaux-tri', 1920, 1180, [800, 1600, 1920], "Mini-jeu « Glisser les planètes dans le bon tuyau selon leur nature » : Neptune, Mercure, Saturne et Pluton à ranger dans deux tubes, planète rocheuse ou gazeuse, puis les écrans Suivant et Recommencer.")] }
    ]
  },
  {
    id: 'one-piece',
    summary: 'Une campagne digitale et un parcours de mini-jeux dans l’univers de One Piece.',
    title: 'ONE PIECE S2',
    subtitle: '<span lang="en">The Grand Line Challenge</span>',
    kind: 'Campagne digitale',
    role: 'DA · UI/UX · Campagne',
    year: '2026',
    tools: 'Figma, Photoshop, IA générative (Runway, Veo)',
    link: 'https://www.behance.net/gallery/242417537/DIGITAL-CAMPAIGN-ONE-PIECE-S2',
    linkLabel: 'Voir sur Behance',
    cover: { source: 'behance', w: 800, tint: '#7b807e' },
    hero: { type: 'image', ...im('01-key-visual', 1920, 1080, [800, 1600, 1920], "Affiche One Piece : Luffy seul au milieu d’un paysage de montagnes enneigées et de tours de glace, texte « Vous entrez à présent dans le pays sans nom », logo One Piece et mention « Seulement sur Netflix, le 10 mars ».") },
    pitch: "<span lang=\"en\">The Grand Line Challenge</span>, une campagne digitale imaginée pour la sortie de la saison 2 de la série One Piece en <span lang=\"en\">live action</span>. Trois activations qui s’enchaînent, de la rue jusqu’au téléphone. C’est un exercice de mastère, pas une vraie campagne Netflix.",
    facts: [['Contexte', 'Projet de mastère (M2)'], ['Livrables', 'Vidéo, affiches DOOH, application'], ['Rôle', 'DA, affiches, UI de l’application'], ['Outils', 'Figma, Photoshop, IA générative (Runway, Veo)']],
    cols: [
      ['Le point de départ', "Un projet de deuxième année de mastère : imaginer une campagne pour la saison 2. Mon idée, c’était que chaque activation prolonge la précédente, pour faire entrer le public dans l’univers petit à petit."],
      ['Ce que j’ai fait', "D’abord une vidéo FOOH, « En route pour l’île de Drum », pensée pour des lieux très fréquentés, que j’ai produite avec Runway et Veo. Ensuite des affiches DOOH : chaque pays a son capitaine, incarné par un influenceur, et le passant détecté voit son avatar rejoindre l’équipage. Enfin, un QR code mène à un <span lang=\"en\">advergame</span> mobile."],
      ['Les écrans', "Dans l’application, chaque joueur fait avancer l’équipage de son pays sur la carte de Grand Line jusqu’à Drum Island, grâce à des mini-jeux courts : un QCM, une chasse aux coordonnées sur une carte au trésor. J’ai dessiné tout le parcours dans Figma et Photoshop, de l’accueil à l’écran de fin, avec le classement des pays toujours visible."],
      ['Ce que j’en retiens', "C’est un projet qui m’a fait progresser en UI/UX. Et il m’a confirmé qu’une activation ne vaut pas grand-chose seule : c’est l’enchaînement qui tient la campagne."]
    ],
    gallery: [
      { layout: 'full', caption: 'La bannière de la campagne', items: [
        im('02-titre-campagne', 1920, 1175, [800, 1600, 1920], "Bannière de la campagne : logo One Piece au-dessus de la mer, sous-titre « The Grand Line Challenge » et étiquette « Saison 2 ».")] },
      { head: 'Les affiches' },
      { layout: 'full', caption: 'L’affiche dans le métro : « Rejoins l’équipage »', items: [
        im('03-dooh-affiche-metro', 2400, 1601, [800, 1600, 2400], "Affiche numérique dans une station de métro : un personnage en tenue de Luffy devant le Vogue Merry et la tour Eiffel, titre « Rejoins l’équipage », rame de métro floue à droite.")] },
      { layout: 'pair', caption: 'Le passant est scanné, puis son avatar rejoint l’équipage de France', items: [
        im('04-dooh-scan', 2400, 1601, [800, 1600, 2400], "Un passant se tient devant l’écran du métro, qui affiche une silhouette humaine en hologramme bleu et le texte « Scanning en cours »."),
        im('05-dooh-equipage', 2400, 1601, [800, 1600, 2400], "Le même passant devant l’écran, qui montre maintenant un personnage en tenue de Zoro, le titre « Bienvenue à bord de l’équipage de France » et un QR code « Scan pour jouer ».")] },
      { head: 'Le jeu' },
      { layout: 'inset', caption: 'La carte de Grand Line avec le classement des pays, puis le mini-jeu QCM', items: [
        im('07-advergame-accueil-qcm', 1920, 1620, [800, 1600, 1920], "Écrans du jeu : carte de Grand Line avec le classement des pays, puis deux questions du mini-jeu QCM sur l’univers One Piece.")] },
      { layout: 'inset', caption: 'Le mini-jeu du trésor, puis la mission réussie', items: [
        im('08-advergame-tresor-reussi', 1920, 1640, [800, 1600, 1920], "Écrans du mini-jeu trésor, avec une carte au trésor et trois coordonnées à choisir, puis écrans « Mission réussie ! +0,2 % d’avancement pour votre navire ».")] },
      { layout: 'inset', caption: 'L’écran de fin : Drum Island est atteinte', items: [
        im('09-advergame-fin', 1920, 882, [800, 1600, 1920], "Écran de fin du jeu : le Vogue Merry et Chopper dans un décor enneigé, message « Drum Island atteinte ! L’équipage de France est arrivé à destination et engage Chopper ».")] }
    ]
  },
  {
    id: 'lezgo',
    summary: 'Présenter un groupe de voyages et intégrer son site vitrine en une semaine.',
    title: 'LEZGO',
    tag: 'Live',
    kind: 'Site vitrine et logo',
    role: 'Logo · UI · Intégration',
    year: '2025',
    tools: 'Illustrator, WordPress, Divi',
    link: 'https://lez-go.fr',
    linkLabel: 'Voir lez-go.fr',
    cover: { w: 780, tint: '#9a928e', card: true },
    hero: { type: 'browser', ...im('hd-accueil', 2880, 1602, [1440, 2880], "Page d’accueil du site LEZGO sur ordinateur : titre « Voyagez en groupe autrement... » sur une photo de groupe au bord d’une piscine, bouton orange « Contactez-nous » au-dessus de la photo de piscine."),
      phone: im('hd-accueil-mobile', 1170, 2532, [780, 1170], "Accueil du site LEZGO sur mobile : titre « Voyagez en groupe autrement... », bouton orange « Contactez-nous » et phrases clés sur la photo de groupe.", { sb: '#f0ece4' }) },
    pitch: "Le logo et le site vitrine de LEZGO, le groupe qui chapeaute plusieurs marques de voyages, dont WEI & GO et Ze Trip. J’ai commencé par le logo, puis il a fallu lui donner un endroit où vivre : le site.",
    facts: [['Client', 'Groupe LEZGO'], ['Rôle', 'Logo, maquette, intégration'], ['Délai', 'Une semaine pour le site'], ['Contexte', 'Alternance']],
    cols: [
      [
            "Le besoin et le contexte",
            "LEZGO réunit plusieurs marques de voyages, dont WEI & GO et Ze Trip. La mission associe la modernisation du logo et la création du site vitrine du groupe. Le nouveau logo devait rester proche de l’identité existante."
      ],
      [
            "Mon rôle et le délai",
            "J’ai travaillé sur le logo, la maquette et l’intégration. Le site a été réalisé en une semaine, avec un template WordPress pour tenir le délai. L’identité a précédé la réalisation du site."
      ],
      [
            "La traduction dans l’interface",
            "L’accueil présente la promesse du groupe et un bouton de contact. Le savoir-faire, les partenaires, les chiffres du groupe et ses engagements structurent la suite de la page. Les captures montrent les déclinaisons sur ordinateur et téléphone."
      ],
      [
            "Le résultat et les améliorations identifiées",
            "Le site vitrine est en ligne. Quelques mois après sa réalisation, j’ai audité mon propre travail : je rendrais la page plus légère et donnerais davantage de place à l’orange de la marque. Ce recul fait partie du projet, au même titre que les écrans livrés."
      ]
],
    gallery: [
      { layout: 'browser', caption: 'Le savoir-faire du groupe', items: [
        im('hd-savoir-faire-desktop', 2400, 1467, [800, 1600, 2400], "Section « Notre savoir-faire » : photos arrondies de séjours et d’équipe, alternées avec trois textes courts sur la conception des séjours, la synergie entre les marques et l’humain.")] },
      { layout: 'browser', caption: 'Les chiffres du groupe', items: [
        im('hd-chiffres-desktop', 2400, 892, [800, 1600, 2400], "Bandeau dégradé bleu nuit vers orange avec les chiffres clés de LEZGO : 60 000 participants, 200 collaborateurs réceptifs, 420 séjours organisés et 10 années d’expérience.")] },
      { layout: 'browser', caption: 'Ses engagements', items: [
        im('hd-engagements-desktop', 2400, 1563, [800, 1600, 2400], "Section « Nos engagements » sur une photo assombrie : texte d’introduction, bouton « Contactez-nous » et quatre cartes Esprit d’équipe, Simplicité, Confiance et L’humain.")] },
      { layout: 'phones', caption: 'Sur téléphone', items: [
        im('hd-accueil-mobile', 1170, 2532, [780, 1170], "Accueil du site LEZGO sur mobile : titre « Voyagez en groupe autrement... », bouton orange « Contactez-nous » et phrases clés sur la photo de groupe.", { sb: '#f0ece4' }),
        im('hd-chiffres-mobile', 1170, 2532, [780, 1170], "Les quatre chiffres clés de LEZGO empilés sur mobile, dans des cartes translucides sur un fond dégradé bleu et orange.", { sb: '#f0ece4' }),
        im('hd-engagements-mobile', 1170, 2532, [780, 1170], "Section « Nos engagements » sur mobile : texte d’introduction, bouton orange et première carte « Esprit d’équipe ».", { sb: '#003c46' })] }
    ]
  },
  {
    id: 'livre-blanc',
    summary: 'Un livre blanc interactif sur le rôle des identités visuelles dans l’esport.',
    title: 'Du logo à la scène',
    tag: 'Live',
    kind: 'Livre blanc en ligne',
    role: 'Écriture · Design · Dev',
    year: '2026',
    tools: 'Next.js, Motion, Lenis, Vercel',
    link: 'https://du-logo-a-la-scene.vercel.app',
    linkLabel: 'Lire le livre blanc',
    cover: { w: 780, tint: '#1b1111', card: true },
    hero: { type: 'browser', ...im('hero', 2200, 1375, [800, 1400, 2200], "Ouverture du site « Du logo à la scène » sur ordinateur : titre en blanc et rouge sur fond noir, sous-titre sur les six cas d’étude, sommaire des chapitres à gauche."),
      phone: im('07-ouverture-mobile', 780, 1688, M, "Ouverture du site « Du logo à la scène » sur mobile : titre blanc et rouge centré, sous-titre et bouton de sommaire en bas.", { sb: '#0a0a0a' }) },
    pitch: "Un livre blanc pour décrypter et concevoir l’identité visuelle d’une équipe esport : six cas d’étude, une méthode en sept étapes, et une équipe inventée de zéro pour l’appliquer. Je l’ai écrit, mis en page et développé moi-même, sous forme de site qui se lit au scroll.",
    facts: [['Format', 'Site en <span lang="en">scrollytelling</span>'], ['Contenu', '6 cas d’étude, méthode en 7 étapes'], ['Lecture', '25 minutes, accès libre'], ['Rôle', 'Écriture, design, développement']],
    cols: [
      ['Le point de départ', "En mai 2025, pour la LCO, j’ai cherché des références sur l’identité des équipes esport. Je suis tombé sans arrêt sur les mêmes logos : loup en flammes, crâne au casque de gamer, aigle à éclairs. Et presque rien de sérieux en français. J’ai fini par écrire le livre que j’aurais voulu avoir."],
      ['Ce que j’ai fait', "J’ai analysé six équipes que je suis depuis des années : Karmine Corp, T1, G2 Esports, Fnatic, NAVI et Team Vitality. J’en ai tiré une méthode en sept étapes, du brief à la maintenance de l’identité, puis je l’ai testée sur HUNTERS, une équipe fictive : un H taillé comme des griffures, avec deux yeux de chasseur cachés dans la fente centrale, décliné sur le maillot et le <span lang=\"en\">merch</span>."],
      ['Les choix de design', "Je n’ai pas voulu d’un PDF. Le livre parle de marques qui n’existent que sur écran, alors il en est une : un site en <span lang=\"en\">scrollytelling</span>, six chapitres, un sommaire toujours accessible et environ 25 minutes de lecture. Et un site se mesure, là où un PDF téléchargé ne dit jamais s’il a été lu."],
      ['Ce que j’en retiens', "Les meilleures identités esport sont souvent celles qui ont fait des choix simples et les ont gardés dans le temps. Côté diffusion, je commencerais à partager pendant l’écriture, et pas après : j’aurais eu des retours pendant que je construisais."]
    ],
    gallery: [
      { layout: 'browser-pair', caption: 'Deux analyses : le logo de T1, puis la double palette de Karmine Corp', items: [
        im('02-logo-t1-desktop', 1600, 1000, D, "Chapitre sur le logo, approche « L’héritage codé (T1) » : le logo rouge de T1 présenté dans un cadre sombre avec une légende, suivi du texte d’analyse."),
        im('03-couleur-kc-desktop', 1600, 1000, D, "Chapitre sur la couleur : citation sur le rebrand, texte sur Fnatic, puis la double palette 2026 de Karmine Corp en quatre nuances : rouge, bleu, blanc cassé et noir.")] },
      { head: 'HUNTERS' },
      { layout: 'browser', caption: 'L’ouverture du chapitre HUNTERS, l’équipe inventée pour appliquer la méthode', items: [
        im('04-hunters-ouverture-desktop', 1600, 1000, D, "Ouverture du chapitre 6 : « HUNTERS, que la chasse commence. » en rouge et blanc sur fond noir, puis le titre HUNTERS et son introduction.")] },
      { layout: 'browser-pair', caption: 'La planche d’identité, puis le maillot', items: [
        im('05-hunters-brand-board-desktop', 1600, 1000, D, "Planche d’identité HUNTERS sur fond clair : construction géométrique du logo en forme de griffe, anatomie du logo en quatre étapes et palette Blood et Ink."),
        im('06-hunters-maillot-desktop', 1600, 1000, D, "Étape « écosystème 360 » de HUNTERS : le maillot noir et rouge présenté seul, puis porté en tenue de ville.")] },
      { layout: 'phones', caption: 'Sur téléphone', items: [
        im('07-ouverture-mobile', 780, 1688, M, "Ouverture du site « Du logo à la scène » sur mobile : titre blanc et rouge centré, sous-titre et bouton de sommaire en bas.", { sb: '#0a0a0a' }),
        im('08-hunters-mobile', 780, 1688, M, "Ouverture du chapitre HUNTERS sur mobile : logo griffe rouge et texte « Que la chasse commence ».", { sb: '#0a0a0a' }),
        im('09-hunters-maillot-mobile', 780, 1688, M, "Maillot HUNTERS présenté sur mobile, avec sa légende, au-dessus d’une photo du maillot porté.", { sb: '#0d0909' })] }
    ]
  },
  {
    id: 'lco',
    summary: 'Une identité pour une compétition esport inspirée de l’océan Indien.',
    title: 'LCO',
    kind: 'Identité visuelle esport',
    role: 'DA · Identité · Motion',
    year: '2025',
    tools: 'Illustrator, Photoshop, After Effects, IA générative (Midjourney, Runway)',
    link: 'https://www.behance.net/gallery/226161957/LCO-League-of-Legends-Championship-Overseas',
    linkLabel: 'Voir sur Behance',
    cover: { source: 'behance', w: 800, tint: '#257181' },
    hero: { type: 'image', ...im('01-logo-anime-hd-poster', 1920, 1080, [800, 1440, 1920], "Animation du logo LCO, un soleil stylisé à rayons, et du nom « League of Legends Championship Overseas » sur un fond de vagues sous-marines bleues en mouvement.", { anim: '01-logo-anime-hd.anim.webp', label: 'le logo animé' }) },
    pitch: "L’identité visuelle d’une compétition de League of Legends imaginée pour les outre-mer, de La Réunion à la Martinique. Un projet de cours de trois semaines, et mon premier projet autour de l’esport.",
    facts: [['Contexte', 'Projet de cours, 3 semaines'], ['Date', 'Mai 2025'], ['Livrables', 'Logo, affiche, trophée, skins, scène'], ['Outils', 'Illustrator, Photoshop, After Effects, IA générative (Midjourney, Runway)']],
    cols: [
      ['Le point de départ', "Le brief : créer toute l’identité d’une compétition. J’ai imaginé la LCO, une ligue pour les territoires ultramarins, de La Réunion à la Guadeloupe en passant par Mayotte et la Martinique. Comme je viens de La Réunion, forcément, ça me parlait."],
      ['Ce que j’ai fait', "Je ne me suis pas arrêté au logo, un soleil aux rayons taillés : il y a aussi l’affiche « <span lang=\"en\">Make Them Shine</span> », le trophée, que j’ai animé, une <span lang=\"en\">skinline</span> pour Varus, Ekko et Nami, l’écran de connexion du client du jeu et la scène de la finale."],
      ['Les choix de design', "Le thème aquatique porte tout le projet, parce qu’il dit bien les îles : des bleus d’océan, un soleil, une typographie condensée et une signature, « <span lang=\"en\">The ocean is our glory.</span> »"],
      ['Ce que j’en retiens', "En cherchant des références, je n’ai presque rien trouvé de sérieux en français sur l’identité des équipes esport. C’est de là qu’est né mon livre blanc, un an plus tard."]
    ],
    gallery: [
      { layout: 'full', caption: 'L’affiche « <span lang="en">Make Them Shine</span> »', items: [
        im('02-affiches', 2400, 1697, [800, 1600, 2400], "Trois affiches identiques collées sur un mur de carrelage, avec le slogan « Make Them Shine » en lettres cursives sur un visuel de vague, la date du 15/05/2025 et le logo LCO 25. Une passante floue marche devant.")] },
      { head: 'La scène' },
      { layout: 'pair', caption: 'Le logo sur les écrans de la salle', items: [
        im('03-mur-led', 2400, 1601, [800, 1600, 2400], "Mur LED dans une salle sombre affichant le logo LCO et le nom complet de la ligue, avec des silhouettes de personnes devant un comptoir."),
        im('04-salle', 2400, 1601, [800, 1600, 2400], "Grand écran de scène dans une salle de conférence pleine, affichant le logo et le nom de la ligue sur fond de vague.")] },
      { layout: 'full', caption: 'La scène de la finale', items: [
        im('05-scene', 1400, 881, [800, 1400], "Scène de compétition esport : écran suspendu « LCO 25 », postes de jeu blancs face à face et sol lumineux bleu.")] },
      { head: 'Le trophée' },
      { layout: 'pair', caption: 'Le trophée, puis son animation', items: [
        im('06-trophee', 2400, 2400, [800, 1600, 2400], "Trophée en métal argenté en forme de vague bleue, posé sur un socle sombre sous des rayons de lumière, avec le logo LCO 25 en haut."),
        im('07-trophee-rotation-hd-poster', 1400, 1400, [720, 1400], "Animation du trophée qui tourne sur lui-même sur fond gris, montrant la vague bleue enroulée dans le métal.", { anim: '07-trophee-rotation-hd.anim.webp', label: 'le trophée qui tourne' })] },
      { head: 'La <span lang="en">skinline</span> : Varus, Ekko, Nami' },
      { layout: 'full', caption: 'Varus', items: [
        im('08-skin-varus', 1600, 935, D, "Illustration du skin LCO de Varus : le champion aux cheveux blancs et aux yeux violets tient un arc dans un décor sous-marin.")] },
      { layout: 'pair', caption: 'Ekko et Nami', items: [
        im('09-skin-ekko', 2400, 1330, [800, 1600, 2400], "Illustration du skin LCO d’Ekko : le champion nage parmi des coraux et des poissons colorés, une épée bleue à la main."),
        im('10-skin-nami', 2400, 1330, [800, 1600, 2400], "Illustration du skin LCO de Nami : la sirène à queue dorée tient un trident dans un récif.")] },
      { layout: 'full', caption: 'L’écran de connexion du client du jeu', items: [
        im('11-client-riot', 1920, 1080, [800, 1600, 1920], "Maquette de l’écran de connexion du client Riot Games sur un bureau Windows, avec l’illustration du skin Varus à droite.")] }
    ]
  },
  {
    id: 'pop-mart-bumi',
    summary: 'Un personnage et une collection de figurines autour des saveurs du monde.',
    title: 'POP MART X BUMI',
    subtitle: '<span lang="en">Tasty World</span>',
    kind: 'Personnage et packaging',
    role: 'DA · Branding · Packaging',
    year: '2026',
    tools: 'Photoshop, Illustrator, After Effects, IA générative',
    link: 'https://www.behance.net/gallery/246152569/POP-MART-X-BUMI-BRANDING-2026',
    linkLabel: 'Voir sur Behance',
    cover: { source: 'behance', w: 800, tint: '#ceb5a8' },
    hero: { type: 'image', ...im('01-key-visual', 2400, 1284, [800, 1600, 2400], "Visuel principal : les figurines Bumi, un petit dragon crème, assises sur des nuages avec une part de pizza, un croissant, des sushis, des macarons, un taco et un bol de ramen.") },
    pitch: "BUMI est un petit dragon né avec des ailes trop petites pour voler, qui fait le tour du monde à pied pour goûter les spécialités de chaque pays. Un projet de branding mené en duo avec Vincent Aurillac, du personnage jusqu’au packaging de la collection « <span lang=\"en\">Tasty World</span> ».",
    facts: [['Contexte', 'Projet d’école'], ['Équipe', 'En duo avec Vincent Aurillac'], ['Livrables', 'Personnage, logo, packaging, campagne'], ['Outils', 'Photoshop, Illustrator, After Effects, IA générative']],
    cols: [
      ['Le point de départ', "Un projet d’école qui part d’un appel à projets de POP MART : imaginer une nouvelle licence pour une collection de figurines. Avec Vincent, mon binôme, on voulait un personnage attachant, avec une vraie histoire, et facile à décliner."],
      ['Ce que montre le projet', "L’histoire de BUMI en français et en anglais, six figurines qui mangent chacune une spécialité (tacos, croissants, pizza, sushis, macarons, ramen), une illustration à l’encre pour la boîte, un logo en tête de dragon, le packaging en boîte surprise avec son patron et son présentoir, et une campagne sur écran géant et en affiche."]
    ],
    gallery: [
      { layout: 'full', caption: 'La série <span lang="en">Tasty World</span>', items: [
        im('02-figurines-anime-poster', 1280, 640, [800, 1280], "Animation qui fait défiler les figurines de la série Tasty World, chacune dans un décor pastel lié à un plat : taco, croissant, sushi, pizza, macarons, ramen.", { anim: '02-figurines-anime.anim.webp', label: 'les figurines' })] },
      { layout: 'full', caption: 'Les logotypes de la collection', items: [
        im('03-logo-tasty-world', 2400, 774, [800, 1600, 2400], "Logotype de la collection : tête de dragon rouge au trait, mention « POP MART x BUMI » et titre « Tasty World » en jaune pâle."),
        im('05-logo-bumi', 2400, 675, [800, 1600, 2400], "Logotype « BUMI Tasty World » en lettres blanches contourées de rouge sur fond jaune.")] },
      { layout: 'aside', caption: 'Bumi, dessiné à l’encre pour la boîte', text: "Un petit dragon né avec des ailes trop petites pour voler. Alors il part à pied, de pays en pays, goûter les spécialités de chacun.", items: [
        im('04-dessin-bumi', 880, 713, [800, 880], "Illustration à l’encre de Bumi, petit dragon à cornes aux ailes minuscules, entouré de légumes, de champignons et de morceaux de viande.")] },
      { layout: 'pair', caption: 'La boîte surprise, puis le présentoir', items: [
        im('06-boite-figurine', 2400, 1500, [800, 1600, 2400], "Boîte jaune « Bumi Tasty World » à côté de la figurine de Bumi qui mange des ramen avec un masque de renard."),
        im('07-presentoir', 1434, 896, [800, 1434], "Présentoir en carton avec plusieurs boîtes blind box « Tasty World », mention « 6 designs ».")] },
      { layout: 'full', caption: 'Le patron de la boîte', items: [
        im('08-patron-packaging', 2400, 1516, [800, 1600, 2400], "Patron à plat de la boîte, sur fond de nuages : faces avec l’illustration de Bumi, les six figurines de la série, une figurine secrète, mentions légales et code-barres.")] },
      { layout: 'full', caption: 'La campagne, sur écran géant et en affiche', items: [
        im('09-campagne', 2400, 951, [800, 1600, 2400], "Mur d’écrans en magasin affichant les figurines Bumi dans les nuages avec « Découvrez la collection Tasty World ! », et à droite une grande affiche illustrée de Bumi regardée par un parent et un enfant.")] }
    ]
  },
  {
    id: 'meoow',
    summary: 'Une identité et des packagings expressifs pour une marque de nourriture pour chats.',
    title: 'MEOOW!',
    kind: 'Branding et packaging',
    role: 'DA · Logo · Packaging',
    year: '2026',
    link: 'https://www.behance.net/gallery/247879525/MEOOW-CAT-FOOD-BRANDING',
    linkLabel: 'Voir sur Behance',
    tools: 'Photoshop, Illustrator, IA générative',
    cover: { source: 'behance', w: 800, tint: '#969378' },
    hero: { type: 'image', ...im('02-gamme-studio', 1400, 1050, [800, 1400], "La gamme MEOOW! : trois sachets poulet, saumon et bœuf présentés sur un fond couleur pêche.") },
    pitch: "Une marque de croquettes pour chats, pensée comme si le chat l’avait créée lui-même : de la vraie viande locale et des ingrédients qu’on comprend. Un logo, une gamme de trois recettes et ses déclinaisons.",
    facts: [['Contexte', 'Projet d’école'], ['Gamme', 'Poulet, saumon, bœuf'], ['Livrables', 'Logo, packaging, affiche, objets'], ['Outils', 'Photoshop, Illustrator, IA générative']],
    cols: [
      ['L’idée', "Tout part d’une phrase de la planche : MEOOW!, c’est la marque que le chat aurait créée « si ses petites pattounes pouvaient tenir un stylo ». Le logo le montre tel quel : un chat noir qui dépasse du bord, les yeux grands ouverts."],
      ['Ce que montre le projet', "Trois sachets aux couleurs franches, orange pour le poulet, rose pour le saumon, marron pour le bœuf, avec la même accroche : « Trop bon pour être ignoré. » Puis les déclinaisons : une affiche « Hmmmm... Meoow! », une gamelle, un <span lang=\"en\">tote bag</span> et une mise en rayon."]
    ],
    gallery: [
      { layout: 'pair', caption: 'L’identité et ses déclinaisons', items: [
        im('01-logo', 1920, 1080, [800, 1600, 1920], "Logo MEOOW! bleu clair sur fond orange et chat noir aux grands yeux."),
        im('03-sachets-flottants', 1448, 1086, [800, 1448], "Les trois sachets MEOOW! inclinés sur fond blanc, avec les mentions « 70 % protéine naturelle » et « 100 % adoré par les chats ».")] },
      { layout: 'full', caption: 'Un sachet, trois saveurs', items: [
        im('04-saveurs-anime-poster', 1280, 720, [800, 1280], "Animation d’un sachet MEOOW! posé sur une étagère qui change de saveur, poulet, saumon puis bœuf.", { anim: '04-saveurs-anime.anim.webp', label: 'le sachet qui change de saveur' })] },
      { layout: 'pair', caption: 'En rayon, puis le format de 5 kg', items: [
        im('05-rayon-magasin', 1400, 1050, [800, 1400], "Les trois sachets sur l’étagère d’une animalerie, avec des étiquettes de prix « Gamme MEOOW! 24 € »."),
        im('06-gamme-5kg', 1400, 1050, [800, 1400], "Trois grands sacs MEOOW! de 5 kg, en orange, rose et marron, sur fond saumon.")] },
      { layout: 'full', caption: 'Sur le comptoir', items: [
        im('07-etagere', 1672, 941, [800, 1672], "Les trois sachets alignés sur un comptoir en bois devant des étagères de boutique.")] },
      { layout: 'full', caption: 'À l’heure du repas', items: [
        im('08-usage', 1448, 1086, [800, 1448], "Une personne verse des croquettes d’un sachet MEOOW! au poulet dans une gamelle, devant un chat noir assis sur le parquet.")] },
      { layout: 'pair', caption: 'Le sac en toile et la gamelle', items: [
        im('09-tote-bag', 1254, 1254, [800, 1254], "Les trois sachets MEOOW! qui dépassent d’un tote bag en toile posé sur un parquet."),
        im('10-gamelle', 1254, 1254, [800, 1254], "Gamelle en céramique blanche à l’intérieur bleu, avec le chat noir au fond et le logo MEOOW! sur le côté.")] },
      { layout: 'full', caption: 'L’affichage', items: [
        im('11-affichage', 2400, 1800, [800, 1600, 2400], "Panneau d’affichage extérieur orange : « HMMMM... MEOOW! » et le chat noir qui regarde par-dessus le bord.")] }
    ]
  },
  {
    id: 'les-dieux',
    summary: 'Une refonte d’identité et de packaging pour trois recettes de sardines.',
    only: 'brand',
    title: 'LES DIEUX',
    kind: 'Rebranding et packaging',
    role: 'Logo · Packaging',
    year: '2025',
    tools: 'Photoshop, Illustrator, Figma',
    link: 'https://www.behance.net/gallery/216527627/REBRANDING-LES-DIEUX',
    linkLabel: 'Voir sur Behance',
    cover: { source: 'behance', w: 800, tint: '#004f7f' },
    hero: { type: 'image', ...im('01-logo', 1920, 1080, [800, 1600, 1920], "Logo Les Dieux : le nom en lettres blanches hautes et étroites, avec une sardine à côté de « Les », dans une couronne de sardines bleu clair, sur un fond bleu à motif de colonnes grecques, de rameaux et d’étoiles.") },
    pitch: "Un rebranding pour Les Dieux, une marque de sardines en boîte : un nouveau logo autour d’une sardine, et des boîtes plus modernes pour ses trois recettes. Un projet d’école, en première année de mastère à l’ESD.",
    facts: [['Contexte', 'Projet d’école, 1re année de mastère à l’ESD'], ['Gamme', 'Naturel, à l’olive, au piment'], ['Livrables', 'Logo, déclinaisons, packaging'], ['Outils', 'Photoshop, Illustrator, Figma']],
    cols: [
      ['Le brief', "La marque veut se redonner une image en renouant avec ses origines grecques et son attachement à la mer. La demande : un nouveau logo centré sur une sardine, et des boîtes modernes pour ses trois recettes phares, au naturel, à l’olive et au piment."],
      ['Ce que montre le projet', "Le logo, un nom en lettres hautes et étroites dans une couronne de sardines, décliné en trois couleurs : jaune, bleu clair et rouge. Puis les trois boîtes, bleue pour la sardine au naturel, verte pour l’olive, rouge pour le piment."],
      ['Les choix de design', "Un motif bleu sur bleu de colonnes grecques, de rameaux, d’étoiles et de volutes sert de fond au logo et recouvre le couvercle des boîtes. La sardine est partout : dans le nom, et en couronne autour de lui."]
    ],
    gallery: [
      { layout: 'inset', caption: 'Le brief', items: [
        im('02-brief', 1920, 1126, [800, 1600, 1920], "Panneau « Le brief » sur fond bleu : « Les Dieux souhaitent se redonner une nouvelle image de marque en renouant avec leurs origines grecques et leur attachement à la mer. À travers la création d’un nouveau logo, centré sur une sardine emblématique, et des designs de boîtes modernes pour leurs trois recettes phares : “naturel”, “à l’olive” et “au piment”. La marque ambitionne de réaffirmer son authenticité, sa filière de pêche locale, et son engagement en faveur de la modernité et de la tradition. »")] },
      { layout: 'full', caption: 'Le logo en trois couleurs', items: [
        im('03-logos', 1920, 670, [800, 1600, 1920], "Le logo Les Dieux en trois versions sur fond bleu nuit : le nom en blanc dans une couronne de sardines jaune, puis bleu clair, puis rouge.")] },
      { head: 'Les boîtes' },
      { layout: 'full', caption: 'La sardine au naturel', items: [
        im('04-boite-naturel', 1920, 994, [800, 1600, 1920], "Boîte de sardines bleue, inclinée sur un fond bleu : couvercle au motif grec, anneau d’ouverture bleu clair, logo Les Dieux au centre, mentions « La sardine » et « Au naturel. »")] },
      { layout: 'pair', caption: 'À l’olive, puis au piment', items: [
        im('05-boite-olive', 960, 720, [800, 960], "Boîte de sardines verte sur un fond jaune, avec un anneau d’ouverture et un logo dorés, et les mentions « La sardine » et « À l’olive. »"),
        im('06-boite-piment', 960, 720, [800, 960], "Boîte de sardines rouge sur un fond rouge foncé, avec le logo Les Dieux et les mentions « La sardine » et « Au piment. »")] }
    ]
  }
];

/* Ordre par édition (data-edition sur <html>, main.js). Sans ordre, l’édition
   montre les projets sans « only » et ceux réservés à l’édition, dans
   l’ordre ci-dessus. Édition « brand » : /brand/index.html. */
window.PROJECT_ORDER = {
  ux: ['wei', 'quasar', 'lezgo', 'one-piece', 'livre-blanc', 'lco'],
  brand: ['lco', 'pop-mart-bumi', 'meoow', 'les-dieux', 'one-piece', 'livre-blanc', 'lezgo', 'wei', 'quasar']
};

})();
