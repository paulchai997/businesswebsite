/* ==========================================================================
   BIASHARA — Business Website Template · main.js
   No dependencies. Every feature checks that its markup exists first,
   so you can delete any section from index.html safely.
   ========================================================================== */
(function () {
  'use strict';

  var root = document.documentElement;
  var body = document.body;
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Theme toggle (light / dark) ---------- */
  var themeBtn = document.querySelector('[data-theme-toggle]');
  if (themeBtn) {
    themeBtn.addEventListener('click', function () {
      var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      try { localStorage.setItem('theme', next); } catch (e) {}
    });
  }
  // Follow OS changes until the visitor picks a theme themselves
  var osDark = window.matchMedia('(prefers-color-scheme: dark)');
  var followOS = function (e) {
    var saved = null;
    try { saved = localStorage.getItem('theme'); } catch (err) {}
    if (!saved) root.setAttribute('data-theme', e.matches ? 'dark' : 'light');
  };
  if (osDark.addEventListener) osDark.addEventListener('change', followOS);

  /* ---------- Mobile navigation ---------- */
  var navToggle = document.querySelector('[data-nav-toggle]');
  var nav = document.getElementById('site-nav');
  function setNav(open) {
    body.classList.toggle('nav-open', open);
    if (navToggle) {
      navToggle.setAttribute('aria-expanded', String(open));
      navToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    }
  }
  if (navToggle && nav) {
    navToggle.addEventListener('click', function () {
      setNav(!body.classList.contains('nav-open'));
    });
    nav.addEventListener('click', function (e) {
      if (e.target.closest('a')) setNav(false);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') setNav(false);
    });
  }

  /* ---------- Header shadow, back-to-top, active nav link ---------- */
  var header = document.querySelector('[data-header]');
  var toTop = document.querySelector('[data-to-top]');
  var navLinks = nav ? Array.prototype.slice.call(nav.querySelectorAll('a[href^="#"]')) : [];
  var sections = navLinks
    .map(function (a) { return document.querySelector(a.getAttribute('href')); })
    .filter(Boolean);

  function onScroll() {
    var y = window.scrollY;
    if (header) header.classList.toggle('scrolled', y > 10);
    if (toTop) toTop.classList.toggle('show', y > 600);

    var current = null;
    var line = y + window.innerHeight * 0.35;
    sections.forEach(function (s) { if (s.offsetTop <= line) current = s.id; });
    navLinks.forEach(function (a) {
      a.classList.toggle('active', a.getAttribute('href') === '#' + current);
    });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  if (toTop) {
    toTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
    });
  }

  /* ---------- Reveal on scroll + count-up stats + skill bars ---------- */
  function countUp(el) {
    var target = parseFloat(el.getAttribute('data-count'));
    var suffix = el.getAttribute('data-suffix') || '';
    var decimals = parseInt(el.getAttribute('data-decimals') || '0', 10);
    if (isNaN(target) || reduceMotion) return;
    var start = null, dur = 1400;
    function step(ts) {
      if (!start) start = ts;
      var p = Math.min((ts - start) / dur, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = (target * eased).toLocaleString('en-US', {
        minimumFractionDigits: decimals, maximumFractionDigits: decimals
      }) + suffix;
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  var revealEls = document.querySelectorAll('.reveal, .skills, [data-count]');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var el = entry.target;
        el.classList.add('in');
        if (el.hasAttribute('data-count')) countUp(el);
        io.unobserve(el);
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('in'); });
  }

  /* ---------- Pricing: monthly / yearly toggle ---------- */
  var billingBtns = document.querySelectorAll('[data-billing]');
  billingBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var period = btn.getAttribute('data-billing');
      billingBtns.forEach(function (b) {
        var on = b === btn;
        b.classList.toggle('active', on);
        b.setAttribute('aria-pressed', String(on));
      });
      document.querySelectorAll('[data-monthly]').forEach(function (el) {
        el.textContent = el.getAttribute('data-' + period);
      });
    });
  });

  /* ---------- Plan buttons pre-fill the contact form ---------- */
  document.querySelectorAll('[data-plan]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var select = document.getElementById('service');
      var msg = document.getElementById('message');
      if (select) {
        Array.prototype.forEach.call(select.options, function (o) {
          if (/plan|package/i.test(o.text)) select.value = o.value;
        });
      }
      if (msg && !msg.value) {
        msg.value = "Hi, I'm interested in the " + btn.getAttribute('data-plan') + ' ' +
          (btn.getAttribute('data-plan-word') || 'plan') + '.';
      }
    });
  });

  /* ---------- Contact form ---------- */
  var form = document.querySelector('[data-contact-form]');
  if (form) {
    var status = form.querySelector('.form-status');
    var setStatus = function (text, type) {
      if (!status) return;
      status.textContent = text;
      status.className = 'form-status' + (type ? ' ' + type : '');
    };

    form.addEventListener('submit', function (e) {
      e.preventDefault();

      // Simple validation with inline highlighting
      var firstBad = null;
      form.querySelectorAll('input, textarea, select').forEach(function (f) {
        var wrap = f.closest('.field');
        if (!wrap) return;
        var bad = !f.checkValidity();
        wrap.classList.toggle('invalid', bad);
        if (bad && !firstBad) firstBad = f;
      });
      if (firstBad) {
        setStatus('Please fill in the highlighted fields.', 'err');
        firstBad.focus();
        return;
      }

      var data = new FormData(form);
      if (data.get('_gotcha')) return; // spam bot

      var action = form.getAttribute('action') || '';
      var notConfigured = !action || action.indexOf('YOUR_FORM_ID') !== -1;

      // Fallback: no form service set up yet → open WhatsApp with the message
      if (notConfigured) {
        var number = form.getAttribute('data-whatsapp');
        if (!number) {
          setStatus('The form is not set up yet. See docs/documentation.html.', 'err');
          return;
        }
        // Builds the message from every filled-in field, using its label
        var lines = ['Hello! My name is ' + data.get('name') + ' (' + data.get('phone') + ').'];
        form.querySelectorAll('input[name], select[name], textarea[name]').forEach(function (f) {
          if (['name', 'phone', 'message', '_gotcha'].indexOf(f.name) !== -1 || !f.value || f.type === 'checkbox') return;
          var label = form.querySelector('label[for="' + f.id + '"]');
          var key = label ? label.childNodes[0].textContent.trim() : f.name;
          lines.push(key + ': ' + f.value);
        });
        if (data.get('message')) lines.push('', data.get('message'));
        var text = lines.join('\n');
        window.open('https://wa.me/' + number + '?text=' + encodeURIComponent(text), '_blank', 'noopener');
        setStatus('Opening WhatsApp to send your message…', 'ok');
        return;
      }

      var btn = form.querySelector('[type="submit"]');
      if (btn) btn.disabled = true;
      setStatus('Sending…');

      fetch(action, { method: 'POST', body: data, headers: { Accept: 'application/json' } })
        .then(function (res) {
          if (!res.ok) throw new Error('Request failed');
          form.reset();
          setStatus("Thank you! We'll get back to you shortly.", 'ok');
        })
        .catch(function () {
          setStatus('Sorry, something went wrong. Please call or WhatsApp us instead.', 'err');
        })
        .then(function () { if (btn) btn.disabled = false; });
    });

    form.addEventListener('input', function (e) {
      var wrap = e.target.closest('.field');
      if (wrap && e.target.checkValidity()) wrap.classList.remove('invalid');
    });
  }

  /* ---------- Tabs (e.g. the salon price list) ---------- */
  document.querySelectorAll('[role="tablist"]').forEach(function (list) {
    var tabs = Array.prototype.slice.call(list.querySelectorAll('[role="tab"]'));
    function select(tab) {
      tabs.forEach(function (t) {
        var on = t === tab;
        t.setAttribute('aria-selected', String(on));
        t.tabIndex = on ? 0 : -1;
        var panel = document.getElementById(t.getAttribute('aria-controls'));
        if (panel) panel.hidden = !on;
      });
    }
    tabs.forEach(function (t, i) {
      t.addEventListener('click', function () { select(t); });
      t.addEventListener('keydown', function (e) {
        var d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
        if (!d) return;
        var next = tabs[(i + d + tabs.length) % tabs.length];
        select(next); next.focus();
      });
    });
  });

  /* ---------- Booking date: no past dates ---------- */
  document.querySelectorAll('input[type="date"][data-min-today]').forEach(function (el) {
    var d = new Date();
    d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
    el.min = d.toISOString().slice(0, 10);
  });

  /* ---------- Opening hours: highlight today ---------- */
  document.querySelectorAll('[data-hours] [data-day]').forEach(function (row) {
    var days = row.getAttribute('data-day').split(',').map(Number); // 0 = Sunday
    if (days.indexOf(new Date().getDay()) !== -1) row.classList.add('today');
  });

  /* ---------- Footer year ---------- */
  document.querySelectorAll('[data-year]').forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });
})();
