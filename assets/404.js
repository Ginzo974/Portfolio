// 404 ajusté à la largeur du contenu, comme le nom de l'accueil : mesuré à
// 100 px, puis agrandi ; le plafond en hauteur (téléphone à l'horizontale,
// écran bas) est en CSS. Tant qu'Anybody n'est pas là, la taille en cqi reste :
// ajuster la police de secours décalerait la page deux fois.
(function () {
  var FONT = '850 100px Anybody';
  // blanc de part et d'autre des chiffres, en em : avant le premier 4, après le
  // dernier (interlettrage final compris). Vaut pour « 404 » en Anybody 850,
  // wdth 100, interlettrage -.02em : ce sont les chiffres qui vont bord à bord
  var INK_L = .0213, INK_R = .0074;
  var main = document.querySelector('main'), code = document.querySelector('.code'), txt = code.firstElementChild, foot = document.querySelector('.foot');
  function fit() {
    if (document.fonts && !document.fonts.check(FONT)) return;
    var cs = getComputedStyle(main);
    var avail = main.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
    code.style.fontSize = '100px';
    txt.style.marginLeft = '';
    // hauteur du reste de la page (barre du haut, légende, marges), mesurée à 100 px
    var rest = document.querySelector('.top').offsetHeight + parseFloat(cs.paddingBottom) +
      foot.getBoundingClientRect().bottom - code.getBoundingClientRect().bottom;
    var w = txt.getBoundingClientRect().width - 100 * (INK_L + INK_R);
    var k = 100 / code.offsetHeight;
    code.style.fontSize = '';
    if (w <= 0) return;
    code.style.setProperty('--fsw', (100 * avail / w).toFixed(2) + 'px');
    code.style.setProperty('--rest', rest.toFixed(1) + 'px');
    code.style.setProperty('--k', k.toFixed(4));
    txt.style.marginLeft = -INK_L + 'em';
  }
  // --fsw et --rest ne dépendent que de la largeur ; la hauteur suit en CSS
  var lastW = 0;
  function onResize() { if (innerWidth !== lastW) { lastW = innerWidth; fit(); } }
  onResize();
  addEventListener('resize', onResize);
  if (document.fonts) document.fonts.load(FONT).then(fit, function () {});
})();
