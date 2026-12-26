/* ============================================================
   Shell — الراوتر، الهيدر، البار السفلي، الشيت، التوست
   ============================================================ */
const VIEWS = {};
const ROOT_VIEWS = ['home', 'courses', 'packages', 'store', 'account'];
const TITLES = {
  home: 'home', courses: 'courses', course: 'courses', lesson: 'courses', quiz: 'quiz',
  teachers: 'teachers', teacher: 'teachers', packages: 'packages', store: 'store',
  account: 'account', myCourses: 'myCourses', saved: 'saved', notifications: 'notifications',
  wallet: 'wallet', settings: 'settings', support: 'support', admin: 'admin', auth: 'login', splash: 'splash'
};
const TABS = [
  { id: 'home', hash: '#/home', icon: 'home' },
  { id: 'courses', hash: '#/courses', icon: 'book' },
  { id: 'packages', hash: '#/packages', icon: 'layers' },
  { id: 'store', hash: '#/store', icon: 'store' },
  { id: 'account', hash: '#/account', icon: 'user' }
];

function parseHash() {
  const raw = (location.hash || '#/home').replace(/^#\/?/, '');
  const parts = raw.split('/').filter(Boolean);
  const view = parts[0] || 'home';
  let params = parts.slice(1);
  let query = {};
  const qi = params.findIndex(p => p.indexOf('?') > -1);
  if (qi > -1) {
    const qs = params[qi].split('?')[1] || '';
    params[qi] = params[qi].split('?')[0];
    qs.split('&').forEach(pair => { const kv = pair.split('='); if (kv[0]) query[kv[0]] = decodeURIComponent(kv[1] || ''); });
  }
  return { view, params: params.filter(Boolean), query, raw };
}
function go(hash) {
  if (location.hash === hash) { render(); return; }
  location.hash = hash;
}
function back() { if (history.length > 1) history.back(); else go('#/home'); }

function tabFor(view) {
  if (['home'].includes(view)) return 'home';
  if (['courses', 'course', 'lesson', 'quiz', 'teachers', 'teacher'].includes(view)) return 'courses';
  if (['packages'].includes(view)) return 'packages';
  if (['store'].includes(view)) return 'store';
  return 'account';
}

/* ---------- header ---------- */
function hdrTitle(r) {
  switch (r.view) {
    case 'course': { const c = course(r.params[0]); return c ? titleOf(c) : t('courses'); }
    case 'lesson': { const c = course(r.params[0]); return c ? titleOf(c) : t('courses'); }
    case 'teacher': { const x = teacher(r.params[0]); return x ? nameOf(x) : t('teachers'); }
    case 'quiz': { const c = course(r.params[0]); return c ? (S.lang === 'en' ? 'Quiz' : 'كويز') + ' · ' + titleOf(c) : t('quiz'); }
    default: return t(TITLES[r.view] || 'home');
  }
}
function hdrSub(r) {
  if (r.view === 'lesson') {
    const c = course(r.params[0]);
    const l = c && findLesson(c, r.params[1]);
    return l ? l.t : '';
  }
  if (r.view === 'course') { const c = course(r.params[0]); return c ? c.sub : ''; }
  if (r.view === 'teacher') { const x = teacher(r.params[0]); return x ? x.title : ''; }
  if (r.view === 'quiz') { const c = course(r.params[0]); return c ? c.sub : ''; }
  if (r.view === 'home') return DATA.academy.line;
  if (r.view === 'courses') return `${num(DATA.courses.length)} كورس · ${num(DATA.teachers.length)} محاضر`;
  if (r.view === 'packages') return S.lang === 'en' ? 'Save more with a bundle' : 'وفّر أكتر مع باقة';
  if (r.view === 'store') return S.lang === 'en' ? 'Books, notes & tools' : 'كتب ومذكرات وأدوات';
  if (r.view === 'account') return S.auth ? S.auth.email : '';
  if (r.view === 'admin') return 'ADMIN · demo';
  return '';
}
function headerHTML(r) {
  const isRoot = ROOT_VIEWS.includes(r.view);
  const unread = DATA.notifs.filter(n => n.unread && S.notifRead.indexOf(n.id) < 0).length;
  const brand = `<div class="plate plate--hdr"><img src="logo-mark.png" alt="${esc(DATA.academy.name)}"></div>`;
  const title = `<div style="min-width:0">
      <div class="hdr-title">${esc(hdrTitle(r))}</div>
      ${hdrSub(r) ? `<div class="hdr-sub">${esc(hdrSub(r))}</div>` : ''}
    </div>`;
  return `
    ${!isRoot ? `<button class="icon-btn" data-act="back" aria-label="${t('back')}">${icon('back')}</button>` : brand}
    <div class="hdr-brand">${isRoot ? `<div style="min-width:0">
      <div class="hdr-title">${esc(DATA.academy.name)}</div>
      <div class="hdr-sub">${esc(hdrSub(r))}</div>
    </div>` : title}</div>
    <div class="hdr-actions">
      ${S.auth ? `<button class="icon-btn" data-act="go" data-href="#/notifications" aria-label="${t('notifications')}">${icon('bell')}${unread ? '<span class="dot"></span>' : ''}</button>` : ''}
      ${S.auth && isRoot ? `<button class="icon-btn" data-act="go" data-href="#/account" aria-label="${t('account')}">${icon('user')}</button>` : ''}
      ${!isRoot ? `<button class="icon-btn" data-act="go" data-href="#/support" aria-label="${t('support')}">${icon('support')}</button>` : ''}
    </div>`;
}

/* ---------- tab bar ---------- */
function tabbarHTML(r) {
  if (!S.auth) return '';
  const active = tabFor(r.view);
  return TABS.map(tb => `<button class="tab ${active === tb.id ? 'on' : ''}" data-act="go" data-href="${tb.hash}">
      ${icon(tb.icon)}<span>${esc(t(tb.id))}</span></button>`).join('');
}

/* ---------- render ---------- */
let lastY = 0;
function render() {
  const r = parseHash();
  if (!S.auth && !['auth', 'splash'].includes(r.view)) { location.hash = '#/auth'; return; }
  if (S.auth && r.view === 'auth') { location.hash = '#/home'; return; }
  const view = VIEWS[r.view];
  if (!view) { location.hash = S.auth ? '#/home' : '#/auth'; return; }

  S.route = location.hash || '#/home'; save();

  const bare = ['splash', 'auth'].includes(r.view);
  const hdr = $('#hdr'), main = $('#main'), tab = $('#tabbar');

  hdr.style.display = bare ? 'none' : 'flex';
  hdr.innerHTML = bare ? '' : headerHTML(r);
  hdr.classList.remove('hidden');

  tab.style.display = bare || !S.auth ? 'none' : 'grid';
  tab.innerHTML = bare ? '' : tabbarHTML(r);
  tab.classList.remove('hidden');

  main.classList.toggle('no-tab', bare || !S.auth);
  const html = view(r);
  main.innerHTML = bare ? html : `<div class="view">${html}</div>`;

  applyAppearance();
  window.scrollTo({ top: 0, behavior: 'auto' });
  lastY = 0;
  document.title = `${hdrTitle(r)} — ${DATA.academy.name}`;
}

function applyAppearance() {
  const root = document.documentElement;
  root.setAttribute('data-theme', S.theme === 'light' ? 'light' : 'dark');
  root.setAttribute('data-accent', S.accent || 'cyan');
  root.setAttribute('dir', S.lang === 'en' ? 'ltr' : 'rtl');
  root.setAttribute('lang', S.lang === 'en' ? 'en' : 'ar');
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute('content', S.theme === 'light' ? '#EEF2F7' : '#05060A');
}

/* ---------- toast / sheet ---------- */
function toast(msg) {
  const host = $('#toast-host');
  const el = document.createElement('div');
  el.className = 'toast';
  el.textContent = msg;
  host.appendChild(el);
  setTimeout(() => { el.style.transition = 'all .3s'; el.style.opacity = '0'; el.style.transform = 'translateY(8px)'; }, 2100);
  setTimeout(() => el.remove(), 2500);
}
function soon(what) { toast((what ? what + ' — ' : '') + t('soon')); }

function openSheet(html, opts) {
  opts = opts || {};
  const host = $('#sheet-host');
  host.innerHTML = `<div class="sheet">${'<div class="grab"></div>'}${html}</div>`;
  host.setAttribute('aria-hidden', 'false');
  $('#overlay').classList.add('on');
  requestAnimationFrame(() => $('.sheet', host).classList.add('on'));
  $('#overlay').onclick = closeSheet;
}
function closeSheet() {
  const host = $('#sheet-host');
  const sh = $('.sheet', host);
  if (sh) { sh.classList.remove('on'); setTimeout(() => { host.innerHTML = ''; }, 280); }
  host.setAttribute('aria-hidden', 'true');
  $('#overlay').classList.remove('on');
}

/* ---------- scroll: bottom bar hides going down, returns going up ---------- */
let ticking = false;
window.addEventListener('scroll', () => {
  if (ticking) return;
  ticking = true;
  requestAnimationFrame(() => {
    const y = window.scrollY || 0;
    const tab = $('#tabbar'), hdr = $('#hdr');
    if (tab && tab.style.display !== 'none') {
      if (y > 90 && y > lastY + 6) tab.classList.add('hidden');
      else if (y < lastY - 6 || y < 70) tab.classList.remove('hidden');
    }
    if (hdr && hdr.style.display !== 'none') {
      if (y > 220 && y > lastY + 10) hdr.classList.add('hidden');
      else if (y < lastY - 10 || y < 120) hdr.classList.remove('hidden');
    }
    lastY = y;
    ticking = false;
  });
}, { passive: true });

/* ---------- boot ---------- */
function boot() {
  const q = new URLSearchParams(location.search);
  if (q.get('u') === 'demo' && !S.auth) {
    S.auth = { name: 'أحمد محمود', email: 'ahmed.mahmoud@example.com', role: 'student' };
    S.seenSplash = true; save();
  }
  if (q.get('theme') === 'light') { S.theme = 'light'; save(); }
  if (!location.hash) location.hash = S.auth ? (S.route || '#/home') : '#/splash';
  window.addEventListener('hashchange', render);
  render();
  if (!S.seenSplash && !S.auth) {
    setTimeout(() => {
      S.seenSplash = true; save();
      if (location.hash === '#/splash') location.hash = '#/auth';
    }, 2300);
  }
}
