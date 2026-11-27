'use strict';

const english = {
  skip: 'Skip to content', nav: 'Navigation', story: 'Story', menu: 'Menu', gallery: 'Gallery',
  events: 'Events', book: 'Reservations', heroK: 'Contemporary seasonal cooking',
  heroCopy: 'Familiar flavors in new forms. Dinner in step with the seasons.',
  explore: 'Explore the menu', bookDemo: 'Reservation demo', concept: 'Fictional restaurant concept',
  storyK: 'Our approach', storyH: 'From market to plate.',
  storyP: 'AUREL imagines a small dining room where the season sets the menu. We roast celeriac until caramelized, build acidity through fermentation and save a hint of smoke for the final bite.',
  chefP: 'Fictional chef Luka Vasić builds the menu around the flavors and techniques he grew up with by the Danube.',
  chefAlt: 'A chef plates a dish', menuK: 'At the table', menuH: 'Seasonal menu',
  menuP: 'Sample menu with prices in RSD. Open a dish to see its allergens.',
  tastingK: 'Tasting and wine', tastingH: 'Six courses',
  tastingP: 'From the bright acidity of beetroot to a warm plum dessert. Explore the suggested wine pairing alongside the tasting menu.',
  tastingLink: 'Tasting menu and wine list', wineAlt: 'A glass of wine by candlelight',
  galleryK: 'The room and the table', galleryH: 'Gallery', interiorAlt: 'Dining room in warm light',
  starterAlt: 'A plated beetroot starter', interiorLabel: 'Dining room', starterLabel: 'From the kitchen', wineLabel: 'Wine',
  eventsK: 'Private events', eventsH: 'Dinner for your favorite people.',
  eventsP: 'An imagined private room for 8–16 guests, with a seasonal tasting menu and selected wines. Designed for family celebrations and team dinners.',
  eventLink: 'About the concept', eventsAlt: 'Private dining room with candles',
  reserveK: 'Interactive demonstration', reserveH: 'Reserve a table.',
  demoNote: 'This is a demo. No booking is created, and no data is sent or stored.',
  hours: 'Sample service: Tuesday to Saturday, 18:00–22:00. Up to 6 guests per table.',
  date: 'Date', time: 'Time', party: 'Party size', check: 'Check demo reservation',
  footerP: 'AUREL is a fictional restaurant and a portfolio project by MODURO Digital Studio.',
  contact: 'Demo contact', contactP: 'Display-only email: rezervacije@aurel.example. It does not receive messages. The restaurant has no physical location.',
  photo: 'Imagery generated for this concept', close: 'Close', prev: 'Previous', next: 'Next'
};

const menus = {
  starters: { label: ['Predjela', 'Starters'], dishes: [
    [['Pečena cvekla', 'Roasted beetroot'], ['Kupina, kozji sir, raž', 'Blackberry, goat cheese, rye'], 1250, ['Mleko, gluten', 'Milk, gluten']],
    [['Tartar od pastrmke', 'Trout tartare'], ['Zelena jabuka, mirođija, tostirani lešnik', 'Green apple, dill, toasted hazelnut'], 1780, ['Riba, lešnik', 'Fish, hazelnut']],
    [['Krem od pečuraka', 'Roasted mushroom velouté'], ['Vrganj, timijan, tost od kiselog testa', 'Porcini, thyme, sourdough toast'], 1380, ['Mleko, gluten', 'Milk, gluten']]
  ]},
  mains: { label: ['Glavna jela', 'Main courses'], dishes: [
    [['Smuđ sa roštilja', 'Grilled pike-perch'], ['Praziluk, puter od limuna, kapari', 'Leek, lemon butter, capers'], 2900, ['Riba, mleko', 'Fish, milk']],
    [['Pačje grudi', 'Duck breast'], ['Dimljena šljiva, pire od celera, sos od vina', 'Smoked plum, celeriac purée, wine jus'], 3150, ['Celer, mleko, sulfiti', 'Celery, milk, sulfites']],
    [['Pečeni celer', 'Roasted celeriac'], ['Lešnik, miso, jabukovo sirće', 'Hazelnut, miso, cider vinegar'], 2320, ['Celer, lešnik, soja', 'Celery, hazelnut, soy']]
  ]},
  desserts: { label: ['Deserti', 'Desserts'], dishes: [
    [['Topla šljiva', 'Warm plum'], ['Heljda, sladoled od vanile', 'Buckwheat, vanilla ice cream'], 980, ['Mleko, jaja', 'Milk, eggs']],
    [['Tamna čokolada', 'Dark chocolate'], ['Maslinovo ulje, višnja, tostirani badem', 'Olive oil, sour cherry, toasted almond'], 1100, ['Mleko, jaja, badem', 'Milk, eggs, almond']]
  ]},
  tasting: { label: ['Degustacija', 'Tasting'], dishes: [
    [['Šest sezonskih sledova', 'Six seasonal courses'], ['Degustacioni meni po osobi', 'Tasting menu per person'], 6900, ['Gluten, mleko, riba, lešnik, celer, sulfiti, jaja', 'Gluten, milk, fish, hazelnut, celery, sulfites, eggs']],
    [['Uparivanje vina', 'Wine pairing'], ['Četiri čaše od 75 ml po osobi', 'Four 75 ml pours per person'], 3200, ['Sulfiti', 'Sulfites']]
  ]},
  wine: { label: ['Vinska karta', 'Wine list'], dishes: [
    [['Grašac', 'Grašac'], ['Fruška gora · belo · 125 ml', 'Fruška Gora · white · 125 ml'], 780, ['Sulfiti', 'Sulfites']],
    [['Tamjanika', 'Tamjanika'], ['Župa · belo · 125 ml', 'Župa · white · 125 ml'], 920, ['Sulfiti', 'Sulfites']],
    [['Prokupac', 'Prokupac'], ['Župa · crveno · 125 ml', 'Župa · red · 125 ml'], 1050, ['Sulfiti', 'Sulfites']]
  ]}
};

const courses = [
  ['Pečena cvekla sa kupinom', 'Roasted beetroot with blackberry'],
  ['Tartar od pastrmke', 'Trout tartare'],
  ['Krem od vrganja', 'Porcini velouté'],
  ['Smuđ i praziluk', 'Pike-perch and leek'],
  ['Patka i dimljena šljiva', 'Duck and smoked plum'],
  ['Topla šljiva sa vanilom', 'Warm plum with vanilla']
];
const $ = (selector) => document.querySelector(selector);
const staticText = [...document.querySelectorAll('[data-t], [data-alt]')].map((node) => ({
  node, key: node.dataset.t || node.dataset.alt, attribute: node.dataset.alt ? 'alt' : null,
  original: node.dataset.alt ? node.alt : node.textContent
}));
const filters = $('#filters');
const dishes = $('#dishes');
let lang = 0;
let selected = 'starters';
let status = null;

function element(tag, text, className) {
  const node = document.createElement(tag);
  if (text) node.textContent = text;
  if (className) node.className = className;
  return node;
}

function renderMenu(openRows = []) {
  for (const button of filters.children) {
    button.textContent = menus[button.dataset.category].label[lang];
    button.setAttribute('aria-pressed', String(button.dataset.category === selected));
  }
  const format = new Intl.NumberFormat(lang ? 'en-GB' : 'sr-Latn-RS');
  dishes.replaceChildren(...menus[selected].dishes.map(([name, desc, price, allergens], index) => {
    const detail = element('details');
    detail.open = openRows.includes(index);
    const summary = element('summary');
    const heading = element('span', name[lang], 'dish-name');
    heading.append(element('span', desc[lang], 'dish-desc'));
    const mark = element('span', '+', 'detail-mark');
    mark.setAttribute('aria-hidden', 'true');
    summary.append(heading, element('span', format.format(price) + ' RSD', 'price'), mark);
    detail.append(summary);
    if (selected === 'tasting' && index === 0) {
      const list = element('ol', '', 'tasting-courses');
      list.append(...courses.map((course) => element('li', course[lang])));
      detail.append(list);
    }
    if (selected === 'tasting' && index === 1) {
      const pairing = lang
        ? 'Grašac with trout, Tamjanika with porcini, rosé with pike-perch and Prokupac with duck.'
        : 'Grašac uz pastrmku, tamjanika uz vrganje, roze uz smuđa i prokupac uz patku.';
      detail.append(element('p', pairing, 'pairing'));
    }
    detail.append(element('p', (lang ? 'Allergens: ' : 'Alergeni: ') + allergens[lang], 'allergens'));
    return detail;
  }));
}

Object.keys(menus).forEach((key) => {
  const button = element('button');
  button.type = 'button';
  button.dataset.category = key;
  button.setAttribute('aria-controls', 'dishes');
  button.onclick = () => {
    if (selected === key) return;
    selected = key;
    renderMenu();
  };
  filters.append(button);
});
$('#tasting-link').addEventListener('click', (event) => {
  event.preventDefault();
  selected = 'tasting';
  renderMenu([0]);
  filters.scrollIntoView({ block: 'center' });
  filters.querySelector('[data-category="tasting"]').focus({ preventScroll: true });
});

const nav = $('#nav');
$('.header').classList.add('ready');
const navToggle = $('.nav-toggle');
function closeNav() {
  nav.classList.remove('open');
  navToggle.setAttribute('aria-expanded', 'false');
}
navToggle.onclick = () => navToggle.setAttribute('aria-expanded', String(nav.classList.toggle('open')));
nav.addEventListener('click', (event) => {
  if (event.target.closest('a')) closeNav();
});
$('.header').addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && nav.classList.contains('open')) {
    closeNav();
    navToggle.focus();
  }
});

const lightbox = $('#lightbox');
const photos = [...document.querySelectorAll('[data-image]')];
let photoIndex = 0;
let photoTrigger;
function showPhoto(index) {
  photoIndex = (index + photos.length) % photos.length;
  const thumb = photos[photoIndex].querySelector('img');
  const photo = $('#large-photo');
  photo.src = thumb.getAttribute('src');
  photo.alt = thumb.alt;
  $('#photo-caption').textContent = photos[photoIndex].querySelector('span').textContent;
}
photos.forEach((button, index) => {
  button.onclick = () => {
    photoTrigger = button;
    showPhoto(index);
    lightbox.showModal();
  };
});
$('.close').onclick = () => lightbox.close();
$('#prev').onclick = () => showPhoto(photoIndex - 1);
$('#next').onclick = () => showPhoto(photoIndex + 1);
lightbox.addEventListener('keydown', (event) => {
  if (event.key === 'ArrowLeft') showPhoto(photoIndex - 1);
  if (event.key === 'ArrowRight') showPhoto(photoIndex + 1);
});
lightbox.addEventListener('click', (event) => {
  if (event.target === lightbox) lightbox.close();
});
lightbox.addEventListener('close', () => photoTrigger?.focus());

const date = $('#date');
const time = $('#time');
const party = $('#party');
const slotHour = [18, 19, 20, 21, 22];
const slots = slotHour.flatMap((hour) => hour === 22 ? ['22:00'] : [hour + ':00', hour + ':30']);
const partySizes = ['1', '2', '3', '4', '5', '6'];
const messages = {
  date: ['Izaberite važeći datum od danas nadalje.', 'Choose a valid date from today onward.'],
  closed: ['Izaberite datum od utorka do subote.', 'Choose a date from Tuesday to Saturday.'],
  time: ['Izaberite budući termin od 18:00 do 22:00.', 'Choose a future time between 18:00 and 22:00.'],
  party: ['Izaberite od 1 do 6 gostiju.', 'Choose a party size between 1 and 6.']
};
function localDate(now) {
  return [now.getFullYear(), String(now.getMonth() + 1).padStart(2, '0'), String(now.getDate()).padStart(2, '0')].join('-');
}
function populate(select, values) {
  const previous = select.value;
  select.replaceChildren(new Option(lang ? 'Select' : 'Izaberite', ''), ...values.map((value) => new Option(value, value)));
  select.value = values.includes(previous) ? previous : '';
}
function renderStatus() {
  const node = $('#booking-status');
  if (!status) {
    node.textContent = '';
    return;
  }
  if (status.error) {
    node.textContent = messages[status.error][lang];
    return;
  }
  const formatted = new Intl.DateTimeFormat(lang ? 'en-GB' : 'sr-Latn-RS', { dateStyle: 'long' }).format(status.date);
  node.textContent = lang
    ? 'Valid demo selection: ' + formatted + ', ' + status.time + '. Party size: ' + status.party + '. No booking was created.'
    : 'Ispravan demo termin: ' + formatted + ' u ' + status.time + '. Broj gostiju: ' + status.party + '. Rezervacija nije kreirana.';
}
const bookingForm = $('#booking-form');
bookingForm.querySelector('[type="submit"]').disabled = false;
function clearStatus() {
  status = null;
  [date, time, party].forEach((field) => {
    field.removeAttribute('aria-invalid');
    field.removeAttribute('aria-describedby');
  });
  renderStatus();
}
bookingForm.addEventListener('input', clearStatus);
bookingForm.addEventListener('submit', (event) => {
  event.preventDefault();
  clearStatus();
  const now = new Date();
  date.min = localDate(now);
  const chosen = new Date(date.value + 'T12:00');
  function invalid(field, error) {
    status = { error };
    renderStatus();
    field.setAttribute('aria-invalid', 'true');
    field.setAttribute('aria-describedby', 'booking-status');
    field.focus();
  }
  if (Number.isNaN(chosen.getTime()) || !date.validity.valid) return invalid(date, 'date');
  if ([0, 1].includes(chosen.getDay())) return invalid(date, 'closed');
  if (!slots.includes(time.value) || new Date(date.value + 'T' + time.value) <= now) return invalid(time, 'time');
  if (!partySizes.includes(party.value)) return invalid(party, 'party');
  status = { date: chosen, time: time.value, party: party.value };
  renderStatus();
});

const language = $('#language');
function renderLanguage() {
  document.documentElement.lang = lang ? 'en' : 'sr-Latn';
  for (const { node, key, attribute, original } of staticText) {
    const translation = lang ? english[key] : original;
    if (attribute) node.setAttribute(attribute, translation);
    else node.textContent = translation;
  }
  language.textContent = lang ? 'SR' : 'EN';
  language.lang = lang ? 'sr-Latn' : 'en';
  language.setAttribute('aria-label', lang ? 'Prebaci na srpski' : 'Switch to English');
  nav.setAttribute('aria-label', lang ? 'Main navigation' : 'Glavna navigacija');
  filters.setAttribute('aria-label', lang ? 'Menu categories' : 'Kategorije menija');
  const openRows = Array.from(dishes.children).flatMap((row, index) => row.open ? [index] : []);
  renderMenu(openRows);
  populate(time, slots);
  populate(party, partySizes);
  renderStatus();
  if (lightbox.open) showPhoto(photoIndex);
  updateMotionLabel();
}
language.onclick = () => {
  lang = 1 - lang;
  renderLanguage();
};
const motionControl = $('#ambient-motion');
const motionPreference = matchMedia('(prefers-reduced-motion: reduce)');
const root = document.documentElement;
function updateMotionLabel() {
  const paused = root.classList.contains('motion-paused');
  const label = lang
    ? (paused ? 'Resume background animations' : 'Pause background animations')
    : (paused ? 'Pokreni animacije pozadine' : 'Pauziraj animacije pozadine');
  motionControl.setAttribute('aria-label', label);
  motionControl.title = label;
}
motionControl.addEventListener('click', () => {
  root.classList.toggle('motion-paused');
  updateMotionLabel();
});
function updateMotionPreference() {
  motionControl.hidden = motionPreference.matches;
}
motionPreference.addEventListener('change', updateMotionPreference);
updateMotionPreference();
root.classList.add('motion-ready');

if ('IntersectionObserver' in window) {
  const ambientObserver = new IntersectionObserver((entries) => {
    entries.forEach(({ target, isIntersecting }) => target.classList.toggle('is-visible', isIntersecting));
  });
  document.querySelectorAll('.ambient-section').forEach((section) => ambientObserver.observe(section));
}

date.min = localDate(new Date());
renderLanguage();

if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('in');
      observer.unobserve(entry.target);
    }
  }, { threshold: 0.16 });
  document.querySelectorAll('.reveal').forEach((node) => observer.observe(node));
}



