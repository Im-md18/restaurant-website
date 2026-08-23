// ================================================
// FireFly — script.js
// Deles av: index / menu / about / contact /
//           booking / thanks / minkonto
// ================================================


// ── FELLES MENYDATA FOR BESTILLING ────────────────
// Én datakilde brukes både på booking-siden og i bestillingsboblen.
window.FIREFLY_MENU = [
  { id:1, name:'Burger',       price:150, desc:'Saftig burger med pommes frites og husets dressing.',       cat:'main',    tag:'🔥 Populær', emoji:'🍔' },
  { id:2, name:'Kyllingpizza', price:200, desc:'Sprø bunn med mozzarella, grillet kylling og paprika.',     cat:'main',    tag:'✨ Ny',       emoji:'🍕' },
  { id:3, name:'Frisk salat',  price:119, desc:'Blandede blader, cherrytomater, agurk og vinaigrette.',     cat:'light',   tag:'🥗 Lett',     emoji:'🥗' },
  { id:4, name:'Kremet pasta', price:179, desc:'Fettuccine med grillet kylling i kremet hvitløkssaus.',     cat:'main',    tag:'⭐ Anbefalt', emoji:'🍝' },
  { id:5, name:'Dagens suppe', price:99,  desc:'Varm suppe av sesongens råvarer, servert med ferskt brød.', cat:'soup',    tag:'🍲 Dagens',   emoji:'🍲' },
  { id:6, name:'Dessert',      price:89,  desc:'Søt avslutning — spør servitøren om dagens dessert.',       cat:'dessert', tag:'🍮 Søt',      emoji:'🍮' },
  { id:7, name:'Brus / Vann',  price:45,  desc:'Cola, Fanta, Sprite eller iskaldt vann.',                   cat:'drink',   tag:'🥤 Drikke',   emoji:'🥤' },
  { id:8, name:'Kaffe',        price:55,  desc:'Espresso, americano, latte eller cappuccino.',               cat:'drink',   tag:'☕ Varm',     emoji:'☕' },
];

// Registrer service worker uansett hvilken side brukeren besøker først.
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js').catch(err => {
      console.warn('Service worker kunne ikke registreres:', err);
    });
  });
}

// ── 1) TEMA (lys / mørk) ─────────────────────────
(() => {
  const toggle = document.getElementById('themeToggle');
  if (!toggle) return;

  const KEY = 'fireflyTheme';

  function applyTheme(theme) {
    const isLight = theme === 'light';
    if (isLight) {
      document.documentElement.setAttribute('data-theme', 'light');
      document.body.classList.add('lightMode');
    } else {
      document.documentElement.removeAttribute('data-theme');
      document.body.classList.remove('lightMode');
    }
    toggle.checked = isLight;
  }

  applyTheme(localStorage.getItem(KEY) || 'dark');

  toggle.addEventListener('change', () => {
    const theme = toggle.checked ? 'light' : 'dark';
    localStorage.setItem(KEY, theme);
    applyTheme(theme);
  });
})();


// ── 2) HAMBURGER-MENY ────────────────────────────
(() => {
  const hamburger = document.getElementById('hamburger');
  const mainNav   = document.getElementById('mainNav');
  if (!hamburger || !mainNav) return;

  hamburger.addEventListener('click', () => {
    const open = hamburger.classList.toggle('open');
    mainNav.classList.toggle('open', open);
    hamburger.setAttribute('aria-expanded', String(open));
  });

  mainNav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('open');
      mainNav.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
    });
  });

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && hamburger.classList.contains('open')) {
      hamburger.classList.remove('open');
      mainNav.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
    }
  });

  document.addEventListener('click', e => {
    if (
      mainNav.classList.contains('open') &&
      !mainNav.contains(e.target) &&
      !hamburger.contains(e.target)
    ) {
      hamburger.classList.remove('open');
      mainNav.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
    }
  });
})();


// ── 3) AKTIV NAV-LENKE ───────────────────────────
(() => {
  const currentPage = location.pathname.split('/').pop() || 'index.html';

  document.querySelectorAll('.navigation a').forEach(link => {
    const href = (link.getAttribute('href') || '').split('#')[0];
    if (/^https?:\/\//i.test(href)) return;

    const page     = href === '' ? 'index.html' : href;
    const isActive = page === currentPage;

    link.classList.toggle('active', isActive);
    if (isActive) link.setAttribute('aria-current', 'page');
    else          link.removeAttribute('aria-current');
  });
})();


// ── 4) SCROLL REVEAL ─────────────────────────────
(() => {
  const els = document.querySelectorAll('.reveal');
  if (!els.length) return;

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.10 });

  els.forEach(el => observer.observe(el));
})();


// ── 5) SKJEMA — DEAKTIVER KNAPP VED INNSENDING ──
(() => {
  document.querySelectorAll('form').forEach(form => {
    form.addEventListener('submit', () => {
      const btn = form.querySelector('button[type="submit"]');
      if (!btn) return;
      btn.disabled      = true;
      btn.textContent   = 'Sender…';
      btn.style.opacity = '0.75';
    });
  });
})();


// ── 6) DATOFELT — IKKE TILLAT FORTIDEN ───────────
(() => {
  const dateInput = document.getElementById('rf-date');
  if (!dateInput) return;

  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  dateInput.min = `${year}-${month}-${day}`;
})();


// ── 8) TAKK-SIDE — AUTOMATISK NEDTELLING ─────────
(() => {
  const countdownEl = document.getElementById('countdown');
  if (!countdownEl) return;

  let seconds = 10;
  const timer = setInterval(() => {
    seconds--;
    countdownEl.textContent = seconds;
    if (seconds <= 0) {
      clearInterval(timer);
      window.location.href = 'index.html';
    }
  }, 1000);
})();


// ── 9) LIVE BESTILLINGSBOBLE ─────────────────────
(() => {
  if (document.querySelector('script[data-no-cart]')) return;

  const bubbleBtn  = document.getElementById('orderBubbleBtn');
  const panel      = document.getElementById('orderPanel');
  const badge      = document.getElementById('orderBadge');
  const listEl     = document.getElementById('orderList');
  const totalEl    = document.getElementById('orderTotal');
  const totalPrice = document.getElementById('orderTotalPrice');
  const clearBtn   = document.getElementById('orderClearBtn');
  const sendBtn    = document.getElementById('orderSendBtn');

  if (!bubbleBtn) return;

  const CART_KEY = 'fireflyCart';

  const menuData = window.FIREFLY_MENU || [];

  function loadCart() {
    try { return JSON.parse(sessionStorage.getItem(CART_KEY)) || {}; }
    catch { return {}; }
  }
  function saveCart(cart) {
    sessionStorage.setItem(CART_KEY, JSON.stringify(cart));
  }
  function cartCount(cart) {
    return Object.values(cart).reduce((s, q) => s + q, 0);
  }
  function cartTotal(cart) {
    return Object.entries(cart).reduce((s, [id, q]) => {
      const it = menuData.find(m => m.id === +id);
      return s + (it ? it.price * q : 0);
    }, 0);
  }

  function renderOrder() {
    const cart  = loadCart();
    const count = cartCount(cart);
    const total = cartTotal(cart);

    badge.textContent   = count;
    badge.style.display = count > 0 ? 'flex' : 'none';

    if (count === 0) {
      listEl.innerHTML      = '<p class="orderEmpty">Ingen retter lagt til ennå.<br/>Gå til «Bestill mat» for å legge til retter.</p>';
      totalEl.style.display = 'none';
      sendBtn.style.display = 'none';
    } else {
      const entries = Object.entries(cart).filter(([, q]) => q > 0);
      listEl.innerHTML = entries.map(([id, qty]) => {
        const it = menuData.find(m => m.id === +id);
        if (!it) return '';
        return `<div class="orderItem">
          <span class="orderItemName">${it.name} × ${qty}</span>
          <span class="orderItemPrice">${it.price * qty} kr</span>
          <button class="orderItemRemove" data-id="${id}" aria-label="Fjern ${it.name}">✕</button>
        </div>`;
      }).join('');

      totalPrice.textContent = total + ' kr';
      totalEl.style.display  = 'flex';
      sendBtn.style.display  = 'block';

      listEl.querySelectorAll('.orderItemRemove').forEach(btn => {
        btn.addEventListener('click', () => {
          const cart2 = loadCart();
          delete cart2[btn.dataset.id];
          saveCart(cart2);
          renderOrder();
        });
      });
    }
  }

  bubbleBtn.addEventListener('click', () => {
    const open = panel.classList.toggle('open');
    bubbleBtn.classList.toggle('open', open);
    bubbleBtn.setAttribute('aria-expanded', String(open));
    if (open) renderOrder();
  });

  document.addEventListener('click', e => {
    const bubble = document.getElementById('orderBubble');
    if (bubble && !bubble.contains(e.target) && panel.classList.contains('open')) {
      panel.classList.remove('open');
      bubbleBtn.classList.remove('open');
      bubbleBtn.setAttribute('aria-expanded', 'false');
    }
  });

  clearBtn?.addEventListener('click', () => {
    saveCart({});
    renderOrder();
  });

  renderOrder();
})();


// ── 10) ÅPNINGSTIDS-INDIKATOR ─────────────────────────────
// Åpningstider:
//   Søn – Tor:  12:00 – 22:00
//   Fre – Lør:  12:00 – 02:30 (neste dag)
(() => {
  function isOpenNow() {
    const now     = new Date();
    const day     = now.getDay();   // 0=søn, 1=man, 2=tir, 3=ons, 4=tor, 5=fre, 6=lør
    const hours   = now.getHours();
    const minutes = now.getMinutes();
    const hm      = hours + minutes / 60; // desimaltid

    // Fre (5) og Lør (6): åpent 12:00–02:30 neste dag
    // Det betyr: hvis klokken er mellom 00:00 og 02:30 på Lør (6) eller Søn (0),
    // er vi fortsatt innenfor fredag/lørdag-åpningstiden.
    if (day === 6 && hm < 2.5)  return true;  // lørdag natt (etter fre-åpning)
    if (day === 0 && hm < 2.5)  return true;  // søndag natt (etter lør-åpning)

    // Fre (5) og Lør (6): åpent fra 12:00
    if (day === 5 || day === 6) return hm >= 12;

    // Søn (0), Man (1), Tir (2), Ons (3), Tor (4): 12:00–22:00
    if (day === 0 || (day >= 1 && day <= 4)) return hm >= 12 && hm < 22;

    return false;
  }

  function updateOpenStatus() {
    const badges = document.querySelectorAll('.openStatusBadge');
    if (!badges.length) return;

    const open = isOpenNow();
    badges.forEach(el => {
      el.className   = open ? 'openStatusBadge openNowBadge' : 'openStatusBadge closedBadge';
      el.textContent = open ? 'Åpent nå' : 'Stengt nå';
    });
  }

  updateOpenStatus();
  setInterval(updateOpenStatus, 60000);
})();