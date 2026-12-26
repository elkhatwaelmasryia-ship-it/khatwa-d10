/* ============================================================
   Views B — lesson · quiz · teachers · teacher · packages · store
   ============================================================ */

/* ---------------- lesson player ---------------- */
VIEWS.lesson = function (r) {
  const c = course(r.params[0]);
  if (!c) return `<div class="empty">${icon('book')}<p>${t('empty')}</p></div>`;
  if (!isEnrolled(c.id)) return `<div class="empty">${icon('lock')}<p>${S.lang === 'en' ? 'Subscribe to open this lesson' : 'الدرس ده مقفول — لازم اشتراك'}</p>
    <button class="btn pri mt16" data-act="go" data-href="#/course/${c.id}">${t('subscribe')}</button></div>`;
  const l = findLesson(c, r.params[1]) || allLessons(c)[0];
  const nx = nextLesson(c, l.id);
  const tab = S.lessonTab || 'attachments';
  const playing = !!S.playing;
  const pct = 34;
  const myRating = S.ratings[c.id] || 0;

  const panes = {
    attachments: `<div class="tabpane">
      ${[['pdf', 'مذكرة الدرس — PDF', '2.4 MB'], ['notes', 'ورقة ملخص الدرس', '480 KB'], ['download', 'مسائل إضافية محلولة', '1.1 MB']]
        .map(([ic, n, s]) => `<button class="att" data-act="soon" data-what="تحميل ${esc(n)}">
          <span class="ai">${icon(ic, 'sm')}</span>
          <span class="grow"><span class="an" style="display:block">${n}</span><span class="as">${s}</span></span>
          ${icon('download', 'sm')}
        </button>`).join('')}
    </div>`,
    quiz: `<div class="tabpane">
      <div class="card pad corners">
        <div class="between">
          <span class="kicker">QUIZ</span>
          <span class="chip neon">5 ${S.lang === 'en' ? 'questions' : 'أسئلة'}</span>
        </div>
        <h3 style="margin:9px 0 4px;font-size:14px">كويز — ${esc(l.t)}</h3>
        <p class="tiny" style="margin:0 0 12px">٥ أسئلة على الدرس، تصحيح فوري ومراجعة بعد النتيجة.</p>
        <button class="btn pri block" data-act="go" data-href="#/quiz/${c.id}">${S.lang === 'en' ? 'Start quiz' : 'ابدأ الكويز'}</button>
      </div>
    </div>`,
    notes: `<div class="tabpane">
      <label class="label">${S.lang === 'en' ? 'A note at the current second' : 'ملاحظة عند الثانية الحالية'}</label>
      <textarea class="input" id="noteInput" rows="3" placeholder="اكتب ملاحظتك هنا…"></textarea>
      <button class="btn pri block mt8" data-act="addNote" data-id="${c.id}">${icon('plus', 'sm')}${t('save')}</button>
      <div class="mt16">
        ${(S.notes[c.id] || []).map(n => `<div class="note-item">
          <div class="nt">${esc(n.at)}</div><p>${esc(n.t)}</p></div>`).join('') || `<p class="tiny">${t('empty')}</p>`}
      </div>
    </div>`,
    rating: `<div class="tabpane center">
      <p class="tiny">${S.lang === 'en' ? 'How was this lesson?' : 'الدرس ده كان عامل إيه؟'}</p>
      <div class="rate-stars">
        ${[1, 2, 3, 4, 5].map(i => `<button class="${myRating >= i ? 'on' : ''}" data-act="rate" data-id="${c.id}" data-v="${i}" aria-label="${i}">${solidIcon('star')}</button>`).join('')}
      </div>
      <p class="tiny">${myRating ? `${S.lang === 'en' ? 'You rated' : 'قيّمت'} ${myRating}/5` : (S.lang === 'en' ? 'Tap a star to rate' : 'اضغط نجمة للتقييم')}</p>
      <div class="card tight mt16" style="text-align:start">
        <div class="between">
          <span class="tiny">${S.lang === 'en' ? 'Course rating' : 'تقييم الكورس'}</span>
          ${starsHTML(c.rating, c.ratings)}
        </div>
      </div>
    </div>`,
    support: `<div class="tabpane">
      <div class="card pad">
        <h3 style="margin:0 0 4px;font-size:13.5px">${S.lang === 'en' ? 'Need help with this lesson?' : 'محتاج مساعدة في الدرس؟'}</h3>
        <p class="tiny" style="margin:0 0 12px">فريق الأكاديمية بيرد في أقل من ساعة في مواعيد العمل.</p>
        <button class="btn ghost block" data-act="go" data-href="#/support">${icon('chat', 'sm')}${S.lang === 'en' ? 'Open support' : 'افتح الدعم'}</button>
      </div>
    </div>`
  };

  return `
  <div class="player">
    <span class="player-tc mono">${esc(c.catLabel)} · ${esc(l.d)}</span>
    <div class="player-mid">
      <button class="player-btn ${playing ? 'playing' : ''}" data-act="togglePlay" aria-label="${playing ? 'pause' : 'play'}">${playing ? icon('pause') : icon('play')}</button>
    </div>
    <div class="player-bot">
      <span class="t mono">${playing ? '04:12' : '00:00'}</span>
      <span class="grow">${barHTML(playing ? 46 : pct, 'sm')}</span>
      <span class="t mono">${esc(l.d)}</span>
    </div>
  </div>

  <div class="lesson-hd">
    <span class="kicker">${esc(c.title)}</span>
    <h1>${esc(l.t)}</h1>
    <div class="hstack" style="gap:8px">
      <span class="chip ok">${icon('check', 'sm')}${S.lang === 'en' ? 'Lesson 1 of 8' : 'الدرس 1 من 8'}</span>
      <span class="chip">${esc(l.chapter)}</span>
    </div>
  </div>

  <div class="tabs">
    ${[['attachments', t('attachments')], ['quiz', t('quiz')], ['notes', t('notes')], ['rating', t('rating')], ['support', t('support')]]
      .map(([k, lb]) => `<button class="tabx ${tab === k ? 'on' : ''}" data-act="lessonTab" data-id="${k}">${lb}</button>`).join('')}
  </div>
  ${panes[tab] || panes.attachments}

  <div class="btn-row mt16">
    <button class="btn dark" data-act="go" data-href="#/course/${c.id}">${icon('back', 'sm')}${t('chapters')}</button>
    ${nx ? `<button class="btn pri" data-act="go" data-href="#/lesson/${c.id}/${nx.id}">${icon('fwd', 'sm')}${t('next')}</button>`
        : `<button class="btn dark" data-act="soon" data-what="الدرس الجاي">${S.lang === 'en' ? 'No more lessons yet' : 'مفيش دروس تانية لسه'}</button>`}
  </div>
  ${nx ? `<p class="tiny center" style="margin-top:7px">${S.lang === 'en' ? 'Next up' : 'اللي بعده'}: ${esc(nx.t)}</p>` : ''}
  `;
};

/* ---------------- quiz ---------------- */
VIEWS.quiz = function (r) {
  const cid = r.params[0];
  const c = course(cid);
  const bank = DATA.quizzes[cid];
  if (!c || !bank) return `<div class="empty">${icon('quiz')}<p>${t('empty')}</p></div>`;
  const st = S.quiz[cid] || { i: 0, ans: {}, done: false, review: false };
  const qs = bank.questions;
  const total = qs.length;

  if (st.done) {
    const score = qs.reduce((s, q, i) => s + (st.ans[i] === q.a ? 1 : 0), 0);
    const pct = Math.round(score / total * 100);
    const dash = 2 * Math.PI * 46;
    const off = dash * (1 - pct / 100);

    if (st.review) {
      return `<section>
        <div class="between mb12">
          <span class="kicker">REVIEW · ${esc(bank.title)}</span>
          <button class="btn xs dark" data-act="quizBack">${icon('back', 'sm')}${t('result')}</button>
        </div>
        ${qs.map((q, i) => {
          const ok = st.ans[i] === q.a;
          return `<div class="card pad mb12" style="border-inline-start:2px solid ${ok ? 'var(--ok)' : 'var(--danger)'}">
            <div class="between">
              <span class="chip ${ok ? 'ok' : ''}" style="${ok ? '' : 'border-color:rgba(255,77,109,.5);color:var(--danger)'}">${ok ? t('correct') : t('wrong')}</span>
              <span class="tiny mono">${i + 1}/${total}</span>
            </div>
            <p style="font-size:13px;font-weight:700;margin:8px 0">${esc(q.q)}</p>
            ${q.o.map((o, oi) => {
              const isAns = oi === q.a, isPick = st.ans[i] === oi;
              return `<div class="opt ${isAns ? 'right' : (isPick ? 'wrong' : '')}" style="margin-bottom:6px;padding:9px">
                <span class="ok">${isAns ? '✓' : (isPick ? '✕' : oi + 1)}</span><span>${esc(o)}</span></div>`;
            }).join('')}
            <div class="q-explain">${esc(q.e)}</div>
          </div>`;
        }).join('')}
        <div class="btn-row">
          <button class="btn dark" data-act="quizReview">${S.lang === 'en' ? 'Back to result' : 'رجوع للنتيجة'}</button>
          <button class="btn pri" data-act="quizRestart" data-id="${cid}">${t('retry')}</button>
        </div>
      </section>`;
    }

    return `<section class="center">
      <span class="kicker">RESULT</span>
      <div class="score-ring">
        <svg width="112" height="112" viewBox="0 0 112 112">
          <circle cx="56" cy="56" r="46" fill="none" stroke="rgba(255,255,255,.1)" stroke-width="6"/>
          <circle cx="56" cy="56" r="46" fill="none" stroke="var(--n1)" stroke-width="6" stroke-linecap="round"
            stroke-dasharray="${dash.toFixed(1)}" stroke-dashoffset="${off.toFixed(1)}"
            style="filter:drop-shadow(0 0 8px rgba(var(--n1-rgb),.9));transition:stroke-dashoffset .8s ease"/>
        </svg>
        <span class="v">${pct}%<small>${score}/${total}</small></span>
      </div>
      <h2 style="margin:0 0 4px;font-size:18px">${pct >= 80 ? (S.lang === 'en' ? 'Strong pass' : 'ممتاز، عدّيت') : pct >= 50 ? (S.lang === 'en' ? 'Passed, but revise' : 'عدّيت — بس راجع') : (S.lang === 'en' ? 'Needs another round' : 'محتاج جولة تانية')}</h2>
      <p class="tiny" style="margin:0 0 16px">${esc(bank.title)}</p>
      <div class="stats mb12">
        <div class="stat"><div class="v">${score}</div><div class="k">${t('correct')}</div></div>
        <div class="stat"><div class="v">${total - score}</div><div class="k">${t('wrong')}</div></div>
        <div class="stat"><div class="v">${pct}<small>%</small></div><div class="k">${t('result')}</div></div>
      </div>
      <div class="btn-row">
        <button class="btn dark" data-act="quizReview">${t('review')}</button>
        <button class="btn pri" data-act="quizRestart" data-id="${cid}">${t('retry')}</button>
      </div>
      <button class="btn ghost block mt12" data-act="go" data-href="#/lesson/${cid}/${(allLessons(c)[0] || {}).id}">${S.lang === 'en' ? 'Back to lesson' : 'رجوع للدرس'}</button>
    </section>`;
  }

  const i = Math.min(st.i, total - 1);
  const q = qs[i];
  const picked = st.ans[i];

  return `<section>
    <div class="quiz-top">
      <span class="kicker">${esc(bank.title)}</span>
      <span class="tiny mono">${i + 1}/${total}</span>
    </div>
    <div class="qbar">
      ${qs.map((_, qi) => {
        if (st.ans[qi] === undefined) return `<i class="${qi === i ? 'on' : ''}"></i>`;
        return `<i class="${st.ans[qi] === qs[qi].a ? 'good' : 'bad'}"></i>`;
      }).join('')}
    </div>

    <p class="q-text">${esc(q.q)}</p>
    ${q.o.map((o, oi) => `<button class="opt ${picked === oi ? 'sel' : ''}" data-act="quizPick" data-i="${oi}">
      <span class="ok">${String.fromCharCode(0x0661 + oi)}</span><span>${esc(o)}</span></button>`).join('')}

    <div class="btn-row mt16">
      ${i > 0 ? `<button class="btn dark" data-act="quizPrev">${icon('back', 'sm')}${t('prev')}</button>` : ''}
      <button class="btn pri" data-act="quizNext" ${picked === undefined ? 'disabled' : ''}>
        ${i === total - 1 ? (S.lang === 'en' ? 'Show result' : 'اعرض النتيجة') : t('next')}
      </button>
    </div>
    <p class="tiny center mt12">${S.lang === 'en' ? 'You can go back before submitting' : 'تقدر ترجع للسؤال اللي فات قبل التسليم'}</p>
  </section>`;
};

/* ---------------- teachers ---------------- */
VIEWS.teachers = function () {
  const mode = S.teachersView || 'list';
  const list = DATA.teachers.slice();
  return `<section>
    <div class="between mb12">
      <span class="tiny">${num(list.length)} ${t('teachers')}</span>
      <div class="seg" style="width:112px">
        <button class="${mode === 'list' ? 'on' : ''}" data-act="tview" data-id="list">${icon('list', 'sm')}</button>
        <button class="${mode === 'grid' ? 'on' : ''}" data-act="tview" data-id="grid">${icon('grid', 'sm')}</button>
      </div>
    </div>
    ${mode === 'grid'
      ? `<div class="tgrid">${list.map(tr => teacherCard(tr, 'grid')).join('')}</div>`
      : `<div class="vstack">${list.map(tr => teacherCard(tr, 'list')).join('')}</div>`}
  </section>`;
};

/* ---------------- teacher page ---------------- */
VIEWS.teacher = function (r) {
  const tr = teacher(r.params[0]);
  if (!tr) return `<div class="empty">${icon('users')}<p>${t('empty')}</p></div>`;
  const courses = DATA.courses.filter(c => c.teacher === tr.id);
  return `<section>
    <div class="tprofile corners">
      ${avForTeacher(tr, 'xl', 'glow')}
      <h1>${esc(nameOf(tr))} ${tr.verified ? `<span class="vbadge">${solidIcon('verified')}</span>` : ''}</h1>
      <div class="tp">${esc(S.lang === 'en' && tr.en_title ? tr.en_title : tr.title)}</div>
      <div class="hstack" style="justify-content:center;margin-top:8px;gap:14px">
        <span class="pill-row">${starsHTML(tr.rating)}</span>
        <span class="pill-row">${icon('users', 'sm')}${num(tr.students)} ${t('students')}</span>
      </div>
      <p class="tb">${esc(tr.bio)}</p>
      <div class="stats" style="margin-top:12px">
        <div class="stat"><div class="v">${num(tr.years)}<small>${S.lang === 'en' ? 'yr' : 'سنة'}</small></div><div class="k">${S.lang === 'en' ? 'experience' : 'خبرة'}</div></div>
        <div class="stat"><div class="v">${num(courses.length)}</div><div class="k">${t('courses')}</div></div>
        <div class="stat"><div class="v">${tr.rating}</div><div class="k">${t('rating')}</div></div>
      </div>
    </div>
  </section>

  <section class="sec">
    <div class="sec-head"><h2>${S.lang === 'en' ? 'Courses' : 'كورسات المحاضر'}</h2>
      <span class="tiny">${num(courses.length)}</span></div>
    <div class="vstack">
      ${courses.map(c => `<button class="tcard" style="align-items:stretch" data-act="go" data-href="#/course/${c.id}">
        <span style="width:64px;flex-shrink:0">${coverHTML(c.cover, { small: true, title: false, kicker: '' })}</span>
        <span class="grow">
          <span class="tn" style="display:block;font-size:12.5px">${esc(titleOf(c))}</span>
          <span class="ts">${num(c.lessons)} ${t('lessons')} · ${num(c.hours)} ${t('hours')}</span>
          <span class="between" style="margin-top:5px">${priceHTML(c.price)}${isEnrolled(c.id) ? `<span class="chip ok">${t('subscribed')}</span>` : ''}</span>
        </span>
      </button>`).join('')}
    </div>
  </section>

  <section class="sec">
    <div class="btn-row">
      <button class="btn dark" data-act="soon" data-what="متابعة المحاضر">${icon('plus', 'sm')}${S.lang === 'en' ? 'Follow' : 'متابعة'}</button>
      <button class="btn pri" data-act="go" data-href="#/courses">${t('courses')}</button>
    </div>
  </section>`;
};

/* ---------------- packages ---------------- */
VIEWS.packages = function () {
  return `<section>
    <div class="card tight between mb12" style="border-color:rgba(var(--n1-rgb),.35)">
      <div class="hstack">${icon('tag', 'sm')}<span class="tiny">${S.lang === 'en' ? 'Bundles save up to 25%' : 'الباقات بتوفّر لحد ٢٥٪'}</span></div>
      <span class="chip neon">${S.lang === 'en' ? 'Limited' : 'عرض محدود'}</span>
    </div>
    ${DATA.packages.map(p => `<div class="pkg ${p.hot ? 'hot' : ''}">
      <div class="pkg-banner">
        <span class="pkg-tag chip ${p.hot ? 'neon' : ''}">${esc(p.tag)}</span>
        <p class="pkg-t">${esc(titleOf(p))}</p>
        <p class="pkg-s">${esc(p.sub)}</p>
      </div>
      <div class="pkg-bd">
        ${p.items.map(it => `<div class="pkg-li">${icon('check', 'sm')}<span>${esc(it)}</span></div>`).join('')}
        <div class="pkg-foot">
          <div>
            ${priceHTML(p.price, 'lg')}
            ${p.oldPrice ? `<span style="display:block">${priceHTML(p.oldPrice, 'old')}</span>` : ''}
          </div>
          <div style="text-align:end">
            <span class="tiny" style="display:block">${num(p.courses)} ${S.lang === 'en' ? 'courses' : 'كورسات'} · ${num(p.months)} ${S.lang === 'en' ? 'months' : 'شهور'}</span>
            <button class="btn sm pri mt8" data-act="pkgBuy" data-id="${p.id}">${t('subscribe')}</button>
          </div>
        </div>
      </div>
    </div>`).join('')}
    <p class="tiny center mt12">${S.lang === 'en' ? 'All prices in Egyptian pounds, tax included.' : 'كل الأسعار بالجنيه المصري وشاملة الضريبة.'}</p>
  </section>`;
};

/* ---------------- store ---------------- */
VIEWS.store = function () {
  const cc = cartCount();
  return `<section>
    <div class="card tight between mb12">
      <div class="hstack">${icon('bag', 'sm')}<span class="tiny">${S.lang === 'en' ? 'Delivered to your address' : 'التوصيل لعنوانك'}</span></div>
      <button class="btn xs dark" data-act="openCart">${icon('cart', 'sm')}${t('cart')}${cc ? ` · ${cc}` : ''}</button>
    </div>
    <div class="grid-2">
      ${DATA.products.map(p => `<div class="prod">
        <div class="prod-img">${icon(p.kind === 'book' ? 'book' : p.kind === 'notes' ? 'notes' : p.kind === 'file' ? 'download' : p.kind === 'tool' ? 'settings' : 'bag')}
          <span class="chip" style="position:absolute;top:7px;inset-inline-end:7px">${esc(p.note)}</span>
        </div>
        <div class="prod-bd">
          <p class="prod-t">${esc(S.lang === 'en' && p.en ? p.en : p.title)}</p>
          <div class="prod-f">
            ${priceHTML(p.price)}
            <button class="btn xs dark" data-act="addCart" data-id="${p.id}">${icon('plus', 'sm')}</button>
          </div>
        </div>
      </div>`).join('')}
    </div>
    <p class="tiny center mt16">${S.lang === 'en' ? 'Digital items arrive by email right after checkout.' : 'المنتجات الرقمية بتوصل على إيميلك بعد الشراء فورًا.'}</p>
  </section>`;
};
