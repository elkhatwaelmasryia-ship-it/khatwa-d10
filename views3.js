/* ============================================================
   Views C — account · myCourses · saved · notifications · wallet
             settings · support · admin
   ============================================================ */

/* ---------------- account ---------------- */
VIEWS.account = function () {
  const name = (S.auth && S.auth.name) || 'أحمد محمود';
  const email = (S.auth && S.auth.email) || 'ahmed.mahmoud@example.com';
  const unread = DATA.notifs.filter(n => n.unread && S.notifRead.indexOf(n.id) < 0).length;
  const rows = [
    ['book', t('myCourses'), `${S.enrolled.length} ${S.lang === 'en' ? 'courses' : 'كورسات'}`, '#/myCourses'],
    ['bookmark', t('saved'), `${S.saved.length}`, '#/saved'],
    ['bell', t('notifications'), unread ? `${unread} ${S.lang === 'en' ? 'new' : 'جديد'}` : '', '#/notifications', unread],
    ['wallet', t('wallet'), `${num(S.wallet)} ${t('price')}`, '#/wallet'],
    ['settings', t('settings'), '', '#/settings'],
    ['support', t('support'), DATA.academy.hours, '#/support'],
    ['chart', t('admin'), S.lang === 'en' ? 'demo view' : 'عرض تجريبي', '#/admin']
  ];
  return `<section>
    <div class="profile corners">
      <div class="hstack">
        ${avForUser('xl', 'glow')}
        <div class="grow">
          <h1 class="profile-name">${esc(name)}</h1>
          <div class="profile-sub">${esc(email)}</div>
          <div class="chiprow" style="margin-top:7px">
            <span class="chip neon">${icon('user', 'sm')}${S.lang === 'en' ? 'Student' : 'طالب'}</span>
            <span class="chip ok">${icon('shield', 'sm')}${S.lang === 'en' ? 'Verified' : 'موثّق'}</span>
          </div>
        </div>
      </div>
      <div class="stats mt12">
        <div class="stat"><div class="v">365<small>${S.lang === 'en' ? 'steps' : 'خطوة'}</small></div><div class="k">${S.lang === 'en' ? 'points' : 'نقاطك'}</div></div>
        <div class="stat"><div class="v">${S.enrolled.length}</div><div class="k">${t('courses')}</div></div>
        <div class="stat"><div class="v">${num(S.wallet)}<small>${t('price')}</small></div><div class="k">${t('wallet')}</div></div>
      </div>
    </div>
  </section>

  <section class="sec">
    <div class="menu">
      ${rows.map(([ic, label, sub, href, badge]) => `<button class="menu-row" data-act="go" data-href="${href}">
        <span class="mi">${icon(ic)}</span>
        <span class="mt">${esc(label)}${sub ? `<span class="ms" style="display:block">${esc(sub)}</span>` : ''}</span>
        ${badge ? `<span class="badge">${badge}</span>` : ''}
        <span class="mc">${icon('fwd')}</span>
      </button>`).join('')}
    </div>
  </section>

  <section class="sec">
    <div class="card tight between">
      <span class="tiny">${S.lang === 'en' ? 'Signed in as' : 'مسجّل بحساب'} ${esc(email)}</span>
      <button class="btn xs danger" data-act="logout">${icon('logout', 'sm')}${t('logout')}</button>
    </div>
    <p class="tiny center mt12">${esc(DATA.academy.name)} · ${esc(DATA.academy.line)} · v1.0</p>
  </section>`;
};

/* ---------------- my courses ---------------- */
VIEWS.myCourses = function () {
  const list = S.enrolled.map(id => course(id)).filter(Boolean);
  return `<section>
    ${list.length ? `<div class="vstack">
      ${list.map(c => {
        const p = (S.progress[c.id] && S.progress[c.id].pct) || 0;
        const lid = S.progress[c.id] && S.progress[c.id].lesson;
        const l = lid ? findLesson(c, lid) : allLessons(c)[0];
        return `<button class="continue corners" data-act="go" data-href="#/lesson/${c.id}/${l ? l.id : 'l1'}">
          <span class="ccov">${icon('play')}</span>
          <span class="grow">
            <p class="ct">${esc(titleOf(c))}</p>
            <div class="cm">${esc(l ? l.t : '')} · ${p}%</div>
            ${barHTML(p)}
          </span>
          <span class="chip ${p >= 100 ? 'ok' : 'neon'}">${p >= 100 ? (S.lang === 'en' ? 'Done' : 'خلصت') : `${p}%`}</span>
        </button>`;
      }).join('')}
    </div>` : `<div class="empty">${icon('book')}<p>${t('empty')}</p>
      <button class="btn pri mt16" data-act="go" data-href="#/courses">${t('courses')}</button></div>`}
  </section>`;
};

/* ---------------- saved ---------------- */
VIEWS.saved = function () {
  const list = S.saved.map(id => course(id)).filter(Boolean);
  return `<section>
    ${list.length ? `<div class="vstack">
      ${list.map(c => `<button class="tcard" data-act="go" data-href="#/course/${c.id}">
        <span style="width:76px;flex-shrink:0">${coverHTML(c.cover, { small: true, title: false })}</span>
        <span class="grow">
          <span class="tn" style="display:block;font-size:12.5px">${esc(titleOf(c))}</span>
          <span class="ts">${esc(c.catLabel)} · ${num(c.lessons)} ${t('lessons')}</span>
          <span class="between" style="margin-top:5px">${priceHTML(c.price)}<span class="chip">${icon('bookmark', 'sm')}</span></span>
        </span>
      </button>`).join('')}
    </div>` : `<div class="empty">${icon('bookmark')}<p>${t('empty')}</p>
      <button class="btn pri mt16" data-act="go" data-href="#/courses">${t('courses')}</button></div>`}
  </section>`;
};

/* ---------------- notifications ---------------- */
VIEWS.notifications = function () {
  const unread = DATA.notifs.filter(n => n.unread && S.notifRead.indexOf(n.id) < 0).length;
  return `<section>
    <div class="between mb12">
      <span class="tiny">${unread ? `${unread} ${S.lang === 'en' ? 'unread' : 'غير مقروء'}` : (S.lang === 'en' ? 'All read' : 'كله مقروء')}</span>
      <button class="btn xs dark" data-act="readAll" ${unread ? '' : 'disabled'}>${icon('check', 'sm')}${t('markAllRead')}</button>
    </div>
    ${DATA.notifs.map(n => {
      const isUnread = n.unread && S.notifRead.indexOf(n.id) < 0;
      return `<button class="notif ${isUnread ? 'unread' : ''}" style="width:100%;text-align:start;font-family:inherit;color:inherit;cursor:pointer"
        data-act="openNotif" data-id="${n.id}" data-href="${n.href}">
        <span class="ni">${icon(n.icon, 'sm')}</span>
        <span class="grow">
          <p class="nt">${esc(n.title)}</p>
          <p class="nb">${esc(n.body)}</p>
          <div class="nd">${esc(n.at)}</div>
        </span>
        ${isUnread ? `<span class="dot-live" style="margin-top:5px"></span>` : ''}
      </button>`;
    }).join('')}
  </section>`;
};

/* ---------------- wallet ---------------- */
VIEWS.wallet = function () {
  const spent = DATA.tx.filter(x => x.dir === 'out').reduce((s, x) => s + x.amount, 0);
  return `<section>
    <div class="wallet-card corners">
      <div class="between">
        <span class="kicker">${S.lang === 'en' ? 'BALANCE' : 'الرصيد المتاح'}</span>
        ${icon('card', 'sm')}
      </div>
      <div class="bal mono">${num(S.wallet)}<small>${t('price')}</small></div>
      <div class="hstack" style="margin-top:10px;gap:7px">
        <button class="btn sm pri" data-act="topup">${icon('plus', 'sm')}${S.lang === 'en' ? 'Top up' : 'شحن الرصيد'}</button>
        <button class="btn sm dark" data-act="go" data-href="#/store">${t('store')}</button>
      </div>
    </div>
  </section>

  <section class="sec">
    <div class="stats">
      <div class="stat"><div class="v">${num(spent)}<small>${t('price')}</small></div><div class="k">${S.lang === 'en' ? 'spent' : 'مصروف'}</div></div>
      <div class="stat"><div class="v">${num(345)}<small>${t('price')}</small></div><div class="k">${S.lang === 'en' ? 'topped up' : 'مشحون'}</div></div>
      <div class="stat"><div class="v">${DATA.tx.length}</div><div class="k">${S.lang === 'en' ? 'moves' : 'حركة'}</div></div>
    </div>
  </section>

  <section class="sec">
    <div class="sec-head"><h2>${S.lang === 'en' ? 'Transactions' : 'حركة المحفظة'}</h2></div>
    <div class="card pad">
      ${DATA.tx.map(x => `<div class="tx">
        <span class="ti">${icon(x.dir === 'in' ? 'download' : 'bag', 'sm')}</span>
        <span class="grow"><span class="tt" style="display:block">${esc(x.t)}</span><span class="td">${esc(x.d)}</span></span>
        <span class="ta ${x.dir}">${x.dir === 'in' ? '+' : '−'}${num(x.amount)}</span>
      </div>`).join('')}
    </div>
  </section>`;
};

/* ---------------- settings ---------------- */
VIEWS.settings = function () {
  return `<section>
    <div class="card mb12">
      <div class="set-row">
        <span class="mi" style="color:var(--n1)">${icon('eye')}</span>
        <span class="st"><span class="stt" style="display:block">${t('darkMode')}</span><span class="sss">${S.theme === 'dark' ? (S.lang === 'en' ? 'On' : 'مفعّل') : (S.lang === 'en' ? 'Off' : 'مقفول')}</span></span>
        <button class="switch ${S.theme === 'dark' ? 'on' : ''}" data-act="theme" role="switch" aria-checked="${S.theme === 'dark'}"><i></i></button>
      </div>
      <div class="set-row">
        <span class="mi" style="color:var(--n1)">${icon('bell')}</span>
        <span class="st"><span class="stt" style="display:block">${S.lang === 'en' ? 'Notifications' : 'الإشعارات'}</span><span class="sss">${S.lang === 'en' ? 'Lesson alerts & offers' : 'تنبيهات الدروس والعروض'}</span></span>
        <button class="switch ${S.notificationsOn ? 'on' : ''}" data-act="toggleNotif" role="switch" aria-checked="${S.notificationsOn}"><i></i></button>
      </div>
      <div class="set-row">
        <span class="mi" style="color:var(--n1)">${icon('play')}</span>
        <span class="st"><span class="stt" style="display:block">${S.lang === 'en' ? 'Autoplay next lesson' : 'تشغيل الدرس التالي تلقائيًا'}</span><span class="sss">${S.lang === 'en' ? 'Keeps the flow going' : 'يكمّل المشاهدة من غير ما تلمس'}</span></span>
        <button class="switch ${S.autoplay ? 'on' : ''}" data-act="toggleAutoplay" role="switch" aria-checked="${S.autoplay}"><i></i></button>
      </div>
    </div>
  </section>

  <section class="sec">
    <div class="sec-head"><h2>${t('accent')}</h2>
      <span class="tiny">${esc((DATA.accents.find(a => a.id === S.accent) || {}).label || '')}</span></div>
    <div class="accents">
      ${DATA.accents.map(a => `<button class="sw ${S.accent === a.id ? 'on' : ''}" style="color:${a.hex}" data-act="accent" data-id="${a.id}" aria-label="${esc(a.label)}"><i style="background:${a.hex}"></i></button>`).join('')}
    </div>
    <p class="tiny mt8">${S.lang === 'en' ? 'The accent recolours buttons, glow and highlights across the app.' : 'لون الأكسنت بيمشي على الأزرار والتوهج والتمييزات في كل الشاشات.'}</p>
  </section>

  <section class="sec">
    <div class="sec-head"><h2>${t('language')}</h2></div>
    <div class="langseg">
      <button class="${S.lang === 'ar' ? 'on' : ''}" data-act="lang" data-id="ar">العربية</button>
      <button class="${S.lang === 'en' ? 'on' : ''}" data-act="lang" data-id="en">English</button>
    </div>
  </section>

  <section class="sec">
    <div class="menu">
      <button class="menu-row" data-act="go" data-href="#/support"><span class="mi">${icon('support')}</span><span class="mt">${t('support')}</span><span class="mc">${icon('fwd')}</span></button>
      <button class="menu-row" data-act="soon" data-what="سياسة الخصوصية"><span class="mi">${icon('shield')}</span><span class="mt">${S.lang === 'en' ? 'Privacy' : 'الخصوصية'}</span><span class="mc">${icon('fwd')}</span></button>
      <button class="menu-row" data-act="soon" data-what="الشروط والأحكام"><span class="mi">${icon('notes')}</span><span class="mt">${S.lang === 'en' ? 'Terms' : 'الشروط والأحكام'}</span><span class="mc">${icon('fwd')}</span></button>
    </div>
  </section>

  <section class="sec">
    <div class="card tight center">
      <div class="plate plate--mark" style="margin:0 auto 8px"><img src="logo.png" alt="${esc(DATA.academy.name)}"></div>
      <p class="tiny" style="margin:0">${esc(DATA.academy.name)} · v1.0 · ${S.lang === 'en' ? 'demo build' : 'نسخة تجريبية'}</p>
    </div>
  </section>`;
};

/* ---------------- support ---------------- */
VIEWS.support = function () {
  return `<section>
    <div class="card pad corners">
      <div class="hstack">
        <span class="av md">${icon('support')}</span>
        <div class="grow">
          <h3 style="margin:0;font-size:14px">${S.lang === 'en' ? 'We are with you, Ahmed' : 'احنا معاك يا أحمد'}</h3>
          <p class="tiny" style="margin:0">${S.lang === 'en' ? 'Average reply under an hour' : 'متوسط الرد أقل من ساعة'}</p>
        </div>
        <span class="dot-live"></span>
      </div>
      <div class="btn-row mt12">
        <a class="btn dark" href="tel:${esc(DATA.academy.support.replace(/\s/g, ''))}">${icon('phone', 'sm')}${S.lang === 'en' ? 'Call' : 'اتصل'}</a>
        <a class="btn dark" href="mailto:${esc(DATA.academy.email)}">${icon('mail', 'sm')}${S.lang === 'en' ? 'Email' : 'إيميل'}</a>
      </div>
      <button class="btn ghost block mt8" data-act="soon" data-what="شات واتساب">${icon('chat', 'sm')}${S.lang === 'en' ? 'WhatsApp chat' : 'شات واتساب'}</button>
    </div>
  </section>

  <section class="sec">
    <div class="sec-head"><h2>${S.lang === 'en' ? 'Open a ticket' : 'افتح تذكرة'}</h2></div>
    <div class="card pad">
      <label class="label">${S.lang === 'en' ? 'What is the issue?' : 'إيه المشكلة؟'}</label>
      <textarea class="input" id="ticketBody" rows="3" placeholder="${S.lang === 'en' ? 'Describe it in a line or two…' : 'اكتبها في سطر أو اتنين…'}"></textarea>
      <button class="btn pri block mt8" data-act="ticket">${icon('send', 'sm')}${t('send')}</button>
      ${S.tickets.length ? `<p class="tiny mt8">${S.tickets.length} ${S.lang === 'en' ? 'tickets sent — last at ' : 'تذكرة مبعوتة — آخرها '}${esc(S.tickets[S.tickets.length - 1])}</p>` : ''}
    </div>
  </section>

  <section class="sec">
    <div class="sec-head"><h2>${S.lang === 'en' ? 'FAQ' : 'أسئلة متكررة'}</h2></div>
    ${DATA.faq.map((f, i) => `<div class="faq" id="faq${i}">
      <button class="faq-hd" data-act="faq" data-id="${i}">${esc(f.q)}${icon('chev', 'sm')}</button>
      <div class="faq-bd">${esc(f.a)}</div>
    </div>`).join('')}
  </section>

  <section class="sec">
    <div class="card tight">
      <div class="between"><span class="tiny">${S.lang === 'en' ? 'Working hours' : 'مواعيد العمل'}</span><span class="tiny">${esc(DATA.academy.hours)}</span></div>
      <hr class="hairline">
      <div class="between"><span class="tiny">${S.lang === 'en' ? 'Academy line' : 'خط الأكاديمية'}</span><span class="tiny mono">${esc(DATA.academy.phone)}</span></div>
      <hr class="hairline">
      <div class="between"><span class="tiny">${S.lang === 'en' ? 'Address' : 'العنوان'}</span><span class="tiny">${esc(DATA.academy.address)}</span></div>
    </div>
  </section>`;
};

/* ---------------- admin ---------------- */
VIEWS.admin = function () {
  const tab = S.adminTab || 'overview';
  const max = Math.max.apply(null, DATA.admin.chart.map(c => c.v));
  return `<section>
    <div class="adm-tabs">
      <button class="${tab === 'overview' ? 'on' : ''}" data-act="admTab" data-id="overview">${S.lang === 'en' ? 'Overview' : 'نظرة عامة'}</button>
      <button class="${tab === 'students' ? 'on' : ''}" data-act="admTab" data-id="students">${S.lang === 'en' ? 'Students' : 'الطلاب'}</button>
    </div>

    ${tab === 'overview' ? `
      <div class="kpis">
        ${DATA.admin.kpis.map(k => `<div class="kpi corners">
          <div class="kv mono">${esc(k.v)}${k.unit ? `<small>${esc(k.unit)}</small>` : ''}</div>
          <div class="kk">${esc(k.k)}</div>
          <div class="kd ${k.up ? '' : 'down'}">${esc(k.d)}</div>
        </div>`).join('')}
      </div>

      <div class="card pad mt12">
        <div class="between mb8">
          <span class="kicker">${S.lang === 'en' ? 'ENROLLMENTS / WEEK' : 'الاشتراكات / الأسبوع'}</span>
          <span class="chip neon">+11.2%</span>
        </div>
        <div class="chart">
          ${DATA.admin.chart.map(c => `<div class="col">
            <span class="cl mono">${c.v}</span>
            <span class="cb" style="height:${Math.round(c.v / max * 74)}%"></span>
            <span class="cl">${esc(c.l)}</span>
          </div>`).join('')}
        </div>
      </div>

      <div class="sec">
        <div class="sec-head"><h2>${S.lang === 'en' ? 'Top courses' : 'أعلى الكورسات'}</h2></div>
        <div class="card pad">
          ${DATA.admin.courses.map(c => `<div class="stu">
            <span class="grow"><span class="sn" style="display:block">${esc(c.n)}</span>
              <span class="sc">${num(c.e)} ${t('students')}</span></span>
            <span class="sv">${starsHTML(c.r)}</span>
          </div>`).join('')}
        </div>
      </div>

      <div class="sec">
        <div class="btn-row">
          <button class="btn dark" data-act="soon" data-what="تصدير التقرير">${icon('download', 'sm')}${S.lang === 'en' ? 'Export' : 'تصدير'}</button>
          <button class="btn pri" data-act="admTab" data-id="students">${icon('users', 'sm')}${S.lang === 'en' ? 'Students' : 'الطلاب'}</button>
        </div>
      </div>
    ` : `
      <div class="card pad">
        <div class="between mb8">
          <span class="kicker">${S.lang === 'en' ? 'LATEST 6' : 'آخر ٦ طلاب'}</span>
          <span class="chip">${num(1284)} ${t('students')}</span>
        </div>
        ${DATA.admin.students.map(s => `<div class="stu">
          ${avHTML(s.n.split(' ')[0].charAt(0) + ' ' + (s.n.split(' ')[1] || '').charAt(0), 'sm')}
          <span class="grow">
            <span class="sn" style="display:block">${esc(s.n)}</span>
            <span class="sc">${esc(s.c)}</span>
          </span>
          <span class="sv">
            <span class="mono">${s.p}%</span>
            <span class="tiny" style="display:block;color:${s.s === 'نشط' ? 'var(--ok)' : 'var(--danger)'}">${esc(s.s)}</span>
          </span>
        </div>`).join('')}
      </div>
      <div class="card tight mt12">
        <div class="between"><span class="tiny">${S.lang === 'en' ? 'Completion rate' : 'نسبة إتمام الدروس'}</span><span class="mono tiny">68%</span></div>
        <div class="mt8">${barHTML(68)}</div>
        <div class="between mt12"><span class="tiny">${S.lang === 'en' ? 'Churn this month' : 'طلاب سايبين الشهر ده'}</span><span class="mono tiny">93</span></div>
        <div class="mt8">${barHTML(7)}</div>
      </div>
    `}
  </section>`;
};
