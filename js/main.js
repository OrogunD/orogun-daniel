(function () {
  'use strict';

  /* Redacted figures declassify shortly after they scroll into view. */
  var bars = document.querySelectorAll('.redact');
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (reduceMotion || !('IntersectionObserver' in window)) {
    bars.forEach(function (bar) { bar.classList.add('is-open'); });
    return;
  }

  var watcher = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      watcher.unobserve(entry.target);
      setTimeout(function () { entry.target.classList.add('is-open'); }, 650);
    });
  }, { threshold: 1, rootMargin: '0px 0px -12% 0px' });

  bars.forEach(function (bar) { watcher.observe(bar); });
})();
