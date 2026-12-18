/* Patton Motors — hero polish behaviour.
   1. Only the visible slide's film plays; owl's loop clones stay paused (they were all decoding the same file).
   2. Pause / play control for the film (WCAG 2.2.2).
   3. prefers-reduced-motion: the film holds on its first frame, Lenis is not constructed.
   4. Lenis smooth scroll (anchors on), otherwise. */
(function () {
  document.documentElement.classList.add('pm-js');
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  var btn = document.querySelector('.pm-pause');

  /* phones get the lighter poster cut from the 4:3 film (same framing as the cover crop) */
  if (window.matchMedia('(max-width: 991.98px)').matches) {
    Array.prototype.forEach.call(document.querySelectorAll('.banner-section video.slide-image[poster]'), function (v) {
      v.poster = v.getAttribute('poster').replace('patton-hero-poster.jpg', 'patton-hero-poster-mobile.jpg');
    });
  }

  function films() { return Array.prototype.slice.call(document.querySelectorAll('.banner-section video.slide-image')); }
  function live() {
    return document.querySelector('.banner-section .owl-item.active video.slide-image') || films()[0];
  }

  /* the theme's Owl carousel auto-advances every 5s onto a clone of the one slide —
     the film froze and Pause drove the wrong video. One slide: no advancing. */
  function holdCarousel() {
    if (!window.jQuery) return;
    var $s = window.jQuery('.home-slider'), owl = $s.data('owl.carousel');
    if (!owl) return;
    owl.settings.autoplay = false; owl.options.autoplay = false;
    $s.trigger('stop.owl.autoplay');
  }

  function settle() {
    holdCarousel();
    var main = live();
    films().forEach(function (v) {
      v.muted = true;
      if (v !== main) { v.pause(); v.removeAttribute('autoplay'); v.preload = 'none'; }
    });
    if (!main) return;
    if (reduce.matches) { main.pause(); main.currentTime = 0; setPressed(true); }
    else if (!btn || btn.getAttribute('data-state') !== 'paused') { var p = main.play(); if (p) p.catch(function () {}); }
  }

  function setPressed(paused) {
    if (!btn) return;
    /* the visible word and the accessible name say the same thing (WCAG 2.5.3) */
    btn.setAttribute('data-state', paused ? 'paused' : 'playing');
    btn.setAttribute('aria-label', paused ? 'Play background video' : 'Pause background video');
    var t = btn.querySelector('.pm-pause__t'); if (t) t.textContent = paused ? 'Play' : 'Pause';
  }

  if (btn) {
    btn.addEventListener('click', function () {
      var main = live(); if (!main) return;
      if (main.paused) { var p = main.play(); if (p) p.catch(function () {}); setPressed(false); }
      else { main.pause(); setPressed(true); }
    });
  }

  /* the route cards' edge light follows the pointer (CSS reads --mx / --my) */
  Array.prototype.forEach.call(document.querySelectorAll('.pm-route'), function (card) {
    function at(e, jump) {
      var r = card.getBoundingClientRect();
      if (jump) card.style.transition = 'none';
      card.style.setProperty('--mx', (e.clientX - r.left) + 'px');
      card.style.setProperty('--my', (e.clientY - r.top) + 'px');
      if (jump) { card.offsetWidth; card.style.transition = ''; }
    }
    card.addEventListener('pointerenter', function (e) { at(e, true); });
    card.addEventListener('pointermove', function (e) { at(e, false); });
  });

  if (document.readyState !== 'loading') holdCarousel();
  else document.addEventListener('DOMContentLoaded', function () { setTimeout(holdCarousel, 0); });
  window.addEventListener('load', settle);
  setTimeout(settle, 1200);              /* owl finishes cloning after load */
  reduce.addEventListener && reduce.addEventListener('change', settle);

  if (!reduce.matches && window.Lenis) {
    new window.Lenis({ autoRaf: true, anchors: true, allowNestedScroll: true });
  }
})();
