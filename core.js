/* ============================================================
   Core — الحالة، التخزين، المساعدات، الأيقونات، الأغلفة
   ============================================================ */
const STORE_KEY = 'khatwa_d10';

const DEFAULT_STATE = {
  auth: null,
  route: '#/home',
  theme: 'dark',
  accent: 'cyan',
  lang: 'ar',
  enrolled: ['c1', 'c2', 'c7'],
  progress: { c1: { lesson: 'l4', pct: 46 }, c2: { lesson: 'l3', pct: 22 }, c7: { lesson: 'l1', pct: 8 } },
  completed: { c1: ['l1', 'l2', 'l3'] },
  saved: ['c3', 'c9'],
  notes: { c1: [{ t: 'قانون كولوم: القوة عكسية مع مربع المسافة — راجع المثال ٣ صـ ٤٧', at: '٢٥ ديسمبر' }] },
  ratings: {},
  notifRead: [],
  wallet: 240,
  cart: [],
  orders: [],
  tickets: [],
  quiz: {},
  seenSplash: false,
  adminTab: 'overview',
  teachersView: 'list',
  filter: 'all',
  sort: 'popular',
  search: '',
  notificationsOn: true,
  autoplay: true,
  lessonTab: 'attachments',
  openChapters: {}
};

let S = load();

function load() {
  let raw = {};
  try { raw = JSON.parse(localStorage.getItem(STORE_KEY) || '{}'); } catch (e) { raw = {}; }
  const s = Object.assign({}, DEFAULT_STATE, raw);
  s.progress = Object.assign({}, DEFAULT_STATE.progress, raw.progress || {});
  s.completed = Object.assign({}, DEFAULT_STATE.completed, raw.completed || {});
  s.notes = Object.assign({}, DEFAULT_STATE.notes, raw.notes || {});
  s.ratings = Object.assign({}, raw.ratings || {});
  s.openChapters = Object.assign({}, raw.openChapters || {});
  return s;
}
function save() {
  try { localStorage.setItem(STORE_KEY, JSON.stringify(S)); } catch (e) {}
}

/* ---------- helpers ---------- */
const $ = (sel, root) => (root || document).querySelector(sel);
const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));
const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const num = (n) => Number(n || 0).toLocaleString('en-US');
const t = (k) => (DATA.i18n[S.lang] && DATA.i18n[S.lang][k]) || DATA.i18n.ar[k] || k;
const byId = (arr, id) => arr.find(x => x.id === id);
const course = (id) => byId(DATA.courses, id);
const teacher = (id) => byId(DATA.teachers, id);
const product = (id) => byId(DATA.products, id);
const pkg = (id) => byId(DATA.packages, id);
const isEnrolled = (id) => { const c = course(id); return !!c && (S.enrolled.indexOf(id) > -1 || c.free); };
const isSaved = (id) => S.saved.indexOf(id) > -1;
const teacherOf = (c) => teacher(c.teacher);
const titleOf = (x) => (S.lang === 'en' && x.en ? x.en : x.title || x.name);
const nameOf = (x) => (S.lang === 'en' && x.en ? x.en : x.name);

function priceHTML(n, cls) {
  if (!n) return `<span class="price free ${cls || ''}"><b>${S.lang === 'en' ? 'Free' : 'مجاني'}</b></span>`;
  return `<span class="price ${cls || ''}"><b class="mono">${num(n)}</b><small>${t('price')}</small></span>`;
}
function barHTML(pct, cls) {
  const p = Math.max(0, Math.min(100, Number(pct) || 0));
  return `<span class="bar ${cls || ''}"><i style="width:${p}%"></i></span>`;
}
function starsHTML(rating, count) {
  const full = Math.round(rating);
  let out = '<span class="stars">';
  for (let i = 0; i < 5; i++) out += solidIcon('star', i < full ? '' : 'dim');
  out += '</span>';
  return `<span class="rate-line">${out}<b>${rating}</b>${count != null ? `<span>(${num(count)})</span>` : ''}</span>`;
}
function allLessons(c) {
  const out = [];
  (c.chapters || []).forEach((ch, ci) => ch.lessons.forEach(l => out.push(Object.assign({}, l, { ch: ci, chapter: ch.t }))));
  return out;
}
function findLesson(c, id) { return allLessons(c).find(l => l.id === id); }
function nextLesson(c, id) {
  const arr = allLessons(c);
  const i = arr.findIndex(l => l.id === id);
  return i > -1 && i < arr.length - 1 ? arr[i + 1] : null;
}
function cartTotal() { return S.cart.reduce((s, it) => s + (product(it.id) ? product(it.id).price * it.qty : 0), 0); }
function cartCount() { return S.cart.reduce((s, it) => s + it.qty, 0); }

/* ---------- icons ---------- */
const ICON = {
  home: '<path d="M3 10.6 12 3l9 7.6"/><path d="M5.5 9.5V20h13V9.5"/><path d="M9.8 20v-5.4h4.4V20"/>',
  book: '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z"/><path d="M4 18.2h16"/>',
  layers: '<path d="M12 3 3 7.5l9 4.5 9-4.5z"/><path d="M3 12.2 12 16.7l9-4.5"/><path d="M3 16.6 12 21l9-4.4"/>',
  store: '<path d="M4 9h16l-1 11H5z"/><path d="M8.5 9V6.5a3.5 3.5 0 0 1 7 0V9"/>',
  user: '<circle cx="12" cy="8" r="3.6"/><path d="M4.8 20.2c.9-3.6 3.8-5.6 7.2-5.6s6.3 2 7.2 5.6"/>',
  users: '<circle cx="9" cy="8.4" r="3.2"/><path d="M3.4 19.5c.7-3 3-4.7 5.6-4.7s4.9 1.7 5.6 4.7"/><path d="M16 5.6a3 3 0 0 1 0 5.6"/><path d="M17.6 14.9c1.6.6 2.7 2.2 3.1 4.3"/>',
  bell: '<path d="M6 9.5a6 6 0 0 1 12 0c0 4 1.4 5.6 1.4 5.6H4.6S6 13.5 6 9.5"/><path d="M10 18.5a2 2 0 0 0 4 0"/>',
  back: '<path d="M15 5l-7 7 7 7"/>',
  fwd: '<path d="M9 5l7 7-7 7"/>',
  chev: '<path d="M6 9l6 6 6-6"/>',
  up: '<path d="M6 15l6-6 6 6"/>',
  lock: '<rect x="4.5" y="10.5" width="15" height="10" rx="1"/><path d="M8.2 10.5V8a3.8 3.8 0 0 1 7.6 0v2.5"/>',
  unlock: '<rect x="4.5" y="10.5" width="15" height="10" rx="1"/><path d="M8.2 10.5V8a3.8 3.8 0 0 1 7.3-1.3"/>',
  play: '<path d="M8 5.5v13l10-6.5z"/>',
  pause: '<rect x="8" y="5.5" width="3" height="13"/><rect x="13.5" y="5.5" width="3" height="13"/>',
  star: '<path d="m12 3.6 2.6 5.4 5.9.8-4.3 4.1 1 5.9-5.2-2.8-5.2 2.8 1-5.9L3.5 9.8l5.9-.8z"/>',
  check: '<path d="m5 12.6 4.4 4.4L19 6.6"/>',
  search: '<circle cx="11" cy="11" r="6.4"/><path d="m20 20-4.2-4.2"/>',
  filter: '<path d="M4 6h16M7 12h10M10 18h4"/>',
  grid: '<rect x="4" y="4" width="6.5" height="6.5"/><rect x="13.5" y="4" width="6.5" height="6.5"/><rect x="4" y="13.5" width="6.5" height="6.5"/><rect x="13.5" y="13.5" width="6.5" height="6.5"/>',
  list: '<path d="M4 7h16M4 12h16M4 17h16"/>',
  wallet: '<rect x="3.5" y="6" width="17" height="12" rx="1"/><path d="M16 12h2.5"/><path d="M3.5 9.5h17"/>',
  settings: '<circle cx="12" cy="12" r="3"/><path d="M12 3v2.2M12 18.8V21M4.2 7.6l1.9 1.1M17.9 15.3l1.9 1.1M4.2 16.4l1.9-1.1M17.9 8.7l1.9-1.1"/>',
  support: '<path d="M4.5 13v-1a7.5 7.5 0 0 1 15 0v1"/><rect x="2.8" y="12.6" width="3.6" height="5.4" rx="1"/><rect x="17.6" y="12.6" width="3.6" height="5.4" rx="1"/><path d="M19.4 18v.6a2.6 2.6 0 0 1-2.6 2.6h-2.6"/>',
  logout: '<path d="M14 5H6.5A1.5 1.5 0 0 0 5 6.5v11A1.5 1.5 0 0 0 6.5 19H14"/><path d="M17 8.5 20.5 12 17 15.5"/><path d="M10 12h10.5"/>',
  shield: '<path d="M12 3.2 5 6v6c0 4.4 3 7.6 7 8.8 4-1.2 7-4.4 7-8.8V6z"/><path d="m9 12 2.2 2.2L15.4 10"/>',
  quiz: '<circle cx="12" cy="12" r="8.5"/><path d="M9.6 9.4a2.5 2.5 0 1 1 3.5 2.3c-.8.4-1.1 1-1.1 1.9"/><path d="M12 17.2h.01"/>',
  notes: '<path d="M6 3.5h9L19 8v12.5H6z"/><path d="M14.5 3.5V8H19"/><path d="M9 12.5h7M9 16h5"/>',
  download: '<path d="M12 4v10"/><path d="m8 11 4 4 4-4"/><path d="M5 19h14"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  minus: '<path d="M5 12h14"/>',
  x: '<path d="m6 6 12 12M18 6 6 18"/>',
  tag: '<path d="M4 11.5V5.2A1.2 1.2 0 0 1 5.2 4h6.3L20 12.5 12.5 20z"/><circle cx="8" cy="8" r="1.3"/>',
  clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
  verified: '<path d="m12 3 2.3 1.8 2.9-.2.9 2.8 2.4 1.7-1.2 2.7 1.2 2.7-2.4 1.7-.9 2.8-2.9-.2L12 21l-2.3-1.8-2.9.2-.9-2.8L3.5 14.9l1.2-2.7L3.5 9.5l2.4-1.7.9-2.8 2.9.2z"/><path d="m8.8 12.2 2.2 2.2 4.2-4.2"/>',
  bookmark: '<path d="M6.5 4.5h11v16l-5.5-4-5.5 4z"/>',
  bag: '<path d="M5 8h14l-1 12H6z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/>',
  mail: '<rect x="3.5" y="5.5" width="17" height="13" rx="1"/><path d="m4.5 7.5 7.5 5.5 7.5-5.5"/>',
  phone: '<path d="M7.5 3.8 9.9 8 8 10.2c.9 2.3 2.5 3.9 4.8 4.8L15 13.2l4.2 2.4c.5.3.7.9.5 1.4l-.9 2.1c-.3.7-1 1.1-1.8 1C9.7 19.4 4.6 14.3 3.9 6.9c-.1-.8.3-1.5 1-1.8l2.1-.9c.5-.2 1.1 0 1.4.5"/>',
  chat: '<path d="M4 6.5A2.5 2.5 0 0 1 6.5 4h11A2.5 2.5 0 0 1 20 6.5v7A2.5 2.5 0 0 1 17.5 16H10l-4.4 3.4V16H6.5A2.5 2.5 0 0 1 4 13.5z"/>',
  refresh: '<path d="M20 12a8 8 0 1 1-2.6-5.9"/><path d="M20 4v4.5h-4.5"/>',
  trash: '<path d="M5 7h14M9 7V5h6v2M7 7l1 13h8l1-13"/>',
  cart: '<circle cx="9" cy="19" r="1.4"/><circle cx="17" cy="19" r="1.4"/><path d="M3 4h2.2l2.4 10.4h10.2L20 7H6"/>',
  zap: '<path d="M13 3 5 14h6l-1 7 8-11h-6z"/>',
  chart: '<path d="M4 19V5"/><path d="M4 19h16"/><path d="M8 16v-4M12 16V8M16 16v-6"/>',
  target: '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3.4"/>',
  nursing: '<path d="M12 20s-7-4.4-7-9.2A4 4 0 0 1 12 8a4 4 0 0 1 7 2.8C19 15.6 12 20 12 20z"/><path d="M12 10.5v3.5M10.2 12.2h3.6"/>',
  code: '<path d="m8 8-4 4 4 4"/><path d="m16 8 4 4-4 4"/><path d="M13.5 6 10.5 18"/>',
  lang: '<path d="M4 6h9M8.5 6c0 5-2 8-4.5 10"/><path d="M6 11c1.4 2.6 3.4 4.2 6 5"/><path d="m13 20 4-10 4 10"/><path d="M14.6 16.6h4.8"/>',
  math: '<path d="M4 6h7"/><path d="M7.5 6v12"/><path d="M13 8h7"/><path d="m14 17 5-5M19 17l-5-5"/>',
  physics: '<circle cx="12" cy="12" r="2.2"/><ellipse cx="12" cy="12" rx="9" ry="4"/><ellipse cx="12" cy="12" rx="9" ry="4" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="9" ry="4" transform="rotate(120 12 12)"/>',
  chemistry: '<path d="M9 3h6"/><path d="M10 3v5.5L5.5 17a2.5 2.5 0 0 0 2.2 3.5h8.6a2.5 2.5 0 0 0 2.2-3.5L14 8.5V3"/><path d="M7.5 14h9"/>',
  network: '<rect x="9" y="3" width="6" height="5"/><rect x="3" y="16" width="6" height="5"/><rect x="15" y="16" width="6" height="5"/><path d="M12 8v4M6 16v-2h12v2"/>',
  biology: '<circle cx="12" cy="12" r="8.5"/><path d="M12 3.5c-3 3-3 5.5 0 8.5s3 5.5 0 8.5"/><path d="M12 3.5c3 3 3 5.5 0 8.5s-3 5.5 0 8.5"/>',
  study: '<path d="M4 6.5A2.5 2.5 0 0 1 6.5 4H20v13H6.5A2.5 2.5 0 0 0 4 19.5z"/><path d="M8 8h8M8 11.5h5"/>',
  flame: '<path d="M12 3s5 4 5 8.5A5 5 0 0 1 7 11.5C7 8 9 6 9 6s0 3 2 3 1-6 1-6z"/>',
  eye: '<path d="M2.5 12S6 5.8 12 5.8 21.5 12 21.5 12 18 18.2 12 18.2 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="2.8"/>',
  spark: '<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M18 6l-2.5 2.5M8.5 15.5 6 18"/>',
  pin: '<path d="M12 21s6.5-6 6.5-11a6.5 6.5 0 1 0-13 0C5.5 15 12 21 12 21"/><circle cx="12" cy="10" r="2.4"/>',
  card: '<rect x="2.5" y="5.5" width="19" height="13" rx="1"/><path d="M2.5 10h19"/><path d="M6 15h4"/>',
  pdf: '<path d="M6 3.5h8L19 8.5v12H6z"/><path d="M14 3.5V8.5h5"/><path d="M9 13h6M9 16.5h4"/>',
  gift: '<rect x="3.5" y="8.5" width="17" height="4" rx="1"/><path d="M5 12.5V20h14v-7.5"/><path d="M12 8.5V20"/><path d="M12 8.5C10 8.5 7.5 7.6 7.5 6a2 2 0 0 1 4 0c0 1.6 0 2.5.5 2.5zM12 8.5c2 0 4.5-.9 4.5-2.5a2 2 0 0 0-4 0c0 1.6 0 2.5-.5 2.5z"/>'
};
function icon(name, cls) {
  const p = ICON[name] || '';
  return `<svg class="ic ${cls || ''}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
}
function solidIcon(name, cls) {
  const p = ICON[name] || '';
  return `<svg class="ic ${cls || ''}" viewBox="0 0 24 24" fill="currentColor" stroke="none" aria-hidden="true">${p}</svg>`;
}

/* ---------- avatar (monogram) ---------- */
function avHTML(label, size, extra) {
  return `<span class="av ${size || 'md'} ${extra || ''}">${esc(label || '')}</span>`;
}
function avForTeacher(tr, size, extra) { return avHTML(tr.mono, size, extra); }
function avForUser(size) {
  const name = (S.auth && S.auth.name) || 'أحمد محمود';
  const parts = name.trim().split(/\s+/);
  const mono = (parts[0] || '').charAt(0) + ' ' + (parts[1] || '').charAt(0);
  return avHTML(mono.trim(), size || 'md');
}

/* ---------- cover art ---------- */
const COVER_GLYPH = {
  physics: ICON.physics, chemistry: ICON.chemistry, nursing: ICON.nursing,
  biology: ICON.biology, code: ICON.code, network: ICON.network,
  lang: ICON.lang, math: ICON.math, study: ICON.study
};
function coverHTML(subject, opts) {
  opts = opts || {};
  const g = COVER_GLYPH[subject] || COVER_GLYPH.study;
  return `<div class="cov ${opts.small ? 'sm' : ''}">
    <span class="cov-glyph"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round">${g}</svg></span>
    ${opts.chip ? `<span class="chip neon cov-chip">${esc(opts.chip)}</span>` : ''}
    ${opts.courseId ? `<button class="cov-save ${isSaved(opts.courseId) ? 'on' : ''}" data-act="save" data-id="${opts.courseId}" aria-label="${t('save')}">${icon('bookmark')}</button>` : ''}
    ${opts.title !== false ? `<div class="cov-label">
      <div class="cov-kicker">${esc(opts.kicker || DATA.academy.latin)}</div>
      <div class="cov-title">${esc(opts.title || '')}</div>
    </div>` : ''}
  </div>`;
}

/* ---------- small pieces ---------- */
function teacherCard(tr, mode) {
  if (mode === 'grid') {
    return `<button class="tcard" data-act="go" data-href="#/teacher/${tr.id}">
      ${avForTeacher(tr, 'lg')}
      <span class="tname">${esc(nameOf(tr))}</span>
      <span class="tsub">${esc(S.lang === 'en' && tr.en_title ? tr.en_title : tr.title)}</span>
      <span class="rate-line" style="justify-content:center;width:100%">${starsHTML(tr.rating)}</span>
    </button>`;
  }
  return `<button class="tcard" data-act="go" data-href="#/teacher/${tr.id}">
    ${avForTeacher(tr, 'md')}
    <span class="grow">
      <span class="tn">${esc(nameOf(tr))} ${tr.verified ? `<span class="vbadge">${solidIcon('verified')}</span>` : ''}</span>
      <span class="ts">${esc(S.lang === 'en' && tr.en_title ? tr.en_title : tr.title)}</span>
      <span class="rate-line" style="margin-top:2px">${starsHTML(tr.rating, tr.students)}</span>
    </span>
    ${icon('fwd', 'sm')}
  </button>`;
}

function courseCard(c, opts) {
  opts = opts || {};
  return `<div class="ccard" role="button" tabindex="0" data-act="go" data-href="#/course/${c.id}">
    ${coverHTML(c.cover, { chip: c.catLabel, courseId: c.id, title: false, kicker: c.sub })}
    <div class="ccard-body">
      <p class="ccard-t">${esc(titleOf(c))}</p>
      <div class="ccard-row">
        ${icon('clock', 'sm')}<span>${num(c.hours)} ${t('hours')}</span>
        <span>·</span><span>${num(c.lessons)} ${t('lessons')}</span>
      </div>
      <div class="ccard-meta">
        ${priceHTML(c.price)}
        ${c.free ? `<span class="chip ok">${S.lang === 'en' ? 'Open' : 'مفتوح'}</span>` : (isEnrolled(c.id) ? `<span class="chip ok">${t('subscribed')}</span>` : (c.bestseller ? `<span class="chip neon">${S.lang === 'en' ? 'Bestseller' : 'الأكثر مبيعًا'}</span>` : ''))}
      </div>
    </div>
  </div>`;
}
