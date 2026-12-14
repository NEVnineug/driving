// Single source of truth for the site's content.
// All facts (addresses, phones, prices, fleet, stats, FAQ, reviews) come from
// the original driving.net.ua. Wording was tidied up, facts were not changed.

export const SITE = {
  name: 'Driving',
  fullName: 'Автошкола Driving',
  domain: 'https://driving.net.ua',
  instagram: 'https://www.instagram.com/driving.school.ua',
  instagramHandle: '@driving.school.ua',
  defaultEmail: 'kravchukmax777@gmail.com',
  gaId: 'G-0M7XD35N5H',
  themeColor: '#fcc010',
};

// Network-wide figures shown on the original site.
export const STATS = [
  { value: 23, label: 'професійних інструкторів' },
  { value: 38476, label: 'учнів у 2025 році' },
  { value: 45, label: 'автомобілів в автопарку' },
  { value: 16, label: 'філій у Києві та області' },
];

export const PROGRAM = [
  { icon: 'book', title: '64 години теорії', text: 'Правила дорожнього руху та будова автомобіля — з викладачем у класі.' },
  { icon: 'wheel', title: '40 практичних уроків', text: 'Індивідуальні заняття з інструктором у зручний для вас час.' },
  { icon: 'spark', title: 'Лайфхаки та водійські «штучки»', text: 'Те, чого не пишуть у підручниках, але що знадобиться в місті щодня.' },
];

export const THEORY_SUBJECTS = [
  'Правила дорожнього руху',
  'Будова автомобіля',
  'Основи надання першої медичної допомоги',
  'Основи безпеки керування автомобілем',
  'Тренування на комп’ютері в режимі іспиту та навчання — програма така ж, як у сервісному центрі',
  'Відеоматеріали з ПДР, ОБДР, майстерності водіння та контраварійної підготовки',
];

export const WHY = {
  hook: 'Заморилися бути пішоходом? Їздити на метро? Чи чекати таксі?',
  lead: 'В автошколі Driving навчання — це більше, ніж просто освоєння навичок водіння.',
  points: [
    { title: 'Професійні інструктори', text: 'Допомагають стати впевненим водієм і дають якісні знання з безпеки на дорозі.' },
    { title: 'Гнучкий графік', text: 'Практика — у зручний для вас час, тож навчання легко поєднати з роботою чи навчанням.' },
    { title: 'Сучасні технології', text: 'Комп’ютерні тести як на іспиті, відеоматеріали та розбір екзаменаційних питань.' },
    { title: 'Повна підготовка до іспиту', text: 'Готуємо і до теоретичного, і до практичного етапів іспиту в сервісному центрі МВС.' },
  ],
  outro: 'Обирайте надійність та професіоналізм — обирайте Driving.',
};

export const STEPS = [
  { title: 'Залиште заявку', text: 'Ім’я та номер телефону — це займе менше хвилини.' },
  { title: 'Поговоріть з менеджером', text: 'Він передзвонить, допоможе обрати групу, філію та тип коробки передач.' },
  { title: 'Починайте навчання', text: 'Теорія в класі, практика з інструктором — і ви за кермом власного авто.' },
];

export const TRANSMISSIONS = {
  manual: {
    title: 'Механіка (МКПП)',
    text: 'Опануєте перемикання передач і роботу зі зчепленням. Підійде, якщо плануєте їздити на авто з механічною коробкою.',
  },
  auto: {
    title: 'Автомат (АКПП)',
    text: 'Можна зосередитися на дорожній обстановці та маневруванні без ручного перемикання передач.',
  },
};

export const REVIEWS = [
  {
    name: 'Олександр',
    date: '15 грудня 2022',
    text: 'Driving — це не лише автошкола, але і команда відданих фахівців, що готові допомогти вам стати впевненим водієм. Їхні сучасні методи навчання та симулятори роблять процес цікавим та ефективним. Інструктори завжди готові допомогти подолати будь-які труднощі. Я дуже задоволений результатом!',
  },
  {
    name: 'Вікторія',
    date: '8 вересня 2022',
    text: 'Навчання в автошколі Driving — це був неймовірний досвід. Інструктори виявилися не тільки професіоналами своєї справи, але і теплими та терплячими наставниками. Гнучкий графік дозволив мені поєднувати навчання з роботою. Я відчула підтримку на кожному етапі й упевнено стала водієм. Рекомендую!',
  },
  {
    name: 'Ігор',
    date: '11 червня 2022',
    text: 'Навчання в автошколі Driving стало для мене не лише курсом водіння, а справжньою подорожжю до майстерності. Інструктори — відмінні наставники, завжди готові відповісти на питання та допомогти у важливий момент. Дякую команді Driving за терпіння, підтримку та якісну підготовку. Тепер я впевнено керую автомобілем і готовий до нових викликів на дорозі.',
  },
];

export const FAQ = [
  {
    q: 'Чи потрібно платити всю суму відразу?',
    a: '<p>Ні. За бажанням курс теорії можна оплачувати поетапно: першу частину — під час запису, другу — не пізніше ніж за місяць до закінчення занять. Мінімальна сума внеску — 1 000 грн.</p>',
  },
  {
    q: 'Які документи потрібні, щоб записатися?',
    a: '<p>Паспорт та дві ксерокопії паспорта (1-й, 2-й розвороти та сторінка з пропискою), а також кошти для оплати теорії.</p><p>Якщо у вас ID-картка — її копія та витяг про місце проживання з «Дії».</p>',
  },
  {
    q: 'Мені ще немає 18 років. Чи можу я вчитися?',
    a: '<p>Так, якщо через 3 місяці вам виповниться 18. Щойно вам виповниться 18 років, ви зможете скласти іспит у сервісному центрі МВС та отримати посвідчення водія.</p>',
  },
  {
    q: 'Скільки обов’язкових занять з водіння потрібно пройти?',
    a: '<p>За навчальними планами — не менше 20 занять. Інструктор виступає вашим порадником: рекомендує ще позайматися або з чистою совістю випускає на дорогу. Вартість занять не залежить від їх кількості.</p><p>Якщо ви вже впевнено керуєте автомобілем, рекомендація одна — навчитися їздити правильно, щоб знати всі нюанси іспиту.</p>',
  },
  {
    q: 'Чи можна поміняти інструктора, якщо він мені не підійшов?',
    a: '<p>Не просто можна — потрібно! Кожен наш інструктор гідний найвищої оцінки, але існує ще й психологічна сумісність. Душевний дискомфорт у такій тонкій справі, як навчання водінню, неприпустимий: інструктор має стати вашим однодумцем, адже мета у вас спільна — щоб після школи ви почувалися за кермом упевнено.</p>',
  },
  {
    q: 'Що входить у навчання?',
    a: '<p>Теоретичний курс — заняття з викладачем: ПДР, будова автомобіля, основи надання першої медичної допомоги, основи безпеки керування. А також тренування на комп’ютері з такою ж програмою, як на іспиті (режими іспиту та навчання), і відеоматеріали з ПДР, ОБДР, майстерності водіння та контраварійної підготовки.</p><p>Практичне навчання — індивідуальні заняття з інструктором у зручний для вас час.</p>',
  },
];

// Poznyaki has its own, more recent answers on the original site.
const FAQ_POZNYAKI = {
  0: '<p>Так, у нас передбачена поетапна оплата. Першим внеском оплачується повна вартість теоретичного курсу.</p><p>Практичні заняття можна оплачувати зручним для вас способом:</p><ul><li>усю суму одразу;</li><li>кількома платежами;</li><li>кожне заняття окремо після його проведення.</li></ul>',
  1: '<p><strong>Якщо паспорт старого зразка:</strong></p><ul><li>1-а, 2-а та 11-а сторінки паспорта;</li><li>ідентифікаційний код;</li><li>медична довідка (форма 083/о).</li></ul><p><strong>Якщо ID-картка:</strong></p><ul><li>обидві сторони картки;</li><li>витяг про місце проживання;</li><li>медична довідка (форма 083/о).</li></ul>',
  2: '<p>Рекомендуємо записуватися на навчання за 2 місяці до досягнення 18 років. Скласти теоретичний іспит у сервісному центрі МВС можна лише після досягнення повноліття.</p>',
  3: '<p>Згідно з типовою навчальною програмою, для категорії B передбачено не менше 40 годин практичних занять з інструктором.</p><p>Це мінімум за програмою — фактична потреба може бути більшою, залежно від ваших навичок і темпу навчання. Інструктор порекомендує додаткові заняття, якщо вважатиме це потрібним для вашої безпеки та успішного іспиту.</p>',
  5: '<p>Навчання складається з теоретичної та практичної частин.</p><p><strong>Теоретичний курс:</strong></p><ul><li>правила дорожнього руху;</li><li>основи безпеки дорожнього руху;</li><li>надання першої домедичної допомоги;</li><li>підготовка до теоретичного іспиту;</li><li>навчальні відеоматеріали та розбір екзаменаційних питань.</li></ul><p><strong>Практичне навчання</strong> — індивідуальні заняття з інструктором у зручний для вас час, під час яких ви відпрацьовуєте всі навички для впевненої та безпечної їзди.</p>',
};

export function faqFor(slug) {
  if (slug !== 'poznyaki') return FAQ;
  return FAQ.map((item, i) => (FAQ_POZNYAKI[i] ? { ...item, a: FAQ_POZNYAKI[i] } : item));
}

const D_THEORY = 'Професійна теоретична база: 20 тем з чинних ПДР та основ будови автомобіля.';
const D_PRACTICE = 'З надійним професійним інструктором, який навчить усього необхідного за кермом.';
const D_EXTRA = 'З тим самим чітким інструктором ;-)';
const D_FULL = 'Повний курс — від першого уроку ПДР і першого сідання за кермо до дверей сервісного центру МВС.';

const M = 'manual';
const A = 'auto';

// Car models with their photos (all photos come from the original site).
export const CARS = {
  'hyundai-getz': 'Hyundai Getz',
  'volkswagen-beetle': 'Volkswagen Beetle',
  'suzuki-sx4': 'Suzuki SX4',
  'honda-civic': 'Honda Civic',
  'skoda-fabia': 'Skoda Fabia',
  'daewoo-lanos': 'Daewoo Lanos',
  'renault-symbol': 'Renault Symbol',
  'volkswagen-golf': 'Volkswagen Golf',
  'skoda-octavia': 'Skoda Octavia',
  'toyota-camry': 'Toyota Camry',
  'mitsubishi-lancer': 'Mitsubishi Lancer',
  'kia-soul': 'Kia Soul',
  'kia-rio': 'Kia Rio',
  'suzuki-swift': 'Suzuki Swift',
  'toyota-corolla': 'Toyota Corolla',
  'volkswagen-polo': 'Volkswagen Polo',
  'hyundai-accent': 'Hyundai Accent',
  'renault-megane': 'Renault Megane',
  'volkswagen-passat': 'Volkswagen Passat',
  'chevrolet-lacetti': 'Chevrolet Lacetti',
  'chevrolet-aveo': 'Chevrolet Aveo',
};

// Image widths available per photo (see assets/img).
export const IMG_WIDTHS = {
  'class-boryspil': [480, 960, 1600], 'class-baryshivka': [480, 960], 'class-berezan': [480, 960, 1600],
  'class-brovary': [480, 960, 1600], 'practice-cones': [480, 960], 'class-poznyaki': [480, 960],
  'class-troyeshchyna': [480], 'class-pereyasliv': [480, 960], 'class-yahotyn': [480, 960],
  'class-ivankiv': [480, 960], 'instructor-pereyasliv': [480, 960], 'instructor-pereyasliv-2': [480, 960],
  'car-volkswagen': [480, 960], 'speedometer': [480, 960, 1600], 'steering-wheel': [480, 960, 1600],
  'driver-wheel': [480], 'driver-lesson': [480, 960, 1600], 'dashboard': [480, 960, 1600],
  'hyundai-getz': [480, 960], 'volkswagen-beetle': [480, 960, 1600], 'suzuki-sx4': [480, 960],
  'honda-civic': [480], 'skoda-fabia': [480], 'daewoo-lanos': [480], 'renault-symbol': [480, 960],
  'volkswagen-golf': [480, 960, 1600], 'skoda-octavia': [480, 960, 1600], 'toyota-camry': [480, 960],
  'mitsubishi-lancer': [480, 960, 1600], 'kia-soul': [480, 960], 'kia-rio': [480, 960, 1600],
  'suzuki-swift': [480, 960], 'toyota-corolla': [480, 960], 'volkswagen-polo': [480, 960, 1600],
  'hyundai-accent': [480, 960], 'renault-megane': [480], 'volkswagen-passat': [480, 960],
  'chevrolet-lacetti': [480, 960, 1600], 'chevrolet-aveo': [480],
};

export const IMG_SIZES = {
  'class-boryspil': [1920, 3413], 'class-baryshivka': [960, 1280], 'class-berezan': [1920, 1080],
  'class-brovary': [1920, 3413], 'practice-cones': [1260, 1108], 'class-poznyaki': [1280, 960],
  'class-troyeshchyna': [720, 1280], 'class-pereyasliv': [1280, 852], 'class-yahotyn': [1280, 960],
  'class-ivankiv': [960, 1280], 'instructor-pereyasliv': [1280, 852], 'instructor-pereyasliv-2': [960, 1280],
  'driver-lesson': [1920, 1280], 'steering-wheel': [1920, 1280], 'car-volkswagen': [1260, 1108],
};

export const BRANCHES = [
  {
    slug: 'poznyaki', group: 'kyiv', city: 'Київ', name: 'Позняки', label: 'Київ — Позняки', loc: 'на Позняках', locLong: 'на Позняках у Києві',
    address: 'вул. Мішуги, 10, каб. 213', addressNote: 'Дарницький район, ТЦ «Паралель», вхід збоку', mapQuery: 'Київ, вул. Мішуги, 10',
    phones: ['+380994088088', '+380934088088', '+380984088088'],
    photo: 'class-poznyaki',
    heroPromo: 'Акція: теорія (офлайн) + 40 годин практики — 39 999 ₴ замість 43 000 ₴',
    prices: [
      { title: 'Теорія (онлайн)', price: '3 999 ₴', old: '5 900 ₴', note: D_THEORY },
      { title: 'Практичний курс', meta: '40 годин', price: '42 000 ₴', note: D_PRACTICE },
      { title: 'Теорія (офлайн) + практика', meta: '40 годин', price: '39 999 ₴', old: '43 000 ₴', badge: 'Акція', featured: true, note: 'Повний курс — від першого сідання за кермо до дверей сервісного центру МВС для отримання посвідчення водія.' },
    ],
    cars: [['volkswagen-polo', A], ['hyundai-accent', M], ['suzuki-sx4', A], ['renault-megane', M], ['honda-civic', A], ['volkswagen-beetle', M]],
    title: 'Автошкола Driving на Позняках — курси водіння в Києві',
  },
  {
    slug: 'troyeshchyna', group: 'kyiv', city: 'Київ', name: 'Троєщина', label: 'Київ — Троєщина', loc: 'на Троєщині', locLong: 'на Троєщині у Києві',
    address: 'вул. Сержа Лифаря, 13', addressNote: 'Деснянський район', mapQuery: 'Київ, вул. Сержа Лифаря, 13',
    phones: ['+380684408800'],
    photo: 'class-troyeshchyna',
    heroPromo: 'Теорія — безкоштовно при записі на практичні заняття',
    prices: [
      { title: 'Теорія', price: 'Безкоштовно', badge: 'При записі на практику', featured: true, note: 'Отримайте повний курс теоретичної підготовки безкоштовно при записі на практичні заняття.' },
      { title: 'Тільки теорія', price: '6 000 ₴', note: D_THEORY },
      { title: 'Практика', price: '40 000 ₴', note: D_PRACTICE },
      { title: 'Додаткові уроки водіння', price: '1 000 ₴', unit: '/ год', note: D_EXTRA, extra: true },
    ],
    cars: [['mitsubishi-lancer', M], ['kia-soul', A], ['skoda-fabia', M], ['kia-rio', A]],
    title: 'Автошкола Driving на Троєщині — курси водіння в Києві',
  },
  {
    slug: 'brovary', group: 'oblast', city: 'Бровари', name: 'Бровари', label: 'Бровари', loc: 'у Броварах',
    address: 'вул. Незалежності, 14', address2: 'вул. В’ячеслава Чорновола, 2, ТЦ «Бутік»', mapQuery: 'Бровари, вул. Незалежності, 14',
    phones: ['+380988760168', '+380958488205'],
    photo: 'class-brovary',
    highlight: 'Перше практичне заняття — безкоштовно!',
    prices: [
      { title: 'Теорія', price: '5 000 ₴', note: 'Включає 64 години теорії ПДР та будови автомобіля.' },
      { title: 'Практика', price: '32 000 ₴', badge: 'Перше заняття безкоштовно', featured: true, note: D_PRACTICE },
      { title: 'Додаткові уроки водіння', price: '1 000 ₴', unit: '/ год', note: D_EXTRA, extra: true },
    ],
    cars: [['mitsubishi-lancer', M], ['kia-soul', A], ['skoda-fabia', M], ['kia-rio', A]],
    title: 'Автошкола Driving у Броварах — курси водіння',
  },
  {
    slug: 'bucha', group: 'oblast', city: 'Буча', name: 'Буча', label: 'Буча', loc: 'у Бучі',
    address: 'вул. Нове шосе, 8а', mapQuery: 'Буча, вул. Нове шосе, 8а',
    phones: ['+380967110077'],
    photo: 'practice-cones',
    prices: [
      { title: 'Теорія', price: '4 000 ₴', note: D_THEORY },
      { title: 'Практика', meta: '40 годин', price: '36 000 ₴', featured: true, note: D_PRACTICE },
      { title: 'Додаткові уроки водіння', price: '1 000 ₴', unit: '/ год', note: D_EXTRA, extra: true },
    ],
    cars: [['suzuki-swift', M]],
    title: 'Автошкола Driving у Бучі — курси водіння, вул. Нове шосе 8а',
  },
  {
    slug: 'boryspil', group: 'oblast', city: 'Бориспіль', name: 'Бориспіль', label: 'Бориспіль', loc: 'у Борисполі',
    address: 'вул. Київський шлях, 86А', mapQuery: 'Бориспіль, вул. Київський шлях, 86А',
    phones: ['+380980555855'],
    photo: 'class-boryspil',
    prices: [
      { title: 'Теорія', price: '5 000 ₴', note: D_THEORY },
      { title: 'Практика', price: '30 000 ₴', featured: true, note: D_PRACTICE },
      { title: 'Додаткові уроки водіння', price: '900 ₴', unit: '/ год', note: D_EXTRA, extra: true },
    ],
    cars: [['hyundai-getz', M], ['volkswagen-beetle', M], ['suzuki-sx4', A], ['honda-civic', A]],
    title: 'Автошкола Driving у Борисполі — курси водіння, вул. Київський шлях 86А',
  },
  {
    slug: 'vasylkiv', group: 'oblast', city: 'Васильків', name: 'Васильків', label: 'Васильків', loc: 'у Василькові',
    address: 'вул. Володимирська, 22а', address2: 'вул. Володимирська, 1', mapQuery: 'Васильків, вул. Володимирська, 22а',
    phones: ['+380675023498', '+380442094937'], email: 'drivasilkov@ukr.net',
    photo: 'class-berezan',
    highlight: 'Бензин входить у вартість заняття — жодних прихованих витрат.',
    prices: [
      { title: 'Теорія', price: '5 000 ₴', note: D_THEORY },
      { title: 'Практика (механіка)', price: '1 000 ₴', unit: '/ год*', featured: true, note: D_PRACTICE },
      { title: 'Практика (автомат)', price: '1 100 ₴', unit: '/ год*', note: D_PRACTICE },
      { title: 'Додаткові уроки (МКПП)', price: '900 ₴', unit: '/ год*', note: D_EXTRA, extra: true },
      { title: 'Додаткові уроки (АКПП)', price: '950 ₴', unit: '/ год*', note: D_EXTRA, extra: true },
    ],
    priceFootnote: '* Бензин входить до вартості заняття. Гарантуємо, що це повна вартість без прихованих витрат.',
    cars: [['hyundai-getz', A], ['toyota-corolla', M], ['skoda-fabia', M], ['volkswagen-polo', M]],
    title: 'Автошкола Driving у Василькові — курси водіння, вул. Володимирська 22а',
  },
  {
    slug: 'obukhiv', group: 'oblast', city: 'Обухів', name: 'Обухів', label: 'Обухів', loc: 'в Обухові',
    address: 'вул. Миру, 2а', mapQuery: 'Обухів, вул. Миру, 2а',
    phones: ['+380964388558'],
    photo: 'practice-cones',
    prices: [
      { title: 'Теорія', price: '5 000 ₴', note: D_THEORY },
      { title: 'Практика', price: '12 000 ₴', from: true, note: D_PRACTICE },
      { title: 'Теорія + практика', price: '17 000 ₴', from: true, featured: true, badge: 'Повний курс', note: D_FULL },
    ],
    cars: [['volkswagen-passat', M], ['hyundai-accent', A], ['skoda-fabia', M], ['mitsubishi-lancer', A]],
    title: 'Автошкола Driving в Обухові — курси водіння, вул. Миру 2а',
  },
  {
    slug: 'bila-tserkva', group: 'oblast', city: 'Біла Церква', name: 'Біла Церква', label: 'Біла Церква', loc: 'у Білій Церкві',
    address: 'вул. Ярослава Мудрого, 2', mapQuery: 'Біла Церква, вул. Ярослава Мудрого, 2',
    phones: ['+380968016000', '+380958008848'],
    photo: 'class-brovary',
    prices: [
      { title: 'Теорія', price: '5 000 ₴', note: D_THEORY },
      { title: 'Практика', meta: '20 годин', price: '12 000 ₴', note: D_PRACTICE },
      { title: 'Теорія + практика', price: '15 000 ₴', featured: true, badge: 'Повний курс', note: D_FULL },
    ],
    cars: [['chevrolet-lacetti', M], ['chevrolet-aveo', M], ['skoda-octavia', M], ['skoda-fabia', M]],
    title: 'Автошкола Driving у Білій Церкві — курси водіння',
  },
  {
    slug: 'baryshivka', group: 'oblast', city: 'Баришівка', name: 'Баришівка', label: 'Баришівка', loc: 'у Баришівці',
    address: 'вул. Жовтнева, 53', mapQuery: 'Баришівка, вул. Жовтнева, 53',
    phones: ['+380980095002'],
    photo: 'class-baryshivka',
    prices: [
      { title: 'Теорія', price: '6 000 ₴', note: D_THEORY },
      { title: 'Практика на механіці', meta: '40 годин', price: '20 000 ₴', featured: true, note: D_PRACTICE },
      { title: 'Практика на автоматі', meta: '40 годин', price: '23 000 ₴', note: D_PRACTICE },
      { title: 'Додаткові уроки водіння', price: '600 ₴', unit: '/ год', note: D_EXTRA, extra: true },
    ],
    cars: [['skoda-fabia', M], ['daewoo-lanos', M], ['renault-symbol', A], ['volkswagen-golf', A]],
    title: 'Автошкола Driving у Баришівці — курси водіння, вул. Жовтнева 53',
  },
  {
    slug: 'berezan', group: 'oblast', city: 'Березань', name: 'Березань', label: 'Березань', loc: 'у Березані',
    address: 'вул. Шевченків шлях, 127, каб. 15', mapQuery: 'Березань, вул. Шевченків шлях, 127',
    phones: ['+380667430266', '+380980095002'],
    photo: 'class-berezan',
    prices: [
      { title: 'Теорія', price: '5 000 ₴', note: D_THEORY },
      { title: 'Курс «Стандарт»', meta: '2–3 місяці', price: '30 000 ₴', featured: true, note: D_PRACTICE },
      { title: 'Курс «Інтенсив»', meta: '35 днів', price: '33 000 ₴', note: D_PRACTICE },
      { title: 'Разове практичне заняття', meta: '60 хв', price: '1 100 ₴', unit: '/ год', note: D_EXTRA, extra: true },
      { title: 'Курс «Паркування без страху»', price: '5 000 ₴', unit: '/ год', note: D_EXTRA, extra: true },
      { title: 'Курс вдосконалення навичок', meta: 'для власників посвідчення водія', price: '10 000 ₴', unit: '/ год', note: D_EXTRA, extra: true },
    ],
    cars: [['skoda-fabia', M], ['skoda-octavia', M], ['toyota-camry', A], ['volkswagen-golf', A]],
    title: 'Автошкола Driving у Березані — курси водіння',
  },
  {
    slug: 'pereyasliv', group: 'oblast', city: 'Переяслав', name: 'Переяслав', label: 'Переяслав', loc: 'у Переяславі',
    address: 'вул. Новокиївське шосе, 46А', addressNote: 'мікрорайон Підварки, поруч із ТСЦ', mapQuery: 'Переяслав, Новокиївське шосе, 46А',
    phones: ['+380682590371', '+380661170307'],
    photo: 'class-pereyasliv', heroPhoto: 'instructor-pereyasliv', whyPhoto: 'instructor-pereyasliv-2',
    prices: [
      { title: 'Теорія', price: '4 000 ₴', note: D_THEORY },
      { title: 'Практика', price: '23 000 ₴', featured: true, note: D_PRACTICE },
      { title: 'Додаткові уроки водіння', price: '1 000 ₴', unit: '/ год', note: D_EXTRA, extra: true },
    ],
    cars: [['volkswagen-passat', M], ['hyundai-accent', A], ['skoda-fabia', M], ['mitsubishi-lancer', M, 'Mitsubishi Lancer X']],
    title: 'Автошкола Driving у Переяславі — курси водіння',
  },
  {
    slug: 'yahotyn', group: 'oblast', city: 'Яготин', name: 'Яготин', label: 'Яготин', loc: 'в Яготині',
    address: 'вул. Незалежності, 56', mapQuery: 'Яготин, вул. Незалежності, 56',
    phones: ['+380980760477'],
    photo: 'class-yahotyn',
    prices: [
      { title: 'Теорія', price: '6 000 ₴', note: D_THEORY },
      { title: 'Практика на механіці', meta: '40 годин', price: '20 000 ₴', featured: true, note: D_PRACTICE },
      { title: 'Практика на автоматі', meta: '40 годин', price: '23 000 ₴', note: D_PRACTICE },
      { title: 'Додаткові уроки водіння', price: '600 ₴', unit: '/ год', note: D_EXTRA, extra: true },
    ],
    cars: [['daewoo-lanos', M], ['volkswagen-polo', A], ['renault-symbol', M], ['kia-rio', A]],
    title: 'Автошкола Driving в Яготині — курси водіння, вул. Незалежності 56',
  },
  {
    slug: 'ivankiv', group: 'oblast', city: 'Іванків', name: 'Іванків', label: 'Іванків', loc: 'в Іванкові',
    address: 'вул. Ярова, 6', addressNote: 'приміщення ЗОШ I–III ст.', mapQuery: 'Іванків, вул. Ярова, 6',
    phones: ['+380974775477'],
    photo: 'class-ivankiv',
    prices: [
      { title: 'Теорія', price: '3 000 ₴', note: D_THEORY },
      { title: 'Практика', price: '12 000 ₴', from: true, note: D_PRACTICE },
      { title: 'Теорія + практика', price: '15 000 ₴', from: true, featured: true, badge: 'Повний курс', note: D_FULL },
    ],
    cars: [['toyota-corolla', A], ['skoda-fabia', M], ['volkswagen-polo', A], ['volkswagen-golf', M]],
    title: 'Автошкола Driving в Іванкові — курси водіння',
  },
];

export const GROUPS = [
  { id: 'kyiv', label: 'Київ' },
  { id: 'oblast', label: 'Київська область' },
];
