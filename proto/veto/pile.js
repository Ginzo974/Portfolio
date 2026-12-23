// La pile : l’état de la production, en pièces posées les unes sur les autres.
// Une pièce par agent, une dalle noire à chaque décision. Les fichiers SVG viennent du kit, sans retouche.
// Règles du kit : cadre 220 de large, 182 de haut pour un agent et 140 pour la dalle,
// hauteur d’empilement 72 et 30, la pièce du haut au premier plan.
export const FILE = { scout: 'eclaireur', viral: 'viralite', writer: 'createur', maker: 'producteur', master: 'maitre', you: 'humain' };
const kind = id => id.replace(/\d$/, '');
const STEP = id => kind(id) === 'you' ? 30 : 72, FRAME = id => kind(id) === 'you' ? 140 : 182;
const SVG = {};
let BASE = '';   // le dossier du prototype, quand la page est ailleurs (la documentation)
const EASE = 'cubic-bezier(.23,1,.32,1)';

export const load = (base = '') => Promise.all(((BASE = base), Object.entries(FILE)).map(async ([k, f]) => {
  const t = await (await fetch(`${BASE}pieces/${f}.svg`)).text();
  SVG[k] = t.replace(/<title>[^<]*<\/title>/, '').replace('<svg ', '<svg aria-hidden="true" focusable="false" ');
}));
// une pièce en volume, pour les compositions de 48 px et plus
export const piece = (id, cls = '') => (SVG[kind(id)] || '').replace('<svg ', `<svg class="pc ${cls}" data-k="${kind(id)}" `);
// une miniature, pour les lignes et les listes (16 à 32 px)
export const mini = id => `<img class="mini" src="${BASE}mini/${FILE[kind(id)]}.svg" alt="" width="16" height="16">`;

export function createPile(el, { reduced = false } = {}) {
  const list = [], node = {};
  function layout() {
    // chaque pièce se pose une hauteur d'empilement au-dessus de la précédente ; tout est en unités du cadre de 220
    const u = 110 + list.reduce((s, id) => s + STEP(id), 0); let b = 0;
    list.forEach((id, i) => { const n = node[id]; n.style.bottom = `${b / u * 100}%`; n.style.height = `${FRAME(id) / u * 100}%`; n.style.zIndex = i + 1; b += STEP(id); });
    el.style.setProperty('--u', u);
  }
  const run = (n, kf, ms) => reduced ? Promise.resolve() : n.animate(kf, { duration: ms, easing: EASE, fill: 'backwards' }).finished.catch(() => {});
  return {
    has: id => list.includes(id),
    get ids() { return [...list]; },
    // une pièce arrive d’au-dessus et se pose ; la dalle met un peu plus de temps (400 ms)
    async add(id) {
      if (list.includes(id)) return;
      const n = document.createElement('div'); n.className = 'slot'; n.dataset.id = id; n.innerHTML = piece(id);
      node[id] = n; list.push(id); el.append(n); layout();
      const you = kind(id) === 'you';
      await run(n, [{ transform: `translateY(${you ? -60 : -34}%)`, opacity: 0 }, { opacity: 1, offset: .35 }, { transform: 'none', opacity: 1 }], you ? 400 : 240);
    },
    // un refus : la pièce sort par la droite, les autres se resserrent
    async remove(id) {
      const n = node[id]; if (!n) return;
      list.splice(list.indexOf(id), 1); delete node[id];
      if (!reduced) await n.animate([{ transform: 'none', opacity: 1 }, { transform: 'translateX(70%)', opacity: 0 }], { duration: 220, easing: 'cubic-bezier(.4,0,1,1)', fill: 'forwards' }).finished.catch(() => {});
      n.remove(); layout();
    },
    clear() { list.splice(0).forEach(id => node[id].remove()); layout(); }
  };
}

// Un seul mouvement, au changement d’état, propre à chaque agent. Jamais en boucle.
export function gesture(svg) {
  if (!svg || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const k = svg.dataset.k, g = svg.querySelector('g'), kids = g ? [...g.children] : [];
  const wrap = n => { const w = document.createElementNS('http://www.w3.org/2000/svg', 'g'); kids.slice(-n).forEach(c => w.append(c)); g.append(w); return w; };
  const go = (n, kf, ms = 240) => n.animate(kf, { duration: ms, easing: EASE });
  if (k === 'viral') go(wrap(1), [{ transform: 'matrix(1,.5,-1,.5,0,0) rotate(-20deg) matrix(.5,-.5,1,1,0,0)' }, { transform: 'none' }], 260);   // l’étoile tourne d’un cran
  if (k === 'writer') go(wrap(4), [{ transform: 'translate(-18px,-9px)', opacity: 0 }, { transform: 'none', opacity: 1 }]);   // la feuille du dessus glisse en place
  if (k === 'scout') go(wrap(4), [{ transform: 'translate(10px,5px)' }, { transform: 'none' }], 260);   // l’objectif cherche, puis se fixe
  if (k === 'maker') { const f = [...g.querySelectorAll(':scope > g')]; f.forEach((x, i) => go(x, [{ opacity: 0 }, { opacity: 1 }], 200 + i * 60)); }   // les photogrammes s’allument
  if (k === 'master') { const c = document.createElementNS('http://www.w3.org/2000/svg', 'path'); c.setAttribute('d', 'M-62 88l12-6 12 6-12 6z'); c.setAttribute('fill', '#FFD21A'); g.insertBefore(c, g.children[1]); go(c, [{ transform: 'translate(-24px,12px)', opacity: 0 }, { opacity: 1, offset: .2 }, { transform: 'translate(30px,-15px)', opacity: 0 }], 260).finished.then(() => c.remove()); }   // une petite pièce traverse l’arche
}
