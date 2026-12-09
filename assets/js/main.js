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

  /* ---------- Price toggle (monthly / yearly, resident / non-resident…) ----------
     Each button's data-billing="x" swaps in the data-x text of every price. */
  var billingBtns = document.querySelectorAll('[data-billing]');
  var periods = Array.prototype.map.call(billingBtns, function (b) { return b.getAttribute('data-billing'); });
  billingBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var period = btn.getAttribute('data-billing');
      billingBtns.forEach(function (b) {
        var on = b.getAttribute('data-billing') === period; // keeps several toggles in sync
        b.classList.toggle('active', on);
        b.setAttribute('aria-pressed', String(on));
      });
      document.querySelectorAll(periods.map(function (p) { return '[data-' + p + ']'; }).join(',')).forEach(function (el) {
        var t = el.getAttribute('data-' + period);
        if (t !== null) el.textContent = t;
      });
      document.dispatchEvent(new CustomEvent('billingchange', { detail: period }));
    });
  });

  /* ---------- Plan / property buttons pre-fill the contact form ----------
     data-plan="Business"           name of the plan, package or property
     data-plan-word="package"       word after the name ("" for none; default "plan")
     data-plan-option="Buy"         option to pick in the #service select
                                    (default: the first option mentioning plan/package)
     data-plan-select="#grade"      pick the option in another select instead
     data-plan-message="…"          use this exact message instead */
  document.querySelectorAll('[data-plan]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var select = document.querySelector(btn.getAttribute('data-plan-select') || '#service');
      var msg = document.getElementById('message');
      var wanted = btn.getAttribute('data-plan-option');
      if (select) {
        Array.prototype.some.call(select.options, function (o) {
          var hit = wanted ? o.text === wanted : /plan|package/i.test(o.text);
          if (hit) select.value = o.value;
          return hit;
        });
        select.dispatchEvent(new Event('change', { bubbles: true }));
      }
      // Fill the message if it's empty or still holds an earlier pre-filled text
      if (msg && (!msg.value || msg.value === msg.getAttribute('data-prefilled'))) {
        var word = btn.hasAttribute('data-plan-word') ? btn.getAttribute('data-plan-word') : 'plan';
        msg.value = btn.getAttribute('data-plan-message') ||
          "Hi, I'm interested in the " + btn.getAttribute('data-plan') + (word ? ' ' + word : '') + '.';
        msg.setAttribute('data-prefilled', msg.value);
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
          var key = f.getAttribute('data-label') || (label ? label.childNodes[0].textContent.trim() : f.name);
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

  /* ---------- Listing filters (e.g. real estate search) ----------
     Forms with data-listing-filter filter every item with data-listing.
     A field named "type" matches an item's data-type (space-separated
     values allowed); an empty value means "any". All filter forms on the
     page stay in sync. Links with data-filter-set="location=karen" set a
     filter and jump to the listings. */
  var filterForms = Array.prototype.slice.call(document.querySelectorAll('[data-listing-filter]'));
  function applyFilters(vals) {
    filterForms.forEach(function (f) {
      Object.keys(vals).forEach(function (k) { if (f.elements[k]) f.elements[k].value = vals[k]; });
    });
    document.querySelectorAll('[data-listings]').forEach(function (list) {
      var shown = 0;
      list.querySelectorAll('[data-listing]').forEach(function (item) {
        var ok = Object.keys(vals).every(function (k) {
          return !vals[k] || (item.getAttribute('data-' + k) || '').split(' ').indexOf(vals[k]) !== -1;
        });
        item.hidden = !ok;
        if (ok) { shown++; item.classList.add('in'); }
      });
      var empty = document.querySelector('[data-listings-empty]');
      if (empty) empty.hidden = shown > 0;
    });
  }
  function formValues(f) {
    var vals = {};
    Array.prototype.forEach.call(f.elements, function (el) {
      if (!el.name || el.type === 'submit') return;
      if ((el.type === 'radio' || el.type === 'checkbox') && !el.checked) return;
      vals[el.name] = el.value;
    });
    return vals;
  }
  function scrollToListings(f) {
    var t = document.querySelector((f && f.getAttribute('data-scroll-to')) || '[data-listings]');
    if (t) t.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' });
  }
  filterForms.forEach(function (f) {
    f.addEventListener('change', function () { applyFilters(formValues(f)); });
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      applyFilters(formValues(f));
      scrollToListings(f);
    });
  });
  document.querySelectorAll('[data-filter-set]').forEach(function (link) {
    link.addEventListener('click', function (e) {
      e.preventDefault();
      var vals = filterForms.length ? formValues(filterForms[0]) : {};
      link.getAttribute('data-filter-set').split('&').forEach(function (pair) {
        var kv = pair.split('='); vals[kv[0]] = kv[1] || '';
      });
      applyFilters(vals);
      scrollToListings(null);
    });
  });
  document.querySelectorAll('[data-filter-reset]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var vals = filterForms.length ? formValues(filterForms[0]) : {};
      Object.keys(vals).forEach(function (k) { vals[k] = ''; });
      applyFilters(vals);
    });
  });

  /* ---------- Mortgage / loan calculator ---------- */
  document.querySelectorAll('[data-mortgage]').forEach(function (calc) {
    var fmt = function (n) { return 'KES ' + Math.round(n).toLocaleString('en-US'); };
    function update() {
      var v = function (name) { return parseFloat(calc.querySelector('[name="' + name + '"]').value) || 0; };
      var price = v('price'), depositPct = v('deposit'), rate = v('rate'), years = v('years');
      var loan = Math.max(0, price * (1 - depositPct / 100));
      var r = rate / 100 / 12, n = years * 12;
      var monthly = n ? (r ? loan * r * Math.pow(1 + r, n) / (Math.pow(1 + r, n) - 1) : loan / n) : 0;
      var set = function (key, text) {
        var el = calc.querySelector('[data-out="' + key + '"]'); if (el) el.textContent = text;
      };
      set('monthly', fmt(monthly));
      set('loan', fmt(loan));
      set('deposit', fmt(price - loan));
      set('interest', fmt(monthly * n - loan));
      set('deposit-pct', depositPct + '%');
      set('rate-pct', rate + '%');
      set('years-n', years + ' years');
    }
    calc.addEventListener('input', update);
    update();
  });

  /* ---------- Quick search → booking form (e.g. hotel availability) ----------
     <form data-copy-to="#book-form"> copies each named field into the
     field of the same name in the target form, then scrolls there. */
  document.querySelectorAll('[data-copy-to]').forEach(function (src) {
    src.addEventListener('submit', function (e) {
      e.preventDefault();
      var target = document.querySelector(src.getAttribute('data-copy-to'));
      if (!target) return;
      Array.prototype.forEach.call(src.elements, function (el) {
        var dest = el.name && target.elements[el.name];
        if (!dest || !el.value) return;
        dest.value = el.value;
        dest.dispatchEvent(new Event('change', { bubbles: true }));
      });
      var section = target.closest('section') || target;
      section.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' });
      var first = target.querySelector('input:not([type=hidden]):not(.hp)');
      if (first) setTimeout(function () { first.focus({ preventScroll: true }); }, reduceMotion ? 0 : 600);
    });
  });

  /* ---------- Stay calculator (hotel booking) ----------
     Inside [data-stay]: inputs named checkin / checkout, a select named room
     whose options carry data-rate (per night) or data-rate-<toggle>, e.g.
     data-rate-resident="12500" data-rate-nonresident="150". The container's
     data-currency-<toggle> sets the currency (default KES). Writes the
     summary to [data-stay-summary] and to an input with data-stay-field. */
  document.querySelectorAll('[data-stay]').forEach(function (box) {
    var period = (document.querySelector('[data-billing].active') || { getAttribute: function () { return ''; } }).getAttribute('data-billing');
    var q = function (n) { return box.querySelector('[name="' + n + '"]'); };
    var cin = q('checkin'), cout = q('checkout'), room = q('room');
    var out = box.querySelector('[data-stay-summary]');
    var field = box.querySelector('[data-stay-field]');
    function iso(d) { return new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10); }
    function update() {
      if (cin && cout && cin.value) {
        var next = new Date(cin.value + 'T00:00'); next.setDate(next.getDate() + 1);
        cout.min = iso(next);
        if (!cout.value || cout.value <= cin.value) cout.value = iso(next);
      }
      var nights = cin && cout && cin.value && cout.value
        ? Math.round((new Date(cout.value + 'T00:00') - new Date(cin.value + 'T00:00')) / 864e5) : 0;
      var opt = room && room.options[room.selectedIndex];
      var rate = opt ? parseFloat(opt.getAttribute('data-rate-' + period) || opt.getAttribute('data-rate')) : NaN;
      var cur = box.getAttribute('data-currency-' + period) || box.getAttribute('data-currency') || 'KES';
      var text = '';
      if (nights > 0 && rate) {
        text = nights + (nights === 1 ? ' night' : ' nights') + ' × ' + cur + ' ' + rate.toLocaleString('en-US') +
          ' = ' + cur + ' ' + (nights * rate).toLocaleString('en-US');
      }
      if (out) {
        out.hidden = !text;
        var t = out.querySelector('[data-stay-text]') || out;
        t.textContent = text;
      }
      if (field) field.value = text;
    }
    box.addEventListener('change', update);
    box.addEventListener('input', update);
    document.addEventListener('billingchange', function (e) { period = e.detail; update(); });
    box.addEventListener('reset', function () { setTimeout(update, 0); });
    update();
  });

  /* ---------- Price estimator (e.g. school fees) ----------
     Inside [data-estimate], every selected <option> and every ticked
     checkbox with data-price adds to the total; data-factor multiplies it
     (e.g. siblings: 2 children = data-factor="1.9"). The total goes to
     [data-estimate-total], one line per item to [data-estimate-lines]
     (named by data-line, else the field's label), and
     a one-line summary to the field named in data-estimate-to. */
  document.querySelectorAll('[data-estimate]').forEach(function (box) {
    var cur = box.getAttribute('data-currency') || 'KES';
    var per = box.getAttribute('data-per') || '';
    var fmt = function (n) { return cur + ' ' + Math.round(n).toLocaleString('en-US'); };
    var totalEl = box.querySelector('[data-estimate-total]');
    var linesEl = box.querySelector('[data-estimate-lines]');
    var touched = false;
    function labelFor(el) {
      var l = el.id && box.querySelector('label[for="' + el.id + '"]');
      return l ? l.childNodes[0].textContent.trim() : el.name;
    }
    function update() {
      var total = 0, factor = 1, lines = [], summary = [];
      box.querySelectorAll('select, input').forEach(function (el) {
        var src = el.tagName === 'SELECT' ? el.options[el.selectedIndex]
          : ((el.type === 'checkbox' || el.type === 'radio') && el.checked ? el : null);
        if (!src) return;
        var label = labelFor(el);
        var name = src.getAttribute('data-name') || (el.tagName === 'SELECT' ? src.text : label);
        var price = parseFloat(src.getAttribute('data-price'));
        var f = parseFloat(src.getAttribute('data-factor'));
        if (!isNaN(price) && price > 0) { total += price; lines.push([src.getAttribute('data-line') || (el.tagName === 'SELECT' ? label : name), price]); }
        if (!isNaN(f)) factor *= f;
        if (el.tagName === 'SELECT' || !isNaN(price)) summary.push(el.tagName === 'SELECT' ? label + ': ' + name : name);
      });
      var grand = total * factor;
      if (totalEl) totalEl.textContent = fmt(grand);
      if (linesEl) {
        linesEl.innerHTML = '';
        var add = function (k, v) {
          var row = document.createElement('div'), dt = document.createElement('dt'), dd = document.createElement('dd');
          dt.textContent = k; dd.textContent = v; row.appendChild(dt); row.appendChild(dd); linesEl.appendChild(row);
        };
        lines.forEach(function (l) { add(l[0], fmt(l[1])); });
        if (factor !== 1) add(box.getAttribute('data-factor-label') || 'Adjustment', '× ' + factor);
      }
      var target = touched && document.querySelector(box.getAttribute('data-estimate-to'));
      if (target) target.value = summary.join(', ') + ' = ' + fmt(grand) + (per ? ' ' + per : '');
    }
    box.addEventListener('change', function () { touched = true; update(); });
    update();
  });

  /* ---------- Next service / opening countdown ----------
     <div data-next-service data-tz-offset="180"
          data-services='[{"day":0,"time":"08:00","name":"English service","mins":90}]'>
     day: 0 = Sunday … 6 = Saturday, times in the venue's local time
     (data-tz-offset is the venue's UTC offset in minutes; 180 = Kenya).
     Fills [data-ns-name], [data-ns-when] and [data-ns-countdown], and adds
     the class "is-live" while a service is running. */
  document.querySelectorAll('[data-next-service]').forEach(function (box) {
    var list;
    try { list = JSON.parse(box.getAttribute('data-services')); } catch (e) { return; }
    var offset = parseInt(box.getAttribute('data-tz-offset') || '180', 10);
    var days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    var set = function (sel, t) { var el = box.querySelector(sel); if (el) el.textContent = t; };
    function update() {
      var now = new Date(Date.now() + offset * 60000);          // venue time, read with getUTC*
      var nowMin = now.getUTCDay() * 1440 + now.getUTCHours() * 60 + now.getUTCMinutes();
      var best = null;
      list.forEach(function (s) {
        var hm = s.time.split(':');
        var start = s.day * 1440 + (+hm[0]) * 60 + (+hm[1]);
        var end = start + (s.mins || 90);
        var live = nowMin >= start && nowMin < end;
        var wait = live ? 0 : (start - nowMin + 10080) % 10080;
        if (!best || wait < best.wait) best = { s: s, wait: wait, live: live };
      });
      if (!best) return;
      box.classList.toggle('is-live', best.live);
      set('[data-ns-name]', best.s.name);
      var ahead = Math.floor((nowMin % 1440 + best.wait) / 1440); // days from today
      set('[data-ns-when]', (ahead === 0 ? 'Today' : ahead === 1 ? 'Tomorrow' : days[best.s.day]) + ' at ' + best.s.time);
      var d = Math.floor(best.wait / 1440), h = Math.floor(best.wait % 1440 / 60), m = best.wait % 60;
      set('[data-ns-countdown]', best.live ? 'Happening now' :
        ('Starts in ' + (d ? d + (d > 1 ? ' days ' : ' day ') : '') + (h ? h + ' hr ' : '') + (d ? '' : m + ' min')).trim());
    }
    update();
    setInterval(update, 30000);
  });

  /* ---------- Copy buttons (e.g. M-Pesa paybill numbers) ----------
     <button data-copy="123456">Copy</button> */
  document.querySelectorAll('[data-copy]').forEach(function (btn) {
    var label = btn.innerHTML;
    btn.addEventListener('click', function () {
      var text = btn.getAttribute('data-copy');
      var done = function () {
        btn.textContent = 'Copied';
        btn.classList.add('copied');
        setTimeout(function () { btn.innerHTML = label; btn.classList.remove('copied'); }, 1800);
      };
      var fallback = function () {
        var ta = document.createElement('textarea');
        ta.value = text; ta.setAttribute('readonly', ''); ta.style.position = 'absolute'; ta.style.left = '-9999px';
        document.body.appendChild(ta); ta.select();
        try { if (document.execCommand('copy')) done(); } catch (e) {}
        document.body.removeChild(ta);
      };
      if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(text).then(done, fallback);
      else fallback();
    });
  });

  /* ---------- Footer year ---------- */
  document.querySelectorAll('[data-year]').forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });
})();
