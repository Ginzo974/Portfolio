// JS actif : les états de départ des animations s'appliquent. Si main.js n'a pas fini de s'initialiser en 4 s,
// ou si une erreur survient avant l'entrée du nom (is-named), tout s'affiche dans son état final,
// et la liste des travaux de secours (celle du noscript) est posée si la liste est restée vide.
document.documentElement.classList.add('js');
function qlShowAll() {
  var h = document.documentElement;
  if (h.classList.contains('is-named')) return;
  h.classList.remove('js');
  var ns = document.querySelector('#travaux noscript'), list = document.querySelector('.work-list');
  if (ns && !document.querySelector('.work-list--static') && !(list && list.children.length)) ns.insertAdjacentHTML('afterend', ns.textContent);
}
setTimeout(function () { if (!window.__qlBooted) qlShowAll(); }, 4000);
// erreur de script ou promesse rejetée sans suite (pas un fichier manquant : sans capture,
// window ne les reçoit pas)
addEventListener('error', qlShowAll);
addEventListener('unhandledrejection', qlShowAll);
try { var t = localStorage.getItem('ql-theme'); if (t) document.documentElement.dataset.theme = t; } catch (e) {}
// barre du navigateur mobile aux couleurs du thème (mise à jour par main.js au changement)
if (document.documentElement.dataset.theme === 'light') document.querySelector('meta[name="theme-color"]').content = '#f4f6ff';
