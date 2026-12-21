import { ring, paint } from './lining.js?v=12';
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const rm = matchMedia('(prefers-reduced-motion:reduce)'), wide = matchMedia('(min-width:901px)');
const fine = s => s.replace(/ ([:;?!»])/g, '\u202f$1').replace(/« /g, '«\u202f').replace(/(\d) (€|sur)/g, '$1\u00a0$2');
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const IMG = (a, n) => `img/${a.id}-${n}.webp`, CUT = a => `cut/${a.id}-600.webp`, eur = n => n + '\u00a0€';
const FAIL = /[?&]echec/.test(location.search);   // ?echec : la première publication du pantalon échoue (coupure réseau simulée)

/* Une seule famille de pictogrammes : 24 px, trait de 2, bouts arrondis */
const P = {
  back: '<path d="M15 5l-7 7 7 7"/>', next: '<path d="M9 5l7 7-7 7"/>', tick: '<path d="M5 12.5l4.5 4.5 9-10"/>', plus: '<path d="M12 5v14M5 12h14"/>',
  close: '<path d="M6 6l12 12M18 6 6 18"/>', todo: '<circle cx="12" cy="12" r="8"/>', draft: '<circle cx="12" cy="12" r="8" stroke-dasharray="3.2 3.2"/>',
  q: '<circle cx="12" cy="12" r="9"/><path d="M9.7 9.4a2.4 2.4 0 0 1 4.6.9c0 1.6-2.3 2.1-2.3 3.6M12 17.3v.2"/>', spin: '<path d="M12 4a8 8 0 1 1-8 8"/>',
  done: '<circle class="fill" cx="12" cy="12" r="10"/><path d="M7.5 12.5l3 3 6-6.5" stroke="#fff"/>', alert: '<path d="M12 3.5 21.5 20h-19z"/><path d="M12 10v4.5M12 17.4v.2"/>',
  trash: '<path d="M4.5 7h15M9.5 7V4.5h5V7M6.5 7l1 13h9l1-13"/>', link: '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>'
};
const ic = (k, c = '') => `<svg class="ic ${k === 'spin' ? 'spin ' : ''}${c}" viewBox="0 0 24 24" aria-hidden="true">${P[k]}</svg>`;
$$('.back').forEach(b => { b.innerHTML = ic(b.id === 'b-viewer' ? 'close' : 'back'); });
// un seul nom accessible pour le logo : sur ordinateur, c’est celui de la page qui le porte
const named = () => { $('#logo-app').alt = wide.matches ? '' : 'Doublure'; }; named(); wide.addEventListener('change', named);

/* Les données viennent des vraies annonces. Information : [nom, valeur, où elle a été lue, photo, cadrage x y zoom] */
const ART = [
  { id: 'hoodie', n: 3, name: 'Hoodie H&M', title: 'Hoodie H&M gris délavé', price: [8, 5],
    desc: 'Coupe loose, print « SOHO@W1F/LDN » au dos. 3 légères taches de décoloration sur le devant, visibles en photo 1.',
    info: [['État', 'Bon état', 'Marques claires, photo 1', 1, [.69, .34, 3.2]], ['Taille', 'L', 'Étiquette, photo 3', 3, [.56, .69, 4.6]], ['Marque', 'H&M', 'Étiquette, photo 3', 3, [.52, .56, 3]], ['Couleur', 'Gris', 'Dos, photo 2', 2, [.5, .66, 4]], ['Catégorie', 'Hommes, sweats à capuche', 'Coupe, photo 1', 1, [.5, .4, 1]]],
    ask: { i: 0, q: 'Dans quel état est-il ?', why: 'Doublure voit 3 marques claires sur le devant, mais ne sait pas si elles gênent.', opts: ['Très bon état', 'Bon état', 'Satisfaisant'], at: [.62, .43, 1.9], marks: [[.701, .33, .05], [.697, .458, .042], [.546, .556, .042]] },
    floor: 'Marque courante, hoodie porté et taché.' },
  { id: 'pantalon', n: 3, name: 'Pantalon H&M', title: 'Pantalon H&M baggy prune', price: [10, 7],
    desc: 'Coupe bien large, toile épaisse façon workwear. Aucun défaut visible.',
    info: [['Taille', 'W34', 'Étiquette, photo 3', 3, [.484, .42, 4.4]], ['État', 'Très bon état', 'Aucun défaut vu, photo 2', 2, [.5, .4, 1.2]], ['Marque', 'H&M', 'Étiquette, photo 3', 3, [.49, .33, 3.6]], ['Couleur', 'Violet', 'Jambe, photo 1', 1, [.36, .6, 5]], ['Catégorie', 'Hommes, pantalons', 'Forme, photo 1', 1, [.5, .45, 1]]],
    ask: { i: 0, q: 'Quelle taille ?', why: 'L’étiquette est à moitié cachée par la ceinture. Toi, tu peux vérifier.', opts: ['W32', 'W34', 'W36'], at: [.49, .42, 2.7], marks: [[.484, .437, .062]] },
    floor: 'Très bon état, vente rapide visée.' },
  { id: 'puma', n: 4, name: 'Baskets Puma', title: 'Baskets Puma blanches et noires', price: [28, 20],
    desc: 'Style running rétro, mesh et empiècements noirs. Quelques marques d’usure, semelle un peu patinée.',
    info: [['État', 'Bon état', 'Usure de la semelle, photo 2', 2, [.5, .68, 1.6]], ['Taille', '43', 'Languette, photo 4', 4, [.52, .28, 3.2]], ['Marque', 'Puma', 'Bande latérale, photo 1', 1, [.62, .6, 2.2]], ['Couleur', 'Blanc, noir', 'Tige, photo 1', 1, [.4, .5, 3]], ['Catégorie', 'Hommes, baskets', 'Forme, photo 1', 1, [.5, .55, 1]]],
    ask: { proof: true, q: 'Une photo de la semelle ?', why: 'Vinted peut demander une preuve d’authenticité. Le logo et l’étiquette sont déjà en photo.', opts: ['Prendre la photo', 'Plus tard'], at: [.5, .55, 1.15], marks: [] },
    floor: 'Marque recherchée, paire portée.' },
  { id: 'tshirt', n: 3, name: 'T-shirt Bershka', title: 'T-shirt Bershka noir', price: [8, 5],
    desc: 'Oversize, print « Horizonscape » devant, « Break the Horizonscape, San Francisco » au dos. Comme neuf.',
    info: [['État', 'Très bon état', 'Aucun défaut vu, photo 2', 2, [.5, .45, 1.1]], ['Taille', 'L', 'Étiquette, photo 3', 3, [.6, .465, 5]], ['Marque', 'Bershka', 'Étiquette, photo 3', 3, [.34, .46, 3.6]], ['Couleur', 'Noir, blanc', 'Motif, photo 1', 1, [.5, .45, 2.4]], ['Catégorie', 'Hommes, t-shirts', 'Forme, photo 1', 1, [.5, .45, 1]]],
    floor: 'Marque courante, comme neuf.' }
];
let st, cur = ART[0], back = 'home';
const reset = () => { st = { ans: {}, read: {}, live: {}, going: {}, fail: {}, edit: {}, linked: false, written: false, failedOnce: false }; };
const open = a => !!a.ask && !st.ans[a.id], draft = a => !!a.ask && !!a.ask.proof && st.ans[a.id] === a.ask.opts[1];
const val = (a, i) => a.ask && a.ask.i === i && st.ans[a.id] || a.info[i][1];
const ed = a => st.edit[a.id] || (st.edit[a.id] = {});
const title = a => st.edit[a.id] && st.edit[a.id].title !== undefined ? st.edit[a.id].title : a.title;
const price = a => st.edit[a.id] && st.edit[a.id].price || a.price[0];
const desc = a => st.edit[a.id] && st.edit[a.id].desc !== undefined ? st.edit[a.id].desc : a.desc;
const ready = () => ART.filter(a => !draft(a)), todo = () => ART.filter(open);
const plural = (n, w) => `${n} ${w}${n > 1 ? 's' : ''}`, agree = (n, w) => w + (n > 1 ? 's' : '');

// cadre la photo sur l’endroit où l’information a été lue ; r : hauteur / largeur du cadre
function crop(a, n, [x, y, z], r, marks = [], w = 100) {
  const Z = z * Math.max(1, r * .75), H = Z * 4 / 3, l = Math.min(0, Math.max(1 - Z, .5 - x * Z)), t = Math.min(0, Math.max(r - H, r / 2 - y * H));
  const m = marks.map(([u, v, s]) => ring((l + u * Z) * w, (t + v * H) * w, s * Z * w * 1.05)).join('');
  return `<span class="crop"><img src="${IMG(a, n)}" alt="" draggable="false" style="width:${Z * 100}%;left:${l * 100}%;top:${t / r * 100}%">${m ? `<svg viewBox="0 0 ${w} ${w * r}" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${m}</svg>` : ''}</span>`;
}
// où en est une annonce : toujours un mot et un pictogramme, jamais la couleur seule
const state = a => st.fail[a.id] ? ['err', 'alert', 'Pas publiée'] : st.live[a.id] ? ['ok', 'done', 'Publiée'] : st.going[a.id] ? ['', 'spin', 'Publication en cours']
  : open(a) ? ['ask', 'q', '1 question'] : draft(a) ? ['', 'draft', 'Brouillon, photo à ajouter'] : st.read[a.id] ? ['yes', 'tick', 'Vérifiée'] : ['', 'todo', 'À vérifier'];
const stateHtml = a => { const [c, i, t] = state(a); return `<span class="state ${c}">${ic(i)}<span>${t}</span></span>`; };

let started = false;
function show(v, step = v) {
  $$('.view').forEach(e => e.classList.toggle('on', e.id === 'v-' + v)); $('#screen').classList.toggle('lightbar', v === 'ask');
  $$('.steps button').forEach(b => b.dataset.step === step ? b.setAttribute('aria-current', 'step') : b.removeAttribute('aria-current'));
  const h = $(`#v-${v} h2`); if (started && h) { h.tabIndex = -1; h.focus({ preventScroll: true }); }
}

/* 1. Accueil : premier usage, ou reprise des brouillons */
const linkBtn = () => st.linked ? `<button class="btn-2 done" id="b-link" aria-disabled="true">${ic('tick')}Compte Vinted relié</button>` : `<button class="btn-2" id="b-link">${ic('link')}Relier mon compte Vinted</button>`;
function start() {
  const has = st.written, body = $('#start-body'), f = $('#f-start');
  $('#t-start').textContent = fine(has ? 'On reprend ?' : 'On met quoi en vente ?');
  $('#s-start').textContent = has ? 'Tes annonces sont là où tu les as laissées.' : 'Tes photos deviennent des annonces Vinted. Tu vérifies, Doublure publie.';
  if (has) {
    body.innerHTML = `<div class="drafts">${ART.map(a => `<button data-id="${a.id}"><span class="th"><img src="${CUT(a)}" alt=""></span><span><b>${esc(a.name)}</b>${stateHtml(a)}</span><span class="p">${eur(price(a))}</span></button>`).join('')}</div>`;
    f.innerHTML = `<button class="btn" id="b-resume">Reprendre mes annonces</button><button class="btn-2" id="b-again">Recommencer avec d’autres photos</button>`;
    $('.drafts').onclick = e => { const b = e.target.closest('button'); if (!b) return; const a = ART.find(x => x.id === b.dataset.id); open(a) ? ask(a) : sheet(a); };
    $('#b-resume').onclick = () => home(); $('#b-again').onclick = () => { reset(); show('drop'); };
  } else {
    body.innerHTML = `<div class="dbl import" id="drop-zone"><div class="front"><p><span class="plus">${ic('plus')}</span><b>Ajoute les photos de tes vêtements</b><span>${fine('Toutes d’un coup, même en vrac : Doublure les range par vêtement.')}</span></p></div></div>`;
    f.innerHTML = `<button class="btn" id="b-add">Ajouter mes photos</button>${linkBtn()}<p class="fine">Concept personnel, non affilié à Vinted. Lecture des photos et connexion simulées.</p>`;
    $('#b-add').onclick = $('#drop-zone').onclick = () => show('drop');
    const link = () => { $('#b-link').onclick = () => { if (st.linked) return; st.linked = true; $('#b-link').outerHTML = linkBtn(); link(); $('#b-link').focus(); }; }; link();
  }
  show('start');
}
$('#b-drop-back').onclick = () => start();

/* 2. Les photos, en vrac : la première sert de repère */
const ORDER = ['hoodie-1', 'puma-1', 'tshirt-3', 'pantalon-3', 'tshirt-1', 'hoodie-3', 'puma-3', 'pantalon-1', 'puma-4', 'tshirt-2', 'hoodie-2', 'pantalon-2', 'puma-2'];
$('#gal').innerHTML = ORDER.map((n, i) => `<span data-n="${n}"${i ? '' : ' class="dbl"'}><img src="img/${n}.webp" alt=""></span>`).join('');
$('#b-sort').onclick = () => {   // chaque photo rejoint la place de son vêtement, puis les annonces s’affichent
  const b = $('#b-sort'), g = $('#gal'), done = () => { home(true); b.disabled = false; b.textContent = 'Écrire les annonces'; };
  b.disabled = true; b.textContent = 'Doublure prépare tes annonces…';
  if (rm.matches) return setTimeout(done, 300);
  const G = g.getBoundingClientRect(), k = G.width / g.clientWidth;
  $$('span', g).forEach(i => { const q = ART.findIndex(a => i.dataset.n.startsWith(a.id)), r = i.getBoundingClientRect(), x = G.left + G.width * (q % 2 ? .75 : .25), y = G.top + G.height * (q > 1 ? .75 : .25); i.style.transform = `translate(${(x - r.left - r.width / 2) / k}px,${(y - r.top - r.height / 2) / k}px)`; });
  $('#v-drop').classList.add('going'); setTimeout(() => { done(); setTimeout(() => { $('#v-drop').classList.remove('going'); $$('span', g).forEach(i => { i.style.transform = ''; }); }, 320); }, 400);
};

/* 3. Les annonces. Le même écran dit où on en est, de la première question à la mise en ligne. */
function shelf() { $('#shelf').innerHTML = ART.map(a => `<button class="item" data-id="${a.id}"><span class="ph"><img src="${CUT(a)}" alt=""></span><b><span>${esc(a.name)}</span><span>${eur(price(a))}</span></b>${stateHtml(a)}</button>`).join(''); }
function home(fresh) {
  if (fresh) st.written = true;
  const q = todo().length, R = ready(), left = R.filter(a => !st.read[a.id]), live = R.filter(a => st.live[a.id]), failed = R.filter(a => st.fail[a.id]), on = R.length && live.length === R.length, f = $('#f-home');
  const total = R.reduce((s, a) => s + price(a), 0); let t, s;
  if (on) { t = `${plural(R.length, 'annonce')} ${agree(R.length, 'publiée')} sur Vinted`; s = R.length < 4 ? 'La dernière attend sa photo, elle reste en brouillon.' : 'Les acheteurs et les messages sont sur Vinted.'; }
  else if (failed.length) { t = `${live.length} ${agree(live.length, 'publiée')}, ${failed.length} en attente`; s = fine(`${failed[0].name} n’a pas pu être publiée : la connexion a été coupée. Tes corrections sont gardées.`); }
  else if (q) { t = '4 annonces écrites'; s = `${q} ${q > 1 ? 'ont' : 'a'} une question pour toi.`; }
  else if (left.length) { t = `${plural(left.length, 'annonce')} à vérifier`; s = 'Relis-les avant de publier.'; }
  else { t = `${plural(R.length, 'annonce')} ${agree(R.length, 'prête')}`; s = `${eur(total)} au total. ` + (st.linked ? 'Doublure les publie sur ton compte Vinted.' : 'Ton compte Vinted sera relié au moment de publier.'); }
  $('#t-home').textContent = t; $('#s-home').textContent = s;
  $('#shelf').classList.toggle('in-view', !!fresh); shelf();
  if (on) {
    f.innerHTML = `<button class="btn">Recommencer la démo</button><button class="btn-2 danger">${ic('trash')}Retirer de Vinted</button>`;
    $('.btn', f).onclick = () => { reset(); start(); }; $('.danger', f).onclick = () => { st.live = {}; home(); };
  } else if (failed.length) {
    f.innerHTML = `<button class="btn">Réessayer de publier ${esc(failed[0].name)}</button>`; $('.btn', f).onclick = () => publish(failed);
  } else {
    f.innerHTML = `<button class="btn">${q ? (q > 1 ? `Répondre aux ${q} questions` : 'Répondre à la question') : left.length ? 'Vérifier les annonces' : st.linked ? `Publier ${plural(R.length, 'annonce')} sur Vinted` : 'Relier Vinted et publier'}</button>`;
    $('.btn', f).onclick = () => q ? ask(todo()[0]) : left.length ? sheet(left[0]) : publish(R.filter(a => !st.live[a.id]));
  }
  show('home', q ? 'ask' : left.length ? 'sheet' : 'home');
}
$('#shelf').onclick = e => { const b = e.target.closest('.item'); if (b && !pub) sheet(ART.find(a => a.id === b.dataset.id)); };
$('#b-home-back').onclick = () => { if (!pub) start(); };
let pub = false;
function publish(list) {   // les annonces partent une par une ; chacune dit où elle en est
  const b = $('#f-home .btn'); pub = true; st.linked = true; b.disabled = true; b.setAttribute('aria-busy', 'true'); b.textContent = 'Publication en cours…';
  $('#s-home').textContent = 'Publication en cours, une annonce après l’autre.';
  list.forEach(a => { st.going[a.id] = true; delete st.fail[a.id]; }); shelf();
  list.forEach((a, i) => setTimeout(() => {
    if (!pub) return; delete st.going[a.id];
    if (FAIL && !st.failedOnce && a.id === 'pantalon') { st.failedOnce = true; st.fail[a.id] = true; } else st.live[a.id] = true;
    shelf(); if (i === list.length - 1) setTimeout(() => { if (pub) { pub = false; home(); } }, 420);
  }, 420 * (i + 1)));
}

/* 4. La question : l’app montre ce qu’elle a vu et ne dit pas ce qu’elle en pense avant ta réponse */
function ask(a, from = 'home') {
  cur = a; back = from; const A = a.ask, all = ART.filter(x => x.ask);
  $('#ask-who').innerHTML = `<span>${esc(a.name)}</span><span>${fine(`Question ${all.indexOf(a) + 1} sur ${all.length}`)}</span>`; $('#t-ask').textContent = fine(A.q);
  $('#ask-opts').innerHTML = A.opts.map(o => `<button class="opt" aria-pressed="false"><span class="radio">${ic('tick')}</span><span>${o}</span></button>`).join('');
  $$('.opt').forEach((b, i) => b.onclick = () => { st.ans[cur.id] = A.opts[i]; answered(); });
  show('ask'); answered(); const took = A.proof && st.ans[a.id] === A.opts[0]; if (!took) evidence(A.proof ? 1 : a.info[A.i][3], A.marks);
}
function evidence(n, marks = []) { const b = $('#ask-proof'), w = b.clientWidth || 390; b.innerHTML = crop(cur, n, cur.ask.at, (b.clientHeight || 420) / w, marks, w); }
function answered() {
  const A = cur.ask, v = st.ans[cur.id], took = v === A.opts[0], ai = A.proof ? '' : cur.info[A.i][1], next = todo()[0];
  $$('.opt').forEach((b, i) => b.setAttribute('aria-pressed', A.opts[i] === v));
  if (A.proof && v) evidence(took ? 3 : 1);
  $('#ask-why').textContent = fine(!v ? A.why : A.proof ? (took ? 'Photo ajoutée. L’annonce a ses trois preuves.' : 'L’annonce reste en brouillon en attendant sa photo. Les autres partent sans elle.') : v === ai ? `Doublure pensait aussi « ${ai} ».` : `Doublure pensait plutôt « ${ai} ». C’est ta réponse qui compte.`);
  const b = $('#b-next'); b.disabled = !v; b.textContent = back === 'sheet' ? 'Revenir à l’annonce' : next && !(todo().length === 1 && next === cur) ? 'Question suivante' : 'Vérifier les annonces';
}
$('#b-next').onclick = () => { if (back === 'sheet') return sheet(cur, true); const q = todo()[0]; if (q) return ask(q); const n = ready().find(a => !st.read[a.id]); n ? sheet(n) : home(); };
$('#b-quit').onclick = () => back === 'sheet' ? sheet(cur, true) : home();

/* 5. Vérifier : d’un côté l’annonce, corrigeable ; de l’autre sa doublure, d’où vient chaque information */
const cloth = $('#cloth'), out = $('#out'), inn = $('#in'); let side = 0, flip = null, busy = false, asked = false;
cloth.classList.add('dbl');
[out, inn].forEach((f, i) => { f.tabIndex = 0; f.setAttribute('role', 'group'); f.setAttribute('aria-label', i ? 'La doublure, d’où vient chaque information' : 'L’annonce, telle qu’elle sera sur Vinted'); });
function sheet(a, keep = false) {
  cur = a; const o = open(a), asks = i => o && a.ask.i === i;
  out.innerHTML = `<div class="photos${a.n > 3 ? ' four' : ''}">${Array.from({ length: a.n }, (_, i) => `<button data-photo="${i + 1}" aria-label="Voir la photo ${i + 1} en entier"><img src="${IMG(a, i + 1)}" alt="" draggable="false"></button>`).join('')}</div>
    <div class="grp">
      <div class="row2"><label class="fld"><span class="lab">Titre</span><textarea class="t" id="f-title" rows="1" maxlength="80">${esc(title(a))}</textarea></label>
        <label class="fld"><span class="lab">Prix</span><span class="pin"><input id="f-price" inputmode="numeric" autocomplete="off" maxlength="5" value="${price(a)}"><span aria-hidden="true">€</span></span></label></div>
      <p class="err" id="e-title" hidden></p><p class="err" id="e-price" hidden></p>
      <label class="fld"><span class="lab">Description</span><textarea id="f-desc" rows="3" maxlength="900">${esc(desc(a))}</textarea></label>
    </div>
    <h3 class="gh">Lu sur tes photos</h3>
    <div class="spec">${a.info.map((f, i) => `<button data-i="${i}" class="${asks(i) ? 'ask' : ''}"><span class="k">${f[0]}</span><span class="v">${asks(i) ? ic('q') + 'À toi de dire' : esc(val(a, i))}</span>${ic('next')}<span class="sr">${asks(i) ? 'Répondre' : 'Voir d’où vient cette information'}</span></button>`).join('')}</div>`;
  inn.innerHTML = a.info.slice(0, 4).map((f, i) => `<button class="src" data-t="${i}">${crop(a, f[3], f[4], 1)}<span><b>${asks(i) ? f[0] + '\u202f?' : f[0] === 'État' ? val(a, i) : `${f[0]} ${val(a, i)}`}</b><i>${asks(i) ? 'À toi de dire' : a.ask && a.ask.i === i ? 'Ta réponse' : f[2]}</i></span></button>`).join('')
    + `<div class="src"><span class="crop"></span><span><b>Matière</b><i>Laissée vide, l’étiquette est illisible</i></span></div>
    <div class="min"><p><b>Ton prix minimum</b>${fine(a.floor)}</p><strong>${eur(a.price[1])}</strong></div>`;
  const T = $('#f-title'), Pr = $('#f-price'), D = $('#f-desc');
  T.oninput = () => { ed(cur).title = T.value; if (T.value.trim()) err(T, 'e-title', ''); };
  T.onkeydown = e => { if (e.key === 'Enter') e.preventDefault(); };
  D.oninput = () => { ed(cur).desc = D.value; };
  Pr.oninput = () => { const n = priceOf(Pr.value); if (n) { ed(cur).price = n; err(Pr, 'e-price', ''); } };
  Pr.onchange = () => checkPrice();
  out.scrollTop = inn.scrollTop = 0; face(keep ? side : 0);
  $('#b-read').textContent = o ? 'Répondre à la question' : 'Valider cette annonce'; show('sheet'); prepare();
}
const priceOf = v => { const s = v.replace(/[\s€]/g, ''); return /^\d{1,4}$/.test(s) && +s > 0 ? +s : 0; };
function err(field, id, msg) {   // message sous le champ, relié par aria-describedby
  const p = $('#' + id); p.hidden = !msg; p.innerHTML = msg ? ic('alert') + `<span>${fine(msg)}</span>` : '';
  field.setAttribute('aria-invalid', !!msg); msg ? field.setAttribute('aria-describedby', id) : field.removeAttribute('aria-describedby'); return !msg;
}
const checkPrice = () => err($('#f-price'), 'e-price', priceOf($('#f-price').value) ? '' : 'Écris un prix en euros, sans centimes. Par exemple : 8.');
const checkTitle = () => err($('#f-title'), 'e-title', $('#f-title').value.trim() ? '' : 'Donne un titre à ton annonce.');
const tab = s => { $('.tabs').classList.toggle('in', !!s); cloth.classList.toggle('inside', !!s); $$('.tabs button').forEach((b, i) => b.setAttribute('aria-pressed', i === s)); $('#says').textContent = s ? 'D’où vient chaque information. Toi seul vois ce côté.' : 'Corrige ce qui ne va pas. Les acheteurs verront ce côté.'; };
function face(s) { side = s; [out, inn].forEach((f, i) => { f.hidden = f.inert = i !== s; }); tab(s); }
// three.js n’est chargé qu’à la première fiche ; sans WebGL, la fiche change de face sans mouvement
async function prepare() { if (asked || rm.matches) return; asked = true; try { flip = (await import('./cloth.js?v=12')).createFlip($('#flip-gl')); } catch { flip = null; } }
function lift(dir) {   // peint les deux faces telles qu’elles sont à l’écran et donne la main au tissu
  const S = $('#screen').getBoundingClientRect(), k = S.width / $('#screen').clientWidth, r = cloth.getBoundingClientRect(), pair = side ? [inn, out] : [out, inn];
  pair.forEach(f => { f.style.visibility = 'visible'; }); const [A, B] = pair.map(f => paint(f, 2 / k)); pair.forEach(f => { f.style.visibility = ''; });
  flip.load(A, B, { x: (r.left - S.left) / k, y: (r.top - S.top) / k, w: r.width / k, h: r.height / k }); flip.set(0, dir);
  $('#flip-gl').style.visibility = 'visible'; cloth.classList.add('turning'); busy = true;
}
function land(s) { face(s); cloth.classList.remove('turning'); $('#flip-gl').style.visibility = ''; busy = false; }
function run(from, to, v, dir) {   // ressort amorti, qui repart de la vitesse du doigt
  let p = from, last = performance.now(); const K = to ? 46 : 120, D = to ? 13.2 : 22;
  (function f(t) { const dt = Math.min(.032, Math.max(.001, (t - last) / 1000)); last = t; v += (-K * (p - to) - D * v) * dt; p += v * dt; flip.set(Math.max(0, Math.min(1, p)), dir);
    if (Math.abs(p - to) < .004 && Math.abs(v) < .06) return land(to ? 1 - side : side); requestAnimationFrame(f); })(last);
}
function turn(still) { if (busy) return; if (still || !flip || rm.matches) return face(1 - side); const d = side ? -1 : 1; tab(1 - side); lift(d); run(0, 1, 0, d); }
const mark = i => $$('.src').forEach(t => t.classList.toggle('hl', +t.dataset.t === i));
$('.tabs').onclick = e => { const b = e.target.closest('button'); if (!b || +b.dataset.side === side) return; mark(-1); turn(e.detail === 0); };
$('#b-back').onclick = () => { if (!busy) home(); };
$('#b-read').onclick = () => {
  if (busy) return; if (open(cur)) return ask(cur, 'sheet');
  const t = checkTitle(), p = checkPrice();
  if (!t || !p) { if (side) face(0); const f = !t ? $('#f-title') : $('#f-price'); f.scrollIntoView({ block: 'center' }); return f.focus(); }
  st.read[cur.id] = true; const n = ready().find(a => !st.read[a.id] && !open(a)); n && !draft(cur) ? sheet(n) : home();
};
let dragged = false;
out.onclick = e => {
  const ph = e.target.closest('[data-photo]'); if (ph && !dragged) return viewer(cur, +ph.dataset.photo, ph);
  const b = e.target.closest('.spec button'); if (!b || dragged) return; const i = +b.dataset.i; if (b.classList.contains('ask')) return ask(cur, 'sheet'); mark(i); turn(e.detail === 0); if (e.detail === 0) ($(`.src[data-t="${i}"]`) || inn).focus();
};
inn.onclick = e => { const b = e.target.closest('button.src'); if (!b || dragged) return; const i = +b.dataset.t; if (open(cur) && cur.ask.i === i) return ask(cur, 'sheet'); mark(-1); turn(e.detail === 0); if (e.detail === 0) $(`.spec [data-i="${i}"]`).focus(); };
// tirer la fiche de côté la retourne ; de haut en bas, elle défile ; dans un champ, on écrit
let g = null;
cloth.addEventListener('pointerdown', e => { dragged = false; if (busy || e.button || !e.isPrimary || e.target.closest('input,textarea')) return; g = { x: e.clientX, y: e.clientY, l: e.clientX, t: performance.now(), v: 0, on: false }; });
cloth.addEventListener('pointermove', e => { if (!g) return; const dx = e.clientX - g.x, dy = e.clientY - g.y, W = cloth.getBoundingClientRect().width;
  if (!g.on) { if (Math.abs(dy) > 10 && Math.abs(dy) > Math.abs(dx)) { g = null; return; } if (Math.abs(dx) < 9) return; dragged = true; if (!flip) { g = null; return turn(true); } g.on = true; g.dir = dx < 0 ? 1 : -1; g.x = e.clientX; mark(-1); cloth.setPointerCapture(e.pointerId); lift(g.dir); return; }
  const t = performance.now(), dt = Math.max(1, t - g.t); g.v = g.v * .6 + (e.clientX - g.l) / dt * .4; g.l = e.clientX; g.t = t; g.p = Math.max(0, Math.min(1, -g.dir * (e.clientX - g.x) / (W * .95))); flip.set(g.p, g.dir); });
const letGo = () => { if (!g) return; const q = g; g = null; if (!q.on) return; const v = -q.dir * q.v * 1000 / cloth.getBoundingClientRect().width, go = (q.p || 0) > .42 || v > .55; run(q.p || 0, go ? 1 : 0, Math.max(-3, Math.min(5, v)), q.dir); setTimeout(() => { dragged = false; }, 60); };
cloth.addEventListener('pointerup', letGo); cloth.addEventListener('pointercancel', letGo);

/* La photo en entier, sans recadrage */
const vw = $('#viewer'); let vwFrom = null;
function viewer(a, n, from) {
  vwFrom = from; const im = $('img', vw); im.src = IMG(a, n); im.alt = `${a.name}, photo ${n} sur ${a.n}`;
  vw.hidden = false; $$('.view').forEach(v => { v.inert = true; }); $('#screen').classList.add('lightbar'); $('#b-viewer').focus();
}
function closeViewer() { if (vw.hidden) return; vw.hidden = true; $$('.view').forEach(v => { v.inert = false; }); $('#screen').classList.toggle('lightbar', $('#v-ask').classList.contains('on')); vwFrom && vwFrom.focus(); }
$('#b-viewer').onclick = closeViewer;
vw.addEventListener('keydown', e => { if (e.key === 'Escape') closeViewer(); else if (e.key === 'Tab') { e.preventDefault(); $('#b-viewer').focus(); } });

/* Navigation libre entre les étapes, pour qui n’a qu’une minute */
function go(s) {
  if (busy) return; closeViewer(); pub = false; st.live = {}; st.going = {}; st.fail = {};
  if (s === 'start') { reset(); return start(); } if (s === 'drop') { reset(); return show('drop'); }
  st.written = true;
  if (s !== 'home') { delete st.ans.hoodie; delete st.read.hoodie; return s === 'ask' ? ask(ART[0]) : sheet(ART[0]); }
  ART.forEach(a => { if (open(a)) st.ans[a.id] = a.ask.proof ? a.ask.opts[0] : a.info[a.ask.i][1]; st.read[a.id] = true; }); home();
}
$('.steps').onclick = e => { const b = e.target.closest('button'); if (b) go(b.dataset.step); };
reset(); start(); started = true;
if (/[?&]test/.test(location.search)) window.D = { st: () => st, go, home, start, publish, sheet: id => sheet(ART.find(a => a.id === id)), ask: id => ask(ART.find(a => a.id === id)), viewer: (id, n) => viewer(ART.find(a => a.id === id), n, null), lift, land, face, tab, get flip() { return flip; } };
