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

  /* ---------- Galería: la miniatura elegida pasa a ser la imagen grande ---------- */
  document.querySelectorAll('[data-gallery]').forEach(function (gallery) {
    var main = gallery.querySelector('.gallery__main');

    gallery.addEventListener('click', function (event) {
      var button = event.target.closest('.gallery__thumb');
      if (!button) {
        return;
      }
      var thumb = button.querySelector('.gallery__thumb-image');
      var src = main.getAttribute('src');
      var alt = main.getAttribute('alt');

      main.setAttribute('src', thumb.getAttribute('src'));
      main.setAttribute('alt', thumb.getAttribute('alt'));
      thumb.setAttribute('src', src);
      thumb.setAttribute('alt', alt);
    });
  });

  /* Reemplaza las imágenes de una galería (se usa en la gift card) */
  function setGallery(gallery, images) {
    var main = gallery.querySelector('.gallery__main');
    var list = gallery.querySelector('.gallery__thumbs');

    main.setAttribute('src', images[0].src);
    main.setAttribute('alt', images[0].alt);
    list.textContent = '';

    images.slice(1).forEach(function (image, index) {
      var item = document.createElement('li');
      var button = document.createElement('button');
      var img = document.createElement('img');

      item.className = 'gallery__item';
      button.className = 'gallery__thumb';
      button.type = 'button';
      button.setAttribute('aria-label', 'Ver imagen ' + (index + 2));
      img.className = 'gallery__thumb-image';
      img.src = image.src;
      img.alt = image.alt;
      img.loading = 'lazy';

      button.appendChild(img);
      item.appendChild(button);
      list.appendChild(item);
    });
  }

  /* ---------- Gift card: monto elegido -> imágenes, detalle y WhatsApp ---------- */
  var cta = document.querySelector('[data-whatsapp]');
  var amounts = document.querySelectorAll('.amount-picker__input');
  var detail = document.querySelector('[data-amount-detail]');
  var giftGallery = document.querySelector('[data-gallery]');

  function updateGift() {
    var selected = document.querySelector('.amount-picker__input:checked');
    if (!selected) {
      return;
    }

    if (cta) {
      var message = cta.getAttribute('data-message').replace('{monto}', selected.value)
        .replace('{pago}', selected.getAttribute('data-pay'));
      cta.href = cta.getAttribute('data-whatsapp') + encodeURIComponent(message);
    }
    if (detail) {
      detail.textContent = selected.getAttribute('data-detail');
    }
    if (giftGallery && selected.hasAttribute('data-images')) {
      try {
        setGallery(giftGallery, JSON.parse(selected.getAttribute('data-images')));
      } catch (error) {
        /* si el JSON fuera inválido, se mantienen las imágenes actuales */
      }
    }
  }

  amounts.forEach(function (input) {
    input.addEventListener('change', updateGift);
  });

  /* ---------- Año actual en el footer ---------- */
  var year = document.querySelector('[data-year]');
  if (year) {
    year.textContent = new Date().getFullYear();
  }
})();
