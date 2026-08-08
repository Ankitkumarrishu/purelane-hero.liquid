
(function () {
  var scrollBound = false;
  var htimer = null;

  function initPurelane() {
    var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    var revs = document.querySelectorAll('.rv:not(.in)');
    if ('IntersectionObserver' in window && !reduce) {
      var ro = new IntersectionObserver(function (es) {
        es.forEach(function (e) {
          if (e.isIntersecting) {
            e.target.classList.add('in');
            ro.unobserve(e.target);
          }
        });
      }, { rootMargin: '0px 0px -12% 0px', threshold: 0.12 });
      revs.forEach(function (el) { ro.observe(el); });
    } else {
      revs.forEach(function (el) { el.classList.add('in'); });
    }

    var scenes = [].slice.call(document.querySelectorAll('.scene'));
    var zones = [].slice.call(document.querySelectorAll('[data-scene]'));
    var stage = document.getElementById('scenes');
    var current = 0;

    function setScene(n) {
      if (n === current) return;
      current = n;
      scenes.forEach(function (s, i) { s.classList.toggle('on', i + 1 === n); });
      if (stage) stage.setAttribute('data-d', String(n));
    }

    function pickScene() {
      var focus = window.scrollY + window.innerHeight * 0.5;
      var n = 1;
      for (var i = 0; i < zones.length; i++) {
        var z = zones[i];
        var top = 0;
        var el = z;
        while (el) {
          top += el.offsetTop;
          el = el.offsetParent;
        }
        if (top <= focus) n = parseInt(z.getAttribute('data-scene'), 10) || n;
      }
      setScene(n);
    }

    var railLinks = [].slice.call(document.querySelectorAll('.rail a'));
    var targets = railLinks.map(function (a) {
      return document.querySelector(a.getAttribute('href'));
    });

    function syncRail() {
      var mid = window.scrollY + window.innerHeight * 0.42;
      var idx = 0;
      targets.forEach(function (t, i) { if (t && t.offsetTop <= mid) idx = i; });
      railLinks.forEach(function (a, i) { a.classList.toggle('on', i === idx); });
    }

    var hdr = document.getElementById('hdr');
    var prod = document.getElementById('heroProd');
    var raf = null;
    var mx = 0;
    var my = 0;

    function frame() {
      raf = null;
      var y = window.scrollY || window.pageYOffset;
      if (hdr) hdr.classList.toggle('up', y > 90);
      if (!reduce) {
        var wl = document.querySelectorAll('#water .wl');
        for (var i = 0; i < wl.length; i++) {
          var d = [0.05, 0.09, 0.03, 0.02][i] || 0.05;
          wl[i].style.setProperty('--px', (mx * d * 130).toFixed(1) + 'px');
          wl[i].style.setProperty('--py', (-y * d + my * d * 90).toFixed(1) + 'px');
        }
        if (prod) {
          var f = Math.min(y / 700, 1);
          prod.style.transform = 'translate3d(' + (mx * -16).toFixed(2) + 'px,' + (-f * 54 + my * -10).toFixed(2) + 'px,0) scale(' + (1 - f * 0.06).toFixed(3) + ')';
          prod.style.opacity = (1 - f * 0.55).toFixed(3);
        }
      }
      syncRail();
      pickScene();
    }

    function onScroll() {
      if (!raf) raf = requestAnimationFrame(frame);
    }

    if (!scrollBound) {
      scrollBound = true;
      window.addEventListener('scroll', onScroll, { passive: true });
      window.addEventListener('resize', onScroll);
      if (!reduce && window.matchMedia('(min-width: 1024px)').matches) {
        window.addEventListener('mousemove', function (e) {
          mx = (e.clientX / window.innerWidth - 0.5) * 2;
          my = (e.clientY / window.innerHeight - 0.5) * 2;
          onScroll();
        }, { passive: true });
      }
    }

    var hstage = document.getElementById('hstage');
    if (hstage) {
      if (htimer) {
        clearInterval(htimer);
        htimer = null;
      }
      var hs = [].slice.call(hstage.querySelectorAll('.hslide'));
      var hd = [].slice.call(hstage.parentElement.querySelectorAll('#hdots button'));
      var hi = hs.findIndex(function (s) { return s.classList.contains('on'); });
      if (hi < 0) hi = 0;

      function hgo(n) {
        hi = (n + hs.length) % hs.length;
        hs.forEach(function (s, i) { s.classList.toggle('on', i === hi); });
        hd.forEach(function (d, i) {
          d.classList.toggle('on', i === hi);
          d.setAttribute('aria-selected', i === hi ? 'true' : 'false');
        });
      }

      function hplay() {
        if (!htimer && !reduce) {
          htimer = setInterval(function () { hgo(hi + 1); }, 3800);
        }
      }

      function hstop() {
        if (htimer) {
          clearInterval(htimer);
          htimer = null;
        }
      }

      hd.forEach(function (d, i) {
        d.onclick = function () {
          hstop();
          hgo(i);
          hplay();
        };
      });
      hstage.onmouseenter = hstop;
      hstage.onmouseleave = hplay;

      if ('IntersectionObserver' in window) {
        new IntersectionObserver(function (es) {
          es.forEach(function (e) {
            if (e.isIntersecting) hplay();
            else hstop();
          });
        }, { threshold: 0.2 }).observe(hstage);
      } else {
        hplay();
      }
    }

    frame();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initPurelane);
  } else {
    initPurelane();
  }

  document.addEventListener('shopify:section:load', initPurelane);
  document.addEventListener('shopify:section:reorder', initPurelane);
})();
