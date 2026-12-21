import { load, createPile, piece, mini, gesture } from './pile.js?v=1';
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches, narrow = () => innerWidth <= 960;
const fr = n => String(n).replace('.', ','), nf = n => n.toLocaleString('fr-FR').replace(/\s/g, '\u202f'), pl = (n, s) => `${n} ${s}${n > 1 ? 's' : ''}`;
// espaces fines avant la ponctuation double : posées à l’affichage, une fois pour toutes
const fine = t => t.replace(/ (?=[:;?!»])/g, '\u202f').replace(/« /g, '«\u202f').replace(/(\d) (?=(h|M|s|an|ans|jours?|secondes|vues|\d\d)\b|€)/g, '$1\u00a0');
const T = h => h.split(/(<[^>]*>)/).map((p, i) => i % 2 ? p : fine(p)).join('');   // le texte, jamais les balises

/* ---------- vraies données de la chaîne GinzBlox, décembre 2026 ---------- */
let NEED = 3;
const LOCAL = new URLSearchParams(location.search).has('local'), API = location.port === '5179' ? '' : 'http://127.0.0.1:5179';
let LIVE = null;   // l’état réel de la chaîne, lu par veto_local.py
const IDEAS = [
  ['Dans cette ville, les jeux de la cour sont pour de vrai', 'La balle aux prisonniers fait de vrais prisonniers. Milo, toujours choisi en dernier, doit libérer son meilleur ami avant la sonnerie.', 'deux jeux au plus, rien de mortel.', 2.5, '2,5 M de vues en 1 jour'],
  ['Chaque gros mot te fait pousser une moustache', 'Mamie dit « zut » et la moustache pousse en direct. Milo doit la sauver avant le repas du dimanche.', 'trop proche d’un épisode récent.', 2.5, ''],
  ['Chocolatine contre Pain au chocolat', 'Deux camps se détestent au collège. Milo dit « croissant » et mange seul.', 'trouver une chute à nous, pas celle de la référence.', 2, '6 M de vues en 1 jour'],
  ['À 21 h, toute la rue dit la même phrase', 'Les parents surgissent à chaque fenêtre : « Au lit ! » Un soir, le père de Milo se tait.', 'la cause reste à inventer.', 2, '13,4 M de vues en 2 jours'],
  ['À 12 ans, tu retrouves les réflexes de ta vie d’avant', 'Milo ronronne et retombe toujours sur ses pieds. Il doit prouver qui il était.', 'la règle ne se voit pas à l’image.', 1, '18 M de vues en 5 jours']];
const DIFF = [['Phrase 1', 'Dans cette ville, les jeux de la cour sont pour de vrai.', 'Dans ma cour, les jeux sont pour de vrai.'], ['Phrase 18, la dernière', 'Le lendemain, tout le monde veut me prendre. Moi, je prends Yanis.', 'Le lendemain, tout le monde veut me prendre. Moi, je prends Yanis. Et le pigeon.']];
const LINES = [[1, DIFF[0][2]], [2, 'Au loup, le loup a de vrais crocs. Le surveillant en a encore la trace sur les fesses.'], [3, 'À la balle aux prisonniers, si tu es touché, tu vas en prison. Une vraie cage, avec un gros cadenas.'], [4, 'Kevin y est depuis la rentrée. Il a une barbe.'], [5, 'Je m’appelle Milo, j’ai douze ans, et je n’attrape jamais rien : je suis choisi en dernier, même après le pigeon.'], [6, 'Sauf quand Yanis est capitaine. Lui, il dit toujours : « Je prends Milo ! »'], [7, 'Aujourd’hui, il y a un nouveau : Bazooka. Son ballon traverse le mur de la cantine.'], [8, 'Il touche Yanis : direct dans la cage.'], [9, 'Puis il me regarde : « À ton tour, le pigeon. »'], [10, 'Je me cache derrière le surveillant. Touché : le surveillant part en prison.'], [11, 'Je grimpe dans l’arbre. Touché : l’arbre part en prison.'], [12, 'Je lève le pouce : « Pouce ! » Bazooka rigole : « Pouce, c’est pour les bébés. »'], [13, 'Il tire. Le ballon m’arrive en pleine tête. Boum.'], [14, 'Toute la cour attend que je parte en prison. Mais rien ne se passe.'], [15, 'C’est là que je comprends : la tête, ça ne compte pas. Même ici.'], [16, 'Bazooka tire encore. Je renvoie de la tête, en plein dans ses fesses. Prison.'], [17, 'Dernière tête, dans le cadenas : la cage s’ouvre. Yanis est libre. Kevin aussi, avec sa barbe.'], [18, DIFF[1][2]]];
const FLAGS = [['s24', 'Le mur', 'Le mur de la cantine est à l’ombre.'], ['s34', 'L’arbre', 'Le plan est chargé en barreaux.'], ['s44', 'L’attente', 'Le plan est chargé en barreaux.']];
const OKS = [['s01', 'la cour'], ['s03', 'le loup'], ['s10', 'la cage'], ['s17', 'le pigeon'], ['s30', 'la touche'], ['s40', 'le vol'], ['s50', 'le renvoi']];
const VIDS = [['Tu as 100 pas par jour', 31685, 7], ['Quand on te dit merci, tu prends 1 an', 27831], ['Personne n’a de genoux', 26256], ['Tu as 3 vies', 24358], ['Ce que tu caches grandit', 23056], ['Chacun n’a droit qu’à un million de mots', 22477], ['On voit tes vrais amis', 11631], ['Les jeux de la cour sont pour de vrai', 11214], ['Chaque mensonge te fait rétrécir', 9224], ['La honte rend les gens transparents', 7588], ['Ta batterie s’affiche au-dessus de ta tête', 7035], ['Noël n’arrive que si tu offres un cadeau', 6451], ['Chaque mot coûte 1 €', 5825], ['Ta chaise est vissée à ton meilleur pote', 4431, 9], ['Un cookie après 20 h est interdit', 3813], ['T’as soif à 3 h du matin', 3608], ['300 voisins, une seule salle de bain', 3455]];
const RULES = [['Un agent qui n’a rien lu doit comprendre le script', 'Nouvelle : une vidéo notée 9 est sortie sans être comprise', '13 décembre'], ['Le héros a un prénom', 'Remplace : héros sans nom (« moi », « il »)', '8 décembre'], ['Fin sur la chute, question en commentaire', 'Remplace : la dernière phrase est une question', '8 décembre'], ['Partir de vidéos à 1 M de vues en 7 jours ou moins', 'Remplace : vidéos à 1 M de vues, de tout âge', '8 décembre'], ['80 secondes au maximum', 'Remplace : 30 à 45 s, puis 60 à 75 s, puis 70 à 90 s', '7 décembre'], ['Images de contrôle en pleine taille', 'Remplace : planches à mi-taille', '5 décembre']];
// un refus a toujours une raison : l’agent la reçoit, et elle peut devenir une règle
const WHY = {
  ideas: [['Déjà fait', 'Aucune idée trop proche d’un épisode récent'], ['Preuve faible', 'Pas d’idée sans une vidéo de référence qui a marché'], ['Pas pour mon public', 'Une situation que tout jeune de 10 à 16 ans a vécue']],
  script: [['Pas clair', 'Une seule règle par histoire, dite en une phrase'], ['Pas assez drôle', 'Un gag qu’on voit à l’image dans chaque phrase'], ['Fin devinée', 'Personne ne doit deviner la fin à la moitié du texte']],
  shots: [['Trop sombre', 'Le sujet de chaque plan se voit sur un petit téléphone'], ['Personnages collés', 'Aucun personnage n’en traverse un autre'], ['Texture manquante', 'Aucun mur ni sol sans texture']] };

/* ---------- la chaîne : cinq rôles, trois décisions. Deux axes, pas un sixième agent. ---------- */
const FLOOR = { scout: ['Éclaireur', 'trouve les idées'], viral: ['Viralité', 'les note'], you1: ['Décision 1', 'choisir les idées', 'ideas'], writer: ['Créateur', 'écrit le texte'], you2: ['Décision 2', 'valider le texte', 'script'], maker: ['Producteur', 'fabrique les images'], master: ['Maître', 'les contrôle'], you3: ['Décision 3', 'trancher les images', 'shots'], film: ['La vidéo', 'part en calcul', 'end'] };
const ORDER = Object.keys(FLOOR), on = new Set(), GATE = { ideas: 'you1', script: 'you2', shots: 'you3' }, GATES = ['ideas', 'script', 'shots'];
const NAME = { scout: 'L’Éclaireur', viral: 'Viralité', writer: 'Le Créateur', maker: 'Le Producteur', master: 'Le Maître' };
const VIEW_OF = { viral: 'ideas', you1: 'ideas', writer: 'script', you2: 'script', maker: 'shots', master: 'shots', you3: 'shots', film: 'end' };
// des pictogrammes d’état, distincts des couleurs des rôles : le vert du Maître ne veut pas dire « validé »
const ICON = { wait: '<path d="M5 3.5h2.4v9H5zM8.6 3.5H11v9H8.6z"/>', done: '<path d="M2.6 8.4 4.3 6.7l2.4 2.4 5-5L13.4 5.8l-6.7 6.7z"/>', work: '<path d="M8 2a6 6 0 1 1-6 6h2.2A3.8 3.8 0 1 0 8 4.2z"/>', next: '<path fill-rule="evenodd" d="M8 2.5a5.5 5.5 0 1 1 0 11 5.5 5.5 0 0 1 0-11zm0 2a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7z"/>', back: '<path d="m3.5 5.2 1.7-1.7L8 6.3l2.8-2.8 1.7 1.7L9.7 8l2.8 2.8-1.7 1.7L8 9.7l-2.8 2.8-1.7-1.7L6.3 8z"/>', film: '<path d="M4.5 2.8v10.4L13 8z"/>' };
const ic = k => `<svg class="ic" viewBox="0 0 16 16" aria-hidden="true">${ICON[k]}</svg>`;
const tag = (k, t) => `<span class="tag ${k}">${ic(k)}${t}</span>`;
const by = (id, state) => `<p class="by">${mini(id)}<b>${FLOOR[id] ? FLOOR[id][0] : 'Toi'}</b>${state || ''}</p>`;

const S = { saved: '', error: '', page: 'now', step: 'ideas', busy: 'start', picked: new Set(), dec: {}, back: {}, added: [], asking: false, sending: false };
const OPEN = ['ideas', 'script', 'shots', 'end'];
const reach = () => on.has('film') ? 'end' : on.has('you2') ? 'shots' : on.has('you1') ? 'script' : 'ideas';
const decided = s => on.has(GATE[s]);
let pile = { add: async () => {}, remove: async () => {}, has: () => false, clear() {} };
const pause = ms => new Promise(r => setTimeout(r, reduced ? 0 : ms));
const read = ms => new Promise(r => setTimeout(r, reduced ? 1100 : ms));   // sans mouvement, il faut quand même le temps de lire
const put = async id => { on.add(id); chrome(); if (id !== 'film') await pile.add(id); };

/* ---------- le cadre : la pile, les étapes, le repère des trois décisions ---------- */
function state(id) {
  const g = FLOOR[id][2], cur = S.busy && ({ start: 'scout', notes: 'viral', rewrite: 'writer', save: 'you1' }[S.busy] || S.busy) === id;
  if (cur) return ['work', 'En cours'];
  if (GATES.includes(g) && !on.has(id) && !S.busy && reach() === g) return ['wait', 'À toi'];
  if (on.has(id)) return ['done', id.startsWith('you') ? 'Tranché' : id === 'film' ? 'Lancée' : 'Fait'];
  return ['next', 'À venir'];
}
function chrome() {
  const r = OPEN.indexOf(reach());
  $('#steps').innerHTML = ORDER.map(id => {
    const [a, b, v] = FLOOR[id], [k, t] = state(id), go = VIEW_OF[id], ok = go && OPEN.indexOf(go) <= r && !S.busy && (k !== 'next' || id.startsWith('you'));
    const body = `${id === 'film' ? ic('film') : mini(id)}<span class="nm"><b>${a}</b><i>${b}</i></span><span class="st ${k}">${ic(k)}<span class="t">${t}</span></span>`;
    const cur = S.page === 'now' && !S.busy && go === S.step && v;
    return `<li class="${k}${v ? ' gate' : ''}">${ok ? `<button data-go="${go}"${cur ? ' aria-current="step"' : ''}>${body}</button>` : `<div>${body}</div>`}</li>`;
  }).join('');
  const now = S.busy ? -1 : GATES.indexOf(S.step), at = GATES.indexOf(reach());
  $('#track').innerHTML = `<p class="mono" id="tn">${at < 0 ? 'Trois décisions prises' : `Décision ${at + 1} sur 3`}</p><ol aria-labelledby="tn">${GATES.map((g, i) => {
    const k = decided(g) ? 'done' : i === at && !S.busy ? 'wait' : 'next', lab = ['Idées', 'Texte', 'Images'][i], ok = OPEN.indexOf(g) <= r && !S.busy;
    const t = `${ic(k)}<span>${lab}</span><span class="sr">, ${k === 'done' ? 'tranchée' : k === 'wait' ? 'en attente de ta réponse' : 'à venir'}</span>`;
    return `<li class="${k}">${ok ? `<button data-go="${g}"${S.page === 'now' && i === now ? ' aria-current="step"' : ''}>${t}</button>` : `<span>${t}</span>`}</li>`; }).join('')}</ol>`;
}

/* ---------- ce qu’il faut examiner ---------- */
const back = s => { const b = S.back[s]; return b ? `<div class="back">${ic('back')}<p><b>Refusé : ${b.why[0].toLowerCase()}.</b> ${b.who} a recommencé avec ta raison. Dans cette démo, il rend la même chose.</p>${b.added ? `<span class="tag done">${ic('done')}Règle ajoutée</span>` : '<button class="btn small" data-rule>En faire une règle</button>'}</div>` : ''; };
const head = (id, s, h, t) => `<header class="lede">${by(id, decided(s) ? tag('done', 'Tranché') : tag('wait', 'À valider'))}<h2 tabindex="-1">${h}</h2><p class="from">${t}</p></header>${back(s)}`;
const VIEW = {
  ideas: () => `${head('viral', 'ideas', LIVE ? `Choisis jusqu’à trois idées sur ${IDEAS.length}` : 'Choisis trois idées sur cinq', LIVE ? `Notées le ${dateFr(LIVE.pitches.date)}. Ta réponse est attendue depuis ${pl(LIVE.pitches.attente_jours, 'jour')}.` : 'Viralité les a notées sur 3. Aucun texte ne s’écrit avant ton choix.')}${S.error ? `<p class="err" role="alert">${ic('back')}Le choix n’a pas été écrit : ${esc(S.error)}. Rien n’a changé dans le fichier. Tes idées cochées sont gardées.</p>` : ''}<div class="ideas">${IDEAS.map((p, i) => `<label class="idea"><input type="checkbox" data-i="${i}" aria-describedby="d${i}"${S.picked.has(i) ? ' checked' : ''}${decided('ideas') || S.picked.size >= NEED && !S.picked.has(i) ? ' disabled' : ''}><span><b class="h3">${p[0]}</b><p id="d${i}">${p[1]} <span class="fix">À régler : ${p[2]}</span></p></span><span class="proof"><b>${fr(p[3])}<small> sur 3</small></b>${p[4] ? `Référence : ${p[4]}` : '<span class="mark">Preuve faible</span>'}</span></label>`).join('')}</div>${LIVE ? live() : ''}`,
  script: () => `${head('writer', 'script', 'Les jeux de la cour sont pour de vrai', 'Premier des trois textes. Deux phrases ont changé depuis ta dernière lecture.')}<h3 class="sub">Ce qui a changé</h3><div class="diffs">${DIFF.map(d => `<div class="diff"><h4>${d[0]}</h4><p><s><span class="sr">Avant : </span>${d[1]}</s><ins><span class="sr">Après : </span>${d[2]}</ins></p></div>`).join('')}</div><div class="cols"><section><h3 class="sub">Tout le texte</h3><ol class="lines">${LINES.map(l => `<li><span class="mono">${l[0]}</span>${l[1]}</li>`).join('')}</ol></section><section class="facts"><h3>Test de lecture réussi</h3><p>Un agent qui n’avait rien lu joue trois spectateurs. Devinent-ils la fin ?</p><dl class="ages">${[['10 ans', 'Non'], ['14 ans', 'Non'], ['18 ans', 'À moitié']].map(a => `<div><dt>${a[0]}</dt><dd>${a[1]}</dd></div>`).join('')}</dl><h3>Point faible</h3><p>À 18 ans, la règle de la tête semble « tombée du ciel ».</p></section></div>`,
  shots: () => `${head('master', 'shots', 'Trois images à trancher avant le calcul', 'Le Maître juge ces défauts acceptables. Le calcul prend 3 h 40, et ne repart pas sans toi.')}<div class="flags" role="group" aria-label="Images à trancher">${FLAGS.map(([id, n, t], i) => { const d = S.dec[id], x = decided('shots') ? ' disabled' : ''; return `<div class="flag"><button class="pic" data-z="${id}" aria-label="Voir en grand : ${n}"><img src="img/${id}.webp" alt=""><span class="mono">${i + 1}/3</span></button><h3>${n}</h3><p>${t}</p><div class="pair${d ? ' done' : ''}" role="group" aria-label="${n}"><button data-s="${id}" data-d="keep" aria-pressed="${d === 'keep'}"${x}>Garder</button><button data-s="${id}" data-d="redo" aria-pressed="${d === 'redo'}"${x}>Refaire</button></div></div>`; }).join('')}</div><h3 class="sub">Sans défaut signalé : 7 plans affichés sur 59</h3><div class="oks">${OKS.map(([id, n]) => `<button data-z="${id}" aria-label="Voir en grand : ${n}"><img src="img/${id}.webp" alt=""></button>`).join('')}</div>`,
  end: () => { const r = Object.values(S.dec).filter(d => d === 'redo').length; return `<header class="lede">${by('you3', tag('done', 'Lancée'))}<h2 tabindex="-1">La vidéo part en calcul</h2><p class="from">Tu as décidé trois fois. Les agents ont fait le reste.</p></header><div class="fin"><img src="img/s50.webp" alt="Image de la vidéo : Milo renvoie le ballon rouge de la tête vers Bazooka, devant la cage."><div><ol class="sum">${[['Idées', 'Trois gardées, deux écartées'], ['Texte', 'Deux changements relus, texte validé'], ['Images', r ? `${pl(r, 'plan')} à refaire avant le calcul` : 'Tous les plans gardés']].map((x, i) => `<li>${mini('you')}<span class="mono">${i + 1}/3</span><b>${x[0]}</b><span>${x[1]}</span></li>`).join('')}</ol><h3>Ce qui s’est passé ensuite</h3><p>Pour cet épisode, le calcul a duré 3 h 40. Au 18 décembre 2026, la vidéo avait fait 11 214 vues, en moins de quatre jours.</p></div></div>`; },
  stats: () => `<header class="lede"><h2 tabindex="-1">La note des agents s’est trompée deux fois</h2><p class="from">17 vidéos, 229 905 vues et 432 abonnés au 18 décembre 2026.</p></header><div class="gapn"><div>${by('viral', '<span>Notée 7 sur 10</span>')}<strong class="mono">31 685 vues</strong><p>« Tu as 100 pas par jour ». Les agents attendaient quelques milliers de vues. C’est le record de la chaîne.</p></div><div>${by('viral', '<span>Notée 9 sur 10</span>')}<strong class="mono">4 431 vues</strong><p>« Ta chaise est vissée à ton meilleur pote ». Je n’avais pas compris l’histoire moi-même.</p></div></div><table><thead><tr><th scope="col">Vidéo</th><th scope="col" class="n">Vues</th><th scope="col"><span class="sr">Comparaison</span></th></tr></thead><tbody>${VIDS.map(v => `<tr${v[2] ? ' class="hl"' : ''}><td>${v[0]}${v[2] ? ` <span class="sr">(notée ${v[2]} sur 10)</span>` : ''}</td><td class="n mono">${nf(v[1])}</td><td class="b"><i style="--w:${v[1] / 31685 * 100}%"></i></td></tr>`).join('')}</tbody></table>`,
  sent: () => `<header class="lede">${by('you1', tag('done', 'Écrit'))}<h2 tabindex="-1">Ton choix est écrit</h2><p class="from">Dans ${esc(LIVE.pitches.fichier)}, à la place que lit la séance du matin.</p></header><blockquote class="line">${esc(S.saved.replace(/^> /, '').replace(/\*\*/g, ''))}</blockquote><p class="then">Le Créateur écrira les textes à la prochaine séance. Ils reviendront ici avant toute image.</p>${live()}`,
  off: () => `<header class="lede"><h2 tabindex="-1">Veto ne trouve pas ta chaîne</h2><p class="from">Le lecteur local ne répond pas sur le port 5179.</p></header><p class="then">Lance <code>python brouillons/outils/veto_local.py</code>, puis ouvre l’adresse qu’il affiche. Sans lui, Veto ne lit ni n’écrit rien.</p>`,
  calm: () => `<header class="lede"><h2 tabindex="-1">Rien n’attend ta réponse</h2><p class="from">${S.nothing ? esc(S.nothing) : 'Aucun fichier de pitches à trancher.'}</p></header><p class="then">Les agents travaillent. Veto t’arrêtera à la prochaine décision.</p>`,
  rules: () => `<header class="lede"><h2 tabindex="-1">Une seule page de règles</h2><p class="from">Les cinq agents lisent la même. Une règle nouvelle remplace l’ancienne, qui reste visible.</p></header><ul class="rules">${S.added.map(w => `<li class="new"><h3>${w[1]}</h3><span class="tag wait">${ic('done')}Aujourd’hui</span><p>Ajoutée après ton refus : ${w[0].toLowerCase()}</p></li>`).join('')}${RULES.map(r => `<li><h3>${r[0]}</h3><time class="mono">${r[2]}</time><p>${r[1]}</p></li>`).join('')}</ul>` };

/* ---------- pendant que les agents travaillent : jaune plein cadre, une pièce, un geste ---------- */
const TALK = { save: ['you1', 'J’écris ton choix', 'Dans le fichier que lit la séance du matin.'], start: ['scout', 'L’Éclaireur cherche des idées', 'Il regarde quelles vidéos ont marché cette semaine.'], notes: ['viral', 'Viralité note les idées', 'Chaque idée reçoit une note sur 3, avec une vidéo de référence quand elle en trouve une.'], viral: ['viral', 'Viralité note les idées', 'Ta raison est partie avec le refus.'], writer: ['writer', 'Le Créateur écrit', 'Trois textes, un par idée choisie.'], rewrite: ['writer', 'Le Créateur réécrit', 'Ta raison est partie avec le refus.'], maker: ['maker', 'Le Producteur fabrique les images', 'Une par plan, avant le calcul complet. Le Maître les contrôlera ensuite.'], film: ['film', 'La vidéo part en calcul', '3 h 40 sur mon ordinateur, pour 79 secondes de vidéo.'] };
const work = () => { const [id, h, t] = TALK[S.busy]; return `<div class="busy">${id === 'film' ? '' : `<div class="big">${piece(id, 'big')}</div>`}<div class="say"><p class="by">${id === 'film' ? ic('film') : mini(id)}<b>${id === 'film' ? 'Le calcul' : id === 'you1' ? 'Veto' : FLOOR[id][0]}</b>${tag('work', 'En cours')}</p><h2 tabindex="-1">${h}</h2><p class="from">${t}</p></div></div>`; };

/* ---------- le panneau de décision : la dalle, la question, les deux conséquences, les deux choix ---------- */
const ASK = {
  ideas: () => { const k = S.picked.size, n = NEED - k;
    if (LIVE) return { q: 'Quelles idées le Créateur doit-il écrire ?', st: k ? `${pl(k, 'idée')} sur ${IDEAS.length}` : 'Aucune idée choisie', yes: ['Oui, écrire mon choix', 'Ton choix s’écrit en tête du fichier d’idées. La séance du matin le lira.'], no: ['Plus tard', 'Rien n’est écrit. La question reste ouverte.'], off: k === 0 };
    return { q: 'Quelles idées le Créateur doit-il écrire ?', st: n ? `Encore ${pl(n, 'idée')} à choisir` : 'Trois idées choisies', yes: ['Oui, faire écrire ces idées', 'Le Créateur écrit un texte par idée. Rien d’autre ne part.'], no: ['Non, refaire la liste', 'Viralité reçoit ta raison et refait sa liste.'], off: n > 0 }; },
  script: () => ({ q: 'Ce texte peut-il passer aux images ?', st: 'Deux phrases ont changé', yes: ['Oui, valider le texte', 'Le Producteur fabrique une image par plan, puis le Maître les contrôle.'], no: ['Non, faire réécrire', 'Le Créateur reçoit ta raison et réécrit.'], off: false }),
  shots: () => { const n = FLAGS.filter(f => !S.dec[f[0]]).length, r = Object.values(S.dec).filter(d => d === 'redo').length;
    return { q: 'Ces images peuvent-elles partir au calcul ?', st: n ? `Encore ${pl(n, 'image')} à trancher` : 'Les trois images sont tranchées', yes: ['Oui, lancer le calcul', n ? 'Le calcul de 3 h 40 démarre avec tes choix.' : r ? `Le calcul de 3 h 40 démarre. ${pl(r, 'plan')} ${r > 1 ? 'seront refaits' : 'sera refait'} avant.` : 'Le calcul de 3 h 40 démarre avec tous les plans.'], no: ['Non, tout refaire', 'Le Producteur refait les images, puis le Maître les recontrôle.'], off: n > 0 }; } };
const slab = () => `<div class="slab">${piece('you')}</div>`;
function panel() { fill(); $('#panel').innerHTML = T($('#panel').innerHTML); }
function fill() {
  const p = $('#panel'), s = S.step, i = GATES.indexOf(s);
  if (S.page !== 'now') { p.innerHTML = ''; return; }
  if (S.busy) { const nx = GATES.find(g => !decided(g)); p.innerHTML = `<div class="pbody quiet"><p class="kick">${mini('you')}Rien à décider pour l’instant</p><h2 id="pq">${nx ? `Prochaine décision : ${GATES.indexOf(nx) + 1} sur 3` : 'Les trois décisions sont prises'}</h2><p>${nx ? ['Choisir les idées.', 'Valider le texte.', 'Trancher les images.'][GATES.indexOf(nx)] + ' Veto arrêtera la production à ce moment-là.' : 'Le calcul tourne sans toi.'}</p></div>`; return; }
  if (s === 'end') { p.innerHTML = `<div class="pbody quiet">${slab()}<p class="kick">${mini('you')}Trois décisions sur 3</p><h2 id="pq">Plus rien n’attend ta réponse</h2><p>La vidéo se calcule avec ce que tu as gardé.</p></div><div class="acts one"><button class="btn yes" data-a="again">Recommencer la démo</button></div>`; return; }
  if (s === 'sent' || s === 'off' || s === 'calm') { p.innerHTML = `<div class="pbody quiet"><p class="kick">${mini('you')}Mode réel</p><h2 id="pq">${s === 'sent' ? 'Choix écrit' : s === 'off' ? 'Lecteur arrêté' : 'Rien à trancher'}</h2></div>`; return; }
  if (decided(s)) { p.innerHTML = `<div class="pbody quiet"><p class="kick">${mini('you')}Décision ${i + 1} sur 3</p><h2 id="pq">Tu as déjà tranché ici</h2><p>Cette étape est faite. La production a continué.</p></div><div class="acts one"><button class="btn yes" data-a="now">Revenir à l’étape en cours</button></div>`; return; }
  const a = ASK[s]();
  const top = `${slab()}<p class="kick">${mini('you')}À toi de décider<span class="mono">Décision ${i + 1} sur 3</span></p><h2 id="pq">${a.q}</h2>`;
  if (S.asking) { p.innerHTML = `<div class="pbody">${top}<fieldset class="why"><legend id="why">Pourquoi ce refus ?</legend><p>${s === 'ideas' ? 'Viralité' : s === 'script' ? 'Le Créateur' : 'Le Producteur'} recevra ta raison.</p>${WHY[s].map((w, k) => `<button class="btn reason" data-why="${k}"><b>${w[0]}</b><span>Règle possible : ${w[1].charAt(0).toLowerCase() + w[1].slice(1)}</span></button>`).join('')}</fieldset></div><div class="acts one"><button class="btn no" data-a="cancel">Annuler</button></div>`; return; }
  p.innerHTML = `<div class="pbody">${top}<p class="st" id="pst">${a.st}</p><dl class="if"><div><dt>${ic('done')}Si tu dis oui</dt><dd>${a.yes[1]}</dd></div><div><dt>${ic('back')}Si tu dis non</dt><dd>${a.no[1]}</dd></div></dl></div><div class="acts"><p class="st m" aria-hidden="true">${a.st}</p><button class="btn yes" data-a="go" aria-disabled="${a.off}" aria-describedby="pst"${S.sending ? ' disabled' : ''}>${a.yes[0]}</button><button class="btn no" data-a="no"${S.sending ? ' disabled' : ''}>${a.no[0]}</button></div>`;
}

function render(focus) {
  const v = $('#view'), p = S.page, app = $('#app');
  $$('.tabs button').forEach(t => t.dataset.page === p ? t.setAttribute('aria-current', 'page') : t.removeAttribute('aria-current'));
  app.dataset.mode = p !== 'now' ? 'read' : S.busy ? 'work' : S.step === 'end' ? 'done' : GATES.includes(S.step) && !decided(S.step) ? 'decide' : 'read';
  app.dataset.page = p; chrome();
  if (p !== 'now') v.innerHTML = T(VIEW[p]());
  else if (S.busy) { v.innerHTML = T(work()); $('#say').textContent = TALK[S.busy][1]; requestAnimationFrame(() => gesture(v.querySelector('.pc'))); }
  else v.innerHTML = T(VIEW[S.step]());
  panel();
  if (focus) { $('#scroll').scrollTop = 0; v.classList.remove('enter'); void v.offsetWidth; v.classList.add('enter'); v.querySelector('h2').focus({ preventScroll: true }); }
}
const glide = reduced ? 'auto' : 'smooth';
const show = (s, f = true) => { S.page = 'now'; S.step = s; S.asking = false; render(f); if (f && narrow()) scrollTo({ top: 0, behavior: glide }); };

/* ---------- oui : la dalle reste, la production repart au-dessus ---------- */
async function run(busy, gate, ids, next) {
  S.busy = busy; on.add(gate); render(true);
  for (const id of ids) await put(id);
  await read(500); S.busy = ''; show(next); await arrive(next);
}
// une décision arrive : la dalle noire se pose au sommet, tout s’arrête
async function arrive(s) { if (GATE[s] && !decided(s)) { await pile.add(GATE[s]); $('#say').textContent = `Décision ${GATES.indexOf(s) + 1} sur 3 : ${ASK[s]().q}`; } }
function go() {
  const s = S.step; if (S.busy || S.sending) return;   // pas de double envoi
  const off = ASK[s]().off;
  if (off) { const t = s === 'ideas' ? $('.idea input:not(:checked):not(:disabled)') : $('.pair:not(.done) button'); if (t) { t.focus({ preventScroll: true }); t.closest('.idea,.flag').scrollIntoView({ block: 'center', inline: 'center', behavior: glide }); } $('#say').textContent = ASK[s]().st; return; }
  if (s === 'ideas' && LIVE) return send();
  if (s === 'ideas') run('writer', 'you1', ['writer'], 'script');
  if (s === 'script') run('maker', 'you2', ['maker', 'master'], 'shots');
  if (s === 'shots') run('film', 'you3', ['film'], 'end');
}
/* ---------- non : la dalle se retire, la pièce de l’agent sort avec ta raison, puis revient ---------- */
async function refuse(i) {
  const s = S.step; if (S.busy) return;
  const ids = { ideas: ['viral'], script: ['writer'], shots: ['maker', 'master'] }[s];
  S.back[s] = { why: WHY[s][i], who: { ideas: 'Viralité', script: 'Le Créateur', shots: 'Le Producteur' }[s] }; S.asking = false; S.busy = s === 'script' ? 'rewrite' : s === 'ideas' ? 'viral' : 'maker';
  if (s === 'ideas') S.picked.clear(); if (s === 'shots') S.dec = {};
  ids.forEach(x => on.delete(x)); render(true);
  await pile.remove(GATE[s]); for (const x of [...ids].reverse()) await pile.remove(x); await pause(300);
  for (const x of ids) await put(x);
  await read(400); S.busy = ''; show(s); await arrive(s);
}

document.addEventListener('click', e => {
  const t = e.target.closest('button'); if (!t || t.disabled) return; const d = t.dataset;
  if (d.page) { S.page = d.page; S.asking = false; render(true); }
  else if (d.go) show(d.go);
  else if (d.a === 'go') go();
  else if (d.a === 'no' && LIVE) { $('#say').textContent = 'Rien n’est écrit. La question reste ouverte.'; $('#view h2').focus(); }
  else if (d.a === 'no') { S.asking = true; panel(); $('[data-why]').focus(); $('#say').textContent = 'Pourquoi ce refus ?'; }
  else if (d.a === 'cancel') { S.asking = false; panel(); $('[data-a=no]').focus(); }
  else if (d.a === 'now') show(reach());
  else if (d.a === 'again') location.reload();
  else if (d.why) refuse(+d.why);
  else if ('rule' in d) { const b = S.back[S.step]; b.added = true; S.added.unshift(b.why); t.outerHTML = `<span class="tag done">${ic('done')}Règle ajoutée</span>`; $('#say').textContent = 'Règle ajoutée. Les cinq agents la liront.'; $('#view h2').focus({ preventScroll: true }); }
  else if (d.s) { S.dec[d.s] = d.d; const p = t.parentElement; p.classList.add('done'); p.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', b === t)); panel(); }
  else if (d.z) { const z = $('#zoom'); z.querySelector('img').src = `img/${d.z}.webp`; z.showModal(); }
  else if (t.closest('dialog')) $('#zoom').close();
});
$('#zoom').addEventListener('click', e => { if (e.target === e.currentTarget) e.currentTarget.close(); });
document.addEventListener('change', e => { const i = +e.target.dataset.i; e.target.checked ? S.picked.add(i) : S.picked.delete(i); $$('.idea input').forEach(x => { x.disabled = S.picked.size >= NEED && !x.checked; }); panel(); });

/* ---------- mode réel : ?local ---------- */
const MOIS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];
const dateFr = d => { const [y, m, j] = d.split('-').map(Number); return `${j} ${MOIS[m - 1]}`; };
const esc = t => String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const live = () => { const t = LIVE.textes; return t && t.scripts.length ? `<div class="live"><h3>Aussi en attente</h3><ul>${t.scripts.map(x => `<li><b>${esc(x.id)}</b> ${esc(x.titre)}<span>${esc(x.note)}</span></li>`).join('')}</ul><p>Ces textes se valident encore dans la conversation. Veto ne lit que le choix des idées pour l’instant.</p></div>` : ''; };
async function send() {
  const nums = [...S.picked].map(i => LIVE.pitches.idees[i].n).sort((a, b) => a - b);
  S.sending = true; S.busy = 'save'; render(true);
  try {
    const r = await fetch(API + '/choix', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ numeros: nums }) }), j = await r.json();
    if (!r.ok) throw new Error(j.erreur || r.status);
    S.saved = j.ligne; S.sending = false; on.add('you1'); S.busy = ''; show('sent');
  } catch (e) { S.sending = false; S.busy = ''; S.error = String(e.message || e); show('ideas'); await arrive('ideas'); $('#say').textContent = 'Le choix n’a pas été écrit.'; }
}
async function boot() {
  if (!LOCAL) return;
  try { const r = await fetch(API + '/etat'); LIVE = await r.json(); } catch { LIVE = null; S.offline = true; return; }
  const P = LIVE.pitches;
  if (!P || P.choix || !P.idees.length) { S.nothing = P && P.choix; return; }
  IDEAS.splice(0, IDEAS.length, ...P.idees.map(i => [esc(i.titre), esc(i.resume), esc(i.a_regler || 'rien de noté'), i.note || 0, esc(i.preuve)]));
  NEED = Math.min(3, IDEAS.length);
  $('.fine').textContent = `Ta vraie chaîne, lue à ${LIVE.lu_le.slice(11, 16).replace(':', ' h ')} dans ${P.fichier}.`;
}
async function start() {
  await Promise.all([boot(), load().catch(e => console.warn('pièces indisponibles', e))]);
  pile = createPile($('#pile'), { reduced });
  render();
  if (S.offline || S.nothing !== undefined) { S.busy = ''; show(S.offline ? 'off' : 'calm', false); return; }
  await pause(200); await put('scout'); S.busy = 'notes'; render(); await put('viral'); await pause(250); S.busy = ''; render(); await arrive('ideas');
}
if (new URLSearchParams(location.search).has('test')) window.V = { S, on, get pile() { return pile; }, show, render, arrive, go, refuse };
start();
