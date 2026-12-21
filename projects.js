(() => {
/* Données des projets, dans l’ordre de la liste. Les images sont dans
   assets/projects/<id>/ en WebP, une largeur par fichier : « <nom>-<largeur>.webp ».
   Couverture (aperçu, vignettes, projet suivant) : cover-200/400/800, en 4:5.
   Galerie : groupes { layout, head?, caption?, items } ; layout vaut full, pair,
   inset, aside, browser, browser-pair ou phones (main.js, gallery()) ;
   { text: [paragraphes] }, { say } (une phrase en grand), { brief: [[titre, texte]] }
   (l’essentiel, en tête) et { steps: [[titre, texte, image]] } racontent entre les
   images, avec story: true à la place de cols. Une image
   animée (anim) a son image fixe (poster) : c’est elle qu’on voit d’abord, et
   la seule en mouvement réduit.
   À tenir à jour avec index.html, section Travaux : le titre (« Huit projets »),
   la note et la liste de secours du noscript ; de même pour
   brand/index.html (« Neuf projets »). only : projet réservé à une édition. */
  // image : nom de fichier sans largeur, dimensions de la plus grande, largeurs disponibles, alternative
  const im = (src, w, h, widths, alt, more) => Object.assign({ src, w, h, widths, alt }, more);
  const D = [800, 1600], M = [390, 780];

window.PROJECTS = [
  {
    id: "veto",
    summary: "Un outil pour garder la main sur les cinq agents IA qui fabriquent mes vidéos.",
    title: "Veto",
    kind: "Outil web, agents IA",
    role: "Product design · Identité · Prototype",
    year: "déc. 2026",
    tools: "Claude Code, Blender, HTML, CSS, JavaScript",
    link: "/proto/veto/",
    linkLabel: "Essayer le prototype",
    video: { src: 'demo.mp4', poster: 'demo-poster.webp', w: 1440, h: 810, caption: 'Visite guidée du prototype, en une minute', desc: "La vidéo présente d’abord les trois zones de l’écran : la pile des agents, ce qu’ils ont produit et la question posée. Puis elle suit les trois arrêts. Je garde trois idées sur cinq. Je refuse un texte en donnant ma raison : la pièce du Créateur sort de la pile, puis revient. Enfin, je décide quoi faire des trois images douteuses avant les 3 h 40 de calcul." },
    proto: true,
    cover: { w: 1616, tint: '#ffd21a', card: true },
    hero: im('accueil', 2880, 1620, [1440, 2880], "Affiche de Veto sur fond jaune : le logo noir, l’écran « Trois images à trancher avant le calcul » avec son panneau de décision, et à droite une haute pile de pièces de couleur séparées par des dalles noires, qui dépasse du cadre."),
    pitch: "Veto, c’est l’outil que j’ai conçu pour garder la main sur cinq agents IA qui fabriquent mes vidéos. Ces agents travaillent seuls. Veto les arrête aux trois moments où une erreur coûte cher, me montre ce que je dois regarder, puis attend que je dise oui ou non.",
    facts: [["Contexte", "Projet personnel"], ["Statut", "Prototype, dont le premier arrêt fonctionne en local"], ["Rôle", "Système d’agents, identité, interface, prototype"], ["Point de départ", "Ma chaîne YouTube et ses 17 vidéos"]],
    story: true,
    gallery: [
      { brief: [
        ["À quoi ça sert", "À confier un long travail à plusieurs agents IA sans découvrir les erreurs à la fin. Veto montre où ils en sont et bloque la suite tant qu’on n’a pas décidé."],
        ["Pour qui", "Les personnes qui confient du travail à des agents, mais qui restent responsables du résultat. Le premier utilisateur, c’est moi."],
        ["Le lien avec ma chaîne", "GinzBlox est ma chaîne YouTube de courtes vidéos en 3D. Cinq agents y cherchent les idées, les notent, écrivent le texte, fabriquent les images et contrôlent le résultat. Veto est leur poste de commande."]] },
      { text: [
        "<b>Est-ce branché aujourd’hui ?</b> En partie. La chaîne tourne pour de vrai dans Claude Code. Sur mon ordinateur, Veto lit déjà les fichiers des agents et leur transmet mon choix d’idées. Les deux autres arrêts passent encore par la conversation. La version en ligne rejoue un épisode réel, avec des agents simulés."] },

      { head: "Comment ça marche" },
      { steps: [
        ["Choisir les idées", "L’Éclaireur en trouve cinq, Viralité les note. J’en garde trois.", im('etape-1', 1000, 1120, [500, 1000], "Pile courte sur fond jaune : la pièce violette de l’Éclaireur, l’étoile orange de Viralité, et une dalle noire posée au sommet.")],
        ["Valider le texte", "Le Créateur écrit le texte. Je lis ce qui a changé, puis je dis oui ou non.", im('etape-2', 1000, 1120, [500, 1000], "La pile monte : les plaques roses du Créateur, puis une deuxième dalle noire au sommet.")],
        ["Trancher les images", "Le Producteur fabrique les images et le Maître les contrôle. Je décide pour les plans douteux.", im('etape-3', 1000, 1120, [500, 1000], "La pile monte encore : le bloc bleu du Producteur, le bloc vert du Maître, et une troisième dalle noire.")],
        ["Lancer le calcul", "Le calcul de la vidéo dure plusieurs heures. Il ne démarre pas sans mes trois accords.", im('etape-4', 1000, 1120, [500, 1000], "La pile complète, et à côté une image de la vidéo terminée.")]] },

      { head: "D’où vient l’idée" },
      { text: [
        "En décembre 2026, j’ai monté cette équipe d’agents pour publier jusqu’à trois vidéos par jour. Ils se relisaient et se notaient entre eux, et tout leur suivi s’écrivait dans un simple journal."] },
      { layout: 'full', caption: "Le journal des agents le 5 décembre, réduit à sa forme : chaque bloc gris est un compte rendu. Mes deux décisions sont en jaune, perdues au milieu.", items: [
        im('avant', 2200, 1238, [1100, 2200], "Schéma du journal des agents du 5 décembre 2026 : dix-sept comptes rendus dessinés en lignes grises sur trois colonnes, avec deux petites marques jaunes là où une décision m’attendait. À gauche, le titre « 17 comptes rendus. 2 décisions pour moi. »")] },
      { text: [
        "Et leurs notes ne suffisaient pas à prévoir le résultat. Une vidéo notée 7 sur 10, dont ils attendaient quelques milliers de vues, en a fait 31 685 : c’est le record de la chaîne. Une autre, notée 9, est sortie alors que je n’en avais pas compris l’histoire : elle en est à 4 431."] },
      { say: "Cinq agents d’accord entre eux, ce n’est pas une preuve." },
      { text: ["Si je relis tout, les agents ne servent plus à grand-chose. Si je ne relis rien, je les laisse se tromper ensemble. Le travail de design consiste à trouver les rares moments où un regard humain change le résultat, et à les rendre impossibles à rater."] },

      { head: "Ce que font déjà les outils d’agents" },
      { text: [
        "Arrêter un agent avant qu’il agisse est déjà courant. <a href=\"https://docs.langchain.com/oss/python/langchain/human-in-the-loop\" target=\"_blank\" rel=\"noopener\">LangChain<span class=\"sr-only\"> (nouvel onglet)</span></a> permet d’approuver, de modifier ou de refuser chaque action. <a href=\"https://github.com/langchain-ai/agent-inbox\" target=\"_blank\" rel=\"noopener\">Agent Inbox<span class=\"sr-only\"> (nouvel onglet)</span></a>, archivé en septembre 2026, rassemblait ces demandes dans une boîte de réception. Mais ces outils montrent une action à la fois. Veto montre tout le travail en cours : ce qui est fait, ce qui attend, et ce que bloque ma réponse."] },

      { head: "Les trois arrêts" },
      { layout: 'aside', caption: "Trois arrêts, pas un de plus", text: "Chaque agent pose sa pièce sur la pile. À chaque arrêt, une dalle noire se pose au sommet et attend ma réponse. Rien ne se pose au-dessus tant que je n’ai pas tranché. Les arrêts sont placés avant l’écriture, avant les images, et avant un calcul de deux à presque quatre heures.<br><b>Écarté :</b> une validation à chaque étape. On finit par cliquer sans lire.", items: [
        im('arret', 1056, 1280, [800, 1056], "À gauche, la pile sur fond jaune, une dalle noire au sommet. À droite, le panneau « À toi de décider » : « Ce texte peut-il passer aux images ? », avec ce qui se passe si je dis oui ou non.", { anim: 'arret-anim.webp', label: 'la pile qui s’arrête' })] },
      { layout: 'aside', caption: "Ce qui a changé passe en premier", text: "Pour l’épisode montré ici, j’avais validé un texte, puis deux phrases ont été modifiées. Veto les met en haut, l’ancienne barrée et la nouvelle dessous. Le texte complet vient après.<br><b>Écarté :</b> les notes des agents à côté du texte. Une note sous les yeux oriente la lecture avant même qu’elle commence.", items: [
        im('change', 1056, 1280, [800, 1056], "Écran du texte : deux encadrés montrent la phrase 1 et la phrase 18, l’ancienne version barrée au-dessus de la nouvelle.")] },
      { layout: 'aside', caption: "Un refus sert aussi la fois d’après", text: "Pour refuser, il faut donner une raison, ce qui se fait en un clic. L’agent la reçoit et recommence. Si elle vaut pour tous les épisodes, « En faire une règle » l’ajoute à la page que lisent les cinq agents.<br><b>Écarté :</b> des consignes données agent par agent. C’est ce que je faisais, et elles ont fini par se contredire.", items: [
        im('refus', 1056, 1280, [800, 1056], "Le panneau demande « Pourquoi ce refus ? » et propose trois raisons, chacune avec la règle qu’elle pourrait devenir. À gauche, la pile.", { anim: 'refus-anim.webp', label: 'le refus et la pièce qui sort' })] },

      { head: "Quand les agents se trompent" },
      { layout: 'browser', caption: "Les deux plus gros écarts entre la note et les vues sont en tête de page", items: [
        im('publiees', 2368, 1362, [1184, 2368], "Écran « Vidéos publiées » : « La note des agents s’est trompée deux fois », avec 31 685 vues pour une note de 7 et 4 431 vues pour une note de 9, puis la liste des vidéos.")] },
      { text: [
        "Veto montre les erreurs des agents au lieu de les cacher dans un tableau. Chacune a changé ma façon de travailler.",
        "<b>4 décembre.</b> J’allège les contrôles pour aller plus vite. Le lendemain, les histoires n’ont plus de sens et des personnages se traversent. Je reviens aux images en pleine taille.",
        "<b>8 décembre.</b> Les règles se contredisent. Je les réunis sur une seule page, où une règle nouvelle remplace l’ancienne.",
        "<b>13 décembre.</b> Une histoire confuse passe malgré sa note. J’ajoute un test : un agent qui n’a rien lu doit comprendre le texte du premier coup."] },
      { layout: 'phones', caption: "Sur téléphone, on retrouve les trois mêmes écrans pour répondre", items: [
        im('t-idees', 1170, 2370, [390, 780, 1170], "Veto sur téléphone : le repère des trois décisions, la pile sur fond jaune, puis la liste des idées. Les deux boutons restent en bas de l’écran.", { sb: '#faf8ef' }),
        im('t-texte', 1170, 2370, [390, 780, 1170], "Le texte sur téléphone : les deux phrases modifiées, et en bas « Oui, valider le texte » et « Non, faire réécrire ».", { sb: '#faf8ef' }),
        im('t-images', 1170, 2370, [390, 780, 1170], "Les images sur téléphone : le mur trop sombre, marqué « Refaire », et les autres plans à faire défiler.", { sb: '#faf8ef' })] },

      { head: "Quatre versions" },
      { layout: 'browser-pair', caption: "La version 1 était une console grise, la version 2 remplissait l’écran de couleur à chaque étape.", items: [
        im('v1-grise', 2368, 1362, [1184, 2368], "Première version : menu gris à gauche, dix vignettes d’images de même importance, pastilles et étiquettes."),
        im('v2-orange', 2368, 1362, [1184, 2368], "Deuxième version : la tour sur fond lavande, et un grand panneau rouge orangé au titre énorme, « Cinq idées. Trois passent. ».")] },
      { layout: 'browser-pair', caption: "La version 3 empilait des blocs en 3D. La version 4, celle-ci, donne à la décision sa propre colonne.", items: [
        im('v3-tour', 2368, 1362, [1184, 2368], "Troisième version : une tour de blocs en 3D sur fond jaune, la liste des idées, et les boutons « Tout refuser » et « Faire écrire ces idées » en bas de l’écran."),
        im('idees', 2368, 1362, [1184, 2368], "Version actuelle : la pile à gauche, les idées au centre, et à droite le panneau « À toi de décider », avec la question et ce qui se passe si je dis oui ou non.")] },
      { text: [
        "<b>Version 1.</b> Une console grise, propre mais anonyme : les images douteuses se perdaient parmi les bonnes.",
        "<b>Version 2.</b> La tour apparaît, mais la couleur occupe tout l’écran : on voit le décor avant la question.",
        "<b>Version 3.</b> La tour passe en 3D, mais la question se réduit à une barre de boutons, sans dire ce que chaque réponse déclenche.",
        "<b>Version 4.</b> Les pièces s’empilent à plat, et la décision a sa propre colonne : la question, ce que déclenche un oui, ce que déclenche un non, puis deux boutons de même taille."] },

      { head: "L’identité" },
      { layout: 'full', caption: "Chaque agent a sa forme et sa couleur. La dalle noire est la seule pièce de l’humain : elle ne se pose qu’au moment où je dois répondre, et le losange du « o » de Veto en reprend la face.", items: [
        im('blocs', 2200, 1238, [1100, 2200], "Six pièces en volume : un cylindre violet pour l’Éclaireur, une étoile crantée orange pour Viralité, trois plaques roses pour le Créateur, un bloc bleu en forme de pellicule pour le Producteur, un bloc vert percé d’une arche pour le Maître, une dalle noire pour l’humain.")] },
      { text: ["L’interface a deux intensités. Quand les agents travaillent, l’écran passe en jaune plein cadre, avec la pièce de l’agent en grand. Dès qu’il faut lire et décider, le fond redevient ivoire et la couleur se retire. Les couleurs désignent les rôles, rien d’autre : le vert du Maître ne veut pas dire « validé », et chaque état a son propre pictogramme."] },

      { head: "Où en est Veto" },
      { text: [
        "<b>Ce que je sais.</b> Au 18 décembre 2026, la chaîne a 17 vidéos, 229 905 vues et 432 abonnés. Les trois arrêts existent déjà dans ma façon de travailler. Ces chiffres sont ceux de la chaîne, pas de Veto.",
        "<b>Ce que je ne sais pas.</b> Je n’ai pas encore produit une vidéo entière avec Veto. Je ne sais donc pas s’il fait gagner du temps, ni s’il laisse passer moins d’erreurs.",
        "<b>Ce que je ferais ensuite.</b> Je brancherais les deux autres arrêts sur les fichiers que les agents écrivent déjà, puis j’utiliserais Veto pour dix vidéos. Je mesurerais le temps passé à décider, la part de textes refusés, et les défauts vus seulement après le calcul."] },
      { head: "Comment c’est fabriqué" },
      { text: ["J’ai construit le prototype avec Claude Code, en HTML, CSS et JavaScript. Les images de la vidéo sortent de Blender. La pile n’est pas une vidéo : chaque pièce se pose quand un agent finit, et sort si je refuse. Si le mouvement réduit est activé, les pièces apparaissent sans bouger et tout reste utilisable.", "La version locale est un petit programme Python, sur mon ordinateur. Il n’écrit qu’une ligne, mon choix d’idées, et refuse d’écrire si le choix est déjà fait."] }
    ]
  },
  {
    id: "doublure",
    summary: "Une app mobile qui transforme des photos de vêtements en annonces Vinted.",
    title: "Doublure",
    kind: "App mobile, IA",
    role: "Product design · Identité · Prototype",
    year: "déc. 2026",
    tools: "Claude Code, PhotoCraft, three.js, HTML, CSS, JavaScript",
    link: "/proto/doublure/",
    linkLabel: "Essayer le prototype",
    video: { src: 'demo.mp4', poster: 'demo-poster.webp', w: 864, h: 1080, caption: 'Le prototype en 16 secondes, accéléré', desc: "Doublure écrit quatre annonces à partir des photos. Je retourne l’une d’elles pour lire sa doublure, je réponds à la question sur l’état, puis trois annonces sont publiées. Celle à qui il manque une photo reste en brouillon." },
    proto: true,
    cover: { w: 1616, tint: '#d1121b', card: true },
    hero: im('accueil', 2880, 1620, [1440, 2880], "Affiche de Doublure sur fond rouge : le logo en blanc, la phrase « Tes photos deviennent des annonces Vinted. », et deux téléphones décalés. Devant, l’annonce d’un hoodie gris ; derrière, sa doublure, qui indique d’où vient chaque information."),
    pitch: "Rédiger une annonce Vinted me prenait une dizaine de minutes. J’ai donc conçu Doublure, une app mobile qui fait ce travail à partir des photos. Elle écrit les annonces, le vendeur les vérifie, puis elle les publie sur son compte Vinted.",
    facts: [["Contexte", "Projet personnel"], ["Statut", "Concept non affilié à Vinted"], ["Rôle", "Recherche, identité, interface, prototype"], ["Point de départ", "11 de mes vraies annonces"]],
    story: true,
    gallery: [
      { brief: [
        ["À quoi ça sert", "À mettre en vente une pile de vêtements en une seule fois. Une annonce Vinted compte 11 champs, et l’app les remplit à partir des photos."],
        ["Pour qui", "Les particuliers qui veulent vider leur placard, mais que la saisie des annonces décourage."],
        ["Le lien avec Vinted", "On relie son compte Vinted une seule fois, puis Doublure y publie les annonces qu’on a validées. Les acheteurs, les messages, le paiement et l’envoi restent sur Vinted."]] },

      { text: [
        "<b>Est-ce possible aujourd’hui ?</b> Pas pour un particulier. La <a href=\"https://pro-docs.svc.vinted.com/\" target=\"_blank\" rel=\"noopener\">connexion officielle<span class=\"sr-only\"> (nouvel onglet)</span></a> de Vinted, qui permet de publier depuis un autre outil, est réservée à certains vendeurs professionnels, et <a href=\"https://www.vinted.fr/terms_and_conditions\" target=\"_blank\" rel=\"noopener\">ses conditions<span class=\"sr-only\"> (nouvel onglet)</span></a> interdisent les robots non autorisés. Le concept suppose donc que Vinted l’ouvre à tous. Dans le prototype, elle est simulée, comme la lecture des photos."] },

      { head: "Comment ça marche" },
      { steps: [
        ["Ajouter ses photos", "Toutes d’un coup, même en vrac.", im('etape-1', 1000, 1120, [500, 1000], "Écran d’accueil « On met quoi en vente ? », avec une grande zone pour ajouter les photos de ses vêtements.")],
        ["Laisser l’app trier", "Doublure range les photos par vêtement et écrit une annonce pour chacun.", im('etape-2', 1000, 1120, [500, 1000], "Écran « 13 photos choisies » : la première photo en grand, qui sert de repère, et les autres en grille.")],
        ["Répondre et vérifier", "L’app pose une question quand la photo ne suffit pas, puis on relit chaque annonce.", im('etape-3', 1000, 1120, [500, 1000], "Question « Dans quel état est-il ? » avec trois réponses : Très bon état, Bon état, Satisfaisant.")],
        ["Publier", "Les annonces validées sont publiées sur le profil Vinted du vendeur.", im('etape-4', 1000, 1120, [500, 1000], "Écran « 4 annonces publiées sur Vinted », avec la photo et le prix de chaque article.")]] },
      { head: "D’où vient l’idée" },
      { text: [
        "En octobre 2026, j’ai mis 11 articles en vente sur Vinted. Pour gagner du temps, j’ai testé ce qu’une IA pouvait préparer à ma place, et j’ai noté chaque endroit où ça ne marchait pas.",
        "Le formulaire effaçait le titre et la description après l’analyse des photos. Des vêtements d’homme partaient au rayon femme. Le prix suggéré était de 1 ou 2 €, pour des articles que j’affichais entre 5 et 45 €."] },
      { layout: 'full', caption: "Le point de départ du prototype : treize de mes photos, qui montrent quatre vêtements", items: [
        im('tas', 2200, 1238, [1100, 2200], "Treize photos de vêtements en désordre sur fond gris clair : baskets Puma, hoodie, pantalon violet, t-shirt noir et leurs étiquettes.")] },
      { say: "Une IA sait remplir une annonce. Le vrai risque, c’est qu’on ne la relise plus." },
      { text: ["Une annonce bien remplie a l’air juste, alors on la valide sans vraiment la lire. Mais si l’état est trop flatteur ou si la taille est fausse, l’acheteur peut demander à être remboursé. Tout le travail de design porte là-dessus : faire relire ce qui en a besoin, et seulement ça."] },

      { head: "Ce qui existe déjà" },
      { text: [
        "Une app indépendante, <a href=\"https://apps.apple.com/app/id6761385561\" target=\"_blank\" rel=\"noopener\">VintSnap<span class=\"sr-only\"> (nouvel onglet)</span></a>, écrit déjà l’annonce et propose un prix à partir des photos ; on colle ensuite le texte dans Vinted. Je l’ai découverte après avoir construit le prototype, et je ne la connais que par sa page sur l’App Store. Ce qui distingue Doublure vient juste après l’écriture : montrer d’où vient chaque information, et poser une question quand la photo ne suffit pas."] },

      { head: "Trois décisions" },
      { layout: 'aside', caption: "Chaque annonce a une doublure", text: "Côté blanc, l’annonce telle que la verront les acheteurs. On la retourne comme une veste, et l’envers rouge montre d’où vient chaque information : la photo où la taille a été lue, l’étiquette de la marque, le prix minimum fixé par le vendeur.<br><b>Écarté :</b> un pourcentage de confiance pour chaque champ. Un chiffre ne dit pas ce qu’il faut vérifier.", items: [
        im('retourner', 1056, 1280, [800, 1056], "Téléphone où l’annonce d’un hoodie est en train de se retourner : l’envers rouge montre les morceaux de photo où chaque information a été lue.", { anim: 'retourner-anim.webp', label: 'l’annonce qui se retourne' })] },
      { layout: 'aside', caption: "L’app demande avant de donner son avis", text: "Ici, elle voit trois marques claires sur le hoodie, mais ne sait pas si elles gênent. Elle les entoure sur la photo et laisse le vendeur choisir. Elle ne donne son propre avis qu’après la réponse, pour ne pas l’influencer.<br><b>Écarté :</b> « Bon état ? Oui ou Changer ». Formulée ainsi, la question poussait à répondre oui.", items: [
        im('question', 1056, 1280, [800, 1056], "Question « Dans quel état est-il ? » : trois marques du hoodie entourées sur la photo, et trois réponses présentées à égalité.", { anim: 'question-anim.webp', label: 'la question puis la réponse' })] },
      { layout: 'aside', caption: "On publie ce qu’on a relu", text: "Le bouton de publication n’apparaît qu’une fois chaque annonce validée. Les annonces partent une par une ; si la connexion coupe, l’annonce concernée le dit et propose de réessayer, sans perdre les corrections. « Retirer de Vinted » reste juste en dessous.<br><b>Écarté :</b> une fermeture éclair à tirer pour publier. Elle amusait la première fois, puis obligeait à réapprendre un geste à la place d’un simple bouton.", items: [
        im('publier', 1056, 1280, [800, 1056], "Publication en cours : deux annonces sur quatre portent déjà la mention « Publiée ».", { anim: 'publier-anim.webp', label: 'la publication' })] },

      { head: "Quand l’app se trompe ou ne sait pas" },
      { layout: 'phones', caption: "Quand le vendeur n’est pas d’accord, quand une photo manque, quand une étiquette est illisible", items: [
        im('t-desaccord', 1170, 2370, [390, 780, 1170], "Le vendeur répond « Satisfaisant ». L’app indique qu’elle pensait plutôt « Bon état », et que c’est sa réponse à lui qui compte.", { sb: '#84837f' }),
        im('t-photo', 1170, 2370, [390, 780, 1170], "Question « Une photo de la semelle ? » : l’annonce des baskets reste en brouillon en attendant la photo, et les autres partent sans elle.", { sb: '#878681' }),
        im('t-doublure', 1170, 2370, [390, 780, 1170], "Envers rouge de l’annonce du hoodie : la matière est laissée vide, parce que l’étiquette est illisible, et le prix minimum est de 5 €.", { sb: '#fbfaf8' })] },
      { text: ["Si le vendeur n’est pas d’accord, c’est sa réponse qui l’emporte. S’il manque une photo, l’annonce attend en brouillon sans bloquer les autres. Si une étiquette est illisible, le champ reste vide : je préfère un champ vide à une information inventée."] },

      { head: "Ce que le modèle lit vraiment" },
      { layout: 'full', caption: "Sur 11 de mes articles, le modèle lit bien la marque et la taille, mais se trompe 4 fois sur l’état. C’est pour ça que l’app ne devine pas l’état : elle le demande au vendeur.", items: [
        im('lecture', 2200, 1238, [1100, 2200], "Tableau : pour 11 articles, la marque est juste 11 fois, la taille 10 fois avec une absence de réponse, le prix 10 fois, les couleurs 9 fois et l’état 7 fois.")] },
      { text: [
        "Pour vérifier qu’une doublure sert à quelque chose, j’ai donné à Claude les photos des 11 articles que j’ai mis en vente, sans les annonces, puis j’ai comparé ses propositions avec ce que j’avais publié. Ce qui est écrit sur une étiquette, il le lit bien. Sans photo d’étiquette, il laisse le champ vide au lieu de deviner.",
        "C’est sur l’état qu’il se trompe le plus : il a classé trois articles neufs en « Très bon état », parce qu’une photo ne montre pas si un vêtement a déjà été porté. C’est aussi le champ qui peut mener à un litige. D’où le choix expliqué plus haut : l’app ne remplit pas l’état, elle le demande."] },

      { head: "Ce que j’ai jeté" },
      { layout: 'phones', caption: "La version 1 mettait des coches vertes partout, la version 2 passait tout en orange, la version 3 donnait un motif à chaque vêtement.", items: [
        im('v1-coches', 1170, 2532, [390, 780, 1170], "Première version : un formulaire blanc où chaque information est suivie de sa source et d’une coche verte.", { sb: '#fbfaf8' }),
        im('v2-orange', 1170, 2532, [390, 780, 1170], "Deuxième version : la fiche retournée, toutes les lignes en orange avec la photo où l’information a été lue.", { sb: '#46513d' }),
        im('v3-motifs', 1170, 2532, [390, 780, 1170], "Troisième version : quatre annonces sur des fonds à rayures, damier, vagues et pois de couleurs vives.", { sb: '#ffffff' })] },
      { text: [
        "<b>Version 1.</b> Chaque champ avait sa coche verte. Mais c’est l’IA qui se donnait ces coches, et une colonne de coches pousse à ne rien lire.",
        "<b>Version 2.</b> L’annonce se retournait déjà. Mais l’orange voulait dire à la fois « voici la preuve » et « je doute », et le seul vrai doute se perdait au milieu.",
        "<b>Version 3.</b> Chaque vêtement avait son motif et ses deux couleurs : on remarquait les motifs avant les vêtements. J’ai tout retiré, sauf une couleur.",
        "Une <a href=\"https://arxiv.org/abs/2102.09692\" target=\"_blank\" rel=\"noopener\">étude de 2021<span class=\"sr-only\"> (nouvel onglet)</span></a> auprès de 199 personnes m’a aidé à trancher : expliquer les choix d’une IA ne semble pas réduire la confiance aveugle, alors qu’obliger à réfléchir la réduit. L’app ne demande donc un effort que là où elle doute : trois questions pour quatre annonces."] },

      { head: "L’identité" },
      { layout: 'full', caption: "Le logo empile deux étiquettes : devant, l’annonce que voient les acheteurs ; derrière, sa doublure, que seul le vendeur voit. L’app reprend ces deux faces.", items: [
        im('faces', 2200, 1238, [1100, 2200], "Deux téléphones côte à côte : l’annonce du hoodie avec ses photos et ses champs modifiables, puis son envers rouge, qui donne la source de chaque information.")] },
      { text: ["Le rouge vient du logo. Dans l’app, il ne sert qu’à deux choses : l’envers de l’annonce, et le geste à faire ensuite, comme « Valider cette annonce ». Tout le reste est en noir et en blanc chaud, pour que les vêtements ressortent. Les gestes restent ceux d’une app de téléphone ordinaire."] },

      { head: "Ce que je sais, et ce que je ne sais pas" },
      { text: [
        "<b>Ce que je sais.</b> Sur les 10 annonces que j’ai pu revérifier le 18 décembre 2026, 7 sont vendues, 2 sont en ligne et j’en ai retiré une. Ma façon de remplir les annonces fonctionne pour mes articles.",
        "<b>Ce que je ne sais pas.</b> Le concept, lui, n’a été essayé que par moi. Rien ne prouve encore qu’on relit mieux avec une doublure.",
        "<b>Ce que je testerais en premier.</b> Je ferais essayer l’app à cinq vendeurs, avec leurs propres vêtements, en glissant exprès une erreur dans chaque série. Je compterais d’abord combien d’entre eux trouvent l’erreur, puis le temps gagné."] },
      { head: "Le prototype" },
      { text: ["J’ai construit le prototype avec Claude Code, en HTML, CSS, JavaScript et three.js, et j’ai détouré les vêtements avec PhotoCraft. L’annonce qui se retourne n’est pas une vidéo : elle suit le doigt. Sans 3D, ou si le mouvement réduit est activé, elle change de face d’un coup et tout reste utilisable."] }
    ]
  },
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
      phone: im('hd-accueil-mobile', 1170, 2694, [780, 1170], "Accueil du site WEI & GO sur mobile : titre « Ton WEI, inoubliable » en blanc et vert, bouton vert « Demander un devis » et bouton « Voir nos séjours ».", { sb: 'photo' }) },
    pitch: "L’ancien site de WEI & GO, la marque de voyages étudiants du groupe LEZGO, avait vieilli : quatre polices dont deux manuscrites, un vert fluo, et une demande de devis rangée dans la page Contact, entre la présentation de l’équipe et les mentions légales. J’ai refait tout le site, de la direction graphique au parcours, pour qu’un BDE demande son devis depuis l’accueil, en sachant ce qui est inclus et ce qui se passe ensuite. Je l’ai prototypé dans Lovable, puis intégré avec Claude Code, et il est aujourd’hui en ligne.",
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
            "J’étais seul au design, de la direction graphique jusqu’à la mise en ligne. Le site devait rester dans le WordPress du groupe, avec son back-office, pour que l’équipe garde la main sur les contenus. Je l’ai intégré via un thème enfant."
      ],
      [
            "Ma méthode : prototyper dans le code",
            "Je n’ai pas fait de maquette Figma sur ce projet. J’ai prototypé directement dans Lovable, pour juger le parcours dans un vrai navigateur et sur téléphone, et comparer plusieurs versions d’une section en quelques minutes. Une fois la direction validée, j’ai repris le code avec Claude Code (modèle Opus) pour l’intégrer au WordPress."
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
        im('hd-accueil-mobile', 1170, 2694, [780, 1170], "Nouvel accueil sur mobile : titre « Ton WEI, inoubliable » en blanc et vert, bouton vert « Demander un devis » et bouton « Voir nos séjours ».", { sb: 'photo' })] },
      { head: 'Quatre décisions' },
      { layout: 'aside', caption: '1. Une identité qui parle à des étudiants', text: "L’ancien site mélangeait quatre polices, dont deux manuscrites, sur un vert fluo. J’ai gardé une seule famille, Plus Jakarta Sans, du medium à l’extra-gras : le titre passe de 16 à 112 pixels et porte la promesse. Pour les couleurs, j’ai choisi un vert forêt et un crème pour l’ambiance, et un jaune réservé au devis. Des animations donnent du rythme à la page, et l’accueil passe de seize à huit sections.", items: [
        im('hd-direction', 1500, 1260, [800, 1500], "Haut du nouvel accueil en gros plan : logo WAG, étiquette « Spécialiste voyages étudiants depuis 2016 », titre « Ton WEI, inoubliable. » en très grandes lettres blanches et vertes, bouton jaune « Demander un devis » et bouton « Voir nos séjours ».")] },
      { layout: 'aside', caption: '2. Le devis devient une destination', text: "Il a sa propre section, accessible depuis l’accueil, au lieu de se perdre dans la page Contact. Le formulaire demande ce dont l’équipe a besoin pour chiffrer : école, type de séjour, ville de départ, nombre de participants, dates et budget. C’est plus de champs qu’avant, mais chacun évite un aller-retour par e-mail.", items: [
        im('hd-devis-desktop', 2400, 2192, [800, 1600, 2400], "Section « Devis gratuit. » : formulaire blanc sur fond vert avec les champs nom, téléphone, e-mail, école, type de séjour, ville de départ, nombre de participants, dates et budget, et un bouton « Soumettre ».")] },
      { layout: 'aside', caption: '3. Dire ce qui est inclus avant qu’on le demande', text: "L’ancienne formule tenait en six paragraphes. Je l’ai réduite à six blocs, lisibles d’un coup d’œil : hébergement, restauration, transport, animations, organisation et sécurité. Un BDE peut rassurer son bureau sans appeler l’agence.", items: [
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
    pitch: "QUASAR explique le système solaire aux adolescents. C’était un brief d’école pour Acadomia, et le défi était de faire en sorte qu’apprendre ressemble à un jeu. J’ai conçu une progression planète par planète, trois mécaniques de mini-jeux avec leurs états de réussite et d’échec, puis repris mes propres écrans après relecture.",
    facts: [['Contexte', 'Projet d’école, brief fictif'], ['Marque', 'Acadomia'], ['Cible', 'Adolescents'], ['Livrables', 'Logo, écrans mobiles, mini-jeux'], ['Outils', 'Figma, Illustrator, Photoshop']],
    cols: [
      [
            "Le brief et le problème",
            "Un projet d’école sur un brief fictif pour Acadomia : concevoir une application éducative sur le sujet de notre choix. J’ai choisi le système solaire, pour des adolescents. Le risque, c’était qu’un contenu scolaire soit vécu comme une corvée, et qu’on abandonne dès qu’on ne voit plus où l’on va."
      ],
      [
            "Mon rôle",
            "J’ai travaillé seul sur le projet, de l’identité jusqu’aux écrans, dans Figma, Illustrator et Photoshop. Les illustrations des planètes viennent d’une bibliothèque (Rizalmotret, The Noun Project), adaptées à l’univers."
      ],
      [
            "La décision structurante",
            "J’ai choisi une carte de progression plutôt qu’un sommaire de chapitres. Chaque planète devient un monde, avec ses niveaux à débloquer. Les cadenas montrent ce qui reste à faire, les étoiles ce qui est acquis : on sait toujours où l’on en est. La cible connaît déjà ce modèle par les jeux mobiles."
      ],
      [
            "Trois gestes, une même boucle",
            "Les mini-jeux demandent de répondre à un quiz, de placer les lunes de Mars sur leur orbite, ou de trier les planètes rocheuses et gazeuses. Chaque mini-jeu change de geste pour garder l’attention, mais suit la même boucle : une consigne courte, une action, puis un écran de réussite ou d’échec avec une seule suite, Suivant ou Recommencer."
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
    kind: 'Concept de campagne',
    role: 'DA de campagne · UI mobile',
    year: '2026',
    tools: 'Figma, Photoshop, IA générative (Runway, Veo)',
    link: 'https://www.behance.net/gallery/242417537/DIGITAL-CAMPAIGN-ONE-PIECE-S2',
    linkLabel: 'Voir sur Behance',
    cover: { source: 'behance', w: 800, tint: '#7b807e' },
    hero: { type: 'image', ...im('01-key-visual', 1920, 1080, [800, 1600, 1920], "Affiche One Piece : Luffy seul au milieu d’un paysage de montagnes enneigées et de tours de glace, texte « Vous entrez à présent dans le pays sans nom », logo One Piece et mention « Seulement sur Netflix, le 10 mars ».") },
    pitch: "<span lang=\"en\">The Grand Line Challenge</span>, une campagne digitale imaginée pour la sortie de la saison 2 de la série One Piece en <span lang=\"en\">live action</span>. Elle repose sur trois activations qui s’enchaînent, de la rue jusqu’au téléphone. J’ai fait la direction artistique de la campagne, puis l’interface de l’application de jeu qui la termine. C’est un exercice de mastère, pas une vraie campagne Netflix.",
    facts: [['Contexte', 'Projet de mastère (M2)'], ['Livrables', 'Vidéo, affiches DOOH, application'], ['Rôle', 'Direction artistique de la campagne, UI de l’application'], ['Outils', 'Figma, Photoshop, IA générative (Runway, Veo)']],
    cols: [
      ['Le point de départ', "Un projet de deuxième année de mastère : imaginer une campagne pour la saison 2. Mon idée, c’était que chaque activation prolonge la précédente, pour faire entrer le public dans l’univers petit à petit."],
      ['La campagne', "Côté direction artistique, j’ai d’abord réalisé avec Runway et Veo une vidéo FOOH, « En route pour l’île de Drum », pensée pour des lieux très fréquentés. Viennent ensuite des affiches DOOH, faites sans IA : chaque pays a son capitaine, incarné par un influenceur, et le passant détecté voit son avatar rejoindre l’équipage. Enfin, un QR code mène à l’application de jeu."],
      ['L’application', "Côté produit, chaque joueur fait avancer l’équipage de son pays sur la carte de Grand Line jusqu’à Drum Island, grâce à des mini-jeux courts : un QCM, une chasse aux coordonnées sur une carte au trésor. J’ai dessiné tout le parcours dans Figma et Photoshop, de l’accueil à l’écran de fin, avec le classement des pays toujours visible."],
      ['Ce que j’en retiens', "C’est un projet qui m’a fait progresser en UI/UX. Et il m’a confirmé qu’une activation ne vaut pas grand-chose seule : c’est l’enchaînement qui tient la campagne."]
    ],
    gallery: [
      { layout: 'full', caption: 'La bannière de la campagne', items: [
        im('02-titre-campagne', 1920, 1175, [800, 1600, 1920], "Bannière de la campagne : logo One Piece au-dessus de la mer, sous-titre « The Grand Line Challenge » et étiquette « Saison 2 ».")] },
      { head: 'La campagne : les affiches' },
      { layout: 'full', caption: 'L’affiche dans le métro : « Rejoins l’équipage »', items: [
        im('03-dooh-affiche-metro', 2400, 1601, [800, 1600, 2400], "Affiche numérique dans une station de métro : un personnage en tenue de Luffy devant le Vogue Merry et la tour Eiffel, titre « Rejoins l’équipage », rame de métro floue à droite.")] },
      { layout: 'pair', caption: 'Le passant est scanné, puis son avatar rejoint l’équipage de France', items: [
        im('04-dooh-scan', 2400, 1601, [800, 1600, 2400], "Un passant se tient devant l’écran du métro, qui affiche une silhouette humaine en hologramme bleu et le texte « Scanning en cours »."),
        im('05-dooh-equipage', 2400, 1601, [800, 1600, 2400], "Le même passant devant l’écran, qui montre maintenant un personnage en tenue de Zoro, le titre « Bienvenue à bord de l’équipage de France » et un QR code « Scan pour jouer ».")] },
      { head: 'L’application de jeu' },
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
    pitch: "Le logo et le site vitrine de LEZGO, le groupe qui chapeaute plusieurs marques de voyages, dont WEI & GO et Ze Trip. J’ai commencé par le logo, puis j’ai créé le site qui le présente.",
    facts: [['Client', 'Groupe LEZGO'], ['Rôle', 'Logo, maquette, intégration'], ['Délai', 'Une semaine pour le site'], ['Contexte', 'Alternance']],
    cols: [
      [
            "Le besoin et le contexte",
            "LEZGO réunit plusieurs marques de voyages, dont WEI & GO et Ze Trip. On m’a confié deux choses : moderniser le logo, sans trop s’éloigner de l’ancien, et créer le site vitrine du groupe."
      ],
      [
            "Mon rôle et le délai",
            "Je me suis occupé de tout : le logo, la maquette et l’intégration. Le site devait sortir en une semaine. Pour tenir le délai, je suis parti d’un template WordPress. J’ai fait le logo en premier, puis le site."
      ],
      [
            "La traduction dans l’interface",
            "L’accueil donne la promesse du groupe et un bouton de contact. Viennent ensuite le savoir-faire, les partenaires, les chiffres du groupe et ses engagements. Les captures montrent les déclinaisons sur ordinateur et téléphone."
      ],
      [
            "Le résultat et les améliorations identifiées",
            "Le site vitrine est en ligne. Quelques mois plus tard, j’ai audité mon propre travail : je rendrais la page plus légère et je donnerais plus de place à l’orange de la marque. Relire ses propres écrans fait aussi partie du travail."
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
    summary: 'Mon projet de fin de mastère : un livre blanc interactif sur le rôle des identités visuelles dans l’esport.',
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
    pitch: "Un livre blanc pour décrypter et concevoir l’identité visuelle d’une équipe esport : six cas d’étude, une méthode en sept étapes, et une équipe inventée de zéro pour l’appliquer. Je l’ai écrit, mis en page et développé moi-même, sous forme de site qui se lit au scroll. C’est mon projet de fin de mastère à l’ESD Bordeaux, noté 19/20 avec les félicitations du jury.",
    facts: [['Contexte', 'Projet de fin de mastère, 19/20 et félicitations du jury'], ['Format', 'Site en <span lang="en">scrollytelling</span>'], ['Contenu', '6 cas d’étude, méthode en 7 étapes'], ['Lecture', '25 minutes, accès libre']],
    cols: [
      ['Le point de départ', "En mai 2025, pour la LCO, j’ai cherché des références sur l’identité des équipes esport. Je tombais sans arrêt sur les mêmes logos : un loup en flammes, un crâne avec un casque de gamer, un aigle entouré d’éclairs. Et je ne trouvais presque rien de sérieux en français. J’ai fini par écrire le livre que j’aurais voulu avoir."],
      ['Ce que j’ai fait', "J’ai analysé six équipes que je suis depuis des années : Karmine Corp, T1, G2 Esports, Fnatic, NAVI et Team Vitality. J’en ai tiré une méthode en sept étapes, du brief à la maintenance de l’identité, puis je l’ai testée sur HUNTERS, une équipe fictive : un H taillé comme des griffures, avec deux yeux de chasseur cachés dans la fente centrale, décliné sur le maillot et le <span lang=\"en\">merch</span>."],
      ['Les choix de design', "Je ne voulais pas d’un PDF. Le livre parle de marques qui vivent surtout sur écran, alors il prend lui aussi la forme d’un écran : un site en <span lang=\"en\">scrollytelling</span>, six chapitres, un sommaire toujours accessible et environ 25 minutes de lecture. Un site permet aussi de savoir s’il est lu, ce qu’un PDF téléchargé ne dit jamais."],
      ['Ce que j’en retiens', "Les meilleures identités esport sont souvent celles qui ont fait des choix simples et les ont gardés dans le temps. Si c’était à refaire, je partagerais le livre pendant l’écriture, et pas après : j’aurais eu des retours pendant que je le construisais."]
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
    pitch: "L’identité visuelle d’une compétition de League of Legends imaginée pour les outre-mer, de La Réunion à la Martinique. C’était un projet de cours de trois semaines, et mon premier projet autour de l’esport.",
    facts: [['Contexte', 'Projet de cours, 3 semaines'], ['Date', 'Mai 2025'], ['Livrables', 'Logo, affiche, trophée, skins, scène'], ['Outils', 'Illustrator, Photoshop, After Effects, IA générative (Midjourney, Runway)']],
    cols: [
      ['Le point de départ', "Le brief demandait de créer toute l’identité d’une compétition. J’ai imaginé la LCO, une ligue pour les territoires ultramarins, de La Réunion à la Guadeloupe en passant par Mayotte et la Martinique. Comme je viens de La Réunion, le sujet me touchait directement."],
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
    pitch: "BUMI est un petit dragon né avec des ailes trop petites pour voler, qui fait le tour du monde à pied pour goûter les spécialités de chaque pays. C’est un projet de branding que j’ai mené en duo avec Vincent Aurillac, du personnage jusqu’au packaging de la collection « <span lang=\"en\">Tasty World</span> ».",
    facts: [['Contexte', 'Projet d’école'], ['Équipe', 'En duo avec Vincent Aurillac'], ['Livrables', 'Personnage, logo, packaging, campagne'], ['Outils', 'Photoshop, Illustrator, After Effects, IA générative']],
    cols: [
      ['Le point de départ', "C’est un projet d’école qui part d’un appel à projets de POP MART : imaginer une nouvelle licence pour une collection de figurines. Avec Vincent, mon binôme, on voulait un personnage attachant, avec une vraie histoire, et facile à décliner."],
      ['Ce que montre le projet', "Le projet montre l’histoire de BUMI en français et en anglais, six figurines qui mangent chacune une spécialité (tacos, croissants, pizza, sushis, macarons, ramen), une illustration à l’encre pour la boîte, un logo en tête de dragon, le packaging en boîte surprise avec son patron et son présentoir, et une campagne sur écran géant et en affiche."]
    ],
    gallery: [
      { layout: 'full', caption: 'La série <span lang="en">Tasty World</span>', items: [
        im('02-figurines-anime-poster', 1280, 640, [800, 1280], "Animation qui fait défiler les figurines de la série Tasty World, chacune dans un décor pastel lié à un plat : taco, croissant, sushi, pizza, macarons, ramen.", { anim: '02-figurines-anime.anim.webp', label: 'les figurines' })] },
      { layout: 'full', caption: 'Les logotypes de la collection', items: [
        im('03-logo-tasty-world', 2400, 774, [800, 1600, 2400], "Logotype de la collection : tête de dragon rouge au trait, mention « POP MART x BUMI » et titre « Tasty World » en jaune pâle."),
        im('05-logo-bumi', 2400, 675, [800, 1600, 2400], "Logotype « BUMI Tasty World » en lettres blanches contourées de rouge sur fond jaune.")] },
      { layout: 'aside', caption: 'Bumi, dessiné à l’encre pour la boîte', text: "Bumi est un petit dragon né avec des ailes trop petites pour voler. Alors il part à pied, de pays en pays, pour goûter les spécialités de chacun.", items: [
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
    pitch: "Une marque de croquettes pour chats, pensée comme si le chat l’avait créée lui-même : de la vraie viande locale et des ingrédients qu’on comprend. J’ai conçu le logo, une gamme de trois recettes et ses déclinaisons.",
    facts: [['Contexte', 'Projet d’école'], ['Gamme', 'Poulet, saumon, bœuf'], ['Livrables', 'Logo, packaging, affiche, objets'], ['Outils', 'Photoshop, Illustrator, IA générative']],
    cols: [
      ['L’idée', "Tout part d’une phrase de la planche : MEOOW!, c’est la marque que le chat aurait créée « si ses petites pattounes pouvaient tenir un stylo ». Le logo le montre tel quel : un chat noir qui dépasse du bord, les yeux grands ouverts."],
      ['Ce que montre le projet', "On y voit trois sachets aux couleurs franches, orange pour le poulet, rose pour le saumon, marron pour le bœuf, avec la même accroche : « Trop bon pour être ignoré. » Puis les déclinaisons : une affiche « Hmmmm... Meoow! », une gamelle, un <span lang=\"en\">tote bag</span> et une mise en rayon."]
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
    pitch: "Un rebranding pour Les Dieux, une marque de sardines en boîte : un nouveau logo autour d’une sardine, et des boîtes plus modernes pour ses trois recettes. C’était un projet d’école, en première année de mastère à l’ESD.",
    facts: [['Contexte', 'Projet d’école, 1re année de mastère à l’ESD'], ['Gamme', 'Naturel, à l’olive, au piment'], ['Livrables', 'Logo, déclinaisons, packaging'], ['Outils', 'Photoshop, Illustrator, Figma']],
    cols: [
      ['Le brief', "La marque veut se redonner une image en renouant avec ses origines grecques et son attachement à la mer. Elle demandait un nouveau logo centré sur une sardine, et des boîtes modernes pour ses trois recettes phares, au naturel, à l’olive et au piment."],
      ['Ce que montre le projet', "Le logo place le nom en lettres hautes et étroites dans une couronne de sardines, et se décline en trois couleurs : jaune, bleu clair et rouge. Viennent ensuite les trois boîtes, bleue pour la sardine au naturel, verte pour l’olive, rouge pour le piment."],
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
  ux: ['veto', 'doublure', 'wei', 'quasar', 'lezgo', 'one-piece', 'livre-blanc', 'lco'],
  brand: ['lco', 'pop-mart-bumi', 'meoow', 'les-dieux', 'one-piece', 'livre-blanc', 'lezgo', 'wei', 'quasar']
};

})();
