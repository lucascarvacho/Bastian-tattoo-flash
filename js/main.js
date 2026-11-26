(function () {
  'use strict';

  /* ---------- Menú hamburguesa (móvil) ---------- */
  var toggle = document.querySelector('.menu-toggle');
  var nav = document.querySelector('.nav');

  function setMenu(open) {
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
    toggle.classList.toggle('menu-toggle--open', open);
    nav.classList.toggle('nav--open', open);
  }

  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      setMenu(toggle.getAttribute('aria-expanded') !== 'true');
    });

    nav.addEventListener('click', function (event) {
      if (event.target.closest('a')) {
        setMenu(false);
      }
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') {
        setMenu(false);
      }
    });
  }

  /* ---------- Banner: las imágenes se funden una con otra ---------- */
  var BANNER_INTERVAL = 6000; // milisegundos entre cada cambio
  var ACTIVE_CLASS = 'banner__slide--active';
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  document.querySelectorAll('.banner').forEach(function (banner) {
    var slides = banner.querySelectorAll('.banner__slide');
    var current = 0;

    if (slides.length < 2 || reduceMotion) {
      return;
    }

    setInterval(function () {
      if (document.hidden) {
        return;
      }
      slides[current].classList.remove(ACTIVE_CLASS);
      current = (current + 1) % slides.length;
      slides[current].classList.add(ACTIVE_CLASS);
    }, BANNER_INTERVAL);
  });

  /* ---------- Gift card: el botón Contactar usa el monto elegido ---------- */
  var cta = document.querySelector('[data-whatsapp]');
  var amounts = document.querySelectorAll('.amount-picker__input');

  function updateGiftLink() {
    var selected = document.querySelector('.amount-picker__input:checked');
    if (!cta || !selected) {
      return;
    }
    var message = cta.getAttribute('data-message').replace('{monto}', selected.value);
    cta.href = cta.getAttribute('data-whatsapp') + encodeURIComponent(message);
  }

  amounts.forEach(function (input) {
    input.addEventListener('change', updateGiftLink);
  });
  updateGiftLink();

  /* ---------- Año actual en el footer ---------- */
  var year = document.querySelector('[data-year]');
  if (year) {
    year.textContent = new Date().getFullYear();
  }
})();
