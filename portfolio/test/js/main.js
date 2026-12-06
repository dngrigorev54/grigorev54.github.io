/* =========================================================
   ELRON — AlfaCycler AC-100
   Interactions: scrollbars, tabs, nav state, mobile menu, form
   ========================================================= */
(function () {
  'use strict';

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------------------------------------------------------
     Horizontal scrollers with a custom thin scrollbar
     --------------------------------------------------------- */
  var scrollers = [];

  function initScroller(root) {
    var viewport = root.querySelector('.hscroll__viewport');
    var thumb = root.querySelector('.hscroll__thumb');
    var bar = thumb ? thumb.parentElement : null;
    if (!viewport || !thumb || !bar) return;

    var state = {
      root: root,
      viewport: viewport,
      thumb: thumb,
      bar: bar,
      drag: null,
      update: update
    };

    function metrics() {
      var max = Math.max(0, viewport.scrollWidth - viewport.clientWidth);
      var barWidth = bar.clientWidth;
      var ratio = viewport.scrollWidth ? viewport.clientWidth / viewport.scrollWidth : 1;
      var thumbWidth = Math.max(barWidth * ratio, Math.min(34, barWidth));
      return {
        max: max,
        barWidth: barWidth,
        thumbWidth: Math.min(thumbWidth, barWidth),
        scrollable: max > 1
      };
    }

    function update() {
      var m = metrics();
      root.classList.toggle('is-scrollable', m.scrollable);

      if (!m.scrollable) {
        thumb.style.width = '100%';
        thumb.style.transform = 'translateX(0)';
        return;
      }

      var travel = m.barWidth - m.thumbWidth;
      var left = m.max > 0 ? (viewport.scrollLeft / m.max) * travel : 0;
      thumb.style.width = m.thumbWidth + 'px';
      thumb.style.transform = 'translateX(' + left + 'px)';
    }

    function scrollToRatio(clientX) {
      var m = metrics();
      if (!m.scrollable) return;
      var rect = bar.getBoundingClientRect();
      var pos = clientX - rect.left - m.thumbWidth / 2;
      var travel = m.barWidth - m.thumbWidth;
      var ratio = travel > 0 ? Math.min(Math.max(pos / travel, 0), 1) : 0;
      viewport.scrollLeft = ratio * m.max;
    }

    bar.addEventListener('pointerdown', function (event) {
      var m = metrics();
      if (!m.scrollable || event.button !== 0) return;

      event.preventDefault();
      var startX = event.clientX;
      var startLeft = viewport.scrollLeft;
      var onThumb = event.target === thumb;

      if (!onThumb) scrollToRatio(event.clientX);

      state.drag = {
        startX: startX,
        startScroll: viewport.scrollLeft,
        moved: false
      };
      root.classList.add('is-dragging');

      if (bar.setPointerCapture) {
        try { bar.setPointerCapture(event.pointerId); } catch (e) {}
      }
      update();

      function onMove(moveEvent) {
        if (!state.drag) return;
        var delta = moveEvent.clientX - state.drag.startX;
        if (Math.abs(delta) > 2) state.drag.moved = true;
        var current = metrics();
        var travel = current.barWidth - current.thumbWidth;
        if (travel > 0) {
          viewport.scrollLeft = state.drag.startScroll + (delta / travel) * current.max;
        }
        // Re-anchor when starting from a track click.
        state.drag.startX = moveEvent.clientX;
        state.drag.startScroll = viewport.scrollLeft;
      }

      function onUp() {
        state.drag = null;
        root.classList.remove('is-dragging');
        window.removeEventListener('pointermove', onMove);
        window.removeEventListener('pointerup', onUp);
        window.removeEventListener('pointercancel', onUp);
      }

      window.addEventListener('pointermove', onMove);
      window.addEventListener('pointerup', onUp);
      window.addEventListener('pointercancel', onUp);
    });

    bar.addEventListener('click', function (event) {
      if (event.target !== thumb) {
        scrollToRatio(event.clientX);
      }
    });

    function onWheel(event) {
      if (!metrics().scrollable) return;
      if (Math.abs(event.deltaX) >= Math.abs(event.deltaY)) return;
      var next = viewport.scrollLeft + event.deltaY;
      var max = viewport.scrollWidth - viewport.clientWidth;
      if ((next <= 0 && event.deltaY < 0) || (next >= max && event.deltaY > 0)) return;
      event.preventDefault();
      viewport.scrollLeft = next;
    }

    root.addEventListener('wheel', onWheel, { passive: false });
    viewport.addEventListener('scroll', update, { passive: true });

    if (window.ResizeObserver) {
      var observer = new ResizeObserver(update);
      observer.observe(viewport);
      state.observer = observer;
    }

    scrollers.push(state);
    update();
  }

  function syncScrollers() {
    scrollers.forEach(function (state) {
      if (state.observer) state.observer.disconnect();
      state.update();
      if (window.ResizeObserver) {
        state.observer = new ResizeObserver(state.update);
        state.observer.observe(state.viewport);
      }
    });
  }

  /* ---------------------------------------------------------
     Generic tab list (horizontal specs + vertical construction)
     --------------------------------------------------------- */
  function initTabs(options) {
    var root = options.root;
    if (!root) return;

    var tabs = Array.prototype.slice.call(root.querySelectorAll(options.tab));
    var panels = Array.prototype.slice.call(root.querySelectorAll(options.panel));
    if (!tabs.length) return;

    function activate(tab, focus) {
      var targetId = tab.getAttribute('data-target');
      var panel = targetId ? document.querySelector(targetId) : null;

      tabs.forEach(function (item) {
        var active = item === tab;
        item.classList.toggle('is-active', active);
        item.setAttribute('aria-selected', active ? 'true' : 'false');
        item.tabIndex = active ? 0 : -1;
      });

      panels.forEach(function (item) {
        var active = item === panel;
        item.classList.toggle('is-active', active);
        if (active) {
          item.removeAttribute('hidden');
        } else {
          item.setAttribute('hidden', '');
        }
      });

      if (focus) tab.focus();

      if (options.scroller) {
        var scroller = options.scroller;
        var viewport = scroller.querySelector('.hscroll__viewport');
        if (viewport && viewport.scrollWidth > viewport.clientWidth + 1) {
          var tabRect = tab.getBoundingClientRect();
          var viewRect = viewport.getBoundingClientRect();
          var offset = tabRect.left - viewRect.left - (viewRect.width - tabRect.width) / 2;
          viewport.scrollTo({
            left: viewport.scrollLeft + offset,
            behavior: reduceMotion ? 'auto' : 'smooth'
          });
        }
      }
    }

    tabs.forEach(function (tab, index) {
      tab.addEventListener('click', function () {
        activate(tab, false);
      });

      tab.addEventListener('keydown', function (event) {
        var next = null;
        if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
          next = tabs[(index + 1) % tabs.length];
        } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
          next = tabs[(index - 1 + tabs.length) % tabs.length];
        } else if (event.key === 'Home') {
          next = tabs[0];
        } else if (event.key === 'End') {
          next = tabs[tabs.length - 1];
        }
        if (next) {
          event.preventDefault();
          activate(next, true);
        }
      });
    });
  }

  /* ---------------------------------------------------------
     Product submenu scroll spy
     --------------------------------------------------------- */
  function initScrollSpy() {
    var links = Array.prototype.slice.call(document.querySelectorAll('.product-nav__link'));
    if (!links.length) return;

    var items = links.map(function (link) {
      var id = link.getAttribute('href');
      var section = id && id.charAt(0) === '#' ? document.querySelector(id) : null;
      return { link: link, section: section };
    }).filter(function (item) { return item.section; });

    var ticking = false;

    function update() {
      ticking = false;
      var line = window.scrollY + parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--header-height') || 68) +
        parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--product-nav-height') || 64) + 40;

      var current = items[0];
      items.forEach(function (item) {
        if (item.section.offsetTop <= line) current = item;
      });

      // At the very bottom, highlight the last available section.
      if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 2) {
        current = items[items.length - 1];
      }

      items.forEach(function (item) {
        item.link.classList.toggle('is-active', item === current);
      });
    }

    function request() {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(update);
    }

    window.addEventListener('scroll', request, { passive: true });
    window.addEventListener('resize', request);
    update();
  }

  /* ---------------------------------------------------------
     Mobile menu
     --------------------------------------------------------- */
  function initMobileMenu() {
    var toggle = document.querySelector('.site-toggler');
    var collapse = document.getElementById('mainNav');
    if (!toggle || !collapse) return;

    function close() {
      if (collapse.classList.contains('show')) {
        if (window.jQuery && window.jQuery.fn.collapse) {
          window.jQuery(collapse).collapse('hide');
        } else {
          collapse.classList.remove('show');
          toggle.setAttribute('aria-expanded', 'false');
        }
      }
    }

    collapse.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        if (window.innerWidth < 992) close();
      });
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') close();
    });

    document.addEventListener('click', function (event) {
      if (window.innerWidth >= 992) return;
      if (!collapse.classList.contains('show')) return;
      if (collapse.contains(event.target) || toggle.contains(event.target)) return;
      close();
    });
  }

  /* ---------------------------------------------------------
     Quote modal form (demo submit)
     --------------------------------------------------------- */
  function initQuoteForm() {
    var form = document.querySelector('.quote-form');
    if (!form) return;

    var name = form.querySelector('#quoteName');
    var phone = form.querySelector('#quotePhone');
    var consent = form.querySelector('.quote-form__consent input');
    var success = form.querySelector('.quote-form__success');

    function mark(input, valid) {
      if (!input) return;
      input.classList.toggle('is-invalid', !valid);
      input.setAttribute('aria-invalid', valid ? 'false' : 'true');
    }

    form.addEventListener('submit', function (event) {
      event.preventDefault();

      var valid = true;
      if (!name.value.trim()) {
        mark(name, false);
        valid = false;
      } else {
        mark(name, true);
      }

      var digits = phone.value.replace(/[^\d]/g, '');
      if (digits.length < 10) {
        mark(phone, false);
        valid = false;
      } else {
        mark(phone, true);
      }

      if (consent && !consent.checked) {
        valid = false;
        consent.focus();
      }

      if (!valid) {
        var firstInvalid = form.querySelector('.is-invalid');
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      form.classList.add('is-sent');
      if (success) success.textContent = 'Спасибо, ' + name.value.trim() + '! Мы свяжемся с вами в ближайшее время.';
    });

    form.addEventListener('input', function (event) {
      if (event.target.classList.contains('is-invalid') && event.target.value.trim()) {
        event.target.classList.remove('is-invalid');
        event.target.setAttribute('aria-invalid', 'false');
      }
    });
  }

  /* ---------------------------------------------------------
     Header state + product nav overscroll shadows
     --------------------------------------------------------- */
  function initHeaderState() {
    function update() {
      document.documentElement.classList.toggle('is-scrolled', window.scrollY > 4);
    }
    window.addEventListener('scroll', update, { passive: true });
    update();
  }

  /* ---------------------------------------------------------
     Boot
     --------------------------------------------------------- */
  document.addEventListener('DOMContentLoaded', function () {
    document.querySelectorAll('[data-hscroll]').forEach(initScroller);

    initTabs({
      root: document.querySelector('.spec-tabs'),
      tab: '.spec-tab',
      panel: '.spec-panel',
      scroller: document.querySelector('.spec-tabs__scroll')
    });

    initTabs({
      root: document.querySelector('.construction'),
      tab: '.vtab',
      panel: '.vpanel'
    });

    initMobileMenu();
    initQuoteForm();
    initScrollSpy();
    initHeaderState();

    window.addEventListener('resize', syncScrollers);
    window.addEventListener('orientationchange', function () {
      window.setTimeout(syncScrollers, 250);
    });

    // Recalculate after fonts and images have settled.
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(syncScrollers);
    }
    window.addEventListener('load', syncScrollers);
  });
})();
