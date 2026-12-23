/* Documentation de WEI & GO. Les composants sont recréés dans composants.css, à partir des mesures du site en ligne. */
import { $, $$, T, jetons, ratio, nb, unite, feuille, composant, page, tableau } from '../../doc.js?v=1';

const [J, css] = await Promise.all([jetons('../tokens.json'), feuille(['../tokens.css', 'composants.css'])]);
const v = n => J.de(n).valeur;
// pictogrammes Lucide (licence ISC), ceux du site
const P = {
  fleche: '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>', lecture: '<path fill="currentColor" d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z"/>', coche: '<path d="M20 6 9 17l-5-5"/>',
  liste: '<rect width="8" height="4" x="8" y="2" rx="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2M12 11h4M12 16h4M8 11h.01M8 16h.01"/>',
  appel: '<path d="M13 2a9 9 0 0 1 9 9M13 6a5 5 0 0 1 5 5M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384"/>',
  dates: '<rect width="18" height="18" x="3" y="4" rx="2"/><path d="M16 2v4M3 10h18M8 2v4M17 14h-6M13 18H7M7 14h.01M17 18h.01"/>',
  fusee: '<path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09M9 12a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.4 22.4 0 0 1-4 2zM9 12H4s.55-3.03 2-4c1.62-1.08 5 .05 5 .05"/>',
  tente: '<path d="M3.5 21 14 3M20.5 21 10 3M15.5 21 12 15l-3.5 6M2 21h20"/>',
  couverts: '<path d="m16 2-2.3 2.3a3 3 0 0 0 0 4.2l1.8 1.8a3 3 0 0 0 4.2 0L22 8M15 15 3.3 3.3a4.2 4.2 0 0 0 0 6l7.3 7.3c.7.7 2 .7 2.8 0L15 15Zm0 0 7 7M2.1 21.8l6.4-6.3M19 5l-7 7"/>',
  bus: '<path d="M8 6v6M15 6v6M2 12h19.6M18 18h3s.5-1.7.8-2.8c.1-.4.2-.8.2-1.2 0-.4-.1-.8-.2-1.2l-1.4-5C20.1 6.8 19.1 6 18 6H4a2 2 0 0 0-2 2v10h3M9 18h5"/><circle cx="7" cy="18" r="2"/><circle cx="16" cy="18" r="2"/>',
  fete: '<path d="M5.8 11.3 2 22l10.7-3.79M4 3h.01M22 8h.01M15 2h.01M22 20h.01M22 2l-2.24.75a2.9 2.9 0 0 0-1.96 3.12c.1.86-.57 1.63-1.45 1.63h-.38c-.86 0-1.6.6-1.76 1.44L14 10M22 13l-.82-.33c-.86-.34-1.82.2-1.98 1.11-.11.7-.72 1.22-1.43 1.22H17M11 2l.33.82c.34.86-.2 1.82-1.11 1.98C9.52 4.9 9 5.52 9 6.23V7M11 13c1.93 1.93 2.83 4.17 2 5-.83.83-3.07-.07-5-2-1.93-1.93-2.83-4.17-2-5 .83-.83 3.07.07 5 2Z"/>',
  bouclier: '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1zM9 12l2 2 4-4"/>'
};
const ic = (k, c = '') => `<svg class="ic${c ? ' ' + c : ''}" viewBox="0 0 24 24" aria-hidden="true">${P[k]}</svg>`;

/* ---------- la signature : six vrais titres du site, chacun sur sa surface ---------- */
const TITRES = [
  ['Ton WEI,', 'inoubliable.', 'photo', 'wag-electric', 'brand-deep', 'Sur une photo, l’italique prend le vert le plus vif, et un voile sombre passe derrière le texte.'],
  ['Tout est', 'inclus.', 'fonce', 'title-on-dark', 'green-dark', 'Sur le vert sombre, l’italique s’éclaircit.'],
  ['C’est', 'simple.', 'creme', 'brand', 'cream', 'Sur le crème, l’italique reprend le vert de la marque.'],
  ['Devis', 'gratuit.', 'vert', 'title-on-brand', 'brand', 'Sur le vert de la marque, seul un jaune pâle se détache. Il annonce aussi le devis.'],
  ['Construis le séjour', 'qui te ressemble.', 'blanc', 'brand', 'background', 'Sur le blanc, la fin peut porter plusieurs mots.']
];
$('#choix').innerHTML = T(TITRES.map((t, i) => `<button type="button" data-i="${i}" aria-pressed="false">${t[0]} ${t[1]}</button>`).join(''));
function titre(i) {
  const [a, b, f, it, fd, d] = TITRES[i], r = ratio(v('color-' + it), v('color-' + fd));
  $('#signature').dataset.fond = f; $('#essai').style.setProperty('--it', v('color-' + it)); $('#essai').innerHTML = T(`<span>${a}</span> <i>${b}</i>`);
  $('#mesure').innerHTML = T(`${d} Contraste : ${nb(r)} pour 1${f === 'photo' ? ' sur le vert du voile' : ''}.`);
  $$('#choix button').forEach(x => x.setAttribute('aria-pressed', x.dataset.i == i));
}
$('#choix').onclick = e => { const b = e.target.closest('button'); if (b) titre(+b.dataset.i); };
titre(3);

/* ---------- couleurs ---------- */
$('#bandes').innerHTML = T([['brand', 'Vert WEI & GO', 'background', 150], ['green-dark', 'Vert sombre', 'background', 120], ['brand-deep', 'Vert profond', 'background', 110], ['wag-sun', 'Jaune du devis', 'brand-deep', 110], ['wag-electric', 'Vert vif', 'brand-deep', 84], ['amber', 'Ambre', 'brand-deep', 84], ['title-on-dark', 'Italique sur sombre', 'brand-deep', 76], ['title-on-brand', 'Italique sur vert', 'brand-deep', 76], ['brand-light', 'Vert très clair', 'ink', 76], ['background', 'Blanc', 'ink', 76]].map(([n, nom, t, h]) =>
  `<button type="button" data-copier="var(--color-${n})" aria-label="Copier color-${n}" style="background:${v('color-' + n)};color:${v('color-' + t)}"><span class="col" style="--h:${h}px"><b>${nom.replace('&', '&amp;')}</b><span>${J.de('color-' + n).role}</span><code>${n}<br>${v('color-' + n)}</code><span class="n">${nb(ratio(v('color-' + n), v('color-' + t)))} pour 1</span></span></button>`).join(''));

/* ---------- texte, pictogrammes ---------- */
$('#ech').innerHTML = T([['hero', 800, .95, '-.03em', 'Ton WEI, <i>inoubliable.</i>'], ['7xl', 800, .95, '-.03em', 'C’est <i>simple.</i>'], ['3xl', 800, 1.2, '-.025em', 'Séjour ski'], ['xl', 700, 1.4, '0', 'On construit ton séjour'], ['lg', 400, 1.55, '0', 'Quatre étapes, zéro stress. Tu signes, on s’occupe de tout.'], ['base', 400, 1.6, '0', 'Week-end d’intégration en septembre, week-end de désintégration en juin.'], ['sm', 500, 1.5, '0', 'Camping, villages vacances, résidences sélectionnés.'], ['xs', 700, 1.4, '.02em', 'Sous 24 h']].map(([n, g, l, a, t]) =>
  `<div class="ech"><p style="font-size:${n === 'hero' ? 'clamp(52px,8.5vw,var(--text-hero))' : n === '7xl' ? 'clamp(44px,6vw,var(--text-7xl))' : `var(--text-${n})`};font-weight:${g};line-height:${l};letter-spacing:${a}">${t}</p><small><b>text-${n}, ${unite(v('text-' + n))}</b>${J.de('text-' + n).role}</small></div>`).join(''));
const SERV = [['tente', 'Hébergement', 'Camping, villages vacances, résidences sélectionnés.'], ['couverts', 'Restauration', 'Repas copieux adaptés aux étudiants.'], ['bus', 'Transport', 'Transporteurs habitués à la clientèle étudiante.'], ['fete', 'Animations', 'Color run, soirées, activités sensationnelles.'], ['liste', 'Organisation', 'Chef de projet dédié avant, pendant, après.'], ['bouclier', 'Sécurité', 'Agences de sécurité et secouristes professionnels.']];
$('#pictos').innerHTML = T(SERV.map(s => `<li><span>${ic(s[0])}</span>${s[1]}</li>`).join(''));

/* ---------- composants ---------- */
const cl = k => /^(hover|focus)$/.test(k) ? ` is-${k}` : '';
const tete = (c, s, a, b, t) => `<div class="${c}"><span class="surtitre">${s}</span><h2 class="titre">${a} <i>${b}</i></h2><p class="intro">${t}</p></div>`;
const demo = f => r => { r.host.closest('.demo').className = `demo sur-${f}`; };
const COMP = [
  { id: 'bouton', nom: 'Bouton', quoi: 'Le jaune mène au devis. Le contour et le blanc servent à tout le reste, pour ne jamais lui faire concurrence.', fond: 'photo', large: 620,
    etats: { '': 'Repos', hover: 'Survol', focus: 'Clavier' },
    vue: k => `<div class="duo"><a class="btn devis${cl(k)}" href="#bouton">Demander un devis${ic('fleche', 'va')}</a><a class="btn contour${cl(k)}" href="#bouton">${ic('lecture')}Voir nos séjours</a></div>`,
    oui: ['Un seul bouton jaune par écran, avec le mot « devis ».', 'Une flèche quand le bouton mène à une autre page.'], non: ['Le jaune pour un lien de navigation.', 'Un contour blanc sur fond clair : il disparaît.'],
    acc: 'Le texte vert profond sur le jaune dépasse largement le contraste demandé. Sur téléphone comme sur ordinateur, la hauteur est de 56 px.', val: ['color-wag-sun', 'color-wag-sun-hover', 'color-brand-deep', 'radius-pill', 'text-base', 'time-fast'] },
  { id: 'titre-section', nom: 'Titre de section', quoi: 'Il ouvre chaque partie de la page : un repère court, une promesse, sa fin en italique, puis une phrase.', large: 820,
    etats: { creme: 'Sur le crème', sombre: 'Sur le vert sombre', blanc: 'Sur le blanc' },
    vue: k => k === 'sombre' ? tete('fonce', 'Tout inclus', 'Tout est', 'inclus.', 'Tu gères ton groupe. On gère tout le reste.') : k === 'blanc' ? tete('', 'Nos séjours', 'Construis le séjour', 'qui te ressemble.', 'Du week-end d’intégration aux city trips européens, on adapte chaque détail à ta promo.') : tete('', 'Process', 'C’est', 'simple.', 'Quatre étapes, zéro stress. Tu signes, on s’occupe de tout.'),
    agir: (r, _, k) => demo(k)(r),
    oui: ['Une fois par section, tout en haut.', 'L’italique sur la fin de la phrase, là où est la promesse.'], non: ['Deux italiques dans le même titre.', 'Un repère qui répète le titre.'],
    acc: 'Le titre est un vrai niveau de titre. L’italique est une mise en forme : la phrase se lit d’une traite avec un lecteur d’écran.', val: ['color-brand', 'color-title-on-dark', 'color-amber', 'text-7xl', 'text-5xl', 'text-lg', 'text-xs'] },
  { id: 'sejour', nom: 'Carte de séjour', quoi: 'Une photo, un nom, et le détail au survol. Trois cartes suffisent pour choisir.', fond: 'blanc', large: 960,
    etats: { '': 'Repos', hover: 'Survol de la première' },
    vue: k => `<div class="sejours">${[['animations', 'Animations', 'Color run, soirées à thème, DJ sets. On crée le show.'], ['ski', 'Séjour ski', 'Stations d’altitude, chalets cosy, soirées au pied des pistes.'], ['ville', 'City trip', 'Barcelone, Lisbonne, Berlin : les capitales en mode étudiant.']].map((s, i) => `<a class="sejour${!i ? cl(k) : ''}" href="#sejour"><img src="img/${s[0]}.webp" alt=""><div><h3>${s[1]}</h3><div class="plus"><div><p>${s[2]}</p><span class="voir">Découvrir ${ic('fleche')}</span></div></div></div></a>`).join('')}</div>`,
    oui: ['Une photo où l’on reconnaît le séjour sans lire.', 'Un nom de deux mots au plus.'], non: ['Une information importante cachée dans le survol.', 'Une photo claire en bas : le titre s’y perd.'],
    acc: 'Toute la carte est un lien. Dans cette version, le détail s’ouvre aussi au clavier et reste visible sur les écrans tactiles.', val: ['radius-card', 'space-gutter', 'text-3xl', 'text-sm', 'time-card', 'time-enter'] },
  { id: 'format', nom: 'Grand format', quoi: 'Le séjour vedette prend toute la largeur. Le coin coupé de la photo donne le mouvement.', fond: 'blanc', large: 1080,
    vue: () => `<article class="format"><div><div class="ph"><img src="img/piscine.webp" alt="Étudiants dans une piscine, pendant un week-end d’intégration"><span class="badge">Le classique</span></div><div class="tx"><h3>WEI <span>/</span> WED</h3><p>Week-end d’intégration en septembre, week-end de désintégration en juin. Le combo qui forge une promo et marque les esprits.</p><ul>${['Hébergement', 'Animations', 'Soirées', 'Transport'].map(x => `<li>${ic('coche')}${x}</li>`).join('')}</ul><a class="btn blanc" href="#format">Voir les séjours${ic('fleche', 'va')}</a></div></div></article>`,
    oui: ['Pour l’offre principale, une seule fois par page.', 'Avec quatre points à cocher au maximum.'], non: ['Deux grands formats à la suite.', 'Un bouton jaune dedans : ici, on découvre, on ne demande pas encore.'],
    acc: 'La photo est décrite. Les coches sont décoratives, la liste se lit normalement.', val: ['color-brand', 'color-background', 'radius-block', 'text-5xl', 'radius-pill'] },
  { id: 'etapes', nom: 'Étapes', quoi: 'Le parcours en quatre temps, de la demande au départ, relié par un pointillé.', large: 1000,
    vue: () => `<div class="etapes">${[['liste', 'Tu remplis le devis', 'En 2 minutes'], ['appel', 'On te rappelle', 'Sous 24 h'], ['dates', 'On construit ton séjour', 'Sur mesure'], ['fusee', 'Tu profites', 'Souvenir garanti']].map((e, i) => `<div class="etape"><span class="no" data-n="0${i + 1}"></span><div class="rond">${ic(e[0])}</div><h3>${e[1]}</h3><p>${e[2]}</p></div>`).join('')}</div>`,
    oui: ['Pour un ordre réel, avec un délai quand il est connu.', 'Un verbe par étape, au présent.'], non: ['Pour lister des avantages sans ordre.', 'Plus de quatre étapes sur une ligne.'],
    acc: 'Les grands chiffres sont très pâles et ignorés par les lecteurs d’écran : l’ordre se lit dans les titres.', val: ['color-brand', 'color-cream', 'color-muted-foreground', 'text-xl', 'text-sm'] },
  { id: 'service', nom: 'Service inclus', quoi: 'Six blocs courts qui répondent aux questions d’un BDE avant qu’il les pose.', fond: 'sombre', large: 1080,
    etats: { '': 'Repos', hover: 'Survol du premier' },
    vue: k => `<div class="services">${SERV.map((s, i) => `<div class="service${!i ? cl(k) : ''}"><div class="carre">${ic(s[0])}</div><div><h3>${s[1]}</h3><p>${s[2]}</p></div></div>`).join('')}</div>`,
    oui: ['Un nom, puis une phrase concrète.', 'Un nombre de blocs qui remplit la grille : trois ou six.'], non: ['Un survol qui laisse croire à un lien quand il n’y en a pas : c’est à revoir sur le site.', 'Un pictogramme sans texte.'],
    acc: 'Le texte en blanc à 60 % reste au-dessus de 4,5 pour 1 sur le vert sombre. Le pictogramme est ignoré par les lecteurs d’écran.', val: ['color-green-dark', 'color-amber', 'color-ink', 'radius-icon', 'text-lg', 'text-sm'] },
  { id: 'pastille', nom: 'Pastille', quoi: 'Une rangée de destinations, posée sur la photo. Elle donne des idées sans demander de choisir.', fond: 'photo', large: 760,
    vue: () => `<div class="pastilles">${['Barcelone', 'Lisbonne', 'Biarritz', 'Amsterdam', 'Prague', 'Andorre', 'Tignes', 'Budapest', 'Lacanau'].map(x => `<span class="pastille">${x}</span>`).join('')}</div>`,
    oui: ['Un ou deux mots par pastille.', 'Sur une photo, avec un fond sombre à demi transparent.'], non: ['Pour un filtre ou un bouton : elle ne se clique pas.', 'Un défilement sans moyen de l’arrêter.'],
    acc: 'Sur le site, les pastilles défilent toutes seules. Ici, elles sont fixes : c’est la version que je garderais pour le mouvement réduit.', val: ['radius-pill', 'color-brand-deep', 'text-sm'] }
];
COMP.forEach(c => { $('#nav-comp').insertAdjacentHTML('beforeend', T(`<li><a href="#${c.id}">${c.nom}</a></li>`)); $('#comp').append(composant(c, css, J)); });
// les liens des aperçus montrent leur état, ils ne mènent nulle part
$('#comp').addEventListener('click', e => { if (e.composedPath()[0].closest?.('.btn,.sejour')) e.preventDefault(); });
tableau($('#tab'), J);
page();
