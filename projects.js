(() => {
/* Données des projets, dans l’ordre de la liste. Les images sont dans
   assets/projects/<id>/ en WebP, une largeur par fichier : « <nom>-<largeur>.webp ».
   Couverture : card-cover-808/1616, et card-wide-1616/2880 pour la carte en pleine largeur (cover.wide).
   Galerie : groupes { layout, head?, caption?, items } ; layout vaut full, pair,
   inset, aside, browser, browser-pair ou phones (main.js, gallery()) ;
   { text: [paragraphes] }, { say } (une phrase en grand), { brief: [[titre, texte]] }
   (l’essentiel, en tête : le problème, la décision, où ça en est), { steps: [[titre, texte, image]] } et { team: [[nom, rôle, image]] } racontent entre les
   images, avec story: true à la place de cols. Une image
   animée (anim) a son image fixe (poster) : c’est elle qu’on voit d’abord, et
   la seule en mouvement réduit.
   Une boucle vidéo : { video, poster, w, h, label, alt } à la place d’une image.
   À tenir à jour avec index.html, section Travaux : le titre (« Quatre projets »),
   la note et la liste de secours du noscript ; de même pour
   brand/index.html (« Neuf projets »). only : projet réservé à une édition. */
  // image : nom de fichier sans largeur, dimensions de la plus grande, largeurs disponibles, alternative
  const im = (src, w, h, widths, alt, more) => Object.assign({ src, w, h, widths, alt }, more);
  const D = [800, 1600], M = [390, 780];

window.PROJECTS = [
  {
    id: "veto",
    summary: "Cinq agents IA fabriquent mes vidéos. Je garde trois décisions.",
    title: "Veto",
    kind: "Outil web, agents IA",
    role: "Product design · Identité · Prototype",
    year: "déc. 2026",
    tools: "Claude Code, Blender, HTML, CSS, JavaScript",
    link: "/proto/veto/",
    linkLabel: "Essayer le prototype",
    video: { src: 'demo.mp4', poster: 'demo-poster.webp', w: 1440, h: 810, caption: 'Un épisode du début à la fin, en une minute', desc: "La vidéo suit un épisode dans le prototype. L’Éclaireur cherche des idées, Viralité les note, le Maître en écarte une. Je coche trois idées et je clique sur Oui. Le Créateur écrit le script, le Maître le renvoie parce que la fin se devine, puis la nouvelle version passe et je la valide. Le Producteur fabrique les 62 plans, le Maître en signale trois. J’en garde deux, j’en fais refaire un et je lance la vidéo. À la fin, la vidéo est prête et c’est moi qui la publie." },
    proto: true,
    cover: { w: 1616, tint: '#ffd21a', card: true },
    hero: im('accueil', 2880, 1620, [1440, 2880], "Affiche de Veto sur fond jaune : le logo noir, l’écran « Ta vidéo est prête à publier » avec une image de la vidéo terminée et ce que chaque agent a fait, et à droite une haute pile de pièces de couleur."),
    pitch: "Cinq agents IA m’aident à créer mes vidéos YouTube. Ils trouvent les idées, estiment lesquelles peuvent marcher, écrivent le script, fabriquent les images et montent la vidéo. Veto est l’espace où je les vois travailler, et où je prends les trois décisions qui comptent.",
    facts: [["Contexte", "Projet personnel"], ["Statut", "Équipe d’agents en service, interface en prototype"], ["Rôle", "Système d’agents, identité, interface, prototype"], ["Point de départ", "GinzBlox, ma chaîne YouTube"]],
    story: true,
    gallery: [
      { brief: [
        ["Le problème", "Mes cinq agents me parlaient dans une seule longue conversation. Je ne savais plus qui travaillait, ni ce qu’on attendait de moi."],
        ["Ma décision", "Ne me demander que trois réponses par vidéo. Tout le reste est contrôlé par un agent avant d’arriver jusqu’à moi."],
        ["Où ça en est", "L’équipe d’agents est en service. Le choix des idées est branché, et le prototype en ligne rejoue un épisode réel."]] },

      { head: "L’équipe" },
      { team: [
        ["Éclaireur", "Il cherche les idées. Il regarde les courtes vidéos qui viennent de dépasser le million de vues, et il en tire des idées pour ma chaîne.", im('eclaireur', 960, 960, [480, 960], "")],
        ["Viralité", "Il analyse si une vidéo peut devenir virale. Il note les idées, puis le script, et dit quoi changer pour faire mieux.", im('viralite', 960, 960, [480, 960], "")],
        ["Créateur", "Il écrit le script, plan par plan, avec plusieurs débuts et plusieurs fins au choix.", im('createur', 960, 960, [480, 960], "")],
        ["Producteur", "Il fabrique la vidéo : la voix, les personnages, les décors, les images en 3D, les bruitages et le montage.", im('producteur', 960, 960, [480, 960], "")],
        ["Maître", "Il contrôle le travail des quatre autres. Quand il trouve une erreur, il renvoie le travail avec la correction à faire.", im('maitre', 960, 960, [480, 960], "")]] },
      { text: [
        "J’ai créé cette équipe en décembre 2026 pour ma chaîne GinzBlox, qui publie de courtes histoires en 3D. Une vidéo demande de chercher, d’écrire, d’animer et de monter. J’ai donné chacun de ces métiers à un agent, avec ses consignes et ses limites.",
        "Il me manquait un endroit pour les suivre. J’ai conçu Veto pour voir d’un coup d’œil qui travaille, ce qui est prêt et ce qu’on attend de moi."] },

      { head: "Le Maître bloque les erreurs" },
      { layout: 'browser', caption: "Le Maître renvoie le script : deux lecteurs sur trois ont deviné la fin", items: [
        im('controle', 2368, 1362, [1184, 2368], "Écran « Le Maître renvoie le script » : le lecteur de 10 ans ne devine pas la fin, ceux de 14 et 18 ans la devinent. À gauche, la pile et la liste de l’équipe, où la ligne du Maître est active.")] },
      { text: [
        "Rien n’arrive jusqu’à moi sans être passé par le Maître. Je ne perds donc pas de temps à relire un travail qui n’est pas prêt. Voici ce que les contrôles ont arrêté sur l’épisode montré ici :",
        "<b>Les idées.</b> Une idée sur six est écartée, parce que son histoire n’avait pas de ruse.",
        "<b>Le script.</b> Deux versions sont recalées au test de lecture : la fin se devinait. Le Créateur a trouvé une autre ruse.",
        "<b>Les images.</b> Les 62 plans sont vérifiés. Aucun personnage n’en traverse un autre, et trois plans avec un petit défaut me sont signalés."] },

      { head: "Mes trois décisions" },
      { layout: 'aside', third: true, caption: "Choisir les idées", text: "Je reçois cinq idées déjà notées et contrôlées. Je coche les trois que je préfère, je clique sur « Oui », et le Créateur se met à écrire. À droite de l’écran, Veto dit toujours ce qui se passera si je réponds oui ou non.", items: [
        { video: 'choix-1.mp4', poster: 'choix-1-poster.webp', w: 1080, h: 800, label: "Choisir les idées", alt: "Le curseur coche trois idées, puis clique sur « Oui, faire écrire ces idées ». Le Créateur commence à écrire le script." }] },
      { layout: 'aside', third: true, caption: "Valider le script", text: "Veto montre d’abord les phrases qui ont changé depuis ma dernière lecture. Si je refuse, je choisis une raison, et le Créateur recommence en la connaissant. Une raison qui vaut pour tous les épisodes peut devenir une règle, que toute l’équipe suivra.", items: [
        { video: 'choix-2.mp4', poster: 'choix-2-poster.webp', w: 1080, h: 800, label: "Valider le script", alt: "Le curseur clique sur « Non, faire réécrire », puis choisit la raison « Pas clair ». Le Créateur recommence, et le script revient avec la raison notée en haut." }] },
      { layout: 'aside', third: true, caption: "Trancher les images", text: "Calculer la vidéo prend 3 h 40, donc je vérifie avant de lancer. Je ne regarde que les trois images signalées par le Maître : je garde chacune, ou je la fais refaire. Puis je lance la vidéo.", items: [
        { video: 'choix-3.mp4', poster: 'choix-3-poster.webp', w: 1080, h: 800, label: "Trancher les images", alt: "Le curseur choisit « Garder » ou « Refaire » pour chacune des trois images, puis clique sur « Oui, lancer la vidéo ». Le Producteur termine la vidéo." }] },

      { head: "La vidéo terminée" },
      { layout: 'aside', caption: "« Les jeux de la cour sont pour de vrai »", text: ["Voici un extrait, sans le son, de la vidéo que l’équipe a produite. Milo reçoit le ballon en pleine tête, puis se rappelle la règle : la tête, ça ne compte pas. C’est la ruse trouvée après les deux versions recalées.", "<b>L’épisode complet :</b> 79 secondes, 62 plans, 78 bruitages.", "<b>La chaîne :</b> 17 vidéos et 229 905 vues au 18 décembre 2026."], items: [
        { video: 'e32.mp4', poster: 'e32-poster.webp', w: 540, h: 960, label: "Extrait de la vidéo terminée", alt: "Extrait de la vidéo en 3D : dans une cour d’école, Milo reçoit un ballon en pleine tête, sourit, puis renvoie le ballon de la tête sur Bazooka." }] },

      { head: "L’équipe apprend" },
      { layout: 'browser', caption: "Les résultats de la chaîne servent à choisir les prochaines idées", items: [
        im('publiees', 2368, 1362, [1184, 2368], "Écran « Vidéos publiées » : 17 vidéos et 229 905 vues, le record à 31 685 vues, la leçon apprise sur une histoire trop compliquée, puis la liste des vidéos.")] },
      { text: [
        "Après chaque publication, Viralité regarde les vues et met à jour ses critères. La vidéo la plus vue repose sur une règle qui se comprend en une phrase : c’est devenu le modèle des idées suivantes. Une autre avait une histoire trop compliquée : depuis, chaque script passe un test de lecture.",
        "Toutes ces règles tiennent sur une seule page, que les cinq agents lisent avant de travailler. Quand une règle change, la nouvelle remplace l’ancienne, et personne ne suit deux consignes contraires."] },

      { head: "Quatre versions" },
      { layout: 'browser-pair', caption: "La version 1 était une console grise, la version 2 remplissait l’écran de couleur à chaque étape.", items: [
        im('v1-grise', 2368, 1362, [1184, 2368], "Première version : menu gris à gauche, dix vignettes d’images de même importance, pastilles et étiquettes."),
        im('v2-orange', 2368, 1362, [1184, 2368], "Deuxième version : la tour sur fond lavande, et un grand panneau rouge orangé au titre énorme, « Cinq idées. Trois passent. ».")] },
      { layout: 'browser-pair', caption: "La version 3 empilait des blocs en 3D. La version 4, celle-ci, montre toute l’équipe et donne à la décision sa propre colonne.", items: [
        im('v3-tour', 2368, 1362, [1184, 2368], "Troisième version : une tour de blocs en 3D sur fond jaune, la liste des idées, et les boutons « Tout refuser » et « Faire écrire ces idées » en bas de l’écran."),
        im('idees', 2368, 1362, [1184, 2368], "Version actuelle : la pile et l’équipe à gauche, les idées au centre, et à droite le panneau « À toi de décider », avec la question et ce qui se passe si je dis oui ou non.")] },
      { text: [
        "J’ai repris l’interface jusqu’à ce qu’on comprenne tout de suite qui travaille et ce qu’on me demande. L’écran suit maintenant toujours le même ordre : l’équipe à gauche, son travail au centre, ma réponse à droite."] },

      { head: "L’identité" },
      { layout: 'full', caption: "Le losange du « o » reprend la dalle noire, la pièce qui représente ma décision. L’icône de l’app reprend ce « o ».", items: [
        im('logo', 2200, 1238, [1100, 2200], "Le logo Veto en noir sur jaune, puis en jaune sur noir, et l’icône de l’app, le « o » du logo avec son losange, en noir sur un carré jaune, en trois tailles.")] },
      { text: ["Chaque agent a sa forme et sa couleur. Quand il a fini, sa pièce se pose sur la pile, et une dalle noire se pose quand c’est à moi de répondre. L’écran devient jaune quand l’équipe travaille, et redevient clair quand il faut lire et choisir."] },
      { layout: 'phones', caption: "Sur téléphone, je peux répondre aux trois mêmes questions", items: [
        im('t-idees', 1170, 2370, [390, 780, 1170], "Veto sur téléphone : le repère des trois décisions, la pile sur fond jaune, puis les idées et le contrôle du Maître. Les deux boutons restent en bas de l’écran.", { sb: '#faf8ef' }),
        im('t-texte', 1170, 2370, [390, 780, 1170], "Le script sur téléphone : le contrôle du Maître, les phrases modifiées, et en bas « Oui, valider le script » et « Non, faire réécrire ».", { sb: '#faf8ef' }),
        im('t-images', 1170, 2370, [390, 780, 1170], "Les images sur téléphone : le contrôle du Maître, puis les plans signalés à faire défiler.", { sb: '#faf8ef' })] },

      { head: "Le design system" },
      { layout: 'pair', caption: "Chaque couleur a un rôle, et huit tailles de texte suffisent", items: [
        im('ds-couleurs', 1100, 960, [550, 1100], "Les cinq couleurs de Veto et leur rôle : jaune quand l’équipe travaille, noir quand je décide, crème pour lire, beige pour un bloc en retrait, gris pour le texte secondaire."),
        im('ds-textes', 1100, 960, [550, 1100], "Les huit tailles de texte de Veto, de 50 à 13 pixels, en Archivo sur fond jaune, avec une phrase de l’interface pour chacune.")] },
      { layout: 'pair', caption: "La question posée après un refus, et le bouton dans ses cinq états", items: [
        im('ds-question', 1100, 960, [550, 1100], "Le bloc « Pourquoi ce refus ? » de Veto, avec trois réponses : Pas clair, Pas assez drôle, Fin devinée. Chacune indique la règle qu’elle peut créer."),
        im('ds-etats', 1100, 960, [550, 1100], "Le bouton « Oui, valider le script » au repos, survolé, appuyé, atteint au clavier et indisponible.")] },
      { text: [
        "Le jaune montre que l’équipe travaille, et le noir que c’est à moi de décider. Le fond clair sert à lire. Chaque couleur garde ce rôle d’un écran à l’autre, donc un coup d’œil suffit pour savoir qui a la main.",
        "Avant de ranger, j’ai compté : le prototype utilisait 23 tailles de texte et 9 durées d’animation, parfois à un demi-pixel près. J’ai gardé huit tailles, plus une seule pour le titre de fin, et trois durées : 140 ms pour répondre à un geste, 220 ms pour changer un état, 340 ms pour ouvrir un panneau.",
        "J’ai réuni le tout dans une documentation. Les neuf composants y fonctionnent avec le vrai style du prototype, état par état, et chaque choix y est expliqué."], cta: { href: "/proto/veto/design-system/", label: "Ouvrir le design system" } },

      { head: "Où en est Veto" },
      { text: [
        "<b>Ce qui fonctionne.</b> Les cinq agents travaillent pour de vrai, dans Claude Code. Sur mon ordinateur, Veto lit déjà leurs fichiers et leur transmet mon choix d’idées. Pour le script et les images, je réponds encore dans la conversation.",
        "<b>Ce qu’on peut essayer.</b> Le prototype en ligne rejoue un épisode réel, avec les vraies idées, le vrai script et les vraies images. Les agents y sont simulés.",
        "<b>La suite.</b> Je veux brancher les deux autres décisions, puis produire dix vidéos entières avec Veto. Je saurai alors combien de temps il me fait gagner."] },
      { head: "Comment c’est fabriqué" },
      { text: ["J’ai construit le prototype avec Claude Code, en HTML, CSS et JavaScript. Les images des vidéos sortent de Blender. Avant de dessiner Veto, j’ai regardé comment d’autres outils demandent l’accord d’un humain, comme <a href=\"https://docs.langchain.com/oss/python/langchain/human-in-the-loop\" target=\"_blank\" rel=\"noopener\">LangChain<span class=\"sr-only\"> (nouvel onglet)</span></a>. Ils montrent une action à la fois. J’ai voulu montrer toute l’équipe."] }
    ]
  },
  {
    id: "doublure",
    summary: "Des photos de vêtements deviennent des annonces Vinted, et le vendeur a le dernier mot.",
    title: "Doublure",
    kind: "App mobile, IA",
    role: "Product design · Identité · Prototype",
    year: "déc. 2026",
    tools: "Claude Code, PhotoCraft, HTML, CSS, JavaScript",
    link: "/proto/doublure/",
    linkLabel: "Essayer le prototype",
    video: { src: 'demo.mp4', poster: 'demo-poster.webp', w: 864, h: 1080, caption: 'Quatre annonces, des photos à la publication', desc: "La vidéo suit une vente dans le prototype. J’ouvre mes photos et je prends les treize, en vrac. Doublure les range par vêtement et écrit quatre annonces. Je réponds à une question sur l’état du hoodie et j’ajoute la photo qui manque aux baskets. Je relis l’annonce du t-shirt, je touche la taille pour voir l’étiquette où elle a été lue, je valide, puis je publie. Doublure met les quatre annonces en ligne, une par une." },
    proto: true,
    cover: { w: 1616, tint: '#d1121b', card: true },
    hero: im('accueil', 2880, 1620, [1440, 2880], "Affiche de Doublure sur fond rouge : le logo en blanc, la phrase « Tes photos deviennent des annonces Vinted. », et deux téléphones décalés. Devant, l’annonce d’un hoodie avec une question sur son état ; derrière, l’annonce d’un t-shirt prête à être validée."),
    pitch: "Rédiger une annonce Vinted me prenait une dizaine de minutes. J’ai conçu Doublure, une app mobile qui s’en charge à partir des photos. Elle range les vêtements, écrit les annonces et les publie sur Vinted, une fois que le vendeur les a relues.",
    facts: [["Contexte", "Projet personnel"], ["Statut", "Prototype, concept non affilié à Vinted"], ["Rôle", "Recherche, identité, interface, prototype"], ["Point de départ", "11 de mes vraies annonces"]],
    story: true,
    gallery: [
      { brief: [
        ["À quoi ça sert", "À mettre en vente une pile de vêtements en une seule fois. Une annonce Vinted compte 11 champs, et l’app les remplit à partir des photos."],
        ["Pour qui", "Les particuliers qui veulent vider leur placard, mais que la saisie des annonces décourage."],
        ["Le lien avec Vinted", "On relie son compte une seule fois, puis Doublure y publie les annonces validées. Les acheteurs, les messages, le paiement et l’envoi restent sur Vinted."]] },

      { head: "Comment ça marche" },
      { steps: [
        ["Choisir ses photos", "On les prend toutes, même en vrac.", im('etape-1', 1000, 1120, [500, 1000], "Grille « Tes photos » : treize photos de vêtements en désordre, toutes cochées.")],
        ["Laisser l’app écrire", "Doublure range les photos par vêtement, lit les étiquettes et écrit une annonce pour chacun.", im('etape-2', 1000, 1120, [500, 1000], "Écran « Doublure écrit tes annonces » : le hoodie et le pantalon ont déjà leur nom et leur prix, et les deux autres vêtements montrent encore leurs photos.")],
        ["Vérifier", "On relit chaque annonce une seule fois. Si une photo ne suffit pas, l’app pose sa question au même endroit.", im('etape-3', 1000, 1120, [500, 1000], "Question « Dans quel état est-il ? » sous la photo du hoodie, avec quatre réponses : Neuf, Très bon état, Bon état, Satisfaisant.")],
        ["Publier", "Les annonces validées partent ensemble sur le profil Vinted du vendeur.", im('etape-4', 1000, 1120, [500, 1000], "Écran « 4 annonces en ligne », avec la photo et le prix de chaque article.")]] },

      { head: "D’où vient l’idée" },
      { text: [
        "En octobre 2026, j’ai mis 11 articles en vente sur Vinted, et j’ai noté tout ce qui me faisait perdre du temps. Le formulaire effaçait le titre et la description après l’analyse des photos, des vêtements d’homme partaient au rayon femme, et le prix suggéré était de 1 ou 2 € pour des articles que j’affichais entre 5 et 45 €.",
        "La plupart des réponses étaient pourtant déjà sur mes photos : la marque, la taille, la couleur, les défauts visibles. J’ai donc imaginé une app qui part des photos, et non d’un formulaire."] },
      { layout: 'full', caption: "Le point de départ du prototype : treize de mes photos, qui montrent quatre vêtements", items: [
        im('tas', 2200, 1238, [1100, 2200], "Treize photos de vêtements en désordre sur fond gris clair : baskets Puma, hoodie, pantalon violet, t-shirt noir et leurs étiquettes.")] },

      { head: "Trois gestes" },
      { layout: 'aside', third: true, caption: "Voir d’où vient une information", text: "Chaque ligne de l’annonce porte un petit morceau de la photo où elle a été lue. On touche la ligne, et sa doublure s’ouvre juste en dessous : l’étiquette en grand, et les choix pour corriger. L’annonce reste sous les yeux, et on n’a pas à rouvrir ses photos.", items: [
        { video: 'geste-1.mp4', poster: 'geste-1-poster.webp', w: 864, h: 992, label: "Voir d’où vient une information", alt: "Un doigt touche la ligne « Taille » de l’annonce du t-shirt. Un panneau rouge s’ouvre sous la ligne et montre l’étiquette où la taille L a été lue, avec les autres tailles à choisir." }] },
      { layout: 'aside', third: true, caption: "Répondre à une question", text: "Quand une photo ne suffit pas, l’app pose une question. Ici, elle entoure les trois marques claires qu’elle a vues sur le hoodie, puis elle laisse le vendeur choisir l’état. Elle donne son avis après la réponse, pour ne pas l’influencer, et c’est toujours le choix du vendeur qui compte.", items: [
        { video: 'geste-2.mp4', poster: 'geste-2-poster.webp', w: 864, h: 992, label: "Répondre à une question", alt: "Doublure entoure trois marques sur la photo du hoodie et demande dans quel état il est. Un doigt choisit « Satisfaisant ». L’app répond qu’elle pensait plutôt « Bon état », et que c’est la réponse du vendeur qui compte." }] },
      { layout: 'aside', third: true, caption: "Publier en une fois", text: "Quand toutes les annonces sont relues, un seul bouton les publie. Elles partent une par une, et chacune dit où elle en est. L’app demande de relier son compte Vinted à ce moment-là, et une seule fois. On peut aussi tout retirer depuis le même écran.", items: [
        { video: 'geste-3.mp4', poster: 'geste-3-poster.webp', w: 864, h: 992, label: "Publier en une fois", alt: "Un doigt appuie sur « Publier les 4 annonces ». Les annonces passent une par une de « Publication » à « En ligne »." }] },

      { head: "Rien ne bloque la vente" },
      { layout: 'phones', caption: "Une photo qui manque, une étiquette illisible, une connexion qui coupe", items: [
        im('t-photo', 1170, 2370, [390, 780, 1170], "Annonce des baskets, réponse « Plus tard » : elle attend dans les brouillons, et les autres partent sans elle.", { sb: '#ffffff' }),
        im('t-doublure', 1170, 2370, [390, 780, 1170], "Ligne « Matière » ouverte sur l’annonce du t-shirt. L’app écrit qu’elle n’a pas pu lire l’étiquette, qu’elle n’a rien inventé, et propose quatre matières.", { sb: '#ffffff' }),
        im('t-coupure', 1170, 2370, [390, 780, 1170], "Trois annonces sont en ligne. Celle du pantalon n’est pas partie à cause de la connexion, et un bouton propose de réessayer.", { sb: '#ffffff' })] },
      { text: ["S’il manque une photo, l’annonce attend en brouillon et les autres partent sans elle. Quand une étiquette est illisible, l’app laisse le champ vide plutôt que d’inventer. Et si la connexion coupe, elle dit quelle annonce n’est pas partie et propose de réessayer, sans perdre les corrections."] },

      { head: "Ce que l’IA lit sur mes photos" },
      { layout: 'full', caption: "Sur 11 de mes articles, la marque est juste 11 fois et la taille 10 fois. L’état se juge mieux avec le vêtement en main, donc l’app le demande.", items: [
        im('lecture', 2200, 1238, [1100, 2200], "Tableau : pour 11 articles, la marque est juste 11 fois, la taille 10 fois avec une absence de réponse, le prix 10 fois, les couleurs 9 fois et l’état 7 fois.")] },
      { text: [
        "Pour savoir ce que l’app pouvait remplir seule, j’ai donné à Claude les photos de mes 11 articles, sans les annonces, puis j’ai comparé ses réponses avec ce que j’avais publié. Il lit très bien ce qui est écrit sur une étiquette, et il laisse le champ vide quand elle n’est pas en photo.",
        "Pour l’état, il a vu juste 7 fois sur 11 : une photo ne montre pas toujours si un vêtement a déjà été porté. Ce test a fixé le partage des rôles. L’app remplit ce qui se lit, et elle demande ce que seul le vendeur peut savoir."] },

      { head: "Cinq versions" },
      { layout: 'phones', caption: "La version 1 avec ses coches vertes, la version 3 avec un motif par vêtement, la version 4 avec l’annonce retournée", items: [
        im('v1-coches', 1170, 2532, [390, 780, 1170], "Première version : un formulaire blanc où chaque information est suivie de sa source et d’une coche verte.", { sb: '#fbfaf8' }),
        im('v3-motifs', 1170, 2532, [390, 780, 1170], "Troisième version : quatre annonces sur des fonds à rayures, damier, vagues et pois de couleurs vives.", { sb: '#ffffff' }),
        im('v4-retournee', 1170, 2532, [390, 780, 1170], "Quatrième version : l’envers rouge de l’annonce du hoodie, avec la source de chaque information. L’annonce elle-même n’est plus visible.", { sb: '#fbfaf8' })] },
      { text: [
        "<b>Version 1.</b> Chaque information avait déjà sa source. Je l’ai gardée, et j’ai retiré les coches vertes, qui donnaient envie de tout valider sans lire.",
        "<b>Versions 2 et 3.</b> L’annonce se retournait pour montrer ses sources, d’abord en orange, puis avec un motif par vêtement. J’en ai gardé les vêtements en grand, et j’ai réduit les couleurs à une seule.",
        "<b>Version 4.</b> L’annonce se retournait comme une veste, sur un envers rouge. Le geste me plaisait, mais il cachait l’annonce au moment où on la vérifiait, et il fallait passer deux fois sur chaque vêtement : une fois pour les questions, une fois pour la relecture.",
        "<b>Version actuelle.</b> La doublure s’ouvre sous la ligne qu’on touche, et les questions se posent au même endroit. On passe donc une seule fois sur chaque annonce, et on peut tout corriger sans changer d’écran.",
        "Une <a href=\"https://arxiv.org/abs/2102.09692\" target=\"_blank\" rel=\"noopener\">étude de 2021<span class=\"sr-only\"> (nouvel onglet)</span></a> auprès de 199 personnes m’a aidé à trancher un autre point : faire réfléchir la personne avant de lui donner l’avis de l’IA l’aide à garder un regard critique. L’app pose donc trois questions pour quatre annonces, et elle donne son avis après la réponse."] },

      { head: "L’identité" },
      { layout: 'full', caption: "Le logo empile deux étiquettes : l’annonce devant, sa doublure derrière. Le même dessin sert d’icône à l’app.", items: [
        im('logo', 2200, 1238, [1100, 2200], "Le logo Doublure, deux étiquettes rouges l’une sur l’autre suivies du nom en noir, sur fond clair. À droite, sur fond noir, le logo en blanc et l’icône de l’app, les deux étiquettes blanches sur un carré rouge, en trois tailles.")] },
      { layout: 'full', caption: "L’app reprend ces deux faces : le blanc pour l’annonce, le rouge pour sa doublure", items: [
        im('faces', 2200, 1238, [1100, 2200], "Deux téléphones côte à côte : l’annonce du t-shirt, blanche, avec ses photos et ses lignes, puis la même annonce avec la ligne « Taille » ouverte sur un panneau rouge qui montre l’étiquette.")] },
      { text: ["Dans l’app, le rouge est la voix de Doublure : ce qu’elle a lu, ce qu’elle demande. Le noir sert à agir, comme pour « Valider cette annonce ». Le reste est blanc, pour que les vêtements ressortent. Les prix reprennent la forme de l’étiquette du logo."] },

      { head: "Le design system" },
      { layout: 'pair', caption: "Le rouge lit et demande, le noir agit, et le reste laisse la place aux vêtements", items: [
        im('ds-couleurs', 1100, 960, [550, 1100], "Les cinq couleurs de Doublure et leur rôle : rouge quand l’app lit et demande, noir quand le vendeur agit, blanc pour l’annonce, gris clair derrière les photos, gris foncé pour le texte secondaire."),
        im('ds-textes', 1100, 960, [550, 1100], "Les huit tailles de texte de Doublure, de 50 à 13 pixels, en Familjen Grotesk blanc sur rouge, avec une phrase de l’app pour chacune.")] },
      { layout: 'pair', caption: "La question sur l’état du vêtement, et le bouton dans ses cinq états", items: [
        im('ds-question', 1100, 960, [550, 1100], "La question « Dans quel état est-il ? » de Doublure : la photo du hoodie avec trois marques entourées, puis quatre réponses, Neuf, Très bon état, Bon état et Satisfaisant."),
        im('ds-etats', 1100, 960, [550, 1100], "Le bouton « Valider cette annonce » au repos, survolé, appuyé, atteint au clavier et indisponible.")] },
      { text: [
        "Doublure s’utilise au pouce : son bouton principal fait 56 pixels de haut, et chaque zone à toucher en fait au moins 44. Le blanc sur le rouge a un contraste de 5,5 pour 1, au-dessus du minimum de 4,5 demandé pour bien lire.",
        "Le prototype avait fini avec 18 tailles de texte et 13 durées d’animation. Il en reste huit et trois. Seules les animations qui tournent en boucle et l’étiquette qui se balance gardent leur propre rythme.",
        "Doublure a sa propre documentation. Ses huit composants s’y manipulent comme dans l’app, avec leurs règles, leurs états et leurs valeurs."], cta: { href: "/proto/doublure/design-system/", label: "Ouvrir le design system" } },

      { head: "Où en est Doublure" },
      { text: [
        "<b>Ce qu’on peut essayer.</b> Le prototype se parcourt en entier, des photos à la publication, avec mes vraies photos et mes vraies annonces. La lecture des photos et la connexion à Vinted y sont simulées. Les annonces, elles, ont bien servi : sur les 10 que j’ai pu revérifier le 18 décembre 2026, 7 sont vendues.",
        "<b>Ce qu’il faudrait pour la sortir.</b> Vinted a une <a href=\"https://pro-docs.svc.vinted.com/\" target=\"_blank\" rel=\"noopener\">connexion officielle<span class=\"sr-only\"> (nouvel onglet)</span></a> pour publier depuis un autre outil. Elle est réservée à certains vendeurs professionnels, et <a href=\"https://www.vinted.fr/terms_and_conditions\" target=\"_blank\" rel=\"noopener\">ses conditions<span class=\"sr-only\"> (nouvel onglet)</span></a> interdisent les robots non autorisés. Doublure suppose donc que Vinted l’ouvre aux particuliers.",
        "<b>Ce qui la distingue.</b> D’après sa page, l’app <a href=\"https://apps.apple.com/app/id6761385561\" target=\"_blank\" rel=\"noopener\">VintSnap<span class=\"sr-only\"> (nouvel onglet)</span></a> écrit déjà une annonce à partir des photos, qu’on colle ensuite dans Vinted. Doublure ajoute la relecture : elle montre d’où vient chaque information, et elle pose une question quand la photo ne suffit pas.",
        "<b>La suite.</b> Pour l’instant, je suis le seul à l’avoir essayée. Je veux la confier à cinq vendeurs, avec leurs propres vêtements, pour mesurer le temps gagné et vérifier qu’ils repèrent une erreur glissée exprès."] },
      { head: "Comment c’est fabriqué" },
      { text: ["J’ai construit le prototype avec Claude Code, en HTML, CSS et JavaScript, et j’ai détouré les vêtements avec PhotoCraft. Il s’utilise au doigt, à la souris et au clavier, et ses animations s’arrêtent si le mouvement réduit est activé."] }
    ]
  },
  {
    id: 'wei',
    summary: 'Un BDE demande son devis dès l’accueil, et il sait ce qui se passe ensuite.',
    title: 'WEI & GO',
    tag: 'Live',
    kind: 'Refonte de site',
    role: 'Product design · Intégration',
    year: '2026',
    tools: 'Lovable, Claude Code, React, WordPress',
    link: 'https://wei-go.fr',
    linkLabel: 'Voir wei-go.fr',
    cover: { w: 800, tint: '#2d7a3a', card: true, wide: true },
    hero: { type: 'browser', ...im('hd-accueil', 2880, 1602, [1440, 2880], "Page d’accueil du site WEI & GO sur ordinateur : titre « Ton WEI, inoubliable. » sur une photo d’étudiants en rouge qui font la fête, boutons « Demander un devis » et « Voir nos séjours », bandeau de destinations."),
      phone: im('hd-accueil-mobile', 1170, 2694, [780, 1170], "Accueil du site WEI & GO sur mobile : titre « Ton WEI, inoubliable » en blanc et vert, bouton vert « Demander un devis » et bouton « Voir nos séjours ».", { sb: 'photo' }) },
    pitch: "J’ai refait tout le site de WEI & GO, la marque de voyages étudiants du groupe LEZGO. Les associations étudiantes demandent maintenant leur devis depuis l’accueil, en sachant ce qui est inclus et ce qui se passe ensuite. J’ai prototypé le site dans Lovable, je l’ai intégré avec Claude Code, et il est aujourd’hui en ligne.",
    facts: [['Client', 'Groupe LEZGO'], ['Rôle', 'Product design, prototypage, intégration'], ['Outils', 'Lovable, Claude Code, React, WordPress'], ['Contexte', 'Alternance']],
    story: true,
    gallery: [
      { brief: [
        ["Le problème", "Le bouton « Demande de devis » menait à la page Contact. Le formulaire y était rangé entre la présentation de l’équipe et les mentions légales."],
        ["Pour qui", "Les membres d’un BDE qui organisent le week-end d’intégration de leur école. Ils comparent plusieurs agences, souvent sur téléphone, et doivent convaincre leur bureau."],
        ["Mon rôle", "Seul au design et à l’intégration, jusqu’à la mise en ligne. Le site devait rester dans le WordPress du groupe, pour que l’équipe garde la main sur les contenus."]] },
      { head: 'Avant, après' },
      { layout: 'browser-pair', caption: 'L’accueil, avant puis après : six messages en carrousel, remplacés par une promesse et deux actions', items: [
        im('hd-avant-desktop', 2400, 1335, [800, 1600, 2400], "Ancien accueil de WEI and GO, capturé sur la Wayback Machine : menu sur fond gris clair, slogan en écriture manuscrite, photo d’un étudiant au mégaphone et titre « Week-End De Désintégration » en lettres manuscrites, avec un petit bouton « Demande de devis »."),
        im('hd-accueil', 2880, 1602, [1440, 2880], "Nouvel accueil : titre « Ton WEI, inoubliable. » sur une photo d’étudiants qui font la fête, boutons « Demander un devis » et « Voir nos séjours ».")] },
      { layout: 'phones', caption: 'Sur téléphone, avant puis après', items: [
        im('hd-avant-mobile', 1170, 2532, [780, 1170], "Ancien accueil sur mobile : logo, slogan manuscrit sur deux lignes et fil d’Ariane, puis une photo de piste de ski avec le bouton « Demande de devis ».", { sb: '#f2f2f2' }),
        im('hd-accueil-mobile', 1170, 2694, [780, 1170], "Nouvel accueil sur mobile : titre « Ton WEI, inoubliable » en blanc et vert, bouton vert « Demander un devis » et bouton « Voir nos séjours ».", { sb: 'photo' })] },
      { head: 'Quatre décisions' },
      { layout: 'aside', caption: '1. Une identité qui parle à des étudiants', text: "L’ancien site mélangeait quatre polices, dont deux manuscrites, sur un vert fluo. J’ai gardé une seule famille, Plus Jakarta Sans, du medium à l’extra-gras : le titre passe de 16 à 112 pixels et porte la promesse. Pour les couleurs, j’ai choisi un vert forêt et un crème pour l’ambiance, et un jaune pour le devis. Des animations donnent du rythme à la page, et l’accueil passe de seize à huit sections.", items: [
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
        im('hd-etapes-mobile', 1170, 2532, [780, 1170], "Section « C’est simple. » sur mobile : les quatre étapes empilées verticalement avec leurs icônes vertes.", { sb: '#f5f2ec' })] },
      { head: "Le design system" },
      { layout: 'pair', caption: "Cinq couleurs, une seule police, et la fin des titres en italique", items: [
        im('ds-couleurs', 1100, 960, [550, 1100], "Les cinq couleurs de WEI & GO : le vert de la marque, un vert profond pour l’ambiance, un crème pour respirer, le jaune du devis et un vert vif sur les photos."),
        im('ds-textes', 1100, 960, [550, 1100], "Huit tailles de texte du site en Plus Jakarta Sans, de 72 à 12 pixels. Le titre « C’est simple. » finit en italique vert.")] },
      { layout: 'pair', caption: "Les boutons, et deux des six blocs qui disent ce qui est inclus", items: [
        im('ds-boutons', 1100, 960, [550, 1100], "Quatre boutons arrondis sur fond vert foncé : « Devis gratuit » et « Demander un devis » en jaune, « Voir nos séjours » avec un simple contour, « Voir les séjours » en blanc."),
        im('ds-blocs', 1100, 960, [550, 1100], "Deux blocs du site sur fond vert foncé, Hébergement et Restauration, avec une icône au trait dans un carré arrondi, un titre et une phrase.")] },
      { text: [
        "Une page de voyages est pleine de photos, alors j’ai gardé peu de règles et je les répète partout. Une seule police, cinq couleurs principales et, sur l’accueil, des boutons arrondis. Le jaune attire l’œil vers la demande de devis, et les autres boutons restent blancs ou transparents.",
        "Les grands titres suivent tous le même modèle : une phrase courte, dont la fin passe en italique et en couleur. On reconnaît la marque même sans son logo.",
        "Les couleurs principales sont enregistrées comme variables dans le code du site. Pour la documentation, j’ai mesuré le site en ligne et recréé sept de ses composants. J’y note aussi ce que je reprendrais ensuite."], cta: { href: "/proto/wei-go/design-system/", label: "Ouvrir le design system" } },

      { head: 'Prototyper dans le code' },
      { text: [
        "Je n’ai pas fait de maquette Figma sur ce projet. J’ai prototypé directement dans Lovable, pour juger le parcours dans un vrai navigateur et sur téléphone, et pour comparer plusieurs versions d’une section en quelques minutes. Une fois la direction validée, j’ai repris le code avec Claude Code pour l’intégrer au WordPress, dans un thème enfant."] },
      { head: 'Et maintenant' },
      { text: [
        "<b>Le résultat.</b> L’équipe a validé la refonte, et elle est en ligne sur wei-go.fr : accueil, séjours, animations, devis, contact et blog.",
        "<b>Comment je la jugerais.</b> Je suivrais la part des visites qui aboutissent à une demande de devis, et le nombre de formulaires abandonnés en route.",
        "<b>Ce que je referais autrement.</b> Je n’ai pas testé le formulaire avec des BDE avant la mise en ligne. Aujourd’hui, je ferais cinq sessions courtes sur téléphone, pour vérifier que chaque champ se remplit sans hésitation."] }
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
    pitch: "QUASAR explique le système solaire aux adolescents. C’est un projet d’école sur un brief fictif pour Acadomia. J’ai remplacé le sommaire de chapitres par une carte de planètes à débloquer, avec trois mini-jeux.",
    facts: [['Contexte', 'Projet d’école, brief fictif'], ['Marque', 'Acadomia'], ['Cible', 'Adolescents'], ['Livrables', 'Logo, écrans mobiles, mini-jeux'], ['Outils', 'Figma, Illustrator, Photoshop']],
    cols: [
      ["La décision", "Une leçon devient vite une corvée quand on ne voit plus où l’on va. J’ai donc choisi une carte de progression. Les cadenas montrent ce qui reste à faire, les étoiles ce qui est acquis, et la cible connaît déjà ce modèle par les jeux mobiles."],
      ["Trois gestes, une même boucle", "Répondre à un quiz, placer les lunes de Mars sur leur orbite, trier les planètes. Le geste change pour garder l’attention, mais la boucle reste la même : une consigne courte, une action, puis un écran de réussite ou d’échec."],
      ["Mon rôle", "J’ai travaillé seul, de l’identité aux écrans. Les illustrations des planètes viennent d’une bibliothèque (Rizalmotret, The Noun Project), adaptées à l’univers."],
      ["Ce que je referais autrement", "Je n’ai pas testé l’application avec des adolescents. Ce serait la première étape : regarder si la carte suffit à comprendre où aller, sans explication."]
    ],
    gallery: [
      { head: 'Les écrans' },
      { layout: 'pair', caption: 'L’écran de chargement, puis la carte des niveaux à débloquer', items: [
        im('02-chargement', 1920, 2345, [800, 1600, 1920], "Écran de chargement de l’application Quasar sur deux maquettes d’iPhone, avec le mot « Loading... » en très grand."),
        im('05-maps', 1920, 1830, [800, 1600, 1920], "Deux écrans « Maps » : un chemin illustré au milieu d’une forêt relie les niveaux, dont « Quizz cosmique » et « Astéroïde ».")] },
      { layout: 'inset', caption: 'Le menu principal et sa barre de navigation', items: [
        im('03-menu', 1920, 1410, [800, 1600, 1920], "Écran « Menu » : la Terre au centre de l’écran et la barre de navigation annotée Accueil, Progression, Cours academia et Paramètre.")] },
      { layout: 'inset', caption: 'L’identité de QUASAR', items: [
        im('hero', 1920, 1250, [800, 1600, 1920], "Logo QUASAR, une orbite blanche traversée par une étoile, sur un fond spatial violet.")] },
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
    hero: { type: 'image', ...im('01-logo-anime-hd-poster', 1920, 1080, [800, 1440, 1920], "Animation du logo LCO, un soleil stylisé à rayons, et du nom « League of Legends Championship Overseas » sur un fond de vagues sous-marines bleues en mouvement.", { anim: '01-logo-anime-hd.anim.mp4', animS: '01-logo-anime-hd.anim-s.mp4', label: 'le logo animé' }) },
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
        im('07-trophee-rotation-hd-poster', 1400, 1400, [720, 1400], "Animation du trophée qui tourne sur lui-même sur fond gris, montrant la vague bleue enroulée dans le métal.", { anim: '07-trophee-rotation-hd.anim.mp4', animS: '07-trophee-rotation-hd.anim-s.mp4', label: 'le trophée qui tourne' })] },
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
        im('02-figurines-anime-poster', 1280, 640, [800, 1280], "Animation qui fait défiler les figurines de la série Tasty World, chacune dans un décor pastel lié à un plat : taco, croissant, sushi, pizza, macarons, ramen.", { anim: '02-figurines-anime.anim.mp4', label: 'les figurines' })] },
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
        im('04-saveurs-anime-poster', 1280, 720, [800, 1280], "Animation d’un sachet MEOOW! posé sur une étagère qui change de saveur, poulet, saumon puis bœuf.", { anim: '04-saveurs-anime.anim.mp4', label: 'le sachet qui change de saveur' })] },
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
