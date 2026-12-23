/* Documentation de Doublure. Les composants utilisent la feuille de style du prototype, sans copie. */
import { $, $$, T, calme, jetons, ratio, nb, unite, feuille, apercu, composant, page, tableau } from '../../doc.js?v=1';
import { ic, tag, crop, eur, depuis } from '../composants.js?v=1';
depuis('../');

const [J, css] = await Promise.all([jetons('../tokens.json'), feuille(['../tokens.css', '../style.css'],
  '.carte{padding:0 16px;border-radius:var(--r-m);background:#fff}.carte .row:first-child{border-top-color:transparent}.carte .row:last-child{border-bottom:0}.duo{display:grid;gap:8px}.un{max-width:200px;margin-inline:auto}.centre{display:flex;justify-content:center;gap:16px;flex-wrap:wrap;align-items:center}.un .ph{background:#fff}.set img{box-shadow:0 0 0 2px #fff,0 0 0 3px var(--line)}.item{cursor:default}.sheet{position:relative;inset:auto;transform:none;max-height:none;border-radius:var(--r-l);padding-bottom:20px}.gal{overflow:visible}.solo .face{margin:0}.jeu{background:none}')]);
const v = n => J.de(n).valeur;

/* ---------- vraies annonces du prototype ---------- */
const A = { hoodie: { id: 'hoodie' }, tshirt: { id: 'tshirt' }, pantalon: { id: 'pantalon' } };
const L = {
  taille: { k: 'Taille', v: 'L', src: 'Lu sur l’étiquette, photo 3', a: A.hoodie, ph: 3, at: [.56, .69, 4.6], opts: ['S', 'M', 'L', 'XL'] },
  marque: { k: 'Marque', v: 'H&amp;M', src: 'Lu sur l’étiquette, photo 3', a: A.hoodie, ph: 3, at: [.52, .56, 3], opts: ['H&amp;M', 'Autre marque'] },
  couleur: { k: 'Couleur', v: 'Gris', src: 'Vu de dos, photo 2', a: A.hoodie, ph: 2, at: [.5, .66, 4], opts: ['Gris', 'Noir', 'Bleu', 'Blanc'] },
  etat: { k: 'État', v: 'Bon état', a: A.hoodie, ph: 1, at: [.62, .445, 1.3], ask: 'Dans quel état est-il ?', why: 'Je vois 3 marques claires sur le devant. Toi seul sais si elles gênent.', marks: [[.701, .33, .05], [.697, .458, .042], [.546, .556, .042]], opts: ['Neuf', 'Très bon état', 'Bon état', 'Satisfaisant'] }
};
const puces = (f, choix, q2) => `<div class="chips${q2 ? ' q2' : ''}" role="group" aria-label="${f.k}">${f.opts.map(o => `<button class="chip" aria-pressed="${o === choix}">${o === choix ? ic('tick') : ''}${o}</button>`).join('')}</div>`;
const face = (f, choix = f.v) => `<div class="face">${crop(f.a, f.ph, f.at, .5, f.marks)}<div class="in">${f.ask ? `<h3>${f.ask}</h3><p>${f.why}</p>${puces(f, choix, true)}` : `<h3>${f.src}</h3>${puces(f, choix)}`}</div></div>`;
let id = 0;
const ligne = (f, ouvert, choix = f.v) => { const n = `l${++id}`; return `<div class="row${ouvert ? ' open' : ''}"><button class="line" aria-expanded="${!!ouvert}" aria-controls="${n}"><span aria-hidden="true">${crop(f.a, f.ph, f.at, 1)}</span><span><small>${f.k}</small><b>${choix}</b></span>${ic('down')}</button><div class="lin" id="${n}"><div>${face(f, choix)}</div></div></div>`; };
// ouvrir une ligne ferme les autres ; choisir une valeur la corrige sur place
function vivant(r) {
  r.onclick = e => {
    const l = e.target.closest('.line'), c = e.target.closest('.chip');
    if (l) { const R = l.parentElement, on = !R.classList.contains('open'); $$('.row', r).forEach(x => { x.classList.toggle('open', x === R && on); $('.line', x).setAttribute('aria-expanded', x === R && on); }); }
    if (c) { $$('.chip', c.parentElement).forEach(x => { const on = x === c; x.setAttribute('aria-pressed', on); $('.ic', x)?.remove(); if (on) x.insertAdjacentHTML('afterbegin', ic('tick')); }); const R = c.closest('.row'); if (R) $('.line b', R).textContent = c.textContent; }
  };
}

/* ---------- l'ouverture ---------- */
$('#lot').innerHTML = [['hoodie', 28, 51, 27, -9], ['tshirt', 73, 50, 26, 8], ['pantalon', 51, 51, 22, 3]].map(([n, x, y, w, a]) => `<img src="../cut/${n}-1200.webp" alt="" style="--x:${x}%;--y:${y}%;--w:${w}%;--a:${a}deg">`).join('');

/* ---------- l'idée ---------- */
vivant(apercu($('#idee-vue'), css, `<div class="carte rows">${ligne(L.taille, true)}${ligne(L.marque)}${ligne(L.couleur)}</div>`));

/* ---------- couleurs ---------- */
$('#coul').innerHTML = T([['voice', 'Rouge', 'on-voice', 'g'], ['surface', 'Blanc', 'text', 'g bord'], ['action', 'Noir', 'on-action', ''], ['sunken', 'Lin', 'text', ''], ['text-muted', 'Texte secondaire', 'surface', ''], ['border', 'Fil', 'text', 'p'], ['voice-press', 'Rouge appuyé', 'on-voice', 'p'], ['success', 'Vert, en ligne', 'on-voice', 'p'], ['action-hover', 'Noir appuyé', 'on-action', 'p']].map(([n, nom, t, c]) =>
  `<button type="button" class="${c}" data-copier="var(--color-${n})" aria-label="Copier color-${n}" style="background:${v('color-' + n)};color:${v('color-' + t)}"><span class="etq"><span>${nb(ratio(v('color-' + n), v('color-' + t)))} pour 1</span></span><b>${nom}</b><em>${J.de('color-' + n).role}</em><code>color-${n}, ${v('color-' + n)}</code></button>`).join(''));

/* ---------- texte ---------- */
$('#ech').innerHTML = T([[8, 700, 1, '-.04em', '8 €'], [7, 700, 1.02, '-.035em', 'Vends tes vêtements en quelques photos'], [6, 700, 1.08, '-.025em', 'Tes annonces sont prêtes'], [5, 700, 1.12, '-.025em', 'Hoodie H&amp;M gris délavé'], [4, 700, 1.12, '-.025em', 'Dans quel état est-il ?'], [3, 400, 1.42, '0', 'Coupe loose, print « SOHO@W1F/LDN » au dos. 3 légères taches de décoloration sur le devant, visibles en photo 1.'], [2, 600, 1.3, '0', 'Lu sur l’étiquette, photo 3'], [1, 400, 1.4, '0', 'Les annonces sont simulées, rien ne part sur Vinted.']].map(([n, g, l, a, t]) =>
  `<div class="ech"><p style="font-size:var(--text-${n});font-weight:${g};line-height:${l};letter-spacing:${a}">${t}</p><small><b>text-${n}, ${unite(v('text-' + n))}</b>${J.de('text-' + n).role}</small></div>`).join(''));

/* ---------- photos ---------- */
$('#cadr').innerHTML = T([['<img src="../img/hoodie-1.webp" alt="Hoodie gris posé au sol, photo d’origine">', 'Entière', 'Dans l’annonce : c’est elle que verront les acheteurs, sans retouche.'], ['<img class="dec" src="../cut/hoodie-1200.webp" alt="Le même hoodie, détouré">', 'Détourée', 'Dans le lot, pour reconnaître chaque vêtement d’un coup d’œil.'], [crop(A.hoodie, 3, [.56, .69, 4.6], 1), 'Resserrée', 'Dans la doublure, sur l’endroit exact où l’information a été lue.']].map(([i, h, t]) => `<div><div class="im">${i}</div><h3>${h}</h3><p>${t}</p></div>`).join(''));

/* ---------- pictogrammes ---------- */
$('#pic').innerHTML = T([['ask', 'Question', 'rouge'], ['done', 'En ligne', 'vert'], ['tick', 'Choisi'], ['alert', 'Échec', 'rouge'], ['spin', 'En cours'], ['todo', 'À relire'], ['draft', 'Attend sa photo'], ['cam', 'Photo à prendre']].map(([k, n, c]) => `<li class="${c || ''}">${ic(k)}<span style="color:var(--ink)">${n}</span></li>`).join(''));

/* ---------- mouvement ---------- */
const piece = (html, extra = '') => `<div class="piste"><div class="m" style="position:absolute;inset:0;padding:24px;${extra}">${html}</div></div>`;
$('#mvt').innerHTML = T([['Déplier', 'time-3', 'La doublure s’ouvre sous la ligne. La courbe part vite et se pose doucement.'], ['Accrocher', '', 'L’annonce est en ligne : son étiquette se balance une fois, en 900 ms, puis s’arrête.'], ['Répondre', 'time-1', 'Une pastille se réduit de 4 % sous le doigt, puis se remplit.']].map(([h, n, t], i) => `<div>${piece('')}<h3>${h}${n ? `, ${unite(v(n))}` : ''}</h3><p>${t}</p><button type="button" class="rejouer" data-m="${i}" aria-label="Rejouer : ${h}">Rejouer</button></div>`).join(''));
const M = $$('.piste .m');
const mr = [apercu(M[0], css, `<div class="carte" style="overflow:hidden">${ligne(L.taille)}</div>`), apercu(M[1], css, `<div class="un"><div class="item"><span class="ph" style="aspect-ratio:1/1.1"><img src="../cut/tshirt-600.webp" alt="">${tag(8)}</span></div></div>`), apercu(M[2], css, `<div class="face" style="margin:0;height:100%;display:grid;align-content:center"><div class="in">${puces({ k: 'Exemple', opts: ['Bon état', 'Neuf'] }, '').replace('chips"', 'chips" style="margin:0;justify-content:center"')}</div></div>`)];
M.forEach(m => { m.inert = true; });
const jouer = [
  () => { const R = $('.row', mr[0]); R.classList.remove('open'); setTimeout(() => R.classList.add('open'), 380); },
  () => { const I = $('.item', mr[1]); I.classList.remove('hung'); void I.offsetWidth; I.classList.add('hung'); },
  () => { const c = $('.chip', mr[2]); c.setAttribute('aria-pressed', 'false'); $('.ic', c)?.remove(); if (!calme.matches) c.animate([{ transform: 'none' }, { transform: 'scale(.96)' }, { transform: 'none' }], { duration: 280, easing: v('ease-out') }); setTimeout(() => { c.setAttribute('aria-pressed', 'true'); c.insertAdjacentHTML('afterbegin', ic('tick')); }, 140); }
];
$('.row', mr[0]).classList.add('open');
$$('.rejouer').forEach(b => { b.onclick = () => jouer[b.dataset.m](); });

/* ---------- composants ---------- */
const cl = k => /^(hover|focus|active)$/.test(k) ? ` is-${k}` : '';
const PHOTOS = ['hoodie-1', 'tshirt-3', 'pantalon-3', 'tshirt-1', 'hoodie-3', 'pantalon-1'];
const TUILE = { w: ['', 'spin', 'J’écris l’annonce'], ask: ['ask', 'ask', '1 question'], todo: ['', 'todo', 'À relire'], yes: ['yes', 'tick', 'Validée'], ok: ['ok', 'done', 'En ligne'], err: ['err', 'alert', 'Pas partie, à réessayer'] };
const COMP = [
  { id: 'ligne', nom: 'Ligne et doublure', quoi: 'Le composant qui a donné son nom à l’app. Une ligne donne l’information, sa doublure montre la source et permet de corriger.', large: 430,
    etats: { '': 'Fermée', ouverte: 'Ouverte', corrigee: 'Corrigée' }, vue: k => `<div class="carte rows">${ligne(L.taille, !!k, k === 'corrigee' ? 'M' : 'L')}${ligne(L.marque)}</div>`, agir: vivant,
    oui: ['Pour chaque information que Doublure a lue ou déduite.', 'Une seule ouverte à la fois, pour garder le fil.'], non: ['Pour un réglage sans source : la doublure serait vide.', 'Un pourcentage de confiance à la place de la photo.'],
    acc: 'La ligne est un bouton qui annonce s’il est ouvert. Une doublure fermée est invisible aussi pour les lecteurs d’écran, et ses réponses ne prennent pas le focus.', val: ['color-voice', 'color-on-voice', 'color-border', 'radius-m', 'time-3', 'ease-push'] },
  { id: 'question', nom: 'Question', quoi: 'Une doublure déjà ouverte. Doublure hésite, montre ce qui la fait hésiter et propose des réponses.', large: 390,
    etats: { '': 'Posée', fait: 'Répondue' }, vue: k => `<div class="solo">${face(L.etat, k ? 'Bon état' : '')}</div>`, agir: vivant,
    oui: ['Quand la réponse change le prix ou évite un litige.', 'Avec la raison du doute, visible sur la photo.'], non: ['Plus d’une question à la fois.', 'Une question dont la réponse se lit déjà sur l’étiquette.'],
    acc: 'Les cercles blancs sur la photo sont décoratifs : la phrase dit la même chose. Les réponses font au moins 50 px de haut.', val: ['color-voice', 'color-voice-press', 'text-4', 'radius-m', 'target'] },
  { id: 'etiquette', nom: 'Étiquette de prix', quoi: 'Reprise du logo. Blanche, elle affiche un prix. Noire, elle ouvre le réglage.', large: 390,
    etats: { '': 'Affichage', regle: 'Réglage' }, vue: k => k ? `<div class="duo"><div class="centre"><button class="tag price" aria-expanded="true"><span><span class="px">${eur(8)}</span>${ic('down')}</span></button></div><div class="face" style="margin:12px 0 0"><div class="in"><h3>Marque courante, hoodie porté et taché.</h3><div class="stepper"><button aria-label="Baisser le prix">${ic('minus')}</button><output aria-live="polite">${eur(8)}</output><button aria-label="Monter le prix">${ic('plus')}</button></div></div></div></div>` : `<div class="centre">${tag(8)}${tag(10)}${tag(28)}</div>`,
    agir: r => { let n = 8; const o = $('output', r); if (!o) return; const B = $$('.stepper button', r); B.forEach((b, i) => { b.onclick = () => { n = Math.max(1, Math.min(99, n + (i ? 1 : -1))); o.textContent = $('.px', r).textContent = eur(n); B[0].disabled = n === 1; }; }); },
    oui: ['Pour un montant, et rien d’autre.', 'Avec la raison du prix quand le réglage est ouvert.'], non: ['Pour un état ou une catégorie : la forme annonce un prix.', 'Deux étiquettes sur le même vêtement.'],
    acc: 'Le montant est du texte, avec des chiffres de même largeur. Pendant le réglage, chaque nouveau prix est annoncé.', val: ['color-action', 'color-surface', 'text-3', 'text-4', 'text-8'] },
  { id: 'annonce', nom: 'Annonce', quoi: 'Une tuile suit le vêtement du début à la fin : l’écriture, la question, la vérification, la mise en ligne.', large: 200, fond: 'blanc',
    etats: { w: 'Écriture', ask: 'Question', todo: 'À relire', yes: 'Validée', ok: 'En ligne', err: 'Échec' },
    vue: k => { const [c, i, t] = TUILE[k]; return `<div class="item${k === 'w' ? ' w' : k === 'ok' ? ' hung' : ''}"><span class="ph"><img src="../cut/hoodie-600.webp" alt="">${k === 'w' ? `<span class="set">${[1, 2, 3].map(n => `<img src="../img/hoodie-${n}.webp" alt="">`).join('')}</span>` : ''}${tag(8)}</span><span class="nm">Hoodie H&amp;M</span><span class="state ${c}">${ic(i)}<span>${t}</span></span></div>`; },
    oui: ['Dans une grille à deux colonnes, sur téléphone.', 'Avec l’état écrit sous le nom, toujours à la même place.'], non: ['Changer la photo selon l’état : on perdrait le vêtement des yeux.', 'Plus d’un état à la fois.'],
    acc: 'Toute la tuile est un seul bouton, lu avec le nom et l’état. Pendant l’écriture, elle est désactivée.', val: ['color-sunken', 'color-voice', 'color-success', 'color-voice-press', 'radius-m', 'text-2'] },
  { id: 'bouton', nom: 'Bouton', quoi: 'Il prend toute la largeur, en bas de l’écran, à portée de pouce. Noir pour avancer, blanc sur l’accueil rouge.', large: 350,
    etats: { '': 'Repos', focus: 'Clavier', active: 'Appui', off: 'Pas encore possible', envoi: 'Envoi' },
    vue: k => `<div class="duo"><button class="btn${k === 'off' ? ' quiet' : cl(k)}"${k === 'envoi' ? ' disabled' : ''}>${k === 'envoi' ? `${ic('spin')}Publication…` : k === 'off' ? 'Réponds pour continuer' : 'Valider cette annonce'}</button><button class="btn-2">Garder en brouillon</button></div>`,
    oui: ['Un seul bouton plein par écran.', 'Avec ce qui bloque écrit dessus : « Réponds pour continuer ».'], non: ['Un bouton rouge pour avancer : le rouge est la voix de Doublure.', 'Deux boutons pleins côte à côte.'],
    acc: 'Il mesure 56 px de haut et ne descend jamais sous 52 px sur les petits téléphones. Quand il attend une réponse, il reste actif : le toucher amène à la question.', val: ['color-action', 'color-on-action', 'color-action-hover', 'control-height', 'control-weight', 'radius-control'] },
  { id: 'reponses', nom: 'Réponses', quoi: 'Des pastilles à toucher plutôt qu’une liste à dérouler : tous les choix se voient d’un coup.', large: 340, fond: 'rouge',
    etats: { '': 'Libres', L: 'Choisie' }, vue: k => `<div class="face" style="margin:0">${puces(L.taille, k).replace('chips"', 'chips" style="margin:0;justify-content:center"')}</div>`, agir: vivant,
    oui: ['De deux à quatre réponses courtes.', 'Dans une doublure, sur fond rouge.'], non: ['Pour saisir une marque inconnue : un champ de texte convient mieux.', 'Des réponses de plus de trois mots.'],
    acc: 'La réponse choisie est pleine et cochée, pas seulement d’une autre couleur. aria-pressed la signale aux lecteurs d’écran.', val: ['color-voice', 'color-voice-press', 'target', 'text-3', 'time-1'] },
  { id: 'choix-photos', nom: 'Choix des photos', quoi: 'La pellicule du téléphone. Tout est coché d’avance : retirer une photo est plus rapide que les choisir toutes.', large: 390,
    vue: () => `<div class="sheet"><div class="grab" aria-hidden="true"></div><div class="gal">${PHOTOS.map((n, i) => `<button aria-pressed="${i !== 3}" aria-label="Photo ${i + 1}"><img src="../img/${n}.webp" alt=""><span class="ck">${ic('tick')}</span></button>`).join('')}</div></div>`,
    agir: r => { r.onclick = e => { const b = e.target.closest('.gal button'); if (b) b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true'); }; },
    oui: ['En trois colonnes, pour garder des photos lisibles.', 'En vrac : c’est Doublure qui range par vêtement.'], non: ['Demander un ordre ou un classement.', 'Cacher une photo retirée : elle pâlit et reste à sa place.'],
    acc: 'Chaque photo est un bouton numéroté qui annonce s’il est coché. La feuille se ferme aussi avec un bouton, pas seulement en glissant.', val: ['color-surface', 'color-action', 'color-sunken'] },
  { id: 'avancement', nom: 'Avancement', quoi: 'Une barre par annonce du lot. Elle dit où l’on est et permet de passer à une autre annonce.', large: 330, fond: 'blanc',
    etats: { 0: 'Première', 1: 'Deuxième', 2: 'Troisième' },
    vue: k => `<div style="display:flex;align-items:center;gap:14px"><div class="seg" role="group" aria-label="Annonces du lot">${['Hoodie H&amp;M', 'Pantalon H&amp;M', 'T-shirt Bershka'].map((n, i) => `<button class="${i < k ? 'seen' : ''}" aria-label="${n}"${i == k ? ' aria-current="true"' : ''}><i></i></button>`).join('')}</div><span class="nb">${+k + 1} sur 3</span></div>`,
    agir: (r, voir) => $$('.seg button', r).forEach((b, i) => { b.onclick = () => { voir(String(i)); $$('.seg button', r)[i].focus(); }; }),
    oui: ['Quand le nombre d’étapes est connu et petit.', 'Avec le compte écrit à côté.'], non: ['Pour une durée ou un chargement.', 'Au-delà de huit annonces : les barres deviennent trop fines.'],
    acc: 'Les barres font 5 px, mais leur zone à toucher fait 44 px. Chacune porte le nom de son annonce.', val: ['color-action', 'color-text-muted', 'target', 'text-2', 'time-2'] }
];
COMP.forEach(c => { $('#nav-comp').insertAdjacentHTML('beforeend', T(`<li><a href="#${c.id}">${c.nom}</a></li>`)); $('#comp').append(composant(c, css, J)); });
tableau($('#tab'), J);
page();
