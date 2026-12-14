// Static site generator for driving.net.ua
// Usage: node src/build.mjs   (writes HTML into the repository root)
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import {
  SITE, STATS, PROGRAM, THEORY_SUBJECTS, WHY, STEPS, TRANSMISSIONS, REVIEWS,
  FAQ, faqFor, CARS, BRANCHES, GROUPS,
} from './data.mjs';
import { ICONS } from './icons.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const SIZES = JSON.parse(fs.readFileSync(path.join(__dirname, 'img-sizes.json'), 'utf8'));
const VERSION = crypto.createHash('sha1')
  .update(fs.readFileSync(path.join(ROOT, 'assets/css/main.css')))
  .update(fs.readFileSync(path.join(ROOT, 'assets/js/main.js')))
  .digest('hex').slice(0, 8);
const YEAR = new Date().getFullYear();

/* ---------------------------------------------------------------- helpers */
const esc = (s = '') => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const icon = (name, cls = '') => `<svg class="ico ${cls}" aria-hidden="true" focusable="false"><use href="#i-${name}"></use></svg>`;
const fmtPhone = (p) => {
  const d = p.replace(/\D/g, '');
  const n = d.startsWith('380') ? d.slice(3) : d.replace(/^0/, '');
  return `+380 (${n.slice(0, 2)}) ${n.slice(2, 5)}-${n.slice(5, 7)}-${n.slice(7, 9)}`;
};
const tel = (p) => `tel:${p.replace(/[^\d+]/g, '')}`;
const mapUrl = (q) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;
const dot = '<span class="dot" aria-hidden="true">.</span>';
const emailOf = (b) => b.email || SITE.defaultEmail;
const transmissionsOf = (b) => ({ manual: b.cars.some((c) => c[1] === 'manual'), auto: b.cars.some((c) => c[1] === 'auto') });
const tText = (b) => {
  const t = transmissionsOf(b);
  return t.manual && t.auto ? 'Механіка та автомат' : t.auto ? 'Автомат' : 'Механіка';
};
const mainPrices = (b) => b.prices.filter((p) => !p.extra);
const priceStr = (p) => `${p.from ? 'від ' : ''}${p.price}${p.unit ? ' ' + p.unit.replace('*', '') : ''}`;

function img(name, { alt = '', sizes = '100vw', cls = '', eager = false, max = 1600 } = {}) {
  const ws = [480, 960, 1600].filter((w) => SIZES[`${name}-${w}.webp`] && w <= max);
  if (!ws.length) throw new Error(`Missing image ${name}`);
  const def = ws.includes(960) ? 960 : ws[ws.length - 1];
  const [w, h] = SIZES[`${name}-${def}.webp`];
  const srcset = ws.map((x) => `{{R}}assets/img/${name}-${x}.webp ${SIZES[`${name}-${x}.webp`][0]}w`).join(', ');
  return `<img src="{{R}}assets/img/${name}-${def}.webp" srcset="${srcset}" sizes="${sizes}" width="${w}" height="${h}" alt="${esc(alt)}"${cls ? ` class="${cls}"` : ''} ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">`;
}

/* ------------------------------------------------------------- partials */
function branchOptions(selected) {
  return GROUPS.map((g) => `<optgroup label="${g.label}">${BRANCHES.filter((b) => b.group === g.id)
    .map((b) => `<option value="${b.slug}" data-phone="${b.phones[0]}"${b.slug === selected ? ' selected' : ''}>${esc(b.label)}</option>`).join('')}</optgroup>`).join('');
}

function leadForm({ id, branch, title = '', submit = 'Записатися на курс', variant = 'light', showTransmission = true }) {
  const b = branch;
  return `<form class="lead lead--${variant}" id="${id}" novalidate data-form>
  ${title}
  <div class="lead__fields">
    <div class="field">
      <label class="field__label" for="${id}-name">Ваше ім’я</label>
      <input class="field__input" id="${id}-name" name="name" type="text" autocomplete="given-name" required minlength="2" maxlength="60" placeholder="Як до вас звертатися?">
      <p class="field__error" aria-live="polite"></p>
    </div>
    <div class="field">
      <label class="field__label" for="${id}-phone">Номер телефону</label>
      <input class="field__input" id="${id}-phone" name="phone" type="tel" inputmode="tel" autocomplete="tel" required placeholder="+380 (__) ___-__-__" data-phone>
      <p class="field__error" aria-live="polite"></p>
    </div>
    ${b ? `<input type="hidden" name="branch" value="${b.slug}">` : `<div class="field field--full">
      <label class="field__label" for="${id}-branch">Філія</label>
      <div class="select"><select class="field__input" id="${id}-branch" name="branch" required>
        <option value="" disabled selected>Оберіть місто або район</option>${branchOptions()}
      </select>${icon('chevron', 'select__ico')}</div>
      <p class="field__error" aria-live="polite"></p>
    </div>`}
    ${showTransmission ? `<fieldset class="field field--full chips">
      <legend class="field__label">Коробка передач <span class="opt">— необов’язково</span></legend>
      <div class="chips__row">
        <label class="chip"><input type="radio" name="gearbox" value="Механіка"><span>Механіка</span></label>
        <label class="chip"><input type="radio" name="gearbox" value="Автомат"><span>Автомат</span></label>
        <label class="chip"><input type="radio" name="gearbox" value="Ще не знаю"><span>Ще не знаю</span></label>
      </div>
    </fieldset>` : ''}
  </div>
  <input type="hidden" name="package" value="">
  <input type="hidden" name="page" value="">
  <div class="hp" aria-hidden="true"><label>Не заповнюйте це поле <input type="text" name="website" tabindex="-1" autocomplete="off"></label></div>
  <button class="btn btn--primary btn--lg btn--block" type="submit"><span class="btn__label">${submit}</span>${icon('arrow', 'btn__arrow')}<span class="btn__spinner" aria-hidden="true"></span></button>
  <p class="lead__legal">Натискаючи кнопку, ви погоджуєтесь з <a href="{{R}}polityka-konfidentsiinosti/">політикою конфіденційності</a>. Передзвонимо та відповімо на всі питання — це ні до чого не зобов’язує.</p>
  <p class="lead__status" role="alert" aria-live="assertive"></p>
</form>`;
}

function branchesPanel(current) {
  return `<div class="bpanel" id="bpanel" hidden>
  <div class="wrap bpanel__in">
    ${GROUPS.map((g) => `<div class="bpanel__group">
      <p class="bpanel__title">${g.label}</p>
      <ul class="bpanel__list">${BRANCHES.filter((b) => b.group === g.id).map((b) => `<li><a href="{{R}}${b.slug}/"${b.slug === current ? ' aria-current="page"' : ''}><span class="bpanel__name">${esc(b.label)}</span><span class="bpanel__addr">${esc(b.address)}</span></a></li>`).join('')}</ul>
    </div>`).join('')}
    <div class="bpanel__aside">
      <p class="bpanel__hint">Не знаєте, яка філія ближча? Залиште номер — менеджер підбере зручну локацію та групу.</p>
      <button class="btn btn--primary" type="button" data-lead>Підібрати філію ${icon('arrow', 'btn__arrow')}</button>
      <a class="link-arrow" href="{{R}}tsiny/">Порівняти ціни всіх філій ${icon('arrow')}</a>
    </div>
  </div>
</div>`;
}

function header({ nav, branch }) {
  const navHtml = nav.map(([href, label]) => `<a href="${href}">${label}</a>`).join('');
  return `<a class="skip" href="#main">Перейти до змісту</a>
<header class="hdr" data-header>
  <div class="wrap hdr__in">
    <a class="hdr__logo" href="{{R}}" aria-label="Автошкола Driving — на головну">
      <img src="{{R}}assets/img/logo-sm.webp" width="230" height="200" alt="Автошкола Driving">
      <span class="hdr__brand"><b>Driving</b><small>автошкола</small></span>
    </a>
    <nav class="hdr__nav" aria-label="Основна навігація">${navHtml}</nav>
    <div class="hdr__actions">
      <button class="city" type="button" aria-expanded="false" aria-controls="bpanel" data-bpanel>
        ${icon('pin')}<span>${branch ? esc(branch.label) : 'Оберіть філію'}</span>${icon('chevron', 'city__chev')}
      </button>
      ${branch ? `<a class="hdr__phone" href="${tel(branch.phones[0])}">${icon('phone')}<span>${fmtPhone(branch.phones[0])}</span></a>` : ''}
      <button class="btn btn--primary btn--sm hdr__cta" type="button" data-lead>Записатися</button>
      <button class="burger" type="button" aria-label="Відкрити меню" aria-expanded="false" aria-controls="mnav" data-burger><span></span><span></span><span></span></button>
    </div>
  </div>
  ${branchesPanel(branch?.slug)}
</header>
<div class="mnav" id="mnav" hidden data-mnav>
  <div class="mnav__in">
    <nav class="mnav__nav" aria-label="Мобільна навігація">${navHtml}</nav>
    ${branch ? `<div class="mnav__contact"><p class="mnav__label">${esc(branch.label)}</p>${branch.phones.map((p) => `<a href="${tel(p)}">${icon('phone')} ${fmtPhone(p)}</a>`).join('')}</div>` : ''}
    <details class="mnav__branches"${branch ? '' : ' open'}>
      <summary>${icon('pin')} ${branch ? 'Інші філії' : 'Оберіть філію'} ${icon('chevron', 'mnav__chev')}</summary>
      ${GROUPS.map((g) => `<p class="mnav__label">${g.label}</p><ul>${BRANCHES.filter((b) => b.group === g.id).map((b) => `<li><a href="{{R}}${b.slug}/"${b.slug === branch?.slug ? ' aria-current="page"' : ''}>${esc(b.label)}</a></li>`).join('')}</ul>`).join('')}
    </details>
    <button class="btn btn--primary btn--lg btn--block" type="button" data-lead>Записатися на курс ${icon('arrow', 'btn__arrow')}</button>
  </div>
</div>`;
}

function footer() {
  return `<footer class="ftr">
  <div class="road" aria-hidden="true"></div>
  <div class="wrap ftr__grid">
    <div class="ftr__brand">
      <a class="ftr__logo" href="{{R}}"><img src="{{R}}assets/img/logo-sm.webp" width="230" height="200" alt="Автошкола Driving" loading="lazy"></a>
      <p>Мережа автошкіл у Києві та Київській області. Теорія ПДР, практика з інструктором на механіці та автоматі — від першого уроку до іспиту в сервісному центрі МВС.</p>
      <a class="ftr__ig" href="${SITE.instagram}" target="_blank" rel="noopener">${icon('instagram')} ${SITE.instagramHandle}</a>
    </div>
    <div class="ftr__col ftr__col--branches">
      ${GROUPS.map((g) => `<p class="ftr__title">${g.label}</p>
      <ul>${BRANCHES.filter((b) => b.group === g.id).map((b) => `<li><a href="{{R}}${b.slug}/">${esc(b.group === 'kyiv' ? b.name : b.label)}</a></li>`).join('')}</ul>`).join('')}
    </div>
    <div class="ftr__col">
      <p class="ftr__title">Корисне</p>
      <ul>
        <li><a href="{{R}}tsiny/">Ціни всіх філій</a></li>
        <li><a href="{{R}}kontakty/">Адреси та телефони</a></li>
        <li><a href="{{R}}#program">Програма навчання</a></li>
        <li><a href="{{R}}#faq">Питання та відповіді</a></li>
        <li><a href="{{R}}polityka-konfidentsiinosti/">Політика конфіденційності</a></li>
      </ul>
    </div>
  </div>
  <div class="wrap ftr__base"><div class="ftr__bottom">
    <p>© ${YEAR} Автошкола Driving. Усі права захищено.</p>
    <button class="link-btn" type="button" data-lead>Залишити заявку ${icon('arrow')}</button>
  </div></div>
</footer>`;
}

function mobileBar(branch) {
  return `<div class="mbar" data-mbar>
  ${branch
    ? `<a class="btn btn--ghost-dark" href="${tel(branch.phones[0])}">${icon('phone')} Подзвонити</a>`
    : `<button class="btn btn--ghost-dark" type="button" data-bpanel-m>${icon('pin')} Філії</button>`}
  <button class="btn btn--primary" type="button" data-lead>Записатися</button>
</div>`;
}

function leadModal(branch) {
  return `<dialog class="modal" id="lead-modal" aria-labelledby="lead-modal-title" data-modal>
  <div class="modal__box">
    <button class="modal__close" type="button" aria-label="Закрити" data-close>${icon('close')}</button>
    <div class="modal__head">
      <p class="eyebrow">${branch ? `Філія ${esc(branch.label)}` : 'Автошкола Driving'}</p>
      <h2 class="modal__title" id="lead-modal-title">Запис на курс${dot}</h2>
      <p class="modal__sub" data-modal-package>Залиште номер — менеджер передзвонить, підбере групу та відповість на всі питання.</p>
    </div>
    ${leadForm({ id: 'modal-form', branch, submit: 'Подзвоніть мені!' })}
    <div class="success" hidden data-success>
      <div class="success__ico">${icon('check')}</div>
      <h3 class="success__title">Дякуємо! Заявку отримано${dot}</h3>
      <p>Очікуйте на дзвінок менеджера — він підбере групу, філію та зручний графік.</p>
      <a class="link-arrow" href="${SITE.instagram}" target="_blank" rel="noopener">Поки чекаєте — зазирніть в наш Instagram ${icon('arrow')}</a>
      <button class="btn btn--dark" type="button" data-close>Добре</button>
    </div>
  </div>
</dialog>`;
}

function layout({ rel, title, description, canonical, body, schema = [], branch = null, nav, ogImage = 'assets/img/og.jpg', bodyClass = '' }) {
  const html = `<!doctype html>
<html lang="uk">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${canonical}">
<meta name="robots" content="index, follow">
<meta name="theme-color" content="${SITE.themeColor}">
<meta name="format-detection" content="telephone=no">
<meta property="og:type" content="website">
<meta property="og:locale" content="uk_UA">
<meta property="og:site_name" content="Автошкола Driving">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${canonical}">
<meta property="og:image" content="${SITE.domain}/${ogImage}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="{{R}}assets/img/icon-32.png" sizes="32x32" type="image/png">
<link rel="icon" href="{{R}}assets/img/icon-192.png" sizes="192x192" type="image/png">
<link rel="apple-touch-icon" href="{{R}}assets/img/icon-180.png">
<link rel="manifest" href="{{R}}site.webmanifest">
<link rel="preload" href="{{R}}assets/fonts/vollkorn-cyr.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="{{R}}assets/fonts/sourcesans3-cyr.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="{{R}}assets/css/main.css?v=${VERSION}">
${schema.map((s) => `<script type="application/ld+json">${JSON.stringify(s)}</script>`).join('\n')}
<script>window.DRIVING={root:"{{R}}",endpoint:"{{R}}send.php",ga:"${SITE.gaId}"};document.documentElement.classList.add('js');</script>
<script src="{{R}}assets/js/main.js?v=${VERSION}" defer></script>
</head>
<body class="${bodyClass}">
<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>${ICONS}</defs></svg>
${header({ nav, branch })}
<main id="main">
${body}
</main>
${footer()}
${mobileBar(branch)}
${leadModal(branch)}
<div class="cookie" hidden data-cookie>
  <p>Ми використовуємо файли cookie для аналітики, щоб сайт працював краще. <a href="{{R}}polityka-konfidentsiinosti/">Детальніше</a></p>
  <button class="btn btn--dark btn--sm" type="button" data-cookie-ok>Добре</button>
</div>
</body>
</html>`;
  // Keep numbers like "43 000 ₴" on one line.
  return html.replaceAll('{{R}}', rel).replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0').replace(/(\d) (₴|грн)/g, '$1\u00a0$2');
}

/* ------------------------------------------------------------- sections */
function sectionHead({ eyebrow, title, sub = '', align = '', id }) {
  return `<div class="shead ${align}">
    ${eyebrow ? `<p class="eyebrow">${eyebrow}</p>` : ''}
    <h2 class="h2"${id ? ` id="${id}"` : ''}>${title}${dot}</h2>
    ${sub ? `<p class="shead__sub">${sub}</p>` : ''}
  </div>`;
}

function statsBand() {
  return `<section class="stats" aria-label="Driving у цифрах">
  <div class="wrap stats__grid">
    ${STATS.map((s) => `<div class="stat reveal">
      <p class="stat__num" data-count="${s.value}">${s.value.toLocaleString('uk-UA').replace(/ | /g, ' ')}</p>
      <p class="stat__label">${s.label}</p>
    </div>`).join('')}
  </div>
</section>`;
}

function programSection({ photo, photoAlt, branch }) {
  return `<section class="section program" id="program" aria-labelledby="program-title">
  <div class="wrap program__grid">
    <div class="program__copy">
      ${sectionHead({ eyebrow: 'Програма навчання', title: 'З чого складається навчання', sub: 'Комплекс етапів для повноцінної підготовки майбутнього водія — і до теоретичної, і до практичної частини іспиту.', id: 'program-title' })}
      <ol class="program__list">
        ${PROGRAM.map((p, i) => `<li class="pitem reveal">
          <span class="pitem__ico">${icon(p.icon)}</span>
          <div><h3 class="pitem__title"><span class="pitem__n">0${i + 1}</span>${p.title}</h3><p>${p.text}</p></div>
        </li>`).join('')}
      </ol>
      <div class="theory reveal">
        <p class="theory__title">${icon('book')} Що вивчаємо на теорії</p>
        <ul class="theory__list">${THEORY_SUBJECTS.map((t) => `<li>${t}</li>`).join('')}</ul>
      </div>
    </div>
    <figure class="program__media reveal">
      ${img(photo, { alt: photoAlt, sizes: '(min-width: 1000px) 520px, 100vw' })}
      <figcaption>Практичні заняття з інструктором</figcaption>
    </figure>
  </div>
</section>`;
}

function stepsSection() {
  return `<section class="section steps" id="steps" aria-labelledby="steps-title">
  <div class="wrap">
    ${sectionHead({ eyebrow: 'Як почати', title: 'Три кроки до першого заняття', sub: 'Не хочете чекати Bolt чи Uklon? Приходьте навчатися до нас — і за кермом будете вже ви.', align: 'shead--center', id: 'steps-title' })}
    <ol class="route">
      ${STEPS.map((s, i) => `<li class="route__stop reveal" style="--d:${i * 90}ms">
        <span class="route__n">${i + 1}</span>
        <h3 class="route__title">${s.title}</h3>
        <p>${s.text}</p>
      </li>`).join('')}
    </ol>
    <div class="steps__cta reveal">
      <button class="btn btn--primary btn--lg" type="button" data-lead>Зробити перший крок ${icon('arrow', 'btn__arrow')}</button>
      <p class="muted">Займе менше хвилини</p>
    </div>
  </div>
</section>`;
}

function whySection({ photo, photoAlt }) {
  return `<section class="section why" id="why" aria-labelledby="why-title">
  <div class="wrap why__grid">
    <figure class="why__media reveal">
      ${img(photo, { alt: photoAlt, sizes: '(min-width: 1000px) 560px, 100vw' })}
      <div class="why__badge"><b>23</b><span>професійних<br>інструктори</span></div>
    </figure>
    <div class="why__copy">
      <p class="eyebrow">Чому Driving</p>
      <h2 class="h2" id="why-title">${WHY.hook}</h2>
      <p class="lead-text">${WHY.lead}</p>
      <ul class="why__list">
        ${WHY.points.map((p) => `<li class="reveal">${icon('check', 'why__check')}<div><h3>${p.title}</h3><p>${p.text}</p></div></li>`).join('')}
      </ul>
      <p class="why__outro">${WHY.outro}</p>
      <div class="btn-row">
        <button class="btn btn--primary" type="button" data-lead>Записатися ${icon('arrow', 'btn__arrow')}</button>
      </div>
    </div>
  </div>
</section>`;
}

function reviewsSection() {
  return `<section class="section reviews" id="reviews" aria-labelledby="reviews-title">
  <div class="wrap">
    ${sectionHead({ eyebrow: 'Відгуки', title: 'Що кажуть наші випускники', sub: 'Колишні учні — нинішні водії.', id: 'reviews-title' })}
    <div class="reviews__grid">
      ${REVIEWS.map((r, i) => `<figure class="review reveal" style="--d:${i * 90}ms">
        <span class="review__q" aria-hidden="true">“</span>
        <blockquote><p>${r.text}</p></blockquote>
        <figcaption><span class="review__av" aria-hidden="true">${r.name[0]}</span><span><b>${r.name}</b><time>${r.date}</time></span></figcaption>
      </figure>`).join('')}
    </div>
  </div>
</section>`;
}

function faqSection(items, branch) {
  return `<section class="section faq" id="faq" aria-labelledby="faq-title">
  <div class="wrap faq__grid">
    <div class="faq__aside">
      ${sectionHead({ eyebrow: 'Питання та відповіді', title: 'Часті питання', sub: 'Зібрали найпопулярніші питання майбутніх водіїв.', id: 'faq-title' })}
      <div class="faq__help reveal">
        <p><b>Не знайшли відповіді?</b> Менеджер${branch ? ` філії ${esc(branch.label)}` : ''} передзвонить і все пояснить.</p>
        <button class="btn btn--dark" type="button" data-lead>Поставити питання ${icon('arrow', 'btn__arrow')}</button>
      </div>
    </div>
    <div class="faq__list">
      ${items.map((f, i) => `<details class="qa reveal"${i === 0 ? ' open' : ''}>
        <summary><span>${f.q}</span><span class="qa__ico" aria-hidden="true"></span></summary>
        <div class="qa__a">${f.a}</div>
      </details>`).join('')}
    </div>
  </div>
</section>`;
}

function seoSection(slug, extraClass = '') {
  const file = path.join(__dirname, 'seo', `${slug}.html`);
  if (!fs.existsSync(file)) return '';
  let raw = fs.readFileSync(file, 'utf8');
  const summary = (raw.match(/<!--summary:(.*?)-->/) || [])[1] || 'Детальніше';
  raw = raw.replace(/<!--summary:.*?-->\n?/, '').replace(/<h1>/g, '<h2>').replace(/<\/h1>/g, '</h2>');
  return `<section class="seo ${extraClass}" aria-label="${esc(summary)}">
  <div class="wrap">
    <details class="seo__box">
      <summary>${icon('plus', 'seo__ico')} ${esc(summary)}</summary>
      <div class="prose">${raw}</div>
    </details>
  </div>
</section>`;
}

/* ------------------------------------------------------------- branch page */
function priceCard(p, b) {
  const pkg = `${p.title}${p.meta ? ` (${p.meta})` : ''} — ${priceStr(p)}`;
  return `<article class="pcard${p.featured ? ' pcard--featured' : ''} reveal">
    ${p.badge ? `<p class="pcard__badge">${p.badge}</p>` : ''}
    <h3 class="pcard__title">${p.title}</h3>
    ${p.meta ? `<p class="pcard__meta">${icon('clock')} ${p.meta}</p>` : ''}
    <p class="pcard__price">${p.from ? '<small>від</small> ' : ''}<b>${p.price}</b>${p.unit ? `<small>${p.unit}</small>` : ''}${p.old ? ` <s>${p.old}</s>` : ''}</p>
    <p class="pcard__note">${p.note}</p>
    <button class="btn ${p.featured ? 'btn--primary' : 'btn--outline'} btn--block" type="button" data-lead data-package="${esc(pkg)}">Записатися ${icon('arrow', 'btn__arrow')}</button>
  </article>`;
}

function pricesSection(b) {
  const main = mainPrices(b);
  const extra = b.prices.filter((p) => p.extra);
  const cols = main.length >= 4 ? 4 : main.length;
  return `<section class="section prices" id="prices" aria-labelledby="prices-title">
  <div class="wrap">
    ${sectionHead({ eyebrow: `Вартість навчання ${b.loc}`, title: 'Наші ціни', sub: 'Ціни створені з думкою про кожного майбутнього водія.', id: 'prices-title' })}
    ${b.highlight ? `<p class="hl reveal">${icon('spark')} ${b.highlight}</p>` : ''}
    <div class="prices__grid prices__grid--${cols}">
      ${main.map((p) => priceCard(p, b)).join('')}
    </div>
    ${extra.length ? `<div class="extras reveal">
      <p class="extras__title">Додатково</p>
      <ul>${extra.map((p) => `<li><span class="extras__name">${p.title}${p.meta ? ` <small>${p.meta}</small>` : ''}</span><span class="extras__dots" aria-hidden="true"></span><span class="extras__price">${p.price}${p.unit ? ` <small>${p.unit}</small>` : ''}</span>
        <button class="extras__btn" type="button" data-lead data-package="${esc(`${p.title} — ${priceStr(p)}`)}" aria-label="Записатися: ${esc(p.title)}">${icon('arrow')}</button></li>`).join('')}</ul>
    </div>` : ''}
    ${b.priceFootnote ? `<p class="prices__foot">${b.priceFootnote}</p>` : ''}
    <div class="prices__info reveal">
      <p>${icon('wallet')} <span>${b.slug === 'poznyaki' ? '<b>Поетапна оплата.</b> Першим внеском — теорія, практику можна оплачувати частинами або за кожне заняття.' : '<b>Поетапна оплата теорії.</b> Мінімальний внесок — 1 000 грн.'}</span></p>
      <p>${icon('info')} <span>Актуальну вартість, склад пакета та найближчий набір уточнить менеджер під час дзвінка.</span></p>
    </div>
  </div>
</section>`;
}

function fleetSection(b) {
  const t = transmissionsOf(b);
  const both = t.manual && t.auto;
  return `<section class="section fleet" id="fleet" aria-labelledby="fleet-title">
  <div class="wrap">
    <div class="fleet__head">
      ${sectionHead({ eyebrow: 'Автопарк', title: `Навчальні авто ${b.loc}`, sub: 'Транспортні засоби Driving відповідають стандартам для навчання та обладнані додатковими педалями для інструктора. Перед навчанням кожне авто проходить спеціалізовану підготовку.', id: 'fleet-title' })}
      ${both ? `<div class="seg" role="group" aria-label="Фільтр за коробкою передач">
        <button type="button" class="seg__btn is-active" aria-pressed="true" data-filter="all">Усі</button>
        <button type="button" class="seg__btn" aria-pressed="false" data-filter="manual">Механіка</button>
        <button type="button" class="seg__btn" aria-pressed="false" data-filter="auto">Автомат</button>
      </div>` : ''}
    </div>
    <ul class="cars cars--${Math.min(b.cars.length, 4)}">
      ${b.cars.map(([key, tr, name]) => `<li class="car reveal" data-tr="${tr}">
        <div class="car__img">${img(key, { alt: `${name || CARS[key]} — навчальний автомобіль автошколи Driving`, sizes: '(min-width: 1100px) 300px, (min-width: 640px) 45vw, 90vw', max: 960 })}</div>
        <div class="car__body"><h3 class="car__name">${name || CARS[key]}</h3><p class="car__tr car__tr--${tr}">${icon('gear')} ${tr === 'manual' ? 'Механічна КПП' : 'Автоматична КПП'}</p></div>
      </li>`).join('')}
    </ul>
    <div class="gear">
      ${(both ? ['manual', 'auto'] : [t.auto ? 'auto' : 'manual']).map((k) => `<div class="gear__item reveal"><h3>${TRANSMISSIONS[k].title}</h3><p>${TRANSMISSIONS[k].text}</p></div>`).join('')}
      <div class="gear__item gear__item--cta reveal"><h3>Не впевнені, що обрати?</h3><p>Порадимо під час дзвінка — з урахуванням того, на якому авто ви плануєте їздити.</p><button class="link-btn link-btn--light" type="button" data-lead>Отримати консультацію ${icon('arrow')}</button></div>
    </div>
  </div>
</section>`;
}

function contactsSection(b) {
  const addrs = [b.address, b.address2].filter(Boolean);
  return `<section class="section final" id="contacts" aria-labelledby="contacts-title">
  <div class="wrap final__grid">
    <div class="final__copy">
      <p class="eyebrow eyebrow--light">Запис на курс</p>
      <h2 class="h2 h2--light" id="contacts-title">Запишіться вже сьогодні${dot}</h2>
      <p class="final__sub">Залиште номер — менеджер філії ${esc(b.label)} передзвонить, підбере групу та розповість про найближчий набір.</p>
      <div class="ccard">
        <p class="ccard__title">Ми тут</p>
        <ul class="ccard__list">
          ${addrs.map((a) => `<li>${icon('pin')}<span><b>${esc(b.city)}, ${esc(a)}</b>${b.addressNote && a === b.address ? `<small>${esc(b.addressNote)}</small>` : ''}</span></li>`).join('')}
          <li>${icon('phone')}<span>${b.phones.map((p) => `<a href="${tel(p)}">${fmtPhone(p)}</a>`).join('')}</span></li>
          <li>${icon('mail')}<span><a href="mailto:${emailOf(b)}">${emailOf(b)}</a></span></li>
          <li>${icon('instagram')}<span><a href="${SITE.instagram}" target="_blank" rel="noopener">${SITE.instagramHandle}</a></span></li>
        </ul>
        <a class="btn btn--ghost-light" href="${mapUrl(b.mapQuery)}" target="_blank" rel="noopener">${icon('route')} Прокласти маршрут</a>
      </div>
    </div>
    <div class="final__form">
      ${leadForm({ id: 'contact-form', branch: b, submit: 'Подзвоніть мені!', title: '<p class="lead__title">Безкоштовна консультація</p>' })}
      <div class="success" hidden data-success>
        <div class="success__ico">${icon('check')}</div>
        <h3 class="success__title">Дякуємо! Заявку отримано${dot}</h3>
        <p>Очікуйте на дзвінок менеджера — він підбере групу та зручний графік.</p>
      </div>
    </div>
  </div>
</section>`;
}

function otherBranches(current) {
  return `<nav class="others" aria-label="Інші філії">
  <div class="wrap">
    <p class="others__title">Інші філії Driving</p>
    <ul class="others__list">${BRANCHES.filter((b) => b.slug !== current).map((b) => `<li><a href="{{R}}${b.slug}/">${esc(b.label)}</a></li>`).join('')}</ul>
  </div>
</nav>`;
}

function branchSchema(b) {
  const url = `${SITE.domain}/${b.slug}/`;
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'DrivingSchool',
      name: `Автошкола Driving — ${b.label}`,
      url,
      image: `${SITE.domain}/assets/img/${b.photo}-960.webp`,
      logo: `${SITE.domain}/assets/img/logo.png`,
      telephone: b.phones.map((p) => p.replace(/[^\d+]/g, '')),
      email: emailOf(b),
      address: { '@type': 'PostalAddress', streetAddress: b.address, addressLocality: b.city, addressRegion: b.city === 'Київ' ? 'Київ' : 'Київська область', addressCountry: 'UA' },
      sameAs: [SITE.instagram],
      parentOrganization: { '@type': 'Organization', name: 'Автошкола Driving', url: `${SITE.domain}/` },
      makesOffer: b.prices.map((p) => ({ '@type': 'Offer', name: p.title, description: `${p.title}${p.meta ? ` (${p.meta})` : ''}: ${priceStr(p)}` })),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Автошкола Driving', item: `${SITE.domain}/` },
        { '@type': 'ListItem', position: 2, name: b.label, item: url },
      ],
    },
    faqSchema(faqFor(b.slug)),
  ];
}

function faqSchema(items) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim() } })),
  };
}

function branchPage(b) {
  const rel = '../';
  const main = mainPrices(b);
  const nav = [['#prices', 'Ціни'], ['#program', 'Програма'], ['#fleet', 'Автопарк'], ['#reviews', 'Відгуки'], ['#faq', 'Питання'], ['#contacts', 'Контакти']];
  const theory = b.prices[0];
  const practice = main.find((p) => p !== theory && !/Тільки/.test(p.title)) || main[1];
  const desc = `Автошкола Driving ${b.loc}: ${b.address}. ${theory.title} — ${priceStr(theory).toLowerCase()}, ${practice.title.toLowerCase()} — ${priceStr(practice)}. ${tText(b)}. Залиште заявку — передзвонимо!`;
  const heroPhoto = b.heroPhoto || b.photo;
  const body = `
<section class="hero hero--branch">
  <div class="wrap hero__grid">
    <div class="hero__copy">
      <nav class="crumbs" aria-label="Хлібні крихти"><a href="${rel}">Головна</a><span aria-hidden="true">/</span><span aria-current="page">${esc(b.label)}</span></nav>
      <p class="eyebrow eyebrow--light">Курси водіння · ${esc(b.label)}</p>
      <h1 class="display">Автошкола Driving <em>${esc(b.locLong || b.loc)}</em>${dot}</h1>
      <p class="hero__lead">Вивчати водіння — це більше, ніж навички за кермом. Це шлях до свободи, незалежності та нових можливостей. Даємо не лише ключі від авто, а й упевненість для будь-яких викликів дороги.</p>
      <ul class="facts">
        <li>${icon('book')}<span><b>64 год</b> теорії ПДР</span></li>
        <li>${icon('wheel')}<span><b>40</b> уроків практики</span></li>
        <li>${icon('gear')}<span><b>${tText(b)}</b></span></li>
      </ul>
      <div class="btn-row">
        <button class="btn btn--primary btn--lg" type="button" data-lead>Записатися на курс ${icon('arrow', 'btn__arrow')}</button>
        <a class="btn btn--ghost-light btn--lg" href="${tel(b.phones[0])}">${icon('phone')} ${fmtPhone(b.phones[0])}</a>
      </div>
      <a class="hero__addr" href="${mapUrl(b.mapQuery)}" target="_blank" rel="noopener">${icon('pin')}<span>${esc(b.city)}, ${esc(b.address)}${b.address2 ? ` · ${esc(b.address2)}` : ''}</span></a>
    </div>
    <div class="hero__visual">
      <figure class="hero__photo">${img(heroPhoto, { alt: b.heroPhoto ? `Інструктор автошколи Driving ${b.loc}` : `Навчальний клас автошколи Driving ${b.loc}`, sizes: '(min-width: 1000px) 46vw, 100vw', eager: true })}</figure>
      <aside class="pbox" aria-label="Коротко про вартість">
        ${b.heroPromo || b.highlight ? `<p class="pbox__promo">${icon('spark')}<span>${b.heroPromo || b.highlight}</span></p>` : ''}
        <p class="pbox__title">Вартість ${esc(b.loc)}</p>
        <ul>${main.slice(0, 3).map((p) => `<li><span>${p.title}${p.meta ? ` <small>${p.meta}</small>` : ''}</span><b>${priceStr(p)}${p.old ? ` <s>${p.old}</s>` : ''}</b></li>`).join('')}</ul>
        <a class="link-arrow" href="#prices">Усі ціни та пакети ${icon('arrow')}</a>
      </aside>
    </div>
  </div>
  <div class="road road--hero" aria-hidden="true"></div>
</section>
${statsBand()}
${pricesSection(b)}
${programSection({ photo: heroPhoto === 'practice-cones' ? 'driver-lesson' : 'practice-cones', photoAlt: 'Практичне заняття з водіння в автошколі Driving' })}
${fleetSection(b)}
${stepsSection()}
${whySection({ photo: b.whyPhoto || 'car-volkswagen', photoAlt: b.whyPhoto ? `Інструктор автошколи Driving ${b.loc}` : 'Навчальний автомобіль автошколи Driving' })}
${reviewsSection()}
${faqSection(faqFor(b.slug), b)}
${contactsSection(b)}
${seoSection(b.slug)}
${otherBranches(b.slug)}`;
  return layout({
    rel, title: b.title, description: desc, canonical: `${SITE.domain}/${b.slug}/`, body, branch: b, nav,
    schema: branchSchema(b),
  });
}

/* ------------------------------------------------------------- home page */
function branchCard(b) {
  const theory = b.prices[0];
  const t = transmissionsOf(b);
  const promo = b.prices.find((p) => p.badge);
  return `<li class="bcard reveal" data-group="${b.group}">
    <div class="bcard__top">
      <p class="bcard__city">${b.group === 'kyiv' ? 'Київ' : 'Київська обл.'}</p>
      ${promo ? `<p class="bcard__promo">${promo.badge}</p>` : ''}
    </div>
    <h3 class="bcard__name"><a href="${b.slug}/">${esc(b.name)}</a></h3>
    <p class="bcard__addr">${icon('pin')} ${esc(b.address)}${b.address2 ? `<br>${esc(b.address2)}` : ''}</p>
    <ul class="bcard__meta">
      <li><span>Теорія</span><b>${theory.price === 'Безкоштовно' ? 'безкоштовно*' : priceStr(theory)}</b></li>
      <li><span>Авто</span><b>${t.manual && t.auto ? 'МКПП · АКПП' : t.auto ? 'АКПП' : 'МКПП'}</b></li>
    </ul>
    <div class="bcard__foot">
      <a class="bcard__phone" href="${tel(b.phones[0])}">${icon('phone')} ${fmtPhone(b.phones[0])}</a>
      <span class="bcard__go" aria-hidden="true">${icon('arrow')}</span>
    </div>
  </li>`;
}

function homePage() {
  const rel = '';
  const nav = [['#branches', 'Філії'], ['#program', 'Програма'], ['tsiny/', 'Ціни'], ['#reviews', 'Відгуки'], ['#faq', 'Питання'], ['kontakty/', 'Контакти']];
  const body = `
<section class="hero hero--home">
  <div class="wrap hero__grid">
    <div class="hero__copy">
      <p class="eyebrow eyebrow--light">Автошкола Driving · Київ та область</p>
      <h1 class="display">Курси водіння в Києві та області <em>— від першого уроку до посвідчення</em>${dot}</h1>
      <p class="hero__lead">Теорія ПДР, практика з професійним інструктором та підготовка до іспиту в сервісному центрі МВС. Навчання на механіці та автоматі — у філії поруч з вами.</p>
      <form class="quick" data-quick novalidate action="kontakty/">
        <div class="quick__field">
          <label class="sr-only" for="quick-branch">Оберіть філію</label>
          ${icon('pin', 'quick__ico')}
          <select id="quick-branch" name="branch" required>
            <option value="" disabled selected>Оберіть місто або район</option>
            ${branchOptions()}
          </select>
          ${icon('chevron', 'quick__chev')}
        </div>
        <button class="btn btn--primary btn--lg" type="submit">Дізнатися ціни ${icon('arrow', 'btn__arrow')}</button>
      </form>
      <p class="hero__note">${icon('check')} Або <button class="link-btn link-btn--light" type="button" data-lead>залиште номер</button> — підберемо філію та групу самі.</p>
    </div>
    <div class="hero__visual">
      <figure class="hero__photo hero__photo--tall">${img('instructor-pereyasliv', { alt: 'Інструктор автошколи Driving біля навчального автомобіля', sizes: '(min-width: 1000px) 44vw, 100vw', eager: true })}</figure>
      <div class="hero__chip hero__chip--a"><b>45</b><span>навчальних авто<br>МКПП та АКПП</span></div>
      <div class="hero__chip hero__chip--b"><b>16</b><span>філій у Києві<br>та області</span></div>
    </div>
  </div>
  <div class="road road--hero" aria-hidden="true"></div>
</section>
${statsBand()}
<section class="section branches" id="branches" aria-labelledby="branches-title">
  <div class="wrap">
    <div class="branches__head">
      ${sectionHead({ eyebrow: 'Філії', title: 'Оберіть свою філію', sub: 'На сторінці філії — програми, ціни, автопарк і контакти. Обирайте ту, до якої зручно добиратися.', id: 'branches-title' })}
      <div class="seg" role="group" aria-label="Фільтр філій">
        <button type="button" class="seg__btn is-active" aria-pressed="true" data-bfilter="all">Усі <small>${BRANCHES.length}</small></button>
        ${GROUPS.map((g) => `<button type="button" class="seg__btn" aria-pressed="false" data-bfilter="${g.id}">${g.label} <small>${BRANCHES.filter((b) => b.group === g.id).length}</small></button>`).join('')}
      </div>
    </div>
    <ul class="bgrid">${BRANCHES.map(branchCard).join('')}
      <li class="bcard bcard--cta reveal">
        <h3 class="bcard__name">Не знаєте, яку обрати?</h3>
        <p>Залиште номер — менеджер підбере найзручнішу локацію, групу та графік.</p>
        <button class="btn btn--primary btn--block" type="button" data-lead>Підібрати філію ${icon('arrow', 'btn__arrow')}</button>
        <a class="link-arrow" href="tsiny/">Порівняти ціни ${icon('arrow')}</a>
      </li>
    </ul>
    <p class="fine">* Троєщина: теорія безкоштовно при записі на практичні заняття.</p>
  </div>
</section>
${programSection({ photo: 'practice-cones', photoAlt: 'Навчальний автомобіль Driving на практичному майданчику' })}
<section class="section gearbox" aria-labelledby="gearbox-title">
  <div class="wrap">
    ${sectionHead({ eyebrow: 'Механіка чи автомат', title: 'Навчання на МКПП та АКПП', sub: 'Практичну підготовку проводимо на автомобілях з обома типами коробок. Наявність потрібного авто та графік уточнюйте у своїй філії.', id: 'gearbox-title' })}
    <div class="gearbox__grid">
      ${['manual', 'auto'].map((k) => `<article class="gbx gbx--${k} reveal">
        <span class="gbx__ico">${icon(k === 'manual' ? 'gear' : 'auto')}</span>
        <h3>${TRANSMISSIONS[k].title}</h3>
        <p>${TRANSMISSIONS[k].text}</p>
      </article>`).join('')}
    </div>
  </div>
</section>
${stepsSection()}
${whySection({ photo: 'car-volkswagen', photoAlt: 'Навчальний автомобіль автошколи Driving' })}
${reviewsSection()}
${faqSection(FAQ)}
<section class="section final" id="contacts" aria-labelledby="contacts-title">
  <div class="wrap final__grid">
    <div class="final__copy">
      <p class="eyebrow eyebrow--light">Запис на курс</p>
      <h2 class="h2 h2--light" id="contacts-title">Запишіться вже сьогодні${dot}</h2>
      <p class="final__sub">Оберіть філію та залиште номер — менеджер передзвонить, підбере групу та розповість про найближчий набір.</p>
      <ul class="final__points">
        <li>${icon('check')} Денні та вечірні групи</li>
        <li>${icon('check')} Практика на механіці та автоматі</li>
        <li>${icon('check')} Поетапна оплата теорії</li>
      </ul>
      <a class="link-arrow link-arrow--light" href="kontakty/">Адреси та телефони всіх філій ${icon('arrow')}</a>
    </div>
    <div class="final__form">
      ${leadForm({ id: 'contact-form', submit: 'Подзвоніть мені!', title: '<p class="lead__title">Безкоштовна консультація</p>' })}
      <div class="success" hidden data-success>
        <div class="success__ico">${icon('check')}</div>
        <h3 class="success__title">Дякуємо! Заявку отримано${dot}</h3>
        <p>Очікуйте на дзвінок менеджера — він підбере групу та зручний графік.</p>
      </div>
    </div>
  </div>
</section>
${seoSection('home')}`;
  const schema = [
    {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: 'Автошкола Driving',
      url: `${SITE.domain}/`,
      logo: `${SITE.domain}/assets/img/logo.png`,
      sameAs: [SITE.instagram],
      department: BRANCHES.map((b) => ({ '@type': 'DrivingSchool', name: `Автошкола Driving — ${b.label}`, url: `${SITE.domain}/${b.slug}/`, telephone: b.phones[0], address: { '@type': 'PostalAddress', streetAddress: b.address, addressLocality: b.city, addressCountry: 'UA' } })),
    },
    { '@context': 'https://schema.org', '@type': 'WebSite', name: 'Автошкола Driving', url: `${SITE.domain}/` },
    faqSchema(FAQ),
  ];
  return layout({
    rel, nav, body, schema,
    title: 'Автошкола Driving — курси водіння в Києві та області',
    description: 'Автошкола Driving у Києві та області: 13 філій, теорія ПДР і практика з інструктором на механіці та автоматі. Денні й вечірні групи. Оберіть місто та запишіться!',
    canonical: `${SITE.domain}/`,
    bodyClass: 'is-home',
  });
}

/* ------------------------------------------------------------- prices page */
function pricesPage() {
  const rel = '../';
  const nav = [['../#branches', 'Філії'], ['../#program', 'Програма'], ['./', 'Ціни'], ['../#reviews', 'Відгуки'], ['../#faq', 'Питання'], ['../kontakty/', 'Контакти']];
  const body = `
<section class="phero">
  <div class="wrap">
    <nav class="crumbs" aria-label="Хлібні крихти"><a href="${rel}">Головна</a><span aria-hidden="true">/</span><span aria-current="page">Ціни</span></nav>
    <h1 class="display display--md">Ціни на курси водіння в усіх філіях${dot}</h1>
    <p class="hero__lead">Вартість залежить від програми, формату теорії та кількості практичних занять. Порівняйте умови та оберіть філію, до якої зручно добиратися.</p>
    <div class="seg seg--light" role="group" aria-label="Фільтр філій">
      <button type="button" class="seg__btn is-active" aria-pressed="true" data-bfilter="all">Усі</button>
      ${GROUPS.map((g) => `<button type="button" class="seg__btn" aria-pressed="false" data-bfilter="${g.id}">${g.label}</button>`).join('')}
    </div>
  </div>
</section>
<section class="section section--tight ptable-wrap">
  <div class="wrap">
    <div class="pt">
      ${BRANCHES.map((b) => `<article class="pt__row reveal" data-group="${b.group}">
        <div class="pt__branch">
          <h2 class="pt__name"><a href="../${b.slug}/">${esc(b.label)}</a></h2>
          <p class="pt__addr">${icon('pin')} ${esc(b.address)}</p>
          <p class="pt__tr">${icon('gear')} ${tText(b)}</p>
        </div>
        <ul class="pt__prices">${b.prices.map((p) => `<li${p.featured ? ' class="is-featured"' : ''}><span>${p.title}${p.meta ? ` <small>${p.meta}</small>` : ''}${p.badge ? ` <em>${p.badge}</em>` : ''}</span><b>${priceStr(p)}${p.old ? ` <s>${p.old}</s>` : ''}</b></li>`).join('')}</ul>
        <div class="pt__cta">
          <a class="btn btn--outline btn--sm" href="../${b.slug}/">Про філію</a>
          <button class="btn btn--primary btn--sm" type="button" data-lead data-branch="${b.slug}">Записатися</button>
        </div>
      </article>`).join('')}
    </div>
    <p class="fine">Ціни вказані за даними сторінок філій. Актуальну вартість, склад пакета та умови оплати уточнить менеджер. У Василькові вартість практики включає бензин.</p>
  </div>
</section>
${stepsSection()}`;
  return layout({
    rel, nav, body,
    title: 'Ціни на курси водіння — всі філії автошколи Driving',
    description: 'Порівняйте ціни на теорію та практику в усіх 13 філіях автошколи Driving у Києві та Київській області. Механіка та автомат, поетапна оплата теорії.',
    canonical: `${SITE.domain}/tsiny/`,
    schema: [{ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Автошкола Driving', item: `${SITE.domain}/` }, { '@type': 'ListItem', position: 2, name: 'Ціни', item: `${SITE.domain}/tsiny/` }] }],
  });
}

/* ------------------------------------------------------------- contacts page */
function contactsPage() {
  const rel = '../';
  const nav = [['../#branches', 'Філії'], ['../#program', 'Програма'], ['../tsiny/', 'Ціни'], ['../#reviews', 'Відгуки'], ['../#faq', 'Питання'], ['./', 'Контакти']];
  const body = `
<section class="phero">
  <div class="wrap">
    <nav class="crumbs" aria-label="Хлібні крихти"><a href="${rel}">Головна</a><span aria-hidden="true">/</span><span aria-current="page">Контакти</span></nav>
    <h1 class="display display--md">Адреси та телефони філій${dot}</h1>
    <p class="hero__lead">Зателефонуйте у філію, до якої зручно добиратися, або залиште заявку — менеджер передзвонить сам.</p>
  </div>
</section>
<section class="section section--tight">
  <div class="wrap">
    ${GROUPS.map((g) => `<h2 class="h3 contacts__group">${g.label}</h2>
    <ul class="clist">${BRANCHES.filter((b) => b.group === g.id).map((b) => `<li class="citem reveal">
      <h3 class="citem__name"><a href="../${b.slug}/">${esc(b.label)}</a></h3>
      <p class="citem__addr">${icon('pin')}<span>${esc(b.address)}${b.address2 ? `<br>${esc(b.address2)}` : ''}${b.addressNote ? `<small>${esc(b.addressNote)}</small>` : ''}</span></p>
      <p class="citem__phones">${icon('phone')}<span>${b.phones.map((p) => `<a href="${tel(p)}">${fmtPhone(p)}</a>`).join('')}</span></p>
      <p class="citem__mail">${icon('mail')}<a href="mailto:${emailOf(b)}">${emailOf(b)}</a></p>
      <div class="citem__cta">
        <a class="link-arrow" href="${mapUrl(b.mapQuery)}" target="_blank" rel="noopener">${icon('route')} Маршрут</a>
        <button class="btn btn--primary btn--sm" type="button" data-lead data-branch="${b.slug}">Записатися</button>
      </div>
    </li>`).join('')}</ul>`).join('')}
    <p class="fine">Instagram: <a href="${SITE.instagram}" target="_blank" rel="noopener">${SITE.instagramHandle}</a></p>
  </div>
</section>`;
  return layout({
    rel, nav, body,
    title: 'Контакти автошколи Driving — адреси та телефони філій',
    description: 'Адреси, телефони та маршрути до всіх філій автошколи Driving у Києві (Позняки, Троєщина) та Київській області. Зателефонуйте або залиште заявку.',
    canonical: `${SITE.domain}/kontakty/`,
  });
}

/* ------------------------------------------------------------- privacy & 404 */
function privacyPage() {
  const rel = '../';
  const nav = [['../#branches', 'Філії'], ['../#program', 'Програма'], ['../tsiny/', 'Ціни'], ['../#faq', 'Питання'], ['../kontakty/', 'Контакти']];
  const body = `
<section class="phero phero--sm">
  <div class="wrap">
    <nav class="crumbs" aria-label="Хлібні крихти"><a href="${rel}">Головна</a><span aria-hidden="true">/</span><span aria-current="page">Політика конфіденційності</span></nav>
    <h1 class="display display--md">Політика конфіденційності${dot}</h1>
  </div>
</section>
<section class="section section--tight">
  <div class="wrap wrap--narrow prose">
    <p>Ця сторінка пояснює, які дані збирає сайт автошколи Driving і як ми їх використовуємо.</p>
    <h2>Які дані ми отримуємо</h2>
    <p>Коли ви залишаєте заявку, ми отримуємо ім’я, номер телефону, обрану філію та (за бажанням) тип коробки передач. Ці дані потрібні лише для того, щоб менеджер міг вам передзвонити й проконсультувати щодо навчання.</p>
    <h2>Як ми використовуємо дані</h2>
    <ul>
      <li>щоб зв’язатися з вами щодо запису на курс;</li>
      <li>щоб підібрати філію, групу та графік занять.</li>
    </ul>
    <p>Ми не продаємо й не передаємо ваші дані третім особам для реклами.</p>
    <h2>Файли cookie та аналітика</h2>
    <p>Сайт використовує Google Analytics, щоб розуміти, як відвідувачі користуються сторінками, і робити сайт зручнішим. Ви можете вимкнути cookie в налаштуваннях браузера.</p>
    <h2>Як зв’язатися з нами</h2>
    <p>Якщо хочете уточнити або видалити свої дані, напишіть на <a href="mailto:${SITE.defaultEmail}">${SITE.defaultEmail}</a> або зателефонуйте у свою філію — <a href="../kontakty/">контакти філій</a>.</p>
  </div>
</section>`;
  return layout({
    rel, nav, body,
    title: 'Політика конфіденційності — автошкола Driving',
    description: 'Як автошкола Driving обробляє дані, залишені у формі заявки на сайті.',
    canonical: `${SITE.domain}/polityka-konfidentsiinosti/`,
  });
}

function notFoundPage() {
  // 404 is served for any missing URL, so paths are resolved against a <base>
  // set from the site root (also works when hosted in a sub-folder, e.g. GitHub Pages).
  const rel = '';
  const nav = [['./#branches', 'Філії'], ['./#program', 'Програма'], ['tsiny/', 'Ціни'], ['./#faq', 'Питання'], ['kontakty/', 'Контакти']];
  const body = `
<section class="phero phero--404">
  <div class="wrap">
    <p class="e404">404</p>
    <h1 class="display display--md">Схоже, ви звернули не туди${dot}</h1>
    <p class="hero__lead">Такої сторінки немає. Оберіть філію або поверніться на головну.</p>
    <div class="btn-row"><a class="btn btn--primary btn--lg" href="./">На головну ${icon('arrow', 'btn__arrow')}</a><a class="btn btn--ghost-light btn--lg" href="kontakty/">Контакти філій</a></div>
  </div>
</section>`;
  return layout({ rel, nav, body, title: 'Сторінку не знайдено — автошкола Driving', description: 'Сторінку не знайдено.', canonical: `${SITE.domain}/404.html` })
    .replace('content="index, follow"', 'content="noindex"')
    .replace('<meta charset="utf-8">', `<meta charset="utf-8">
<script>(function(){var s=location.pathname.split('/')[1],b=document.createElement('base');b.href=/\\.github\\.io$/.test(location.hostname)&&s?'/'+s+'/':'/';document.head.appendChild(b);})();</script>`);
}

/* ------------------------------------------------------------- write files */
function write(rel, content) {
  const file = path.join(ROOT, rel);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, content);
}

write('index.html', homePage());
for (const b of BRANCHES) write(`${b.slug}/index.html`, branchPage(b));
write('tsiny/index.html', pricesPage());
write('kontakty/index.html', contactsPage());
write('polityka-konfidentsiinosti/index.html', privacyPage());
write('404.html', notFoundPage());

const urls = ['', ...BRANCHES.map((b) => `${b.slug}/`), 'tsiny/', 'kontakty/', 'polityka-konfidentsiinosti/'];
const today = new Date().toISOString().slice(0, 10);
write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url><loc>${SITE.domain}/${u}</loc><lastmod>${today}</lastmod><priority>${u === '' ? '1.0' : u.includes('polityka') ? '0.3' : '0.8'}</priority></url>`).join('\n')}
</urlset>
`);
write('robots.txt', `User-agent: *\nAllow: /\nDisallow: /send.php\n\nSitemap: ${SITE.domain}/sitemap.xml\n`);
write('site.webmanifest', JSON.stringify({
  name: 'Автошкола Driving', short_name: 'Driving', start_url: '/', display: 'browser', background_color: '#1b1b1b', theme_color: SITE.themeColor,
  icons: [{ src: '/assets/img/icon-192.png', sizes: '192x192', type: 'image/png' }, { src: '/assets/img/icon-512.png', sizes: '512x512', type: 'image/png' }],
}, null, 2));

// Branch → contacts map for the PHP lead handler.
const branchMap = Object.fromEntries(BRANCHES.map((b) => [b.slug, { label: b.label, email: emailOf(b), phone: b.phones[0] }]));
const php = fs.readFileSync(path.join(__dirname, 'send.template.php'), 'utf8').replace('/*BRANCHES_JSON*/', JSON.stringify(branchMap, null, 2).replace(/'/g, "\\'"));
write('send.php', php);

console.log(`Built ${urls.length + 1} pages · v${VERSION}`);
