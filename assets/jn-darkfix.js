/* jn-darkfix.js — قاعدة واحدة: أي كارت/بلوك خلفيته غامقة، نصه يبقى فاتح.
   بيشتغل على الصفحات الورقية بعد الرندر، وبيسيب الورق الفاتح زي ما هو. */
(function () {
  function lum(rgb) {
    var m = rgb.match(/[\d.]+/g);
    if (!m || m.length < 3) return null;
    var a = m[3] === undefined ? 1 : parseFloat(m[3]);
    if (a < 0.25) return null;
    function f(x) { x = x / 255; return x <= 0.04045 ? x / 12.92 : Math.pow((x + 0.055) / 1.055, 2.4); }
    return 0.2126 * f(+m[0]) + 0.7152 * f(+m[1]) + 0.0722 * f(+m[2]);
  }
  function ownBg(el) {
    var cs = getComputedStyle(el);
    var l = lum(cs.backgroundColor);
    if (l === null && cs.backgroundImage && cs.backgroundImage !== 'none') {
      var mm = cs.backgroundImage.match(/rgba?\([^)]+\)/);
      if (mm) l = lum(mm[0]);
    }
    return l;
  }
  function run() {
    var nodes = document.querySelectorAll('main *, .page-body *');
    for (var i = 0; i < nodes.length; i++) {
      var el = nodes[i];
      if (el.classList.contains('jn-on-dark')) continue;
      if (el.closest('.jn-on-dark')) continue;
      var r = el.getBoundingClientRect();
      if (r.width < 40 || r.height < 24) continue;
      var l = ownBg(el);
      if (l !== null && l < 0.12) el.classList.add('jn-on-dark');
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { setTimeout(run, 300); });
  else setTimeout(run, 300);
  window.addEventListener('load', function () { setTimeout(run, 600); });
  setTimeout(run, 2000);
})();
