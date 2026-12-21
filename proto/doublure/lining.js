// Outils partagés du prototype. (wordmark : ancien logo, gardé pour les scripts de captures du dossier brouillons.)
export const INK = '#141213', RED = '#d1121b';

/* Logo : un seul dessin de lettre. Le d est à l’endroit ; le b est ce même d, retourné, côté doublure. */
export const wordmark = (cls = '') => `<span class="wm ${cls}" role="img" aria-label="Doublure"><span aria-hidden="true">d</span><span aria-hidden="true">ou</span><span class="rev" aria-hidden="true">d</span><span aria-hidden="true">lure</span></span>`;

// repère posé sur la photo, là où l’app a vu quelque chose
export const ring = (x, y, r) => `<circle class="ring" pathLength="1" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r.toFixed(1)}"/>`;

/* Copie un élément de la page dans un canvas, à l’identique, pour que le tissu 3D porte la vraie fiche. */
export function paint(el, k) {
  const R = el.getBoundingClientRect(), c = document.createElement('canvas'); c.width = Math.round(R.width * k); c.height = Math.round(R.height * k);
  const x = c.getContext('2d'); x.scale(k, k); x.translate(-R.left, -R.top); x.textBaseline = 'alphabetic';
  const Z = el.currentCSSZoom || 1;   // les rectangles sont déjà réduits par zoom, pas les styles calculés
  const seen = v => v && v !== 'rgba(0, 0, 0, 0)' && v !== 'transparent' && v !== 'none';
  if (el.dataset.cut !== undefined) {   // coin coupé à 45°, comme à l’écran (clip-path n’est pas copié)
    const R0 = el.getBoundingClientRect(), c0 = 14 * Z; x.beginPath(); x.moveTo(R0.left + c0, R0.top); x.lineTo(R0.right, R0.top); x.lineTo(R0.right, R0.bottom); x.lineTo(R0.left, R0.bottom); x.lineTo(R0.left, R0.top + c0); x.closePath(); x.clip();
  }
  const cover = (im, r) => { const z = Math.max(r.width / im.naturalWidth, r.height / im.naturalHeight), w = r.width / z, h = r.height / z; x.drawImage(im, (im.naturalWidth - w) / 2, (im.naturalHeight - h) / 2, w, h, r.left, r.top, r.width, r.height); };
  (function walk(e) {
    const cs = getComputedStyle(e), r = e.getBoundingClientRect();
    if (cs.display === 'none' || cs.visibility === 'hidden' && e !== el && !el.contains(e) || e.classList.contains('sr')) return;
    const clip = cs.overflow !== 'visible' || cs.overflowY !== 'visible', rad = parseFloat(cs.borderTopLeftRadius) * Z || 0; x.save();
    if (clip) { x.beginPath(); x.roundRect(r.left, r.top, r.width, r.height, rad); x.clip(); }
    if (seen(cs.backgroundColor)) { x.fillStyle = cs.backgroundColor; x.beginPath(); x.roundRect(r.left, r.top, r.width, r.height, rad); x.fill(); }
    for (const s of ['Top', 'Bottom', 'Left', 'Right']) {
      const w = parseFloat(cs[`border${s}Width`]) * Z; if (!w || !seen(cs[`border${s}Color`]) || cs[`border${s}Style`] !== 'solid') continue; x.fillStyle = cs[`border${s}Color`];
      if (s === 'Top') x.fillRect(r.left, r.top, r.width, w); else if (s === 'Bottom') x.fillRect(r.left, r.bottom - w, r.width, w); else if (s === 'Left') x.fillRect(r.left, r.top, w, r.height); else x.fillRect(r.right - w, r.top, w, r.height);
    }
    if ((e.tagName === 'INPUT' || e.tagName === 'TEXTAREA') && e.value) {   // champs : leur valeur, coupée en lignes comme à l’écran
      x.font = `${cs.fontStyle} ${cs.fontWeight} ${parseFloat(cs.fontSize) * Z}px ${cs.fontFamily}`; x.fillStyle = cs.color; x.letterSpacing = '0px';
      const pl = (parseFloat(cs.paddingLeft) + parseFloat(cs.borderLeftWidth)) * Z, pt = (parseFloat(cs.paddingTop) + parseFloat(cs.borderTopWidth)) * Z, lh = (parseFloat(cs.lineHeight) || parseFloat(cs.fontSize) * 1.3) * Z, max = r.width - pl * 2;
      const up = x.measureText('x').fontBoundingBoxAscent, lead = (lh - up - x.measureText('x').fontBoundingBoxDescent) / 2; let line = '', y = r.top + pt + lead + up;
      for (const w of e.value.split(/\s+/)) { const t = line ? line + ' ' + w : w; if (x.measureText(t).width > max && line) { x.fillText(line, r.left + pl, y); line = w; y += lh; } else line = t; }
      if (line) x.fillText(line, r.left + pl, y);
    }
    if (e.tagName === 'IMG' && e.naturalWidth) cover(e, r);
    for (const n of e.tagName === 'TEXTAREA' ? [] : e.childNodes) {
      if (n.nodeType === 1) walk(n);
      else if (n.nodeType === 3 && n.data.trim()) {
        x.font = `${cs.fontStyle} ${cs.fontWeight} ${parseFloat(cs.fontSize) * Z}px ${cs.fontFamily}`; x.fillStyle = cs.color; x.letterSpacing = cs.letterSpacing === 'normal' ? '0px' : parseFloat(cs.letterSpacing) * Z + 'px';
        const up = x.measureText('x').fontBoundingBoxAscent, g = document.createRange(), re = /[^ \n]+/g; let m;
        while ((m = re.exec(n.data))) { g.setStart(n, m.index); g.setEnd(n, m.index + m[0].length); const q = g.getClientRects()[0]; if (q) x.fillText(m[0], q.left, q.top + up); }
      }
    }
    x.restore();
  })(el);
  return c;
}
