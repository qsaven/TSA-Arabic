// TSA Arabic: UI fixes that CSS alone cannot do. The mod runs this once each time the file changes
// (and on game start) while Arabic is the active language.
(function () {
  if (window.__tsaProbe) { clearInterval(window.__tsaProbe); window.__tsaProbe = null; }
  if (window.__tsaFix) clearInterval(window.__tsaFix);

  var MARGIN = 10;

  // Tutorial balloons are placed by the game from their anchor (style left/top). With the tutorial
  // list moved to the left, a balloon aligned to the list's right edge starts off screen. Keep every
  // tutorial balloon fully on screen.
  function clampBalloons() {
    if (!document.documentElement.hasAttribute('data-tsa-rtl')) return;
    var list = document.querySelectorAll('[class*=tutorial-balloon]');
    for (var i = 0; i < list.length; i++) {
      var b = list[i];
      var r = b.getBoundingClientRect();
      if (!r.width) continue;
      // The balloon's content can be wider than the balloon itself and spill out of it, so measure
      // the outermost edges of the balloon and the first few levels inside it.
      var left = r.left, right = r.right;
      var inner = b.querySelectorAll('*');
      for (var j = 0; j < inner.length && j < 40; j++) {
        var ir = inner[j].getBoundingClientRect();
        if (!ir.width) continue;
        if (ir.left < left) left = ir.left;
        if (ir.right > right) right = ir.right;
      }
      var shift = 0;
      if (left < MARGIN) shift = MARGIN - left;
      else if (right > window.innerWidth - MARGIN) shift = (window.innerWidth - MARGIN) - right;
      if (shift) {
        var cur = parseFloat(b.style.left) || 0;
        b.style.left = (cur + shift) + 'px';
      }
    }
  }

  window.__tsaFix = setInterval(clampBalloons, 200);
})();
