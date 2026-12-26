/* ============================================================
   Actions — كل التفاعلات
   ============================================================ */
let searchTimer = null;

function quizState(cid) {
  if (!S.quiz[cid]) S.quiz[cid] = { i: 0, ans: {}, done: false, review: false };
  return S.quiz[cid];
}

function paySheet(title, amount, onDone) {
  const methods = [
    ['card', S.lang === 'en' ? 'Visa / Mastercard' : 'فيزا / ماستركارد', ''],
    ['wallet', S.lang === 'en' ? 'Wallet balance' : 'رصيد المحفظة', `${num(S.wallet)} ${t('price')}`],
    ['phone', 'فودافون كاش / إنستا باي', ''],
    ['bag', 'فوري', ''],
    ['zap', 'Apple Pay', '']
  ];
  openSheet(`
    <h3>${esc(title)}</h3>
    <p class="sub">${S.lang === 'en' ? 'Total' : 'الإجمالي'} · ${priceHTML(amount, 'lg')}</p>
    <div class="menu" style="border:0">
      ${methods.map(([ic, label, sub]) => `<button class="menu-row" data-act="payMethod" data-m="${esc(label)}">
        <span class="mi">${icon(ic)}</span>
        <span class="mt">${esc(label)}${sub ? `<span class="ms" style="display:block">${sub}</span>` : ''}</span>
        <span class="mc">${icon('fwd')}</span>
      </button>`).join('')}
    </div>
    <p class="tiny mt12">${S.lang === 'en' ? 'Demo build — payment providers are not connected yet.' : 'نسخة تجريبية — بوابات الدفع لسه مش متوصّلة.'}</p>
  `);
}

function cartSheet() {
  if (!S.cart.length) {
    openSheet(`<h3>${t('cart')}</h3><p class="sub">${t('empty')}</p>
      <button class="btn pri block" data-act="closeSheet">${t('store')}</button>`);
    return;
  }
  const total = cartTotal();
  openSheet(`
    <h3>${t('cart')} · ${cartCount()}</h3>
    <p class="sub">${S.lang === 'en' ? 'Digital items arrive by email.' : 'المنتجات الرقمية بتوصل على إيميلك.'}</p>
    ${S.cart.map(it => {
      const p = product(it.id);
      if (!p) return '';
      return `<div class="cart-line">
        <span class="ti" style="width:34px;height:34px;display:grid;place-items:center;border:1px solid var(--line-2);color:var(--n1)">${icon('bag', 'sm')}</span>
        <span class="grow">
          <span style="display:block;font-size:12.5px;font-weight:700">${esc(p.title)}</span>
          ${priceHTML(p.price)}
        </span>
        <span class="qty">
          <button data-act="qty" data-id="${p.id}" data-d="-1">${icon('minus', 'sm')}</button>
          <span>${it.qty}</span>
          <button data-act="qty" data-id="${p.id}" data-d="1">${icon('plus', 'sm')}</button>
        </span>
      </div>`;
    }).join('')}
    <div class="between mt12" style="padding-top:10px;border-top:1px solid var(--line)">
      <span class="tiny">${t('total')}</span>
      ${priceHTML(total, 'lg')}
    </div>
    <button class="btn pri block mt12" data-act="checkout">${t('checkout')}</button>
    <p class="tiny mt8">${S.lang === 'en' ? 'Wallet balance' : 'رصيد المحفظة'}: ${num(S.wallet)} ${t('price')}</p>
  `);
}

document.addEventListener('click', function (e) {
  const el = e.target.closest('[data-act]');
  if (!el) return;
  const act = el.getAttribute('data-act');
  const id = el.getAttribute('data-id');
  const href = el.getAttribute('data-href');

  switch (act) {
    case 'go': if (href) go(href); break;
    case 'back': back(); break;
    case 'closeSheet': closeSheet(); break;
    case 'soon': e.preventDefault(); soon(el.getAttribute('data-what') || ''); break;

    case 'skipSplash':
      S.seenSplash = true; save(); go(S.auth ? '#/home' : '#/auth'); break;

    case 'role':
      S.authRole = id; save(); render(); break;

    case 'login': {
      const f = document.querySelector('.auth-form');
      const email = (f && f.querySelector('[name=email]') && f.querySelector('[name=email]').value) || 'ahmed.mahmoud@example.com';
      S.auth = { name: 'أحمد محمود', email: email, role: S.authRole || 'student' };
      S.seenSplash = true; save();
      go('#/home');
      toast(S.lang === 'en' ? 'Welcome back' : 'أهلًا بيك تاني');
      break;
    }
    case 'logout':
      S.auth = null; save(); go('#/auth'); break;

    case 'filter': S.filter = id; save(); render(); break;
    case 'sort': S.sort = id; save(); render(); break;
    case 'cat': S.filter = id; save(); go('#/courses'); break;
    case 'tview': S.teachersView = id; save(); render(); break;

    case 'save': {
      const i = S.saved.indexOf(id);
      if (i > -1) { S.saved.splice(i, 1); toast(S.lang === 'en' ? 'Removed from saved' : 'اتشال من المحفوظات'); }
      else { S.saved.push(id); toast(S.lang === 'en' ? 'Saved' : 'اتحفظ في المحفوظات'); }
      save(); render(); break;
    }

    case 'chapter': {
      const k = el.getAttribute('data-key');
      S.openChapters[k] = !S.openChapters[k]; save(); render(); break;
    }

    case 'subscribe': {
      const c = course(id);
      if (!c) break;
      if (c.free) {
        if (S.enrolled.indexOf(c.id) < 0) S.enrolled.push(c.id);
        save();
        toast(S.lang === 'en' ? 'Free course unlocked' : 'الكورس المجاني اتفتح');
        go('#/course/' + c.id);
        break;
      }
      paySheet(`${t('subscribe')} — ${titleOf(c)}`, c.price);
      break;
    }
    case 'pkgBuy': {
      const p = pkg(id);
      if (!p) break;
      paySheet(`${t('subscribe')} — ${titleOf(p)}`, p.price);
      break;
    }
    case 'payMethod': {
      const m = el.getAttribute('data-m');
      closeSheet();
      toast(`${m} — ${t('soon')}`);
      break;
    }

    case 'addCart': {
      const it = S.cart.find(x => x.id === id);
      if (it) it.qty += 1; else S.cart.push({ id: id, qty: 1 });
      save();
      toast(S.lang === 'en' ? 'Added to cart' : 'اتضاف للسلة');
      render();
      break;
    }
    case 'openCart': cartSheet(); break;
    case 'qty': {
      const d = Number(el.getAttribute('data-d'));
      const it = S.cart.find(x => x.id === id);
      if (!it) break;
      it.qty += d;
      if (it.qty <= 0) S.cart = S.cart.filter(x => x.id !== id);
      save(); cartSheet(); render(); break;
    }
    case 'checkout': {
      const total = cartTotal();
      if (total <= 0) break;
      if (S.wallet >= total) {
        S.wallet -= total;
        S.orders.push({ at: new Date().toISOString(), total: total, items: S.cart.slice() });
        S.cart = [];
        save(); closeSheet(); render();
        toast(S.lang === 'en' ? 'Order placed — paid from wallet' : 'تم الشراء — اتخصم من المحفظة');
      } else {
        closeSheet();
        paySheet(S.lang === 'en' ? 'Checkout' : 'إتمام الشراء', total);
      }
      break;
    }

    case 'lessonTab': S.lessonTab = id; save(); render(); break;
    case 'togglePlay': S.playing = !S.playing; render(); break;
    case 'addNote': {
      const ta = $('#noteInput');
      const txt = ta && ta.value.trim();
      if (!txt) { toast(S.lang === 'en' ? 'Write a note first' : 'اكتب ملاحظة الأول'); break; }
      S.notes[id] = S.notes[id] || [];
      S.notes[id].push({ t: txt, at: (S.lang === 'en' ? 'Today' : 'النهاردة') });
      save(); render(); toast(S.lang === 'en' ? 'Note saved' : 'الملاحظة اتحفظت');
      break;
    }
    case 'rate': {
      S.ratings[id] = Number(el.getAttribute('data-v'));
      save(); render(); toast(t('thanks'));
      break;
    }

    case 'quizPick': {
      const st = quizState(location.hash.split('/')[2]);
      st.ans[st.i] = Number(el.getAttribute('data-i'));
      save(); render(); break;
    }
    case 'quizNext': {
      const cid = location.hash.split('/')[2];
      const st = quizState(cid);
      const total = DATA.quizzes[cid].questions.length;
      if (st.i >= total - 1) { st.done = true; st.review = false; }
      else st.i += 1;
      save(); render(); break;
    }
    case 'quizPrev': {
      const st = quizState(location.hash.split('/')[2]);
      if (st.i > 0) st.i -= 1;
      save(); render(); break;
    }
    case 'quizRestart': {
      S.quiz[id] = { i: 0, ans: {}, done: false, review: false };
      save(); render(); break;
    }
    case 'quizReview': {
      const st = quizState(location.hash.split('/')[2]);
      st.review = true; save(); render(); break;
    }
    case 'quizBack': {
      const st = quizState(location.hash.split('/')[2]);
      st.review = false; save(); render(); break;
    }

    case 'readAll':
      S.notifRead = DATA.notifs.map(n => n.id); save(); render(); break;
    case 'openNotif': {
      if (S.notifRead.indexOf(id) < 0) S.notifRead.push(id);
      save();
      if (href) go(href); else render();
      break;
    }

    case 'theme':
      S.theme = S.theme === 'dark' ? 'light' : 'dark'; save(); applyAppearance(); render();
      toast(S.theme === 'dark' ? (S.lang === 'en' ? 'Dark mode on' : 'الوضع الليلي اتفعّل') : (S.lang === 'en' ? 'Light mode on' : 'الوضع الفاتح اتفعّل'));
      break;
    case 'accent': S.accent = id; save(); applyAppearance(); render(); break;
    case 'lang': S.lang = id; save(); applyAppearance(); render(); break;
    case 'toggleNotif': S.notificationsOn = !S.notificationsOn; save(); render(); break;
    case 'toggleAutoplay': S.autoplay = !S.autoplay; save(); render(); break;

    case 'ticket': {
      const ta = $('#ticketBody');
      const txt = ta && ta.value.trim();
      if (!txt) { toast(S.lang === 'en' ? 'Write the issue first' : 'اكتب المشكلة الأول'); break; }
      S.tickets.push(new Date().toLocaleDateString('en-GB'));
      save(); render();
      toast(S.lang === 'en' ? 'Ticket sent — we will reply by email' : 'التذكرة اتبعتت — هنرد على إيميلك');
      break;
    }
    case 'faq': {
      const box = $('#faq' + id);
      if (box) box.classList.toggle('open');
      break;
    }
    case 'admTab': S.adminTab = id; save(); render(); break;
    case 'topup': paySheet(S.lang === 'en' ? 'Top up wallet' : 'شحن المحفظة', 200); break;
  }
});

/* search input */
document.addEventListener('input', function (e) {
  const el = e.target;
  if (el && el.id === 'courseSearch') {
    S.search = el.value;
    save();
    clearTimeout(searchTimer);
    searchTimer = setTimeout(() => {
      render();
      const again = $('#courseSearch');
      if (again) { again.focus(); const v = again.value; again.value = ''; again.value = v; }
    }, 220);
  }
});

/* keyboard escape closes the sheet */
document.addEventListener('keydown', function (e) {
  if (e.key === 'Escape') closeSheet();
});
