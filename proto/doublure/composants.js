// Pictogrammes, étiquette de prix et photo recadrée, partagés par le prototype et sa documentation.
let BASE = '';   // le dossier du prototype, quand la page est ailleurs
export const depuis = b => { BASE = b; };
export const IMG = (a, n) => `${BASE}img/${a.id}-${n}.webp`, CUT = (a, w = 600) => `${BASE}cut/${a.id}-${w}.webp`, eur = n => n + '\u00a0€';

/* Une seule famille de pictogrammes : 24 px, trait de 2, bouts arrondis */
const P = {
  back: '<path d="M15 5l-7 7 7 7"/>', down: '<path d="M6 9.5l6 6 6-6"/>', tick: '<path d="M5 12.5l4.5 4.5 9-10"/>', plus: '<path d="M12 5v14M5 12h14"/>', minus: '<path d="M5 12h14"/>', close: '<path d="M6 6l12 12M18 6 6 18"/>',
  todo: '<circle cx="12" cy="12" r="8"/>', draft: '<circle cx="12" cy="12" r="8" stroke-dasharray="3.2 3.2"/>', spin: '<path d="M12 4a8 8 0 1 1-8 8"/>', cam: '<path d="M4 8h3.5L9 5.5h6L16.5 8H20v11H4z"/><circle cx="12" cy="13" r="3.2"/>',
  ask: '<circle cx="12" cy="12" r="9"/><path d="M9.7 9.4a2.4 2.4 0 0 1 4.6.9c0 1.6-2.3 2.1-2.3 3.6M12 17.2v.1"/>',
  q: '<path d="M9 9a3 3 0 0 1 6 .5c0 2.2-3 2.6-3 4.7M12 18v.1"/>', done: '<circle class="fill" cx="12" cy="12" r="10"/><path d="M7.5 12.5l3 3 6-6.5" stroke="#fff"/>', alert: '<path d="M12 3.5 21.5 20h-19z"/><path d="M12 10v4.5M12 17.4v.1"/>'
};
export const ic = (k, c = '') => `<svg class="ic ${k === 'spin' ? 'spin ' : ''}${c}" viewBox="0 0 24 24" aria-hidden="true">${P[k]}</svg>`;
export const tag = n => `<span class="tag"><span>${eur(n)}</span></span>`;
/* Une photo cadrée sur l’endroit où l’information a été lue ; r : hauteur sur largeur du cadre */
export function crop(a, n, [x, y, z], r, marks = []) {
  const H = z * 4 / 3, l = Math.min(0, Math.max(1 - z, .5 - x * z)), t = Math.min(0, Math.max(r - H, r / 2 - y * H));
  const m = marks.map(([u, v, s]) => `<circle cx="${(l + u * z) * 390}" cy="${(t + v * H) * 390}" r="${s * z * 390 * 1.05}"/>`).join('');
  return `<span class="crop" style="--ar:${1 / r}"><span class="cr"><img src="${IMG(a, n)}" alt="" draggable="false" style="width:${z * 100}%;left:${l * 100}%;top:${t / r * 100}%">${m ? `<svg viewBox="0 0 390 ${390 * r}" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${m}</svg>` : ''}</span></span>`;
}
