/* Documentation de Veto. Les composants utilisent la feuille de style du prototype, sans copie. */
import { $, $$, T, calme, jetons, ratio, nb, unite, feuille, apercu, composant, page, tableau } from '../../doc.js?v=1';
import { load, createPile, piece, mini, gesture } from '../pile.js?v=2';
import { ic, tag } from '../icones.js?v=1';

const [J, css] = await Promise.all([jetons('../tokens.json'), feuille(['../tokens.css', '../style.css'],
  '.cadre{container-type:inline-size}.duo{display:grid;gap:8px}.demi{max-width:384px;margin-inline:auto}.panel{border:2px solid var(--ink);border-radius:var(--r);overflow:hidden}.panel .acts{position:static;padding:16px 28px 20px}.panel .st.m{display:none}.ideas,.why,.diffs,.ctl,.back,.flags{margin-top:0}.lignes{display:grid;gap:14px;justify-items:start}.steps{display:block;padding:0}.flags{display:grid;grid-template-columns:minmax(0,280px);justify-content:center;margin:0;padding:0;overflow:visible}.acts,.panel .acts{grid-template-columns:1fr}.slab,.panel .slab{animation:none}'), load('../')]);
const by = (id, nom, etat) => `<p class="by">${mini(id)}<b>${nom}</b>${etat}</p>`;

/* ---------- l'ouverture ---------- */
const pile = createPile($('#pile'), { reduced: calme.matches });
const SURF = {
  travail: ['Jaune : l’équipe a la main. Les pièces se posent l’une après l’autre, je n’ai rien à faire.', ['scout', 'viral']],
  lire: ['Ivoire : un livrable est arrivé. Le Maître l’a contrôlé, je peux le lire.', ['scout', 'viral', 'master1']],
  decider: ['Noir : la dalle se pose sur la pile et tout s’arrête. La suite dépend de ma réponse.', ['scout', 'viral', 'master1', 'you1']]
};
let tour = 0;
async function surface(s, muet) {
  const n = ++tour, [t, L] = SURF[s];
  $('#haut').dataset.surface = s; $('#surface-dit').innerHTML = T(t);
  $$('#surfaces button').forEach(b => b.setAttribute('aria-pressed', b.dataset.s === s));
  $('meta[name=theme-color]').content = s === 'decider' && innerWidth > 960 ? '#17151c' : '#ffd21a';
  for (const id of [...pile.ids].reverse()) if (!L.includes(id)) await pile.remove(id);
  for (const id of L) { if (n !== tour) return; if (!pile.has(id)) { const p = pile.add(id); if (!muet) await p; } }
}
$('#surfaces').onclick = e => { const b = e.target.closest('button'); if (b) surface(b.dataset.s); };
surface('lire', true);

/* ---------- les règles, sur de vrais morceaux ---------- */
const FRAG = {
  voix: `<div class="lignes">${tag('wait', 'À valider')}<button class="btn yes">Oui, valider le script</button></div>`,
  qui: `<div class="lignes">${by('writer', 'Créateur', tag('wait', 'À valider'))}${by('master1', 'Maître', tag('done', 'Contrôlé'))}</div>`,
  raison: '<button class="btn reason" style="margin:0"><b>Fin devinée</b><span>Règle possible : personne ne doit deviner la fin à la moitié du texte</span></button>'
};
$$('[data-frag]').forEach(e => apercu(e, css, FRAG[e.dataset.frag]));

/* ---------- couleurs ---------- */
const v = n => J.de(n).valeur;
$('#surf').innerHTML = T([['surface', 'Ivoire', 'Je lis', 'text'], ['voice', 'Jaune', 'L’équipe travaille ou demande', 'on-voice'], ['action', 'Encre', 'Je décide', 'on-action']].map(([n, nom, r, t]) =>
  `<button type="button" data-copier="var(--color-${n})" aria-label="Copier color-${n}" style="background:${v('color-' + n)};color:${v('color-' + t)}"><b>${nom}</b><span>${r}</span><span class="bas"><code class="copier">color-${n}</code>${v('color-' + n)}<br>Texte à ${nb(ratio(v('color-' + n), v('color-' + t)))} pour 1</span></button>`).join(''));
$('#serv').innerHTML = T([['sunken', 'Bloc en retrait', 'text'], ['voice-soft', 'Jaune clair', 'text'], ['text-muted', 'Texte secondaire', 'surface'], ['border', 'Séparation', ''], ['action-hover', 'Encre survolée', 'on-action']].map(([n, nom, t]) =>
  `<button type="button" data-copier="var(--color-${n})" aria-label="Copier color-${n}"><i style="background:${v('color-' + n)}"></i><b>${nom}</b><span>${J.de('color-' + n).role}</span><code class="copier">${v('color-' + n)}${t ? `, ${nb(ratio(v('color-' + n), v('color-' + t)))} pour 1` : ''}</code></button>`).join(''));

/* ---------- texte ---------- */
$('#ech').innerHTML = T([[8, 860, 1.02, '-.03em', 'Le Créateur écrit le script'], [7, 800, 1.08, '-.022em', 'Choisis trois idées sur cinq'], [6, 800, 1.12, '-.022em', 'Peut-on tourner ce script ?'], [5, 800, 1.12, '-.02em', 'Trois images à trancher'], [4, 760, 1.2, '-.01em', '2 versions recalées au test de lecture'], [3, 450, 1.45, '0', 'Les lecteurs de 14 et 18 ans devinaient la fin. Le Créateur a trouvé une autre ruse, et le script est passé.'], [2, 650, 1.4, '0', 'Encore 2 idées à choisir'], [1, 500, 1.4, '-.01em', 'Décision 2 sur 3']].map(([n, g, l, a, t]) =>
  `<div class="ech"><small><b>text-${n}, ${unite(v('text-' + n))}</b>${J.de('text-' + n).role}</small><p style="font-size:var(--text-${n});font-weight:${g};line-height:${l};letter-spacing:${a}${n === 1 ? ';font-family:Mono,monospace;font-stretch:90%' : ''}">${t}</p></div>`).join(''));

/* ---------- pièces ---------- */
const PCS = [['scout', 'Éclaireur', 'Son objectif cherche, puis se fixe'], ['viral', 'Viralité', 'L’étoile tourne d’un cran'], ['writer', 'Créateur', 'Une feuille glisse en place'], ['maker', 'Producteur', 'Les images s’allument une à une'], ['master1', 'Maître', 'Une pièce passe au contrôle'], ['you', 'Toi', 'La dalle se pose, tout s’arrête']];
$('#pcs').innerHTML = T(PCS.map(([k, n, t]) => `<button type="button" aria-pressed="false" data-k="${k}">${piece(k)}<b>${n}</b><span>${t}</span></button>`).join(''));
const poser = (n, ms) => calme.matches ? 0 : n.animate([{ transform: 'translateY(-26px)', opacity: 0 }, { opacity: 1, offset: .35 }, { transform: 'none', opacity: 1 }], { duration: ms, easing: v('ease-out') });
$$('#pcs button').forEach(b => { b.onclick = () => { $$('#pcs button').forEach(x => x.setAttribute('aria-pressed', x === b)); const s = $('svg', b); b.dataset.k === 'you' ? poser(s, 400) : gesture(s); }; });

/* ---------- mouvement ---------- */
const MVT = [
  ['time-1', 'Répondre', 'Un bouton s’enfonce de 3 % dès l’appui. On sait que le geste est reçu.', '<span class="b">Garder</span>', (p, ms) => p.firstElementChild.animate([{ transform: 'none' }, { transform: 'scale(.97)' }, { transform: 'none' }], { duration: ms * 2, easing: v('ease-out') })],
  ['time-2', 'Changer d’écran', 'Le nouveau contenu monte de 8 px. L’ancien disparaît tout de suite, on n’attend pas.', '<span class="doc">Trois images à trancher</span>', (p, ms) => p.firstElementChild.animate([{ opacity: 0, transform: 'translateY(8px)' }, { opacity: 1, transform: 'none' }], { duration: ms, easing: v('ease-out') })],
  ['time-3', 'Poser la dalle', 'Elle tombe de 24 px et s’arrête net. C’est le mouvement le plus lent, parce qu’il me rend la main.', piece('you'), (p, ms) => poser(p.firstElementChild, ms)]
];
$('#mvt').innerHTML = T(MVT.map(([n, h, t, d], i) => `<div><div class="piste">${d}</div><h3>${h}, ${unite(v(n))}</h3><p>${t}</p><button type="button" class="rejouer" data-m="${i}" aria-label="Rejouer : ${h}">Rejouer</button></div>`).join(''));
$$('.rejouer').forEach(b => { b.onclick = () => { if (!calme.matches) MVT[b.dataset.m][4]($$('.piste')[b.dataset.m], parseInt(v(MVT[b.dataset.m][0]))); }; });

/* ---------- composants ---------- */
const cl = k => /^(hover|focus|active)$/.test(k) ? ` is-${k}` : '';
const IDEES = [['Dans cette ville, les jeux de la cour sont pour de vrai', 'La balle aux prisonniers fait de vrais prisonniers.', 'deux jeux au plus, rien de mortel.', '2,5'], ['Chaque gros mot te fait pousser une moustache', 'Mamie dit « zut » et la moustache pousse en direct.', 'trop proche d’un épisode récent.', '2,5']];
const equipe = (id, n, t, k, l) => `<li class="${k}${id === 'you' ? ' gate' : ''}"><div>${mini(id)}<span class="nm"><b>${n}</b><i>${t}</i></span><span class="st ${k}">${ic(k)}<span class="sr">${l}</span></span></div></li>`;
const COMP = [
  { id: 'bouton', nom: 'Bouton', quoi: 'Il porte ma décision. Le oui est plein, le non est un contour, et les deux disent ce qui va se passer.', large: 344,
    etats: { '': 'Repos', hover: 'Survol', focus: 'Clavier', active: 'Appui', off: 'Pas encore possible', envoi: 'Envoi' },
    vue: k => `<div class="duo"><button class="btn yes${cl(k)}"${k === 'off' ? ' aria-disabled="true"' : k === 'envoi' ? ' disabled' : ''}>Oui, valider le script</button><button class="btn no${cl(k)}"${k === 'envoi' ? ' disabled' : ''}>Non, faire réécrire</button></div>`,
    oui: ['Pour répondre à la question posée juste au-dessus.', 'Toujours le oui avant le non, à la même place sur tous les écrans.'], non: ['Un libellé qui ne veut rien dire tout seul, comme « Valider ».', 'Un bouton jaune : le jaune est la voix de l’équipe.'],
    acc: 'Quand il manque une réponse, le bouton utilise aria-disabled : il reste atteignable au clavier, et l’activer amène à ce qui manque.', val: ['color-action', 'color-on-action', 'color-action-hover', 'control-height', 'control-weight', 'radius-control', 'time-1'] },
  { id: 'question', nom: 'Question', quoi: 'Le panneau de décision. Il pose une seule question et annonce ce que chaque réponse déclenche.', large: 400,
    etats: { '': 'Il manque une réponse', prete: 'Prête' },
    vue: k => `<section class="panel"><div class="pbody"><div class="slab">${piece('you')}</div><p class="kick">${mini('you')}À toi de décider<span class="mono">Décision 3 sur 3</span></p><h2>Ces images peuvent-elles partir au montage ?</h2><p class="st">${k ? 'Les trois images sont tranchées' : 'Encore 1 image à trancher'}</p><dl class="if"><div><dt>${ic('done')}Si tu dis oui</dt><dd>Le Producteur calcule et monte la vidéo avec tous les plans.</dd></div><div><dt>${ic('back')}Si tu dis non</dt><dd>Le Producteur refait les images, puis le Maître les recontrôle.</dd></div></dl></div><div class="acts"><button class="btn yes" aria-disabled="${!k}">Oui, lancer la vidéo</button><button class="btn no">Non, tout refaire</button></div></section>`,
    oui: ['Quand la suite dépend vraiment de moi : trois fois par vidéo.', 'Avec les deux conséquences écrites, même quand elles semblent évidentes.'], non: ['Pour une simple confirmation ou une information.', 'Deux questions dans le même panneau.'],
    acc: 'Le panneau est nommé par sa question. Son arrivée est annoncée dans une zone aria-live, sans déplacer la lecture en cours.', val: ['color-surface', 'color-sunken', 'color-text-muted', 'text-6', 'stroke'] },
  { id: 'etat', nom: 'État', quoi: 'Une étiquette courte qui dit où en est un livrable. Un mot, un pictogramme et une surface : jamais une couleur seule.', large: 420,
    etats: { wait: 'À toi', work: 'En cours', done: 'Fait', retour: 'Renvoyé' },
    vue: k => `<div class="lignes" style="justify-items:center">${k === 'retour' ? by('master1', 'Maître', `<span class="tag work">${ic('back')}Renvoyé</span>`) : k === 'work' ? by('maker', 'Producteur', tag('work', 'En cours')) : k === 'done' ? by('writer', 'Créateur', tag('done', 'Tranché')) : by('writer', 'Créateur', tag('wait', 'À valider'))}</div>`,
    oui: ['À côté du nom de l’agent concerné.', 'Avec un mot que je pourrais dire à voix haute.'], non: ['Pour compter ou noter quelque chose.', 'Du vert ou du rouge : ces couleurs désignent déjà des agents.'],
    acc: 'Le pictogramme est masqué aux lecteurs d’écran, le mot suffit. Chaque état se distingue aussi en noir et blanc.', val: ['color-voice', 'color-action', 'radius-s', 'text-1'] },
  { id: 'equipe', nom: 'Équipe', quoi: 'La liste des cinq agents et de moi, dans l’ordre du travail. Elle répond à « qui fait quoi, maintenant ? ».', large: 300, fond: 'jaune',
    etats: { '': 'L’équipe travaille', moi: 'À moi de décider' },
    vue: k => `<ol class="steps">${equipe('scout', 'Éclaireur', '6 idées trouvées', 'done', 'Fait')}${equipe('viral', 'Viralité', 'Idées notées sur 3', 'done', 'Fait')}${k ? equipe('writer', 'Créateur', 'Script écrit', 'done', 'Fait') : equipe('writer', 'Créateur', 'Écrit le script', 'work', 'En cours')}${equipe('maker', 'Producteur', 'Fabrique la vidéo', 'next', 'À venir')}${equipe('master1', 'Maître', '2 versions recalées', 'done', 'Fait')}${k ? equipe('you', 'Toi', 'Valide le script', 'wait', 'À toi') : equipe('you', 'Toi', 'Décide en dernier', 'next', 'À venir')}</ol>`,
    oui: ['En permanence à côté du travail en cours, sur ordinateur.', 'Avec un résultat précis quand l’agent a fini : « 6 idées trouvées ».'], non: ['Une barre de progression ou un pourcentage inventé.', 'Plus d’un agent marqué en cours à la fois.'],
    acc: 'C’est une liste ordonnée. L’état, montré par un pictogramme, est aussi écrit pour les lecteurs d’écran.', val: ['color-voice', 'color-voice-soft', 'color-action', 'text-2', 'text-1'] },
  { id: 'controle', nom: 'Contrôle', quoi: 'Le résumé du Maître : ce qu’il a renvoyé avant que le travail n’arrive jusqu’à moi.', large: 680,
    vue: () => `<section class="ctl" aria-label="Le contrôle du Maître">${piece('master1')}<div><p class="ck">Contrôle du Maître</p><h3>2 versions recalées au test de lecture</h3><p>Les lecteurs de 14 et 18 ans devinaient la fin. Le Créateur a trouvé une autre ruse, et le script est passé.</p></div></section>`,
    oui: ['En haut de chaque livrable, avant le contenu.', 'En commençant par ce qui a été refusé : c’est l’information utile.'], non: ['Pour rassurer sans rien dire, comme « Tout est bon ».', 'Pour remplacer ma décision.'],
    acc: 'La section a un nom, on peut donc y aller directement. La pièce est décorative et n’est pas lue.', val: ['color-sunken', 'radius-m', 'text-4', 'text-2'] },
  { id: 'choix', nom: 'Choix', quoi: 'Une idée à garder ou à laisser, avec ses chances et la preuve qui les justifie.', large: 760,
    etats: { '': 'Libre', on: 'Choisie', plein: 'Nombre atteint' },
    vue: k => `<div class="cadre"><div class="ideas">${IDEES.map((p, i) => `<label class="idea"><input type="checkbox"${k && !i ? ' checked' : ''}${k === 'plein' && i ? ' disabled' : ''}><span><b class="h3">${p[0]}</b><p>${p[1]} <span class="fix">À régler : ${p[2]}</span></p></span><span class="proof"><b>${p[3]}<small> sur 3</small></b>${i ? 'Sans référence' : 'Référence : 2,5 M de vues en 1 jour'}</span></label>`).join('')}</div></div>`,
    oui: ['Quand je peux en choisir plusieurs, avec un nombre attendu.', 'Avec le défaut de l’idée, pas seulement ses qualités.'], non: ['Une note sans explication.', 'Bloquer les autres choix sans dire combien il en faut.'],
    acc: 'Toute la ligne est l’étiquette de la case : la cible est large. Au-delà du nombre attendu, les autres cases sont désactivées.', val: ['color-voice', 'color-action', 'color-border', 'radius-s', 'text-6'] },
  { id: 'avant-apres', nom: 'Avant-après', quoi: 'Il montre uniquement les phrases qui ont changé, pour ne pas relire tout le script.', large: 680,
    vue: () => '<div class="diffs"><div class="diff"><h4>Phrase 1</h4><p><s><span class="sr">Avant : </span>Dans cette ville, les jeux de la cour sont pour de vrai.</s><ins><span class="sr">Après : </span>Dans ma cour, les jeux sont pour de vrai.</ins></p></div></div>',
    oui: ['Dès qu’un livrable revient avec des modifications.', 'Phrase par phrase, en disant laquelle.'], non: ['Pour un texte entièrement réécrit : mieux vaut le relire.', 'Du rouge et du vert pour seule différence.'],
    acc: 'Les mots « Avant » et « Après » sont lus avant chaque version. Le barré et la graisse suffisent à les distinguer sans couleur.', val: ['color-sunken', 'color-voice-soft', 'color-text-muted', 'text-3'] },
  { id: 'arbitrage', nom: 'Arbitrage d’image', quoi: 'Un plan signalé par le Maître, à garder ou à refaire. Le jaune disparaît une fois la réponse donnée.', large: 280,
    etats: { '': 'À trancher', keep: 'Gardée', redo: 'À refaire' },
    vue: k => `<div class="flags"><div class="flag"><button class="pic" aria-label="Voir en grand : Le mur"><img src="../img/s24.webp" alt=""><span class="mono">1/3</span></button><h3>Le mur</h3><p>Le mur est à l’ombre.</p><div class="pair${k ? ' done' : ''}" role="group" aria-label="Le mur"><button data-d="keep" aria-pressed="${k === 'keep'}">Garder</button><button data-d="redo" aria-pressed="${k === 'redo'}">Refaire</button></div></div></div>`,
    agir: (r, voir) => $$('.pair button', r).forEach(b => { b.onclick = () => { const d = b.dataset.d; voir(d); $(`[data-d=${d}]`, r).focus(); }; }),
    oui: ['Quand une réponse rapide suffit, image par image.', 'Avec le défaut écrit sous l’image.'], non: ['Pour les 59 plans sans défaut signalé : ils restent consultables.', 'Un glissement comme seul moyen de répondre.'],
    acc: 'Les deux réponses forment un groupe nommé par le plan, et aria-pressed indique la réponse choisie. On peut changer d’avis.', val: ['color-voice', 'color-sunken', 'color-action', 'radius-m', 'target'] },
  { id: 'refus', nom: 'Refus', quoi: 'Dire non ouvre une courte liste de raisons. L’agent reçoit la mienne, et je peux en faire une règle.', large: 560,
    etats: { '': 'Pourquoi ce refus ?', fait: 'Le travail revient', regle: 'Règle ajoutée' },
    vue: k => k ? `<div class="back">${ic('back')}<p><b>Refusé : fin devinée.</b> Le Créateur a recommencé avec ta raison.</p>${k === 'regle' ? tag('done', 'Règle ajoutée') : '<button class="btn small">En faire une règle</button>'}</div>`
      : `<fieldset class="why"><legend>Pourquoi ce refus ?</legend><p>Le Créateur recevra ta raison.</p>${[['Pas clair', 'une seule règle par histoire, dite en une phrase'], ['Pas assez drôle', 'un gag qu’on voit à l’image dans chaque phrase'], ['Fin devinée', 'personne ne doit deviner la fin à la moitié du texte']].map(w => `<button class="btn reason"><b>${w[0]}</b><span>Règle possible : ${w[1]}</span></button>`).join('')}</fieldset>`,
    agir: (r, voir, k) => { if (!k) $$('.reason', r).forEach((b, i) => { b.onclick = () => { if (i === 2) voir('fait'); }; }); const b = $('.btn.small', r); if (b) b.onclick = () => voir('regle'); },
    oui: ['À chaque refus, avant de relancer l’agent.', 'Avec trois raisons propres à l’étape en cours.'], non: ['Un champ libre obligatoire : il décourage de dire non.', 'Ajouter une règle sans me le demander.'],
    acc: 'Les raisons sont dans un groupe dont le titre est la question. Quand la liste s’ouvre, le focus y va. Dans cet aperçu, seule « Fin devinée » mène à la suite.', val: ['color-action', 'color-sunken', 'control-weight', 'text-2'] }
];
COMP.forEach(c => { $('#nav-comp').insertAdjacentHTML('beforeend', T(`<li><a href="#${c.id}">${c.nom}</a></li>`)); $('#comp').append(composant(c, css, J)); });
tableau($('#tab'), J);
page();
