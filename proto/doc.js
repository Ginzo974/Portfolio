/* Outils des documentations de Veto, Doublure et WEI & GO. Aucun style ici : chaque page a le sien. */
export const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
export const calme = matchMedia('(prefers-reduced-motion:reduce)');
const fine = t => t.replace(/ (?=[:;?!»])/g, '\u202f').replace(/« /g, '«\u202f').replace(/(\d) (?=(px|ms|sur|%)(?![\wé])|€)/g, '$1\u00a0');
export const T = h => h.split(/(<[^>]*>)/).map((p, i) => i % 2 ? p : fine(p)).join('');   // le texte, jamais les balises
const esc = s => s.replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' })[c]);

/* ---------- les valeurs : lues dans tokens.json, jamais recopiées ---------- */
const val = (v, t) => t === 'color' ? v.hex : t === 'dimension' || t === 'duration' ? `${v.value}${v.unit}` : t === 'cubicBezier' ? `cubic-bezier(${v.join(',')})` : t === 'fontFamily' ? v.map(x => / /.test(x) ? `"${x}"` : x).join(', ') : String(v);
function* plat(g, nom = '', t) {
  t = g.$type || t;
  if ('$value' in g) { yield { nom, type: t, valeur: val(g.$value, t), role: g.$description || '' }; return; }
  for (const [k, v] of Object.entries(g)) if (k[0] !== '$') yield* plat(v, nom ? `${nom}-${k}` : k, t);
}
export const jetons = async url => { const L = [...plat(await (await fetch(url)).json())]; L.de = n => L.find(x => x.nom === n); return L; };
const lum = h => { const c = [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255).map(x => x <= .04045 ? x / 12.92 : ((x + .055) / 1.055) ** 2.4); return .2126 * c[0] + .7152 * c[1] + .0722 * c[2]; };
export const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((m, n) => n - m); return (x + .05) / (y + .05); };
// « 50px » se lit « 50 px » hors du code
export const unite = s => String(s).replace(/^(\d+)(px|ms)$/, '$1 $2');
export const nb = (n, d = 1) => (Math.floor(n * 10 ** d) / 10 ** d).toFixed(d).replace('.', ',');

/* ---------- les aperçus : le vrai CSS du produit, isolé dans un Shadow DOM ---------- */
// « is-hover », « is-focus » et « is-active » rejouent les vraies règles :hover, :focus-visible et :active
export async function feuille(urls, plus = '') {
  let t = (await Promise.all(urls.map(async u => (await fetch(u)).text()))).join('\n');
  t = t.replace(/@font-face\s*\{[^}]*\}/g, '').replace(/(?<![\w.#-])html(,body)?\{[^}]*\}/g, '').replace(/:root\{/g, ':host{').replace(/(?<![\w.#-])body\{/g, ':host{');
  const s = new CSSStyleSheet();
  s.replaceSync(t + t.replace(/(?<!hover):hover(?!\))/g, '.is-hover').replace(/:focus-visible/g, '.is-focus').replace(/:active/g, '.is-active') + ':host{display:block;background:none;overflow:visible}' + plus);
  return s;
}
export function apercu(el, css, html) { const r = el.shadowRoot || el.attachShadow({ mode: 'open' }); r.adoptedStyleSheets = [css]; r.innerHTML = T(html);
  $$('h1,h2,h3,h4', r).forEach(t => t.setAttribute('aria-level', el.closest('.comp') ? 4 : 3));   // dans l’aperçu, un titre garde son aspect mais prend sa place dans la page
  return r; }

// le code montré est celui de l'aperçu affiché : il ne peut pas mentir
function code(html) {
  let n = 0;
  const lignes = html.replace(/<svg[\s\S]*?<\/svg>/g, '<svg aria-hidden="true">…</svg>').replace(/ style="[^"]*"/g, '').replace(/ is-(hover|focus|active)/g, '').replace(/ class=""/g, '').replace(/></g, '>\n<').split('\n');
  return lignes.map(l => {
    if (/^<\//.test(l)) n--;
    const r = '  '.repeat(Math.max(0, n)) + l;
    if (/^<[^/]/.test(l) && !/^<(img|input|br)/.test(l) && !/<\//.test(l)) n++;
    return r;
  }).join('\n');
}

/* ---------- un composant documenté ---------- */
export function composant(c, css, J) {
  const E = Object.entries(c.etats || { '': '' }), li = a => a.map(x => `<li>${x}</li>`).join('');
  const jeton = n => {
    const j = J.de(n); if (!j) throw Error(`${c.id} : ${n} inconnu`);
    return `<li><button type="button" class="jeton" data-copier="var(--${n})" aria-label="Copier ${n}">${j.type === 'color' ? `<i style="background:${j.valeur}"></i>` : ''}<code>${n}</code><span>${j.valeur}</span></button></li>`;
  };
  const el = document.createElement('section');
  el.className = 'comp'; el.id = c.id; el.setAttribute('aria-labelledby', `t-${c.id}`);
  el.innerHTML = T(`<h3 id="t-${c.id}">${c.nom}</h3><p class="quoi">${c.quoi}</p>
    <div class="demo${c.fond ? ` sur-${c.fond}` : ''}"><div class="vue"${c.large ? ` style="--l:${c.large}px"` : ''}></div></div>
    ${E.length > 1 ? `<div class="etats" role="group" aria-label="État montré : ${c.nom}">${E.map(([k, n], i) => `<button type="button" data-e="${k}" aria-pressed="${!i}">${n}</button>`).join('')}</div>` : ''}
    <div class="usage"><div class="oui"><h4>À utiliser</h4><ul>${li(c.oui)}</ul></div><div class="non"><h4>À éviter</h4><ul>${li(c.non)}</ul></div></div>
    <div class="dessous"><div class="acc"><h4>Accessibilité</h4><p>${c.acc}</p></div><div class="vals"><h4>Valeurs utilisées</h4><ul>${c.val.map(jeton).join('')}</ul></div></div>
    <details class="code"><summary>Voir le code</summary><div class="bloc"><button type="button" class="cop" aria-label="Copier le code : ${c.nom}">Copier</button><pre tabindex="0" role="region" aria-label="Code : ${c.nom}"><code></code></pre></div></details>`);
  const voir = k => {
    const h = c.vue(k), r = apercu($('.vue', el), css, h), src = code(T(h));
    $('pre code', el).innerHTML = esc(src); $('.cop', el).dataset.copier = src;
    $$('.etats button', el).forEach(b => b.setAttribute('aria-pressed', b.dataset.e === k));
    if (c.agir) c.agir(r, voir, k);
  };
  $$('.etats button', el).forEach(b => { b.onclick = () => voir(b.dataset.e); });
  voir(E[0][0]);
  return el;
}

/* ---------- copier, sommaire ---------- */
export function page() {
  const dit = document.createElement('p'); dit.className = 'sr'; dit.setAttribute('role', 'status'); document.body.append(dit);
  document.addEventListener('click', async e => {
    const b = e.target.closest('[data-copier]'); if (!b) return;
    let ok = true; try { await navigator.clipboard.writeText(b.dataset.copier); } catch { ok = false; }
    dit.textContent = ok ? `Copié : ${b.dataset.copier.length < 40 ? b.dataset.copier : 'le code'}` : 'Le navigateur a refusé la copie';
    b.classList.toggle('copie', ok); clearTimeout(b._t); b._t = setTimeout(() => b.classList.remove('copie'), 1400);
  });
  const L = $$('[data-sommaire] a[href^="#"]'), S = L.map(a => $(a.getAttribute('href')));
  const suivre = () => {
    const y = innerHeight * .3; let k = -1;
    S.forEach((s, i) => { if (s && s.getBoundingClientRect().top <= y) k = i; });
    if (scrollY + innerHeight >= document.documentElement.scrollHeight - 4) k = S.length - 1;
    L.forEach((a, i) => {
      const on = i === k; if (on === a.hasAttribute('aria-current')) return;
      if (!on) { a.removeAttribute('aria-current'); return; }
      a.setAttribute('aria-current', 'true');
      const n = a.closest('[data-sommaire]');
      if (n.scrollWidth > n.clientWidth) n.scrollTo({ left: a.offsetLeft - n.clientWidth / 2 + a.offsetWidth / 2, behavior: calme.matches ? 'auto' : 'smooth' });
    });
  };
  let f = 0; addEventListener('scroll', () => { if (!f) f = requestAnimationFrame(() => { f = 0; suivre(); }); }, { passive: true }); addEventListener('resize', suivre);
  if (location.hash.length > 1) { const c = document.getElementById(location.hash.slice(1)); if (c) c.scrollIntoView(); }   // les composants arrivent après le chargement
  // une capture plus large que l’écran défile aussi au clavier
  const defile = () => $$('.anat-im').forEach(x => { if (x.scrollWidth > x.clientWidth + 1) x.setAttribute('tabindex', 0); else x.removeAttribute('tabindex'); });
  addEventListener('resize', defile); addEventListener('load', defile); defile();
  suivre(); document.documentElement.dataset.pret = '1';
}

/* ---------- toutes les valeurs, à filtrer ---------- */
export function tableau(el, J) {
  const F = ['Couleurs', 'Tailles', 'Mouvement'], de = j => j.type === 'color' ? F[0] : /duration|cubicBezier/.test(j.type) ? F[2] : F[1];
  el.innerHTML = T(`<div class="etats" role="group" aria-label="Valeurs affichées">${['Toutes', ...F].map((n, i) => `<button type="button" aria-pressed="${!i}">${n}</button>`).join('')}</div>
    <table><caption class="sr">Toutes les valeurs du design system</caption><thead><tr><th scope="col">Nom</th><th scope="col">Valeur</th><th scope="col">Rôle</th></tr></thead><tbody>${J.map(j => `<tr data-g="${de(j)}"><th scope="row"><button type="button" class="jeton" data-copier="var(--${j.nom})" aria-label="Copier ${j.nom}">${j.type === 'color' ? `<i style="background:${j.valeur}"></i>` : ''}<code>${j.nom}</code></button></th><td>${j.valeur}</td><td>${j.role}</td></tr>`).join('')}</tbody></table>`);
  const B = $$('.etats button', el);
  B.forEach((b, i) => { b.onclick = () => { B.forEach(x => x.setAttribute('aria-pressed', x === b)); $$('tbody tr', el).forEach(r => { r.hidden = i > 0 && r.dataset.g !== F[i - 1]; }); }; });
}
