const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const rm = matchMedia('(prefers-reduced-motion:reduce)'), wide = matchMedia('(min-width:901px)');
const fine = s => s.replace(/ ([:;?!»])/g, '\u202f$1').replace(/« /g, '«\u202f').replace(/(\d) (€|sur)/g, '$1\u00a0$2');
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const IMG = (a, n) => `img/${a.id}-${n}.webp`, CUT = (a, w = 600) => `cut/${a.id}-${w}.webp`, eur = n => n + '\u00a0€', plural = (n, w) => `${n} ${w}${n > 1 ? 's' : ''}`;
const FAIL = /[?&]echec/.test(location.search), TEST = /[?&]test/.test(location.search);   // ?echec : la première publication du pantalon échoue

/* Une seule famille de pictogrammes : 24 px, trait de 2, bouts arrondis */
const P = {
  back: '<path d="M15 5l-7 7 7 7"/>', down: '<path d="M6 9.5l6 6 6-6"/>', tick: '<path d="M5 12.5l4.5 4.5 9-10"/>', plus: '<path d="M12 5v14M5 12h14"/>', minus: '<path d="M5 12h14"/>', close: '<path d="M6 6l12 12M18 6 6 18"/>',
  todo: '<circle cx="12" cy="12" r="8"/>', draft: '<circle cx="12" cy="12" r="8" stroke-dasharray="3.2 3.2"/>', spin: '<path d="M12 4a8 8 0 1 1-8 8"/>', cam: '<path d="M4 8h3.5L9 5.5h6L16.5 8H20v11H4z"/><circle cx="12" cy="13" r="3.2"/>',
  ask: '<circle cx="12" cy="12" r="9"/><path d="M9.7 9.4a2.4 2.4 0 0 1 4.6.9c0 1.6-2.3 2.1-2.3 3.6M12 17.2v.1"/>',
  q: '<path d="M9 9a3 3 0 0 1 6 .5c0 2.2-3 2.6-3 4.7M12 18v.1"/>', done: '<circle class="fill" cx="12" cy="12" r="10"/><path d="M7.5 12.5l3 3 6-6.5" stroke="#fff"/>', alert: '<path d="M12 3.5 21.5 20h-19z"/><path d="M12 10v4.5M12 17.4v.1"/>'
};
const ic = (k, c = '') => `<svg class="ic ${k === 'spin' ? 'spin ' : ''}${c}" viewBox="0 0 24 24" aria-hidden="true">${P[k]}</svg>`;
const tag = n => `<span class="tag"><span>${eur(n)}</span></span>`;
['b-lot-back', 'b-check-back'].forEach(i => { $('#' + i).innerHTML = ic('back'); }); $('#b-viewer').innerHTML = ic('close');
const named = () => { $('#logo-app').alt = wide.matches ? '' : 'Doublure'; }; named(); wide.addEventListener('change', named);

/* Les données viennent des vraies annonces.
   Une information : nom, valeur lue, où elle a été lue, photo, cadrage [x y zoom], choix proposés pour la corriger */
const ETAT = ['Neuf', 'Très bon état', 'Bon état', 'Satisfaisant'], SML = ['S', 'M', 'L', 'XL'], MAT = ['Coton', 'Polyester', 'Laine', 'Autre'];
const F = (k, v, src, ph, at, opts) => ({ k, v, src, ph, at, opts });
const ART = [
  { id: 'hoodie', n: 3, name: 'Hoodie H&M', title: 'Hoodie H&M gris délavé', price: [8, 5], floor: 'Marque courante, hoodie porté et taché.',
    desc: 'Coupe loose, print « SOHO@W1F/LDN » au dos. 3 légères taches de décoloration sur le devant, visibles en photo 1.',
    info: [{ ...F('État', 'Bon état', '', 1, [.62, .445, 1.3], ETAT), ask: 'Dans quel état est-il ?', why: 'Je vois 3 marques claires sur le devant. Toi seul sais si elles gênent.', marks: [[.701, .33, .05], [.697, .458, .042], [.546, .556, .042]] },
      F('Taille', 'L', 'Lu sur l’étiquette, photo 3', 3, [.56, .69, 4.6], SML), F('Marque', 'H&M', 'Lu sur l’étiquette, photo 3', 3, [.52, .56, 3]), F('Couleur', 'Gris', 'Vu de dos, photo 2', 2, [.5, .66, 4], ['Gris', 'Noir', 'Bleu', 'Blanc']), F('Rayon', 'Hommes, sweats', 'D’après la coupe, photo 1', 1, [.5, .4, 1], ['Hommes, sweats', 'Femmes, sweats'])] },
  { id: 'pantalon', n: 3, name: 'Pantalon H&M', title: 'Pantalon H&M baggy prune', price: [10, 7], floor: 'Très bon état, vente rapide visée.',
    desc: 'Coupe bien large, toile épaisse façon workwear. Aucun défaut visible.',
    info: [{ ...F('Taille', 'W34', '', 3, [.49, .43, 1.9], ['W30', 'W32', 'W34', 'W36']), ask: 'Quelle taille ?', why: 'L’étiquette est à moitié cachée par la ceinture. Tu peux regarder ?', marks: [[.484, .437, .062]] },
      F('État', 'Très bon état', 'Aucun défaut vu, photo 2', 2, [.5, .4, 1.2], ETAT), F('Marque', 'H&M', 'Lu sur l’étiquette, photo 3', 3, [.49, .33, 3.6]), F('Couleur', 'Violet', 'Vu sur la jambe, photo 1', 1, [.36, .6, 5], ['Violet', 'Bleu', 'Noir', 'Gris']), F('Rayon', 'Hommes, pantalons', 'D’après la forme, photo 1', 1, [.5, .45, 1], ['Hommes, pantalons', 'Femmes, pantalons'])] },
  { id: 'puma', n: 4, name: 'Baskets Puma', title: 'Baskets Puma blanches et noires', price: [28, 20], floor: 'Marque recherchée, paire portée.',
    desc: 'Style running rétro, mesh et empiècements noirs. Quelques marques d’usure, semelle un peu patinée.',
    info: [{ ...F('Authenticité', '3 photos sur 3', '', 1, [.5, .6, 1.05], ['Prendre la photo', 'Plus tard']), proof: true, ask: 'Une photo de la semelle ?', why: 'Vinted peut demander une preuve d’authenticité. Le logo et l’étiquette sont déjà en photo.', marks: [] },
      F('État', 'Bon état', 'Usure de la semelle, photo 2', 2, [.5, .68, 1.6], ETAT), F('Pointure', '43', 'Lu sur la languette, photo 4', 4, [.52, .28, 3.2], ['41', '42', '43', '44']), F('Marque', 'Puma', 'Bande latérale, photo 1', 1, [.62, .6, 2.2]), F('Couleur', 'Blanc, noir', 'Vu sur la tige, photo 1', 1, [.4, .5, 3], ['Blanc, noir', 'Blanc', 'Noir', 'Gris']), F('Rayon', 'Hommes, baskets', 'D’après la forme, photo 1', 1, [.5, .55, 1], ['Hommes, baskets', 'Femmes, baskets'])] },
  { id: 'tshirt', n: 3, name: 'T-shirt Bershka', title: 'T-shirt Bershka noir', price: [8, 5], floor: 'Marque courante, comme neuf.',
    desc: 'Oversize, print « Horizonscape » devant, « Break the Horizonscape, San Francisco » au dos. Comme neuf.',
    info: [F('État', 'Très bon état', 'Aucun défaut vu, photo 2', 2, [.5, .45, 1.1], ETAT), F('Taille', 'L', 'Lu sur l’étiquette, photo 3', 3, [.6, .465, 5], SML), F('Marque', 'Bershka', 'Lu sur l’étiquette, photo 3', 3, [.34, .46, 3.6]), F('Couleur', 'Noir, blanc', 'Vu sur le motif, photo 1', 1, [.5, .45, 2.4], ['Noir, blanc', 'Noir', 'Blanc', 'Gris']), F('Rayon', 'Hommes, t-shirts', 'D’après la forme, photo 1', 1, [.5, .45, 1], ['Hommes, t-shirts', 'Femmes, t-shirts'])] }
];
ART.forEach(a => { a.desc = fine(a.desc); a.info.push({ k: 'Matière', v: '', opts: MAT, free: true }); });
const ORDER = ['hoodie-1', 'puma-1', 'tshirt-3', 'pantalon-3', 'tshirt-1', 'hoodie-3', 'puma-3', 'pantalon-1', 'puma-4', 'tshirt-2', 'hoodie-2', 'pantalon-2', 'puma-2'];

/* État : ce que la personne a choisi, corrigé, validé */
let st, view = '', job = 0;
const reset = () => { job++; st = { pick: new Set(ORDER), set: {}, title: {}, desc: {}, price: {}, ok: {}, live: {}, going: {}, fail: {}, linked: false, made: false, failed: false }; };
const has = (a, n) => st.pick.has(`${a.id}-${n}`), LOT = () => ART.filter(a => ORDER.some(n => n.startsWith(a.id) && st.pick.has(n))), pics = a => Array.from({ length: a.n }, (_, i) => i + 1).filter(n => has(a, n));
const mine = (a, f) => (st.set[a.id] || {})[f.k], known = (a, f) => !f.ask && !f.free && has(a, f.ph), val = (a, f) => mine(a, f) || (known(a, f) ? f.v : '');
// une photo retirée laisse un vide : Doublure le demande au lieu d’inventer
const need = (a, f) => !f.free && !val(a, f), later = a => a.info.some(f => f.proof && mine(a, f) === 'Plus tard'), asks = a => a.info.filter(f => need(a, f));
const title = a => st.title[a.id] ?? a.title, desc = a => st.desc[a.id] ?? a.desc, price = a => st.price[a.id] ?? a.price[0], sum = L => L.reduce((s, a) => s + price(a), 0), out = () => LOT().filter(a => !later(a));

/* Une photo cadrée sur l’endroit où l’information a été lue ; r : hauteur sur largeur du cadre */
function crop(a, n, [x, y, z], r, marks = []) {
  const H = z * 4 / 3, l = Math.min(0, Math.max(1 - z, .5 - x * z)), t = Math.min(0, Math.max(r - H, r / 2 - y * H));
  const m = marks.map(([u, v, s]) => `<circle cx="${(l + u * z) * 390}" cy="${(t + v * H) * 390}" r="${s * z * 390 * 1.05}"/>`).join('');
  return `<span class="crop" style="--ar:${1 / r}"><span class="cr"><img src="${IMG(a, n)}" alt="" draggable="false" style="width:${z * 100}%;left:${l * 100}%;top:${t / r * 100}%">${m ? `<svg viewBox="0 0 390 ${390 * r}" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${m}</svg>` : ''}</span></span>`;
}

/* Navigation */
const DEPTH = { start: 0, lot: 1, check: 2 };
function show(v, step = v) {
  const next = $('#v-' + v), old = $('.view.on'), from = view; view = v;
  $('#screen').classList.toggle('light', v === 'start'); $('meta[name=theme-color]').content = v === 'start' ? '#d1121b' : '#ffffff';
  $$('.steps button').forEach(b => b.dataset.step === step ? b.setAttribute('aria-current', 'step') : b.removeAttribute('aria-current'));
  if (old === next) return;
  $$('.view').forEach(e => { e.getAnimations().forEach(x => x.cancel()); e.classList.remove('front', 'behind'); e.classList.toggle('on', e === next); e.inert = e !== next; });
  if (!old) return;
  const h = $('h2', next); h.tabIndex = -1; h.focus({ preventScroll: true });
  if (rm.matches) return;
  const fwd = DEPTH[v] > DEPTH[from], top = fwd ? next : old, under = fwd ? old : next, o = { duration: 400, easing: 'cubic-bezier(.32,.72,0,1)' }, K = (a, b) => [{ transform: `translateX(${a})` }, { transform: `translateX(${b})` }];
  top.classList.add('front'); under.classList.add('behind');
  under.animate(fwd ? K('0', '-28%') : K('-28%', '0'), o); top.animate(fwd ? K('100%', '0') : K('0', '100%'), o).onfinish = () => { top.classList.remove('front'); under.classList.remove('behind'); };
}

/* Feuilles */
let sheet = null, opener = null;
function openSheet(id) {
  const s = $(id); clearTimeout(s.t); opener = document.activeElement; sheet = s; s.hidden = false; s.style.setProperty('--dy', '0px'); s.offsetHeight; s.classList.add('on'); $('#scrim').classList.add('on'); $('#views').inert = true;
  const h = $('h2', s); h.tabIndex = -1; h.focus({ preventScroll: true });
}
function closeSheet(back = true) {
  if (!sheet) return; const s = sheet; sheet = null; s.classList.remove('on', 'drag'); $('#scrim').classList.remove('on'); $('#views').inert = false; s.t = setTimeout(() => { s.hidden = true; }, rm.matches ? 0 : 280);
  if (back && opener && opener.isConnected) opener.focus({ preventScroll: true });
}
$('#scrim').onclick = () => closeSheet(); $$('[data-close]').forEach(b => { b.onclick = () => closeSheet(); });
$$('.sheet').forEach(s => {
  s.addEventListener('keydown', e => { if (e.key === 'Escape') return closeSheet(); if (e.key !== 'Tab') return; const f = $$('button:not(:disabled)', s), a = document.activeElement, i = f.indexOf(a); if (e.shiftKey ? i <= 0 : i === f.length - 1) { e.preventDefault(); f[e.shiftKey ? f.length - 1 : 0].focus(); } });
  const g = $('.grab', s); let d = null;
  g.onpointerdown = e => { d = { y: e.clientY, l: e.clientY, t: performance.now(), v: 0 }; g.setPointerCapture(e.pointerId); s.classList.add('drag'); };
  g.onpointermove = e => { if (!d) return; const t = performance.now(); d.v = d.v * .5 + (e.clientY - d.l) / Math.max(1, t - d.t) * .5; d.l = e.clientY; d.t = t; const y = e.clientY - d.y; s.style.setProperty('--dy', (y > 0 ? y : y * .15) + 'px'); };
  g.onpointerup = g.onpointercancel = e => { if (!d) return; const y = e.clientY - d.y, v = d.v; d = null; s.classList.remove('drag'); s.style.setProperty('--dy', '0px'); if (y > 130 || v > .6) closeSheet(); };
});

/* 1. Accueil */
$('#pile').innerHTML = [['tshirt', '19%', '37%', '64%', -12], ['pantalon', '83%', '42%', '62%', 10], ['hoodie', '49%', '56%', '78%', -3]].map(([id, x, y, w, a]) => `<span style="left:${x};top:${y};width:${w};--a:${a}deg"><img src="${CUT({ id }, 1200)}" alt=""></span>`).join('')
  + [[8, '33%', '74%', -7], [10, '85%', '36%', 7]].map(([n, x, y, a]) => `<span style="left:${x};top:${y};--a:${a}deg;width:max-content">${`<span class="tag" style="position:static;transform:none;--h:40px"><span>${eur(n)}</span></span>`}</span>`).join('');
function start() { $('#b-resume').hidden = !st.made; $('#b-resume').textContent = LOT().every(a => st.live[a.id]) ? 'Voir mes annonces' : 'Reprendre mes annonces'; $('#legal').hidden = st.made; show('start'); }
$('#b-add').onclick = () => { if (st.made) { const l = st.linked; reset(); st.linked = l; } pick(); openSheet('#sh-pick'); };
$('#b-resume').onclick = () => lot();

/* 2. Les photos */
function pick() {
  $('#gal').innerHTML = ORDER.map((n, i) => `<button data-n="${n}" aria-pressed="${st.pick.has(n)}" aria-label="Photo ${i + 1}"><img src="img/${n}.webp" alt="" draggable="false"><span class="ck">${ic('tick')}</span></button>`).join(''); count();
}
function count() { const n = st.pick.size, b = $('#b-write'); $('#b-all').textContent = n ? 'Tout retirer' : 'Tout choisir'; b.disabled = !n; b.textContent = n ? `Utiliser ${plural(n, 'photo')}` : 'Choisis au moins une photo'; }
$('#gal').onclick = e => { const b = e.target.closest('button'); if (!b) return; const n = b.dataset.n, on = !st.pick.has(n); on ? st.pick.add(n) : st.pick.delete(n); b.setAttribute('aria-pressed', on); count(); };
$('#b-all').onclick = () => { const on = !st.pick.size; st.pick = new Set(on ? ORDER : []); $$('#gal button').forEach(b => b.setAttribute('aria-pressed', on)); count(); };
$('#b-write').onclick = () => write();

/* L’écriture se passe à la place des annonces : les photos rejoignent leur vêtement, puis chaque annonce apparaît */
function write() {
  const id = ++job, L = LOT(), wait = new Set(L.map(a => a.id)), S = $('#screen'), later = (f, t) => setTimeout(() => { if (id === job) f(); }, t);
  const box = e => { const s = S.getBoundingClientRect(), k = s.width / S.clientWidth, r = e.getBoundingClientRect(); return { x: (r.left - s.left) / k, y: (r.top - s.top) / k, w: r.width / k, h: r.height / k }; };
  const G = box($('#gal')), src = $$('#gal [aria-pressed=true]').map(b => ({ n: b.dataset.n, ...box(b) })).filter(r => r.y < G.y + G.h);
  st.made = true; st.wait = wait; closeSheet(false); lot(); $('#f-lot').innerHTML = `<button class="btn" disabled>${ic('spin')}Un instant…</button>`;
  $('#t-lot').textContent = 'Doublure écrit tes annonces'; $('#s-lot').textContent = 'Elle range tes photos et lit les étiquettes.';
  const done = a => { wait.delete(a.id); const e = $(`[data-id="${a.id}"]`); if (e) e.closest('li').outerHTML = tile(a); if (!wait.size) { st.wait = null; lot(); } };
  if (rm.matches) return later(() => L.forEach(done), 700);
  const old = $('#v-start'); old.classList.remove('front', 'behind'); $$('.view').forEach(v => v.getAnimations().forEach(x => x.finish()));
  const fly = $('#fly'); fly.innerHTML = ''; $$('.item').forEach(e => e.classList.add('land'));
  src.forEach((r, i) => {
    const a = L.find(x => r.n.startsWith(x.id)), t = box($(`[data-id="${a.id}"] .ph`)), im = new Image(); im.src = `img/${r.n}.webp`; const w = t.w * .46, h = w * 4 / 3, k = pics(a).indexOf(+r.n.slice(-1)), [dx, dy, ro] = [[-.1, .02, -9], [.1, .02, 7], [0, -.03, -1], [0, .09, 3]][k] || [0, 0, 0];
    Object.assign(im.style, { left: 0, top: 0, width: w + 'px', height: h + 'px' }); fly.append(im); const x2 = t.x + t.w / 2 - w / 2 + dx * t.w, y2 = t.y + t.h / 2 - h / 2 + dy * t.h;
    im.animate([{ transform: `translate(${r.x + r.w / 2 - w / 2}px,${r.y + r.h / 2 - h / 2}px) scale(${r.w / w})` }, { transform: `translate(${x2}px,${y2}px) rotate(${ro}deg)` }], { duration: 640, delay: 60 + i * 16, easing: 'cubic-bezier(.77,0,.175,1)', fill: 'both' });
  });
  later(() => { $$('.item').forEach(e => e.classList.remove('land')); fly.innerHTML = ''; }, 930);
  L.forEach((a, i) => later(() => done(a), 1500 + i * 620));
}

/* 3. Le lot : le même écran, de l’écriture à la mise en ligne */
const state = a => st.fail[a.id] ? ['err', 'alert', 'Pas publiée'] : st.live[a.id] ? ['ok', 'done', 'En ligne'] : st.going[a.id] ? ['', 'spin', 'Publication…'] : asks(a).length ? ['ask', 'ask', plural(asks(a).length, 'question')]
  : later(a) ? ['', 'draft', 'Attend sa photo'] : st.ok[a.id] ? ['yes', 'tick', 'Validée'] : ['', 'todo', 'À relire'];
function tile(a) {
  const w = st.wait && st.wait.has(a.id), [c, i, t] = state(a);
  return `<li><button class="item${w ? ' w' : ''}" data-id="${a.id}"${w ? ' disabled' : ''}><span class="ph"><img src="${CUT(a)}" alt="">${w ? `<span class="set">${pics(a).map(n => `<img src="${IMG(a, n)}" alt="">`).join('')}</span>` : ''}${tag(price(a))}</span><span class="nm">${esc(a.name)}</span><span class="state ${c}">${ic(i)}<span>${t}</span></span></button></li>`;
}
function lot() {
  const L = LOT(), f = $('#f-lot'), q = L.filter(a => asks(a).length).length, left = L.filter(a => !st.ok[a.id] && !later(a)), R = out(), live = R.filter(a => st.live[a.id]), bad = R.filter(a => st.fail[a.id]), hold = L.length - R.length;
  let t, s, b, go, off;
  if (live.length && !bad.length && live.length === R.length) { t = `${plural(live.length, 'annonce')} en ligne`; s = hold ? 'La dernière attend sa photo, dans tes brouillons.' : `${eur(sum(live))} si tout part. Les messages t’attendent sur Vinted.`; b = 'Vendre autre chose'; go = () => { const l = st.linked; reset(); st.linked = l; start(); }; off = () => { $('#t-off').textContent = fine(live.length > 1 ? `Retirer les ${live.length} annonces ?` : 'Retirer l’annonce ?'); openSheet('#sh-off'); }; }
  else if (bad.length) { t = `${live.length} en ligne, ${bad.length} en attente`; s = fine(`${bad[0].name} n’est pas partie : la connexion a coupé. Tes corrections sont gardées.`); b = 'Réessayer'; go = () => publish(bad); }
  else if (left.length) { t = `${plural(L.length, 'annonce')} ${L.length > 1 ? 'écrites' : 'écrite'}`; s = q ? `${q} ${q > 1 ? 'ont' : 'a'} une question pour toi.` : `Il en reste ${left.length} à relire.`; b = left.length === L.length ? (L.length > 1 ? `Vérifier les ${L.length} annonces` : 'Vérifier l’annonce') : 'Continuer la vérification'; go = () => check(left[0]); }
  else if (R.length) { t = R.length > 1 ? 'Tout est prêt' : 'C’est prêt'; s = `${plural(R.length, 'annonce')}, ${eur(sum(R))} au total.` + (hold ? ' La dernière attend sa photo.' : ''); b = R.length > 1 ? `Publier les ${R.length} annonces` : 'Publier l’annonce'; go = () => st.linked ? publish(R) : link(R); }
  else { t = 'Il manque une photo'; s = 'L’annonce est gardée dans tes brouillons.'; b = 'Ajouter la photo'; go = () => check(L[0]); }
  $('#t-lot').textContent = t; $('#s-lot').textContent = s; $('#grid').innerHTML = L.map(tile).join(''); f.innerHTML = `<button class="btn">${b}</button>`;
  $('.btn', f).onclick = go; $('#b-unpub').hidden = !off; $('#b-unpub').onclick = off || null; if (view !== 'lot') $('#lot-scroll').scrollTop = 0; show('lot', left.length ? 'check' : 'lot');
}
$('#grid').onclick = e => { const b = e.target.closest('.item'); if (b && !Object.keys(st.going).length) check(LOT().find(a => a.id === b.dataset.id)); };
$('#b-lot-back').onclick = () => { if (Object.keys(st.going).length) return; if (st.wait) { reset(); $('#fly').innerHTML = ''; } start(); };

/* Relier le compte : demandé au moment où ça sert, pas à l’ouverture */
function link(R) { $('#sum').innerHTML = R.map(a => `<li><span class="th"><img src="${CUT(a)}" alt=""></span><span>${esc(a.name)}</span><span>${eur(price(a))}</span></li>`).join('') + `<li class="tot"><span>Total</span><span>${eur(sum(R))}</span></li>`; $('#b-link').onclick = () => { st.linked = true; closeSheet(false); publish(R); }; openSheet('#sh-link'); }
function publish(L) {   // les annonces partent une par une ; chacune dit où elle en est
  const id = ++job; L.forEach(a => { st.going[a.id] = true; delete st.fail[a.id]; }); $('#t-lot').textContent = 'Publication en cours'; $('#s-lot').textContent = 'Une annonce après l’autre.'; $('#f-lot').innerHTML = `<button class="btn" disabled>${ic('spin')}Publication…</button>`; $('#grid').innerHTML = LOT().map(tile).join('');
  L.forEach((a, i) => setTimeout(() => {
    if (id !== job) return; delete st.going[a.id]; if (FAIL && !st.failed && a.id === 'pantalon') { st.failed = true; st.fail[a.id] = true; } else st.live[a.id] = true;
    $(`[data-id="${a.id}"]`).closest('li').outerHTML = tile(a); if (st.live[a.id]) $(`[data-id="${a.id}"]`).classList.add('hung'); if (i === L.length - 1) setTimeout(() => { if (id === job) lot(); }, 500);
  }, 650 * (i + 1)));
}
$('#b-off').onclick = () => { st.live = {}; closeSheet(false); lot(); };

/* 4. Vérifier : une page par annonce. Toucher une ligne ouvre sa doublure, d’où elle vient et de quoi la corriger */
let cur = 0; const pager = $('#pager'), now = () => LOT()[cur];
function row(a, i) {
  const f = a.info[i], v = val(a, f), q = need(a, f), wait = f.proof && v === 'Plus tard', seen = f.ph && has(a, f.ph), id = `${a.id}-${i}`;
  const th = f.ask && mine(a, f) || !seen && v ? `<span class="mt">${ic(f.proof ? 'cam' : 'tick')}</span>` : q ? `<span class="mt you">${ic('q')}</span>` : seen ? crop(a, f.ph, f.at, 1) : `<span class="mt">${ic('plus')}</span>`;
  const text = q ? '<b class="q">À toi de dire</b>' : wait ? '<b>Photo à ajouter</b>' : f.proof ? `<b>${f.v}</b>` : v ? `<b>${esc(v)}</b>` : '<b class="none">Facultatif</b>';
  return `<div class="row" data-i="${i}"><button class="line" aria-expanded="false" aria-controls="l-${id}"><span aria-hidden="true">${th}</span><span><small>${f.k}</small>${text}</span>${ic('down')}</button><div class="lin" id="l-${id}"><div><div class="face">${face(a, f)}</div></div></div></div>`;
}
function face(a, f) {
  const v = val(a, f), m = mine(a, f), seen = f.ph && has(a, f.ph), q = need(a, f), z = f.at && (f.ask ? f.at : [f.at[0], f.at[1], Math.max(1, f.at[2] * .62)]);
  let h, p = '';
  if (f.proof) { h = m === 'Prendre la photo' ? 'Photo ajoutée' : m ? 'On garde la place' : f.ask; p = m === 'Prendre la photo' ? 'L’annonce a ses trois preuves.' : m ? 'L’annonce attend dans tes brouillons. Les autres partent sans elle.' : f.why; }
  else if (f.free) { h = v ? 'C’est noté' : 'Je n’ai pas pu la lire'; p = v ? 'La matière sera dans l’annonce.' : 'L’étiquette est illisible, alors je n’ai rien inventé.'; }
  else if (f.ask) { h = m ? (m === f.v ? 'On est d’accord' : `C’est noté : ${m.toLowerCase() === m || /^W/.test(m) ? m : m.toLowerCase()}`) : f.ask; p = m ? (m === f.v ? `Je pensais aussi « ${f.v} ».` : `Je pensais plutôt « ${f.v} ». C’est ta réponse qui compte.`) : f.why; }
  else if (q) { h = `${f.k} ?`; p = 'Tu as retiré la photo où je pouvais la lire.'; }
  else { h = m && m !== f.v ? 'Corrigé par toi' : f.src; p = m && m !== f.v ? `J’avais lu « ${f.v} ».` : ''; }
  const im = f.proof && m === 'Prendre la photo' ? crop(a, 2, [.5, .7, 1.5], .5) : seen ? crop(a, f.ph, z, f.ask ? .5 : .42, m ? [] : f.marks || []) : '';
  const ctl = f.opts ? `<div class="chips${f.ask ? ' q2' : ''}" role="group" aria-label="${f.k}">${f.opts.map(o => `<button class="chip" aria-pressed="${o === v}">${o === v ? ic('tick') : ''}${o}</button>`).join('')}</div>` : `<input class="mk" aria-label="${f.k}" value="${esc(v)}" maxlength="30" autocomplete="off" enterkeyhint="done">`;
  return `${im}<div class="in"><h3>${fine(esc(h))}</h3>${p ? `<p role="status">${fine(esc(p))}</p>` : ''}${ctl}</div>`;
}
const cost = a => `<div class="in"><h3>Ton prix</h3><p>${fine(`En négociant, tu peux descendre à ${eur(a.price[1])}. ${a.floor}`)}</p><div class="stepper"><button data-d="-1" aria-label="Baisser d’un euro">${ic('minus')}</button><output aria-live="polite">${eur(price(a))}</output><button data-d="1" aria-label="Monter d’un euro">${ic('plus')}</button></div></div>`;
function page(a) {
  const N = pics(a);
  return `<article class="page" data-id="${a.id}" aria-label="${esc(a.name)}"><div class="photos n${N.length}">${N.map(n => `<button data-photo="${n}" aria-label="Voir la photo ${n} en entier"><img src="${IMG(a, n)}" alt="" draggable="false"></button>`).join('')}</div>
    <div class="cost"><div class="head"><textarea class="ti" rows="1" maxlength="80" aria-label="Titre" enterkeyhint="done">${esc(title(a))}</textarea><button class="tag price" aria-expanded="false" aria-controls="p-${a.id}" aria-label="Prix : ${eur(price(a))}, modifier"><span><span class="n">${eur(price(a))}</span>${ic('down')}</span></button></div><p class="oops" id="e-${a.id}" hidden>${ic('alert')}Donne un titre à ton annonce.</p><div class="lin" id="p-${a.id}"><div><div class="face">${cost(a)}</div></div></div></div>
    <div class="rows">${a.info.map((_, i) => row(a, i)).join('')}</div>
    <div class="desc"><label for="d-${a.id}">Description</label><textarea class="de" id="d-${a.id}" rows="3" maxlength="900">${esc(desc(a))}</textarea></div></article>`;
}
const pageOf = a => $(`.page[data-id="${a.id}"]`);
function unfold(box, on) { const p = box.closest('.page'); if (on) $$('.open', p).forEach(o => o !== box && unfold(o, false)); box.classList.toggle('open', on); box.classList.remove('solo'); $('[aria-expanded]', box).setAttribute('aria-expanded', on); if (on) setTimeout(() => reveal(box), rm.matches ? 0 : 200); }
function reveal(box) { const p = box.closest('.page'), r = box.getBoundingClientRect(), R = p.getBoundingClientRect(), k = R.width / p.clientWidth, d = r.bottom > R.bottom - 12 * k ? Math.min(r.bottom - R.bottom + 16 * k, r.top - R.top - 8 * k) : r.top < R.top ? r.top - R.top - 8 * k : 0; if (d) p.scrollBy({ top: d / k, behavior: rm.matches ? 'auto' : 'smooth' }); }
function check(a) {
  const L = LOT(); cur = Math.max(0, L.indexOf(a)); pager.innerHTML = L.map(page).join(''); $('#seg').innerHTML = L.map(x => `<button aria-label="${esc(x.name)}"><i></i></button>`).join('');
  $$('#seg button').forEach((b, i) => { b.onclick = () => turn(i); }); L.forEach(ready); show('check'); jump(cur, false);
}
const ready = a => { const f = asks(a)[0]; if (f) { const r = $$('.row', pageOf(a))[a.info.indexOf(f)]; r.classList.add('open', 'solo'); pageOf(a).classList.add('asking'); $('.line', r).setAttribute('aria-expanded', 'true'); } };
function jump(i, smooth = true) { pager.scrollTo({ left: i * pager.clientWidth, behavior: smooth && !rm.matches ? 'smooth' : 'instant' }); mark(i); }
function mark(i) {
  cur = i; const L = LOT(), a = L[i]; $$('#seg button').forEach((b, j) => { b.classList.toggle('seen', !!st.ok[L[j].id] || later(L[j])); j === i ? b.setAttribute('aria-current', 'true') : b.removeAttribute('aria-current'); });
  $('#nb').textContent = `${i + 1}\u00a0sur\u00a0${L.length}`; $$('.page').forEach((p, j) => { p.inert = j !== i; }); cta(a);
}
const cta = a => { const q = asks(a).length; $('#b-ok').classList.toggle('quiet', !!q); $('#b-ok').textContent = q ? 'Réponds pour continuer' : later(a) ? 'Garder en brouillon' : st.ok[a.id] ? 'Enregistrer' : 'Valider cette annonce'; };
const turn = i => { if (i !== cur) jump(i); };
pager.addEventListener('scroll', () => { clearTimeout(pager.t); pager.t = setTimeout(() => { if (view !== 'check') return; const i = Math.round(pager.scrollLeft / pager.clientWidth); if (i !== cur && LOT()[i]) mark(i); }, 90); }, { passive: true });
const redo = (box, a, i) => { const t = document.createElement('div'); t.innerHTML = row(a, i); $('.line', box).innerHTML = $('.line', t).innerHTML; $('.face', box).innerHTML = $('.face', t).innerHTML; };
pager.onclick = e => {
  const a = now(), t = e.target, ph = t.closest('[data-photo]'); if (ph) return viewer(a, +ph.dataset.photo, ph);
  const ln = t.closest('.line,.price'); if (ln) { const box = ln.closest('.row,.cost'); return unfold(box, !box.classList.contains('open')); }
  const c = t.closest('.chip'); if (c) { const box = c.closest('.row'), i = +box.dataset.i, k = $$('.chip', box).indexOf(c), f = a.info[i]; (st.set[a.id] ||= {})[f.k] = f.opts[k]; if (f.proof && f.opts[k] === 'Plus tard') delete st.ok[a.id]; redo(box, a, i); $$('.chip', box)[k].focus({ preventScroll: true }); cta(a); return; }
  const s = t.closest('[data-d]'); if (s) { st.price[a.id] = Math.max(1, Math.min(999, price(a) + +s.dataset.d)); const p = s.closest('.page'); $('output', p).textContent = $('.price .n', p).textContent = eur(price(a)); $('.price', p).setAttribute('aria-label', `Prix : ${eur(price(a))}, modifier`); $('[data-d="-1"]', p).disabled = price(a) <= 1; }
};
pager.oninput = e => { const a = now(), t = e.target; if (t.matches('.ti')) { st.title[a.id] = t.value; if (t.value.trim()) wrong(a, false); } else if (t.matches('.de')) st.desc[a.id] = t.value; else if (t.matches('.mk')) { const box = t.closest('.row'), f = a.info[+box.dataset.i]; (st.set[a.id] ||= {})[f.k] = t.value.trim() || f.v; $('.line b', box).textContent = val(a, f); } };
pager.onkeydown = e => { if (e.key === 'Enter' && e.target.matches('.ti,.mk')) { e.preventDefault(); e.target.blur(); } };
function wrong(a, on) { const t = $('.ti', pageOf(a)), m = $('#e-' + a.id); m.hidden = !on; t.setAttribute('aria-invalid', on); on ? t.setAttribute('aria-describedby', m.id) : t.removeAttribute('aria-describedby'); }
$('#b-ok').onclick = () => {
  const a = now(), L = LOT(), f = asks(a)[0];
  if (f) { const r = $$('.row', pageOf(a))[a.info.indexOf(f)]; if (!r.classList.contains('open')) unfold(r, true); else reveal(r); return $('.chip,.mk', r).focus({ preventScroll: true }); }
  if (!title(a).trim()) { wrong(a, true); pageOf(a).scrollTop = 0; return $('.ti', pageOf(a)).focus(); }
  const again = st.ok[a.id]; if (!later(a)) st.ok[a.id] = true;
  const n = again ? null : [...L.slice(cur + 1), ...L.slice(0, cur)].find(x => !st.ok[x.id] && !later(x)); n ? jump(L.indexOf(n)) : lot();
};
$('#b-check-back').onclick = () => lot();

/* La photo en entier, sans recadrage */
const vw = $('#viewer'); let vwFrom = null;
function viewer(a, n, from) { vwFrom = from; const im = $('img', vw); im.src = IMG(a, n); im.alt = `${a.name}, photo ${n} sur ${a.n}`; vw.hidden = false; $('#views').inert = true; $('#screen').classList.add('light'); $('#b-viewer').focus(); }
function closeViewer() { if (vw.hidden) return; vw.hidden = true; $('#views').inert = false; $('#screen').classList.toggle('light', view === 'start'); vwFrom && vwFrom.focus(); }
$('#b-viewer').onclick = closeViewer; vw.onkeydown = e => { if (e.key === 'Escape') closeViewer(); else if (e.key === 'Tab') e.preventDefault(); };

/* Accès direct aux étapes, pour qui n’a qu’une minute */
function go(s) {
  closeViewer(); closeSheet(false); $('#fly').innerHTML = ''; reset();
  if (s === 'start') return start(); if (s === 'pick') { start(); pick(); return openSheet('#sh-pick'); }
  st.made = true; if (s === 'check') return check(ART[0]);
  ART.forEach(a => { a.info.forEach(f => { if (f.ask) (st.set[a.id] ||= {})[f.k] = f.proof ? f.opts[0] : f.v; }); st.ok[a.id] = true; }); lot();
}
$('.steps').onclick = e => { const b = e.target.closest('button'); if (b) go(b.dataset.step); };
reset(); start(); if (TEST) window.D = { st: () => st, go, lot, check: id => check(ART.find(a => a.id === id)), publish: () => publish(out()), start };
