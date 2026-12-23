// Édition anglaise : projects.js + brouillons/en/textes.json -> projects.en.js
//   node tests/projets_en.mjs liste    textes français numérotés, dans l'ordre
//   node tests/projets_en.mjs          vérifie que projects.en.js suit projects.js
//   node tests/projets_en.mjs ecrire   réécrit projects.en.js
import { readFileSync as lit, writeFileSync as ecrit } from 'node:fs';
const charge = f => { const w = {}; new Function('window', lit(f, 'utf8'))(w); return w; };
const FR = charge('projects.js'), P = FR.PROJECT_ORDER.ux.map(id => FR.PROJECTS.find(p => p.id === id));
const TXT = new Set(['summary', 'title', 'subtitle', 'kind', 'role', 'year', 'tools', 'linkLabel', 'linkFact', 'pitch', 'caption', 'desc', 'alt', 'label', 'head', 'say', 'text', 'facts', 'cols', 'brief', 'steps', 'team', 'tag']);
// parcourt les textes dans un ordre fixe ; f reçoit le texte et rend sa version
const marche = (o, f, dedans = false) => Array.isArray(o) ? o.map(x => marche(x, f, dedans)) : o && typeof o === 'object'
  ? Object.fromEntries(Object.entries(o).map(([k, v]) => [k, marche(v, f, TXT.has(k))])) : typeof o === 'string' && dedans && /[A-Za-z]/.test(o) ? f(o) : o;
const mode = process.argv[2];
if (mode === 'liste') { const vus = []; marche(P, t => (vus.includes(t) || vus.push(t), t)); console.log(vus.map((t, i) => `${i}|${t}`).join('\n')); process.exit(); }
const D = JSON.parse(lit('tests/textes.en.json', 'utf8')), manque = [], servis = new Set();
const EN = marche(P, t => { servis.add(t); if (D[t] === undefined) { manque.push(t); return t; } return D[t] || t; });
const sort = `/* Écrit par tests/projets_en.mjs depuis projects.js et tests/textes.en.json : ne pas modifier à la main. */\r\nwindow.PROJECTS = ${JSON.stringify(EN, null, 1).replace(/\n/g, '\r\n')};\r\nwindow.PROJECT_ORDER = { ux: ${JSON.stringify(FR.PROJECT_ORDER.ux)} };\r\n`;
if (mode === 'ecrire') ecrit('projects.en.js', sort);
const vieux = Object.keys(D).filter(k => !servis.has(k)), ok = !manque.length && !vieux.length && lit('projects.en.js', 'utf8') === sort;
if (manque.length) console.log('sans traduction :', manque); if (vieux.length) console.log('traductions inutiles :', vieux.map(x => x.slice(0, 60)));
console.log(ok ? `Anglais : ${servis.size} textes à jour` : 'Anglais : à revoir'); process.exit(ok ? 0 : 1);
