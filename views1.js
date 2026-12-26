/* ============================================================
   Views A — splash · auth · home · courses · course
   ============================================================ */

/* ---------------- splash ---------------- */
VIEWS.splash = function () {
  return `<section class="splash">
    <div class="splash-rings"><i></i><i></i><i></i></div>
    <div class="splash-mark plate plate--splash"><img src="logo.png" alt="${esc(DATA.academy.name)}"></div>
    <div>
      <p class="splash-line">${esc(DATA.academy.latin)}</p>
      <h1 class="splash-name">${esc(DATA.academy.name)}</h1>
      <p class="splash-tag">${esc(DATA.academy.tagline)}</p>
    </div>
    <div class="splash-load"><i></i></div>
    <button class="splash-skip" data-act="skipSplash">SKIP · تخطّي</button>
  </section>`;
};

/* ---------------- auth ---------------- */
VIEWS.auth = function () {
  const role = (S.authRole || 'student');
  const roles = [
    { id: 'student', n: 'طالب', s: 'كورساتك، واجباتك، ودرجاتك', i: 'user' },
    { id: 'parent', n: 'ولي أمر', s: 'متابعة تقدّم ابنك ومدفوعاته', i: 'users' },
    { id: 'teacher', n: 'محاضر', s: 'كورساتك وطلابك وحصصك', i: 'book' }
  ];
  return `<section class="auth">
    <div class="auth-head">
      <div class="plate plate--mark"><img src="logo.png" alt="${esc(DATA.academy.name)}"></div>
      <p class="kicker">${esc(DATA.academy.latin)}</p>
      <h1 class="auth-title">ادخل على منصتك</h1>
      <p class="auth-sub">اختار نوع الحساب الأول — كل نوع له شاشة مختلفة.</p>
    </div>
    <div class="roles">
      ${roles.map(r => `<button class="role ${role === r.id ? 'on' : ''}" data-act="role" data-id="${r.id}">
        <span class="ri">${icon(r.i)}</span>
        <span class="grow"><span class="rn">${r.n}</span><span class="rs" style="display:block">${r.s}</span></span>
        ${role === r.id ? `<span style="color:var(--n1)">${icon('check')}</span>` : ''}
      </button>`).join('')}
    </div>
    <form class="auth-form" data-act="login" onsubmit="return false">
      <label class="field">${icon('mail')}<input class="input" type="email" name="email" placeholder="البريد الإلكتروني" value="ahmed.mahmoud@example.com" autocomplete="email"></label>
      <label class="field">${icon('lock')}<input class="input" type="password" name="password" placeholder="كلمة المرور" value="••••••••" autocomplete="current-password"></label>
      <button class="btn pri block" type="submit" data-act="login">${t('login')}</button>
    </form>
    <div class="auth-alt">
      <button data-act="soon" data-what="استعادة كلمة المرور">نسيت كلمة المرور؟</button>
      <button data-act="soon" data-what="إنشاء حساب جديد">إنشاء حساب جديد</button>
    </div>
    <p class="auth-foot">نسخة تجريبية · بيانات وهمية للعرض فقط</p>
  </section>`;
};

/* ---------------- home ---------------- */
VIEWS.home = function () {
  const name = (S.auth && S.auth.name) || 'أحمد';
  const first = name.split(' ')[0];
  const cont = S.enrolled.map(id => course(id)).filter(Boolean)
    .map(c => ({ c, p: (S.progress[c.id] && S.progress[c.id].pct) || 0, l: S.progress[c.id] && S.progress[c.id].lesson }))
    .sort((a, b) => b.p - a.p)[0];
  const contLesson = cont ? findLesson(cont.c, cont.l) : null;
  const courses = DATA.courses.filter(c => !c.free).slice(0, 6);
  const teachers = DATA.teachers.slice(0, 5);
  const prods = DATA.products.slice(0, 4);

  return `
  <section class="hero corners">
    <div class="between">
      <div>
        <div class="hero-hi">${S.lang === 'en' ? 'Welcome back' : 'أهلًا بيك تاني'}</div>
        <h1 class="hero-name">${esc(first)}</h1>
      </div>
      ${avForUser('md')}
    </div>
    <div class="hero-steps">
      <span class="dot-live"></span>
      <span class="tiny">${S.lang === 'en' ? 'Steps' : 'خطواتك'}</span>
      <span class="mono">365</span>
      <span class="tiny">${S.lang === 'en' ? '· 365 = a free course' : '· ٣٦٥ = كورس مجاني'}</span>
    </div>
    <div class="stats mt12">
      <div class="stat"><div class="v">3<small>${S.lang === 'en' ? 'crs' : 'كورس'}</small></div><div class="k">${t('subscribed')}</div></div>
      <div class="stat"><div class="v">18<small>${t('hours')}</small></div><div class="k">${S.lang === 'en' ? 'watched' : 'مشاهدة'}</div></div>
      <div class="stat"><div class="v">7<small>${S.lang === 'en' ? 'day' : 'يوم'}</small></div><div class="k">${S.lang === 'en' ? 'streak' : 'متواصل'}</div></div>
    </div>
  </section>

  ${cont ? `<section class="sec">
    <div class="sec-head"><h2>${t('continueWatching')}</h2>
      <button class="link" data-act="go" data-href="#/myCourses">${t('myCourses')}</button></div>
    <button class="continue corners" data-act="go" data-href="#/lesson/${cont.c.id}/${(contLesson && contLesson.id) || 'l1'}">
      <span class="ccov">${icon(cont.c.cover || 'play')}</span>
      <span class="grow">
        <p class="ct">${esc(contLesson ? contLesson.t : titleOf(cont.c))}</p>
        <div class="cm">${esc(titleOf(cont.c))} · ${cont.p}%</div>
        ${barHTML(cont.p)}
      </span>
      <span class="play-fab">${icon('play')}</span>
    </button>
  </section>` : ''}

  <section class="sec">
    <div class="sec-head"><h2>${S.lang === 'en' ? 'Browse by track' : 'اختار مسارك'}</h2></div>
    <div class="cats">
      ${DATA.cats.filter(c => c.id !== 'all').map(c => `<button class="cat" data-act="cat" data-id="${c.id}">
        ${icon(c.icon)}<span>${S.lang === 'en' ? c.en : c.label}</span></button>`).join('')}
    </div>
  </section>

  <section class="sec">
    <div class="sec-head"><h2>${t('courses')}</h2>
      <button class="link" data-act="go" data-href="#/courses">${t('viewAll')}</button></div>
    <div class="rail">
      ${courses.slice(0, 4).map(c => `<div>${courseCard(c)}</div>`).join('')}
    </div>
  </section>

  <section class="sec">
    <div class="sec-head"><h2>${t('packages')}</h2>
      <button class="link" data-act="go" data-href="#/packages">${t('details')}</button></div>
    <div class="rail wide">
      ${DATA.packages.map(p => `<div>
        <button class="pkg" style="margin:0;width:100%;text-align:start;font-family:inherit;color:inherit;cursor:pointer" data-act="go" data-href="#/packages">
          <div class="pkg-banner">
            <span class="pkg-tag chip neon">${esc(p.tag)}</span>
            <p class="pkg-t">${esc(titleOf(p))}</p>
            <p class="pkg-s">${esc(p.sub)}</p>
            <div class="pkg-foot" style="border:0;padding-top:9px;margin-top:9px">
              ${priceHTML(p.price)}
              <span class="tiny">${num(p.courses)} ${S.lang === 'en' ? 'courses' : 'كورسات'}</span>
            </div>
          </div>
        </button></div>`).join('')}
    </div>
  </section>

  <section class="sec">
    <div class="sec-head"><h2>${t('teachers')}</h2>
      <button class="link" data-act="go" data-href="#/teachers">${t('viewAll')}</button></div>
    <div class="rail narrow">
      ${teachers.map(tr => `<div>${teacherCard(tr, 'grid')}</div>`).join('')}
    </div>
  </section>

  <section class="sec">
    <div class="sec-head"><h2>${t('store')}</h2>
      <button class="link" data-act="go" data-href="#/store">${t('details')}</button></div>
    <div class="rail narrow">
      ${prods.map(p => `<div>
        <div class="prod" style="height:100%">
          <div class="prod-img">${icon(p.kind === 'book' ? 'book' : p.kind === 'notes' ? 'notes' : p.kind === 'file' ? 'download' : p.kind === 'tool' ? 'settings' : 'bag')}</div>
          <div class="prod-bd">
            <p class="prod-t">${esc(S.lang === 'en' && p.en ? p.en : p.title)}</p>
            <div class="prod-f">
              ${priceHTML(p.price)}
              <button class="btn xs dark" data-act="addCart" data-id="${p.id}">${icon('plus', 'sm')}</button>
            </div>
          </div>
        </div></div>`).join('')}
    </div>
  </section>

  <section class="sec" style="margin-top:26px">
    <div class="card pad corners center" style="display:grid;place-items:center;gap:8px">
      <div class="plate plate--mark"><img src="logo.png" alt="${esc(DATA.academy.name)}"></div>
      <p class="mono" style="font-size:9px;letter-spacing:.24em;color:var(--muted);margin:0">${esc(DATA.academy.latin)}</p>
      <p class="tiny" style="margin:0">${esc(DATA.academy.tagline)}</p>
      <div class="chiprow" style="justify-content:center">
        <span class="chip">${esc(DATA.academy.phone)}</span>
        <span class="chip">${esc(DATA.academy.line)}</span>
      </div>
    </div>
  </section>`;
};

/* ---------------- courses ---------------- */
VIEWS.courses = function () {
  const q = (S.search || '').trim();
  let list = DATA.courses.slice();
  if (S.filter && S.filter !== 'all') list = list.filter(c => c.cat === S.filter);
  if (q) list = list.filter(c => (titleOf(c) + ' ' + c.sub + ' ' + nameOf(teacherOf(c)) + ' ' + c.catLabel).toLowerCase().indexOf(q.toLowerCase()) > -1);
  if (S.sort === 'cheapest') list.sort((a, b) => a.price - b.price);
  else if (S.sort === 'newest') list.reverse();
  else list.sort((a, b) => b.ratings - a.ratings);

  return `
  <section>
    <label class="field">${icon('search')}
      <input class="input" id="courseSearch" type="search" placeholder="${t('search')}" value="${esc(q)}" data-act="search">
    </label>
    <div class="chips-scroll mt12">
      ${DATA.cats.map(c => `<button class="fchip ${S.filter === c.id ? 'on' : ''}" data-act="filter" data-id="${c.id}">${S.lang === 'en' ? c.en : c.label}</button>`).join('')}
    </div>
    <div class="between mt12">
      <span class="tiny">${num(list.length)} ${t('courses')}</span>
      <div class="seg" style="width:210px">
        <button class="${S.sort === 'popular' ? 'on' : ''}" data-act="sort" data-id="popular">${S.lang === 'en' ? 'Popular' : 'شعبية'}</button>
        <button class="${S.sort === 'newest' ? 'on' : ''}" data-act="sort" data-id="newest">${S.lang === 'en' ? 'Newest' : 'أحدث'}</button>
        <button class="${S.sort === 'cheapest' ? 'on' : ''}" data-act="sort" data-id="cheapest">${S.lang === 'en' ? 'Cheapest' : 'أرخص'}</button>
      </div>
    </div>
  </section>

  <section class="sec">
    ${list.length ? `<div class="grid-2">
      ${list.map(c => `<div>${courseCard(c)}</div>`).join('')}
    </div>` : `<div class="empty">${icon('search')}<p>${t('empty')} — ${S.lang === 'en' ? 'try another filter' : 'جرّب فلتر تاني'}</p></div>`}
  </section>

  <section class="sec">
    <div class="card tight between">
      <div class="hstack">${icon('users', 'sm')}<span class="tiny">${S.lang === 'en' ? 'Not sure where to start?' : 'مش عارف تبدأ منين؟'}</span></div>
      <button class="btn xs ghost" data-act="go" data-href="#/teachers">${t('teachers')}</button>
    </div>
  </section>`;
};

/* ---------------- course page ---------------- */
VIEWS.course = function (r) {
  const c = course(r.params[0]);
  if (!c) return `<div class="empty">${icon('book')}<p>${t('empty')}</p></div>`;
  const tr = teacherOf(c);
  const enrolled = isEnrolled(c.id);
  const prog = (S.progress[c.id] && S.progress[c.id].pct) || 0;
  const done = (S.completed[c.id] || []);
  const firstLesson = allLessons(c)[0];

  return `
  <div class="course-hero">
    ${coverHTML(c.cover, { chip: c.catLabel, courseId: c.id, kicker: c.sub, title: false })}
  </div>

  <section class="course-body">
    <div class="between">
      <span class="kicker">${esc(DATA.academy.latin)} · ${esc(c.level)}</span>
      ${enrolled ? `<span class="chip ok">${icon('check', 'sm')}${t('subscribed')}</span>` : (c.free ? `<span class="chip ok">${t('free')}</span>` : `<span class="chip lock">${icon('lock', 'sm')}${t('locked')}</span>`)}
    </div>
    <h1 style="font-size:19px;font-weight:900;margin:7px 0 2px;line-height:1.45">${esc(titleOf(c))}</h1>
    <p class="tiny" style="margin:0">${esc(c.sub)}</p>

    <div class="meta-row">
      <span class="meta-chip">${icon('clock', 'sm')}${num(c.hours)} ${t('hours')}</span>
      <span class="meta-chip">${icon('play', 'sm')}${num(c.lessons)} ${t('lessons')}</span>
      <span class="meta-chip">${icon('users', 'sm')}${num(c.ratings)} ${S.lang === 'en' ? 'ratings' : 'تقييم'}</span>
      <span class="meta-chip">${icon('chart', 'sm')}${esc(c.level)}</span>
    </div>

    <div class="hstack" style="margin:10px 0 12px">
      ${starsHTML(c.rating, c.ratings)}
      ${prog ? `<span class="tiny" style="margin-inline-start:auto">${prog}%</span>` : ''}
    </div>
    ${enrolled && prog ? `<div class="mb12">${barHTML(prog)}</div>` : ''}

    <button class="teacher-row" data-act="go" data-href="#/teacher/${tr.id}">
      ${avForTeacher(tr, 'md')}
      <span class="grow">
        <span class="tn" style="font-size:12.5px;font-weight:700;display:flex;align-items:center;gap:5px">${esc(nameOf(tr))} ${tr.verified ? `<span class="vbadge">${solidIcon('verified')}</span>` : ''}</span>
        <span class="ts" style="font-size:11px;color:var(--muted)">${esc(tr.title)}</span>
      </span>
      ${icon('fwd', 'sm')}
    </button>

    <p class="tiny" style="line-height:1.9;margin:12px 0 0;color:var(--ink-2)">${esc(c.desc)}</p>
  </section>

  <section class="sec">
    <div class="sec-head"><h2>${t('chapters')}</h2>
      <span class="tiny">${num(c.chapters.length)} ${S.lang === 'en' ? 'chapters' : 'شابتر'}</span></div>
    ${c.chapters.map((ch, ci) => {
      const openKey = c.id + ':' + ci;
      const isOpen = S.openChapters[openKey] || ci === 0;
      const lessons = ch.lessons.map(l => {
        const isDone = done.indexOf(l.id) > -1;
        const locked = !enrolled;
        return `<button class="lesson-row ${locked ? 'locked' : ''} ${isDone ? 'done' : ''}"
          data-act="${locked ? 'soon' : 'go'}" data-what="${locked ? 'فتح الدرس — لازم اشتراك' : ''}"
          ${locked ? '' : `data-href="#/lesson/${c.id}/${l.id}"`}>
          <span class="li">${isDone ? icon('check', 'sm') : locked ? icon('lock', 'sm') : icon('play', 'sm')}</span>
          <span class="lt">${esc(l.t)}</span>
          <span class="ld">${esc(l.d)}</span>
        </button>`;
      }).join('');
      return `<div class="chapter ${enrolled ? '' : 'locked'} ${isOpen ? 'open' : ''}">
        <button class="chapter-hd" data-act="chapter" data-key="${openKey}">
          <span class="cnum">${num(ci + 1)}</span>
          <span class="grow">
            <span class="chapter-t" style="display:block">${esc(ch.t)}</span>
            <span class="chapter-s">${num(ch.lessons.length)} ${t('lessons')} · ${enrolled ? t('open') : t('locked')}</span>
          </span>
          ${enrolled ? '' : `<span class="chip lock">${icon('lock', 'sm')}</span>`}
          ${icon('chev', 'sm')}
        </button>
        <div class="chapter-bd">${lessons}</div>
      </div>`;
    }).join('')}
  </section>

  <section class="sec">
    <div class="sec-head"><h2>${S.lang === 'en' ? 'What you get' : 'إيه اللي بتاخده'}</h2></div>
    <div class="card pad">
      ${[['play', `${num(c.lessons)} ${t('lessons')} مسجّلة بجودة عالية`],
         ['notes', 'مذكرات وملخصات قابلة للتحميل'],
         ['quiz', 'كويز بعد كل باب وتصحيح فوري'],
         ['support', 'دعم مباشر من فريق الأكاديمية']]
        .map(([ic, tx]) => `<div class="pkg-li" style="margin-bottom:9px">${icon(ic, 'sm')}<span>${esc(tx)}</span></div>`).join('')}
    </div>
  </section>

  <div class="cta-spacer"></div>
  <div class="cta-bar">
    <div class="cta-inner">
      ${enrolled ? `<span class="grow">
          <span class="tiny" style="display:block">${S.lang === 'en' ? 'You have access' : 'عندك وصول كامل'}</span>
          <span class="chip ok" style="margin-top:3px">${icon('unlock', 'sm')}${t('open')}</span>
        </span>
        <button class="btn pri" data-act="go" data-href="#/lesson/${c.id}/${firstLesson ? firstLesson.id : 'l1'}">${prog ? (S.lang === 'en' ? 'Continue' : 'كمّل') : t('startNow')}</button>`
      : `<span class="grow">
          ${priceHTML(c.price, 'lg')}
          ${c.oldPrice ? `<span style="display:block">${priceHTML(c.oldPrice, 'old')}</span>` : ''}
        </span>
        <button class="btn pri" data-act="subscribe" data-id="${c.id}">${c.free ? t('free') : t('subscribe')}</button>`}
    </div>
  </div>`;
};
