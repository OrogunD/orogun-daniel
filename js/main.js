(function () {
  'use strict';

  /* Redacted figures declassify as soon as they come into view.
     Any figure already scrolled past (after a jump link or a fast scroll)
     is opened too, so none is ever left blacked out. */
  var bars = Array.prototype.slice.call(document.querySelectorAll('.redact'));
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function openAll() {
    bars.forEach(function (bar) { bar.classList.add('is-open'); });
    bars = [];
  }

  if (reduceMotion) { openAll(); return; }

  var queued = false;

  function check() {
    queued = false;
    var line = window.innerHeight * 0.9;
    bars = bars.filter(function (bar) {
      if (bar.getBoundingClientRect().top < line) {
        bar.classList.add('is-open');
        return false;
      }
      return true;
    });
    if (!bars.length) {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    }
  }

  function onScroll() {
    if (!queued) {
      queued = true;
      window.requestAnimationFrame(check);
    }
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  window.addEventListener('load', check);
  check();
})();
