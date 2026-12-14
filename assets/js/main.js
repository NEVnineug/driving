/* Driving — site interactions. No dependencies. */
(() => {
  'use strict';
  const CFG = window.DRIVING || { root: '', endpoint: 'send.php' };
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ------------------------------------------------------------ header */
  const header = $('[data-header]');
  const mbar = $('[data-mbar]');
  let lastY = 0;
  const onScroll = () => {
    const y = window.scrollY;
    header?.classList.toggle('is-scrolled', y > 8);
    if (mbar) mbar.classList.toggle('is-on', y > 420);
    lastY = y;
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* branches panel */
  const bBtn = $('[data-bpanel]');
  const bPanel = $('#bpanel');
  const setPanel = (open) => {
    if (!bBtn || !bPanel) return;
    bPanel.hidden = !open;
    bBtn.setAttribute('aria-expanded', String(open));
    if (open) setMenu(false);
  };
  bBtn?.addEventListener('click', (e) => { e.stopPropagation(); setPanel(bPanel.hidden); });
  document.addEventListener('click', (e) => {
    if (bPanel && !bPanel.hidden && !bPanel.contains(e.target) && e.target !== bBtn) setPanel(false);
  });
  $('[data-bpanel-m]')?.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
    setPanel(true);
  });

  /* mobile menu */
  const burger = $('[data-burger]');
  const mnav = $('[data-mnav]');
  function setMenu(open) {
    if (!burger || !mnav) return;
    mnav.hidden = !open;
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? 'Закрити меню' : 'Відкрити меню');
    document.body.classList.toggle('is-locked', open);
    if (open) { bPanel && (bPanel.hidden = true); bBtn?.setAttribute('aria-expanded', 'false'); }
  }
  burger?.addEventListener('click', () => setMenu(mnav.hidden));
  mnav?.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });

  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    if (bPanel && !bPanel.hidden) { setPanel(false); bBtn.focus(); }
    if (mnav && !mnav.hidden) { setMenu(false); burger.focus(); }
  });

  /* active nav link while scrolling */
  const navLinks = $$('.hdr__nav a[href^="#"]');
  if (navLinks.length && 'IntersectionObserver' in window) {
    const map = new Map(navLinks.map((a) => [a.getAttribute('href').slice(1), a]));
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        navLinks.forEach((a) => a.classList.remove('is-active'));
        map.get(en.target.id)?.classList.add('is-active');
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    map.forEach((_, id) => { const el = document.getElementById(id); el && io.observe(el); });
  }

  /* ------------------------------------------------------------ reveal + counters */
  const reveals = $$('.reveal');
  if ('IntersectionObserver' in window && !reduce) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('is-in'));
  }

  const fmt = (n) => Math.round(n).toLocaleString('uk-UA').replace(/\s/g, ' ');
  const counters = $$('[data-count]');
  if (counters.length && 'IntersectionObserver' in window && !reduce) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        io.unobserve(en.target);
        const el = en.target;
        const end = +el.dataset.count;
        const t0 = performance.now();
        const dur = 1400;
        const tick = (t) => {
          const p = Math.min(1, (t - t0) / dur);
          el.textContent = fmt(end * (1 - Math.pow(1 - p, 3)));
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      });
    }, { threshold: 0.6 });
    counters.forEach((el) => { el.textContent = fmt(0); io.observe(el); });
  } else {
    counters.forEach((el) => { el.textContent = fmt(+el.dataset.count); });
  }

  /* ------------------------------------------------------------ filters */
  const segGroup = (btns, attr, items, key) => {
    btns.forEach((btn) => btn.addEventListener('click', () => {
      const v = btn.dataset[attr];
      btns.forEach((b) => { const on = b === btn; b.classList.toggle('is-active', on); b.setAttribute('aria-pressed', String(on)); });
      items.forEach((it) => {
        const show = v === 'all' || it.dataset[key] === v || it.classList.contains('bcard--cta');
        it.classList.toggle('is-hidden', !show);
        if (show) it.classList.add('is-in');
      });
    }));
  };
  segGroup($$('[data-filter]'), 'filter', $$('.car'), 'tr');
  segGroup($$('[data-bfilter]'), 'bfilter', $$('.bcard, .pt__row'), 'group');

  /* quick branch picker (home hero) */
  const quick = $('[data-quick]');
  quick?.addEventListener('submit', (e) => {
    e.preventDefault();
    const v = quick.branch.value;
    if (!v) { quick.classList.remove('is-invalid'); void quick.offsetWidth; quick.classList.add('is-invalid'); quick.branch.focus(); return; }
    window.location.href = `${CFG.root}${v}/`;
  });
  quick?.branch.addEventListener('change', () => quick.requestSubmit ? quick.requestSubmit() : quick.dispatchEvent(new Event('submit', { cancelable: true })));

  /* ------------------------------------------------------------ phone mask */
  const formatPhone = (raw) => {
    let d = raw.replace(/\D/g, '');
    if (d.startsWith('380')) d = d.slice(3);
    else if (d.startsWith('80')) d = d.slice(2);
    d = d.replace(/^0+/, '').slice(0, 9); // UA numbers: +380 XX XXX XX XX, no trunk 0
    let out = '+380';
    if (d.length) out += ` (${d.slice(0, 2)}`;
    if (d.length >= 2) out += ')';
    if (d.length > 2) out += ` ${d.slice(2, 5)}`;
    if (d.length > 5) out += `-${d.slice(5, 7)}`;
    if (d.length > 7) out += `-${d.slice(7, 9)}`;
    return { out, digits: d };
  };
  $$('[data-phone]').forEach((inp) => {
    inp.addEventListener('focus', () => { if (!inp.value) inp.value = '+380 ('; });
    inp.addEventListener('blur', () => { if (formatPhone(inp.value).digits.length === 0) inp.value = ''; });
    inp.addEventListener('input', (e) => {
      // Let people delete freely; re-format only while typing/pasting.
      if (e.inputType && e.inputType.startsWith('delete')) return;
      inp.value = formatPhone(inp.value).out;
    });
  });

  /* ------------------------------------------------------------ modal */
  const modal = $('[data-modal]');
  const modalForm = modal ? $('form', modal) : null;
  const modalSuccess = modal ? $('[data-success]', modal) : null;
  const pkgText = modal ? $('[data-modal-package]', modal) : null;
  const pkgDefault = pkgText?.innerHTML;
  let lastFocus = null;

  const openModal = (opts = {}) => {
    if (!modal) return;
    lastFocus = document.activeElement;
    setMenu(false); setPanel(false);
    if (modalForm) {
      modalForm.hidden = false;
      modalForm.closest('.modal__box').classList.remove('is-done');
      modalSuccess.hidden = true;
      modalForm.package.value = opts.pkg || '';
      if (opts.branch && modalForm.branch && modalForm.branch.tagName === 'SELECT') modalForm.branch.value = opts.branch;
      $('.lead__status', modalForm).textContent = '';
    }
    if (pkgText) pkgText.innerHTML = opts.pkg ? `Ви обрали: <b>${opts.pkg.replace(/[<>]/g, '')}</b>. Залиште номер — менеджер передзвонить і підбере групу.` : pkgDefault;
    if (typeof modal.showModal === 'function') modal.showModal(); else modal.setAttribute('open', '');
    document.body.classList.add('is-locked');
    setTimeout(() => { const f = modalForm?.querySelector('input[name="name"]'); f && f.focus({ preventScroll: true }); }, 60);
    track('lead_open', { package: opts.pkg || '' });
  };
  const closeModal = () => {
    if (!modal) return;
    if (typeof modal.close === 'function') modal.close(); else modal.removeAttribute('open');
  };
  modal?.addEventListener('close', () => { document.body.classList.remove('is-locked'); lastFocus && lastFocus.focus && lastFocus.focus({ preventScroll: true }); });
  modal?.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
    if (e.target.closest('[data-close]')) closeModal();
  });
  document.addEventListener('click', (e) => {
    const t = e.target.closest('[data-lead]');
    if (!t) return;
    e.preventDefault();
    openModal({ pkg: t.dataset.package, branch: t.dataset.branch });
  });

  /* ------------------------------------------------------------ forms */
  const utm = (() => {
    try {
      const p = new URLSearchParams(location.search);
      const keys = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 'gclid', 'fbclid'];
      const now = keys.filter((k) => p.get(k)).map((k) => `${k}=${p.get(k)}`).join('&');
      if (now) sessionStorage.setItem('drv_utm', now);
      return now || sessionStorage.getItem('drv_utm') || '';
    } catch (e) { return ''; }
  })();

  const setErr = (field, msg) => {
    const wrap = field.closest('.field');
    if (!wrap) return;
    wrap.classList.toggle('is-invalid', !!msg);
    wrap.classList.toggle('is-valid', !msg && !!field.value);
    const err = $('.field__error', wrap);
    if (err) err.textContent = msg || '';
    field.setAttribute('aria-invalid', msg ? 'true' : 'false');
  };
  const fieldError = (f) => {
    if (f.name === 'name') return f.value.trim().length >= 2 ? '' : 'Вкажіть, будь ласка, ваше ім’я';
    if (f.name === 'phone') return formatPhone(f.value).digits.length === 9 ? '' : 'Перевірте номер: +380 і ще 9 цифр';
    if (f.name === 'branch') return f.value ? '' : 'Оберіть філію — так менеджер швидше передзвонить';
    return '';
  };
  const checkable = (form) => ['name', 'phone', 'branch'].map((n) => form.elements[n]).filter((f) => f && f.type !== 'hidden');
  const validate = (form) => {
    let first = null;
    checkable(form).forEach((f) => {
      const msg = fieldError(f);
      setErr(f, msg);
      if (msg && !first) first = f;
    });
    if (first) first.focus();
    return !first;
  };

  $$('[data-form]').forEach((form) => {
    checkable(form).forEach((f) => {
      f.addEventListener('blur', () => {
        const touched = f.closest('.field').classList.contains('is-invalid') || (f.value && f.value !== '+380 (');
        if (touched) setErr(f, fieldError(f));
      });
      f.addEventListener('input', () => { if (f.closest('.field').classList.contains('is-invalid') && !fieldError(f)) setErr(f, ''); });
      f.addEventListener('change', () => { if (f.tagName === 'SELECT') setErr(f, fieldError(f)); });
    });

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const status = $('.lead__status', form);
      status.textContent = '';
      if (!validate(form)) return;
      const btn = $('button[type="submit"]', form);
      btn.classList.add('is-loading');
      btn.disabled = true;
      form.elements.page.value = location.href.split('#')[0];
      const data = new FormData(form);
      data.set('utm', utm);
      const branchVal = form.elements.branch?.value || '';
      try {
        const ctrl = 'AbortController' in window ? new AbortController() : null;
        const timer = ctrl && setTimeout(() => ctrl.abort(), 15000);
        const res = await fetch(CFG.endpoint, { method: 'POST', body: data, headers: { Accept: 'application/json' }, signal: ctrl?.signal });
        timer && clearTimeout(timer);
        let json = null;
        try { json = await res.json(); } catch (_) { /* not JSON */ }
        if (!res.ok || !json || !json.ok) throw new Error(json?.error || `HTTP ${res.status}`);
        track('generate_lead', { branch: branchVal, package: form.elements.package.value || '' });
        const success = form.parentElement.querySelector('[data-success]');
        form.reset();
        $$('.field', form).forEach((f) => f.classList.remove('is-valid', 'is-invalid'));
        form.closest('.modal__box')?.classList.add('is-done');
        if (success) { form.hidden = true; success.hidden = false; success.querySelector('button, a')?.focus({ preventScroll: true }); }
      } catch (err) {
        const opt = form.elements.branch?.tagName === 'SELECT' ? form.elements.branch.selectedOptions[0] : null;
        const phone = opt?.dataset.phone || $('.hdr__phone')?.getAttribute('href')?.replace('tel:', '');
        status.innerHTML = phone
          ? `Не вдалося надіслати заявку. Будь ласка, зателефонуйте нам: <a href="tel:${phone}">${formatPhone(phone).out}</a>`
          : 'Не вдалося надіслати заявку. Спробуйте ще раз або зателефонуйте у філію — <a href="' + CFG.root + 'kontakty/">контакти</a>.';
      } finally {
        btn.classList.remove('is-loading');
        btn.disabled = false;
      }
    });
  });

  /* ------------------------------------------------------------ FAQ: one open at a time */
  $$('.faq__list').forEach((list) => {
    list.addEventListener('toggle', (e) => {
      if (!e.target.open) return;
      $$('details[open]', list).forEach((d) => { if (d !== e.target) d.open = false; });
    }, true);
  });

  /* ------------------------------------------------------------ analytics (deferred) */
  function track(name, params) {
    try { if (typeof window.gtag === 'function') window.gtag('event', name, params || {}); } catch (_) { /* noop */ }
  }
  const loadGA = () => {
    if (!CFG.ga || window.gtag || /localhost|127\.0\.0\.1|github\.io/.test(location.hostname)) return;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function gtag() { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    window.gtag('config', CFG.ga);
    const s = document.createElement('script');
    s.async = true;
    s.src = `https://www.googletagmanager.com/gtag/js?id=${CFG.ga}`;
    document.head.appendChild(s);
  };
  const later = window.requestIdleCallback || ((fn) => setTimeout(fn, 1500));
  window.addEventListener('load', () => later(loadGA, { timeout: 4000 }));
  $$('a[href^="tel:"]').forEach((a) => a.addEventListener('click', () => track('phone_click', { phone: a.getAttribute('href').slice(4) })));

  /* ------------------------------------------------------------ cookie notice */
  const cookie = $('[data-cookie]');
  try {
    if (cookie && !localStorage.getItem('drv_cookie')) {
      const show = () => { cookie.hidden = false; window.removeEventListener('scroll', onFirstScroll); };
      const onFirstScroll = () => { if (window.scrollY > 700) show(); };
      window.addEventListener('scroll', onFirstScroll, { passive: true });
      setTimeout(show, 12000);
      $('[data-cookie-ok]', cookie).addEventListener('click', () => { localStorage.setItem('drv_cookie', '1'); cookie.hidden = true; });
    }
  } catch (_) { /* storage blocked */ }
})();
