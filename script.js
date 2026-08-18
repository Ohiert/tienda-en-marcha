/* Interacciones minimas */
(function () {
  'use strict';
  var btn  = document.getElementById('btnMenu');
  var menu = document.getElementById('menu');
  var nav  = document.getElementById('nav');

  if (btn && menu) {
    btn.addEventListener('click', function () {
      var abierto = menu.classList.toggle('abierto');
      btn.setAttribute('aria-expanded', String(abierto));
    });
    menu.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') {
        menu.classList.remove('abierto');
        btn.setAttribute('aria-expanded', 'false');
      }
    });
  }

  if (nav) {
    var alScroll = function () { nav.classList.toggle('fijo', window.scrollY > 8); };
    alScroll();
    window.addEventListener('scroll', alScroll, { passive: true });
  }

  var anio = document.getElementById('anio');
  if (anio) anio.textContent = new Date().getFullYear();
})();
