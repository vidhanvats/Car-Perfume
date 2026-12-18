/* =========================================================
   CARS PERFUME — front-end behaviour
   ========================================================= */
(function () {
  'use strict';

  const $  = (sel, ctx) => (ctx || document).querySelector(sel);
  const $$ = (sel, ctx) => Array.from((ctx || document).querySelectorAll(sel));
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const money = n => '₹' + n.toLocaleString('en-IN');

  /* ---------------------------------------------------- DATA */
  const PRODUCTS = [
    {
      id: 'oud-royale', c1: '#8a5526', c2: '#2b1407', name: 'Oud Royale', family: 'woody', category: 'Woody & Rich',
      price: 499, was: 699, tag: 'BESTSELLER', rating: '4.9', reviews: 412,
      desc: 'Our signature. Resinous oud wrapped in saffron and amber — built to make a cabin feel like a private lounge.',
      notes: { Top: 'Bergamot, Pink Pepper', Heart: 'Oud, Saffron, Rose', Base: 'Amber, Vetiver, Leather' }
    },
    {
      id: 'noir-elite', c1: '#4a3b6b', c2: '#120d1f', name: 'Noir Elite', family: 'oriental',
      category: 'Bold & Mysterious', price: 599, was: 799, tag: 'LIMITED',
      rating: '4.8', reviews: 287,
      desc: 'Smoked incense over black plum and tonka. Dark, polished and deliberately unapologetic.',
      notes: { Top: 'Black Plum, Cardamom', Heart: 'Incense, Violet', Base: 'Tonka, Patchouli' }
    },
    {
      id: 'golden-mist', c1: '#f2dd98', c2: '#c39f45', name: 'Golden Mist', family: 'fresh',
      category: 'Fresh & Elegant', price: 449, was: 599, tag: 'NEW',
      rating: '4.7', reviews: 196,
      desc: 'Sunlit neroli lifted with green mandarin — the lightest blend we make, and the easiest to live with daily.',
      notes: { Top: 'Green Mandarin, Neroli', Heart: 'Orange Blossom, Jasmine', Base: 'White Cedar, Musk' }
    },
    {
      id: 'velvet-amber', c1: '#e0944a', c2: '#7c3d11', name: 'Velvet Amber', family: 'oriental',
      category: 'Warm & Sweet', price: 549, was: 699, tag: '', rating: '4.8', reviews: 231,
      desc: 'Labdanum and vanilla absolute softened by benzoin. A cold-weather blend that fills the car in seconds.',
      notes: { Top: 'Cinnamon, Mandarin', Heart: 'Labdanum, Honey', Base: 'Vanilla, Benzoin' }
    },
    {
      id: 'midnight-leather', c1: '#49596b', c2: '#0e141b', name: 'Midnight Leather', family: 'woody',
      category: 'Smoky & Deep', price: 649, was: 849, tag: 'BESTSELLER',
      rating: '4.9', reviews: 318,
      desc: 'Suede, birch tar and dry woods. Designed to read as new-car leather, only richer and far longer-lived.',
      notes: { Top: 'Juniper, Bergamot', Heart: 'Suede, Birch Tar', Base: 'Cedar, Oakmoss' }
    },
    {
      id: 'citrus-drive', c1: '#e9e67a', c2: '#9fae38', name: 'Citrus Drive', family: 'fresh',
      category: 'Bright & Crisp', price: 399, was: 529, tag: '', rating: '4.6', reviews: 164,
      desc: 'Sicilian lemon and grapefruit over cool mint. The morning-commute blend — sharp, clean, never cloying.',
      notes: { Top: 'Sicilian Lemon, Grapefruit', Heart: 'Mint, Petitgrain', Base: 'Vetiver, Light Musk' }
    },
    {
      id: 'white-musk', c1: '#f2ece1', c2: '#bdb4a4', name: 'White Musk', family: 'musk',
      category: 'Soft & Clean', price: 429, was: 559, tag: '', rating: '4.7', reviews: 203,
      desc: 'Laundered cotton and iris with a whisper of pear. The most universally liked bottle on the shelf.',
      notes: { Top: 'Pear, Aldehydes', Heart: 'Iris, Cotton', Base: 'White Musk, Sandalwood' }
    },
    {
      id: 'spiced-tobacco', c1: '#b35f2e', c2: '#43170c', name: 'Spiced Tobacco', family: 'musk',
      category: 'Rich & Spiced', price: 579, was: 749, tag: 'NEW', rating: '4.8', reviews: 142,
      desc: 'Tobacco leaf, clove and dried fig over a deep musk base. Autumn in a bottle, with real staying power.',
      notes: { Top: 'Clove, Dried Fig', Heart: 'Tobacco Leaf, Cocoa', Base: 'Musk, Tonka' }
    }
  ];

  const FREE_SHIP = 999;

  /* ---------------------------------------------------- BOTTLE ARTWORK
     Every bottle is drawn, not photographed — consistent styling across
     the grid, no external image requests, no third-party product shots. */
  let svgSeq = 0;

  function bottleSVG(p, scale) {
    const uid = p.id + '-' + (++svgSeq);
    const detail = scale !== 'mini';

    return `
<svg class="bottle${detail ? '' : ' bottle--mini'}" viewBox="0 0 400 520"
     role="img" aria-label="${p.name} fragrance bottle" preserveAspectRatio="xMidYMid meet">
  <defs>
    <linearGradient id="liq-${uid}" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%"   stop-color="${p.c1}"/>
      <stop offset="52%"  stop-color="${p.c2}"/>
      <stop offset="100%" stop-color="${p.c1}"/>
    </linearGradient>
    <linearGradient id="cap-${uid}" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%"   stop-color="#7d5f20"/>
      <stop offset="26%"  stop-color="#f6e7bd"/>
      <stop offset="52%"  stop-color="#d9b668"/>
      <stop offset="78%"  stop-color="#b08f3e"/>
      <stop offset="100%" stop-color="#6d5119"/>
    </linearGradient>
    <linearGradient id="glass-${uid}" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%"   stop-color="#ffffff" stop-opacity=".28"/>
      <stop offset="16%"  stop-color="#ffffff" stop-opacity=".05"/>
      <stop offset="70%"  stop-color="#ffffff" stop-opacity="0"/>
      <stop offset="90%"  stop-color="#ffffff" stop-opacity=".14"/>
      <stop offset="100%" stop-color="#ffffff" stop-opacity=".03"/>
    </linearGradient>
    <radialGradient id="halo-${uid}" cx="50%" cy="46%" r="52%">
      <stop offset="0%"   stop-color="${p.c1}" stop-opacity=".5"/>
      <stop offset="68%"  stop-color="${p.c1}" stop-opacity="0"/>
    </radialGradient>
    <filter id="soft-${uid}" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="13"/>
    </filter>
  </defs>

  <circle cx="200" cy="250" r="195" fill="url(#halo-${uid})"/>
  <ellipse cx="200" cy="470" rx="108" ry="16" fill="#000" opacity=".6" filter="url(#soft-${uid})"/>

  <!-- cap -->
  <rect x="152" y="40" width="96" height="76" rx="11" fill="url(#cap-${uid})"/>
  <rect x="152" y="40" width="96" height="76" rx="11" fill="none" stroke="#f6e7bd" stroke-opacity=".45"/>
  <rect x="166" y="52" width="13" height="52" rx="6" fill="#fff" opacity=".3"/>
  <rect x="158" y="106" width="84" height="7" rx="3.5" fill="#8a6a24" opacity=".9"/>

  <!-- neck + collar -->
  <rect x="172" y="113" width="56" height="48" fill="#1b1a17" opacity=".85"/>
  <rect x="160" y="152" width="80" height="16" rx="5" fill="url(#cap-${uid})"/>

  <!-- body -->
  <rect x="98" y="166" width="204" height="276" rx="26" fill="url(#liq-${uid})"/>
  <rect x="98" y="166" width="204" height="276" rx="26" fill="url(#glass-${uid})"/>
  <rect x="98" y="166" width="204" height="276" rx="26" fill="none"
        stroke="#f6e7bd" stroke-opacity=".3" stroke-width="1.5"/>
  <rect x="118" y="192" width="22" height="186" rx="11" fill="#fff" opacity=".16"/>
  <rect x="150" y="196" width="8" height="120" rx="4" fill="#fff" opacity=".08"/>
  <ellipse cx="200" cy="424" rx="78" ry="12" fill="#fff" opacity=".07"/>
  ${detail ? `
  <!-- label plate -->
  <rect x="140" y="258" width="120" height="104" rx="7"
        fill="#0b0b0e" fill-opacity=".34" stroke="#f6e7bd" stroke-opacity=".5"/>
  <text x="200" y="302" text-anchor="middle" class="bottle__mark">CP</text>
  <line x1="166" y1="316" x2="234" y2="316" stroke="#f6e7bd" stroke-opacity=".5"/>
  <text x="200" y="338" text-anchor="middle" class="bottle__sub">PARFUM</text>` : ''}
</svg>`;
  }

  /* ---------------------------------------------------- PRELOADER */
  (function preloader() {
    const el = $('#preloader');
    if (!el) return;
    const fill = $('#preloaderFill');
    const pct  = $('#preloaderPct');
    let value = 0;

    const timer = setInterval(() => {
      value = Math.min(value + Math.random() * 16 + 5, 100);
      fill.style.width = value + '%';
      pct.textContent = Math.round(value);
      if (value >= 100) {
        clearInterval(timer);
        setTimeout(() => {
          el.classList.add('is-done');
          document.body.classList.remove('is-locked');
          startHero();
        }, 260);
      }
    }, reduceMotion ? 20 : 130);

    document.body.classList.add('is-locked');
  })();

  /* ---------------------------------------------------- HERO ARTWORK */
  (function heroBottle() {
    const host = $('#heroBottle');
    const hero = PRODUCTS[0];
    if (host && hero) host.insertAdjacentHTML('afterbegin', bottleSVG(hero));
  })();

  /* ---------------------------------------------------- HERO TITLE */
  let heroStarted = false;
  function startHero() {
    if (heroStarted) return;
    heroStarted = true;
    const title = $('.hero__title');
    if (title) title.classList.add('is-in');
    spawnMist();
  }
  // failsafe: the hero must never stay hidden if the preloader misbehaves
  setTimeout(() => {
    const pre = $('#preloader');
    if (pre) pre.classList.add('is-done');
    document.body.classList.remove('is-locked');
    startHero();
  }, 4000);

  // wrap each hero line's content so it can slide up from behind a mask
  $$('.hero__title .line').forEach((line, i) => {
    const inner = document.createElement('span');
    inner.innerHTML = line.innerHTML;
    inner.style.transitionDelay = (120 + i * 110) + 'ms';
    line.innerHTML = '';
    line.appendChild(inner);
  });

  /* ---------------------------------------------------- REVEAL */
  (function reveals() {
    const items = $$('.reveal');
    items.forEach(el => {
      const d = el.dataset.delay;
      if (d) el.style.setProperty('--rd', d + 'ms');
    });

    if (reduceMotion || !('IntersectionObserver' in window)) {
      items.forEach(el => el.classList.add('is-in'));
      return;
    }

    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });

    items.forEach(el => io.observe(el));
  })();

  /* ---------------------------------------------------- MIST PARTICLES */
  function spawnMist() {
    const mist = $('.mist');
    if (!mist || reduceMotion) return;
    for (let i = 0; i < 16; i++) {
      const s = document.createElement('span');
      s.style.left = (38 + Math.random() * 26) + '%';
      s.style.setProperty('--x', (Math.random() * 90 - 45) + 'px');
      s.style.animationDuration = (4.5 + Math.random() * 4) + 's';
      s.style.animationDelay = (Math.random() * 6) + 's';
      mist.appendChild(s);
    }
  }

  /* ---------------------------------------------------- NAV / SCROLL */
  (function scrollChrome() {
    const nav  = $('#nav');
    const bar  = $('#scrollProgress');
    const top  = $('#toTop');
    let ticking = false;

    function update() {
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      nav.classList.toggle('is-stuck', y > 30);
      bar.style.width = (max > 0 ? (y / max) * 100 : 0) + '%';
      top.classList.toggle('is-show', y > 600);
      ticking = false;
    }

    window.addEventListener('scroll', () => {
      if (!ticking) { ticking = true; requestAnimationFrame(update); }
    }, { passive: true });
    update();

    top.addEventListener('click', () =>
      window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' }));
  })();

  /* active nav link */
  (function activeLink() {
    const links = $$('.nav__links a');
    const map = new Map();
    links.forEach(a => {
      const sec = document.querySelector(a.getAttribute('href'));
      if (sec) map.set(sec, a);
    });
    if (!map.size || !('IntersectionObserver' in window)) return;

    const io = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          links.forEach(l => l.classList.remove('is-active'));
          map.get(e.target).classList.add('is-active');
        }
      });
    }, { rootMargin: '-45% 0px -50% 0px' });

    map.forEach((_, sec) => io.observe(sec));
  })();

  /* ---------------------------------------------------- MOBILE MENU */
  (function mobileMenu() {
    const btn  = $('#menuBtn');
    const menu = $('#mobileMenu');

    function close() {
      menu.classList.remove('is-open');
      btn.classList.remove('is-open');
      btn.setAttribute('aria-expanded', 'false');
      document.body.classList.remove('is-locked');
    }

    btn.addEventListener('click', () => {
      const open = !menu.classList.contains('is-open');
      menu.classList.toggle('is-open', open);
      btn.classList.toggle('is-open', open);
      btn.setAttribute('aria-expanded', String(open));
      document.body.classList.toggle('is-locked', open);
    });

    $$('#mobileMenu a').forEach(a => a.addEventListener('click', close));
    window.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
  })();

  /* ---------------------------------------------------- CURSOR GLOW */
  (function cursorGlow() {
    const glow = $('#cursorGlow');
    if (!glow || reduceMotion || !window.matchMedia('(pointer:fine)').matches) return;

    let tx = 0, ty = 0, cx = 0, cy = 0, active = false;

    window.addEventListener('mousemove', e => {
      tx = e.clientX; ty = e.clientY;
      if (!active) { active = true; glow.style.opacity = '1'; cx = tx; cy = ty; }
    }, { passive: true });

    document.addEventListener('mouseleave', () => { glow.style.opacity = '0'; });

    (function loop() {
      cx += (tx - cx) * 0.12;
      cy += (ty - cy) * 0.12;
      glow.style.transform = `translate3d(${cx}px, ${cy}px, 0)`;
      requestAnimationFrame(loop);
    })();
  })();

  /* ---------------------------------------------------- PARALLAX */
  (function parallax() {
    const nodes = $$('[data-parallax]');
    if (!nodes.length || reduceMotion) return;
    let ticking = false;

    function move() {
      const vh = window.innerHeight;
      nodes.forEach(el => {
        const rect = el.getBoundingClientRect();
        if (rect.bottom < -200 || rect.top > vh + 200) return;
        const progress = (rect.top + rect.height / 2 - vh / 2) / vh;
        const amount = parseFloat(el.dataset.parallax) || 10;
        el.style.transform = `translate3d(0, ${(-progress * amount).toFixed(2)}px, 0)`;
      });
      ticking = false;
    }

    window.addEventListener('scroll', () => {
      if (!ticking) { ticking = true; requestAnimationFrame(move); }
    }, { passive: true });
    move();
  })();

  /* ---------------------------------------------------- CARD TILT */
  function attachTilt(card) {
    if (reduceMotion || !window.matchMedia('(pointer:fine)').matches) return;

    card.addEventListener('mousemove', e => {
      const r = card.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5;
      const py = (e.clientY - r.top) / r.height - 0.5;
      card.style.transform =
        `perspective(900px) rotateX(${(-py * 6).toFixed(2)}deg) rotateY(${(px * 7).toFixed(2)}deg) translateY(-6px)`;
    });

    card.addEventListener('mouseleave', () => { card.style.transform = ''; });
  }

  /* ---------------------------------------------------- COUNTERS */
  (function counters() {
    const nodes = $$('[data-count]');
    if (!nodes.length) return;

    function run(el) {
      const target = parseFloat(el.dataset.count);
      const decimals = parseInt(el.dataset.decimals || '0', 10);
      const suffix = el.dataset.suffix || '';
      if (reduceMotion) { el.textContent = target.toFixed(decimals) + suffix; return; }

      const duration = 1500;
      const start = performance.now();
      (function step(now) {
        const p = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - p, 3);
        el.textContent = (target * eased).toFixed(decimals) + suffix;
        if (p < 1) requestAnimationFrame(step);
      })(start);
    }

    if (!('IntersectionObserver' in window)) { nodes.forEach(run); return; }
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) { run(e.target); io.unobserve(e.target); } });
    }, { threshold: 0.6 });
    nodes.forEach(n => io.observe(n));
  })();

  /* ---------------------------------------------------- PRODUCT GRID */
  const grid = $('#productGrid');
  const gridEmpty = $('#gridEmpty');

  function cardMarkup(p) {
    const tag = p.tag
      ? `<span class="card__tag${p.tag === 'LIMITED' ? ' card__tag--dark' : ''}">${p.tag}</span>`
      : '';
    return `
      <article class="card" data-family="${p.family}" data-id="${p.id}">
        <div class="card__media">
          ${tag}
          ${bottleSVG(p)}
          <button class="card__quick" data-quick="${p.id}">QUICK VIEW</button>
        </div>
        <div class="card__body">
          <p class="card__cat">${p.category}</p>
          <h3 class="card__name">${p.name}</h3>
          <p class="card__meta"><span class="stars">★★★★★</span> ${p.rating} · ${p.reviews} reviews</p>
          <div class="card__row">
            <span class="card__price">${money(p.price)}<s>${money(p.was)}</s></span>
            <button class="add-btn" data-add="${p.id}">
              <svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg> ADD
            </button>
          </div>
        </div>
      </article>`;
  }

  function renderGrid(filter) {
    const list = filter === 'all' ? PRODUCTS : PRODUCTS.filter(p => p.family === filter);
    grid.innerHTML = list.map(cardMarkup).join('');
    gridEmpty.hidden = list.length > 0;

    $$('.card', grid).forEach((card, i) => {
      attachTilt(card);
      if (!reduceMotion) {
        card.classList.add('is-enter');
        card.style.animationDelay = (i * 55) + 'ms';
      }
    });
  }

  renderGrid('all');

  $$('.chip').forEach(chip => {
    chip.addEventListener('click', () => {
      $$('.chip').forEach(c => {
        c.classList.remove('is-active');
        c.setAttribute('aria-selected', 'false');
      });
      chip.classList.add('is-active');
      chip.setAttribute('aria-selected', 'true');
      renderGrid(chip.dataset.filter);
    });
  });

  /* ---------------------------------------------------- CART */
  const STORE_KEY = 'cp_cart_v1';
  let cart = [];

  try {
    const saved = JSON.parse(localStorage.getItem(STORE_KEY) || '[]');
    if (Array.isArray(saved)) {
      cart = saved.filter(i => PRODUCTS.some(p => p.id === i.id) && i.qty > 0);
    }
  } catch (_) { cart = []; }

  function persist() {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(cart)); } catch (_) {}
  }

  const findProduct = id => PRODUCTS.find(p => p.id === id);

  const cartCount  = $('#cartCount');
  const drawerCount = $('#drawerCount');
  const cartItems  = $('#cartItems');
  const cartTotal  = $('#cartTotal');
  const shipMsg    = $('#shipMsg');
  const shipFill   = $('#shipFill');
  const shipCost   = $('#shipCost');

  function subtotal() {
    return cart.reduce((sum, i) => sum + findProduct(i.id).price * i.qty, 0);
  }

  function renderCart() {
    const count = cart.reduce((n, i) => n + i.qty, 0);
    const total = subtotal();

    cartCount.textContent = count;
    drawerCount.textContent = '(' + count + ')';
    cartTotal.textContent = money(total);

    const remaining = Math.max(FREE_SHIP - total, 0);
    shipFill.style.width = Math.min((total / FREE_SHIP) * 100, 100) + '%';
    shipMsg.textContent = total === 0
      ? `Spend ${money(FREE_SHIP)} to unlock free shipping`
      : remaining > 0
        ? `Add ${money(remaining)} more for free shipping`
        : 'Free shipping unlocked ✦';
    shipCost.textContent = total === 0 ? '—' : (remaining > 0 ? money(79) : 'FREE');

    if (!cart.length) {
      cartItems.innerHTML = `
        <div class="drawer__empty">
          <span>🜁</span>
          <p>Your bag is empty.</p>
          <button class="btn btn--ghost" id="emptyShop"><span>BROWSE COLLECTION</span></button>
        </div>`;
      $('#emptyShop').addEventListener('click', () => {
        closeCart();
        document.querySelector('#collection')
          .scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' });
      });
      persist();
      return;
    }

    cartItems.innerHTML = cart.map(item => {
      const p = findProduct(item.id);
      return `
        <div class="line-item">
          <div class="line-item__art">${bottleSVG(p, 'mini')}</div>
          <div>
            <p class="line-item__cat">${p.category}</p>
            <h4 class="line-item__name">${p.name}</h4>
            <div class="qty">
              <button data-act="dec" data-id="${p.id}" aria-label="Decrease quantity">−</button>
              <span>${item.qty}</span>
              <button data-act="inc" data-id="${p.id}" aria-label="Increase quantity">+</button>
            </div>
          </div>
          <div class="line-item__right">
            <span class="line-item__price">${money(p.price * item.qty)}</span>
            <button class="line-item__remove" data-act="rm" data-id="${p.id}">REMOVE</button>
          </div>
        </div>`;
    }).join('');

    persist();
  }

  function addToCart(id, silent) {
    const p = findProduct(id);
    if (!p) return;
    const line = cart.find(i => i.id === id);
    if (line) line.qty++;
    else cart.push({ id, qty: 1 });

    renderCart();
    cartCount.classList.add('is-bump');
    setTimeout(() => cartCount.classList.remove('is-bump'), 450);
    if (!silent) toast(p.name + ' added to your bag');
  }

  cartItems.addEventListener('click', e => {
    const btn = e.target.closest('button[data-act]');
    if (!btn) return;
    const { act, id } = btn.dataset;
    const line = cart.find(i => i.id === id);
    if (!line) return;

    if (act === 'inc') line.qty++;
    if (act === 'dec' && --line.qty <= 0) cart = cart.filter(i => i.id !== id);
    if (act === 'rm') {
      cart = cart.filter(i => i.id !== id);
      toast(findProduct(id).name + ' removed');
    }
    renderCart();
  });

  grid.addEventListener('click', e => {
    const add = e.target.closest('[data-add]');
    if (add) {
      addToCart(add.dataset.add);
      add.classList.add('is-added');
      const original = add.innerHTML;
      add.innerHTML = '✓ ADDED';
      setTimeout(() => { add.classList.remove('is-added'); add.innerHTML = original; }, 1300);
      return;
    }
    const quick = e.target.closest('[data-quick]');
    if (quick) openQuick(quick.dataset.quick);
  });

  /* drawer open/close */
  const drawer = $('#cartDrawer');
  const overlay = $('#overlay');

  function openCart() {
    drawer.classList.add('is-open');
    drawer.setAttribute('aria-hidden', 'false');
    overlay.classList.add('is-open');
    document.body.classList.add('is-locked');
  }
  function closeCart() {
    drawer.classList.remove('is-open');
    drawer.setAttribute('aria-hidden', 'true');
    if (!$('#quickView').classList.contains('is-open')) {
      overlay.classList.remove('is-open');
      document.body.classList.remove('is-locked');
    }
  }

  $('#cartBtn').addEventListener('click', openCart);
  $('#closeCart').addEventListener('click', closeCart);
  overlay.addEventListener('click', () => { closeCart(); closeQuick(); });

  $('#checkoutBtn').addEventListener('click', () => {
    if (!cart.length) { toast('Your bag is empty'); return; }
    toast('Checkout is a demo — no payment taken');
  });

  renderCart();

  /* ---------------------------------------------------- QUICK VIEW */
  const modal = $('#quickView');
  let quickId = null;

  function openQuick(id) {
    const p = findProduct(id);
    if (!p) return;
    quickId = id;

    $('#qvMedia').innerHTML = bottleSVG(p);
    $('#qvCat').textContent = p.category;
    $('#qvName').textContent = p.name;
    $('#qvDesc').textContent = p.desc;
    $('#qvPrice').innerHTML = money(p.price) + ` <s style="color:var(--muted-2);font-size:.9rem">${money(p.was)}</s>`;
    $('#qvNotes').innerHTML = Object.entries(p.notes)
      .map(([k, v]) => `<li><b>${k}</b><span>${v}</span></li>`).join('');

    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    overlay.classList.add('is-open');
    document.body.classList.add('is-locked');
  }

  function closeQuick() {
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    if (!drawer.classList.contains('is-open')) {
      overlay.classList.remove('is-open');
      document.body.classList.remove('is-locked');
    }
  }

  $('#closeQuick').addEventListener('click', closeQuick);
  modal.addEventListener('click', e => { if (e.target === modal) closeQuick(); });
  $('#qvAdd').addEventListener('click', () => {
    if (quickId) { addToCart(quickId); closeQuick(); openCart(); }
  });

  window.addEventListener('keydown', e => {
    if (e.key === 'Escape') { closeQuick(); closeCart(); }
  });

  /* ---------------------------------------------------- ACCORDION */
  (function accordion() {
    const acc = $('#notesAcc');
    if (!acc) return;
    const items = $$('.acc__item', acc);

    function setOpen(item, open) {
      const panel = $('.acc__panel', item);
      item.classList.toggle('is-open', open);
      $('.acc__head', item).setAttribute('aria-expanded', String(open));
      panel.style.maxHeight = open ? panel.scrollHeight + 'px' : '0px';
    }

    items.forEach(item => {
      setOpen(item, item.classList.contains('is-open'));
      $('.acc__head', item).addEventListener('click', () => {
        const willOpen = !item.classList.contains('is-open');
        items.forEach(other => setOpen(other, false));
        setOpen(item, willOpen);
      });
    });

    window.addEventListener('resize', () => {
      items.forEach(item => {
        if (item.classList.contains('is-open')) {
          $('.acc__panel', item).style.maxHeight = $('.acc__panel', item).scrollHeight + 'px';
        }
      });
    });
  })();

  /* ---------------------------------------------------- REVIEW SLIDER */
  (function slider() {
    const track = $('#sliderTrack');
    const dots = $('#sliderDots');
    if (!track) return;

    const slides = $$('.quote', track);
    let index = 0;
    let timer = null;

    slides.forEach((_, i) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.setAttribute('aria-label', 'Go to review ' + (i + 1));
      b.addEventListener('click', () => { go(i); restart(); });
      dots.appendChild(b);
    });

    function go(i) {
      index = (i + slides.length) % slides.length;
      track.style.transform = `translateX(-${index * 100}%)`;
      $$('button', dots).forEach((d, n) => d.classList.toggle('is-active', n === index));
    }

    function restart() {
      clearInterval(timer);
      if (!reduceMotion) timer = setInterval(() => go(index + 1), 6000);
    }

    $('#nextSlide').addEventListener('click', () => { go(index + 1); restart(); });
    $('#prevSlide').addEventListener('click', () => { go(index - 1); restart(); });

    // swipe
    let startX = null;
    track.addEventListener('touchstart', e => { startX = e.touches[0].clientX; }, { passive: true });
    track.addEventListener('touchend', e => {
      if (startX === null) return;
      const dx = e.changedTouches[0].clientX - startX;
      if (Math.abs(dx) > 45) go(index + (dx < 0 ? 1 : -1));
      startX = null;
      restart();
    }, { passive: true });

    go(0);
    restart();
  })();

  /* ---------------------------------------------------- SUBSCRIBE */
  (function subscribe() {
    const form = $('#subscribeForm');
    const input = $('#subscribeEmail');
    const error = $('#subscribeError');
    if (!form) return;

    form.addEventListener('submit', e => {
      e.preventDefault();
      const value = input.value.trim();
      const valid = /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(value);

      if (!valid) {
        form.classList.add('is-error');
        error.textContent = 'Please enter a valid email address.';
        input.focus();
        return;
      }

      form.classList.remove('is-error');
      error.textContent = '';
      input.value = '';
      toast('Welcome aboard — check your inbox for 10% off');
    });

    input.addEventListener('input', () => {
      form.classList.remove('is-error');
      error.textContent = '';
    });
  })();

  /* ---------------------------------------------------- SEARCH */
  (function search() {
    const panel   = $('#search');
    const input   = $('#searchInput');
    const results = $('#searchResults');

    function render(term) {
      const q = term.trim().toLowerCase();
      const list = !q ? PRODUCTS : PRODUCTS.filter(p =>
        p.name.toLowerCase().includes(q) ||
        p.family.includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.desc.toLowerCase().includes(q) ||
        Object.values(p.notes).join(' ').toLowerCase().includes(q));

      if (!list.length) {
        results.innerHTML = `<p class="search__empty">No fragrance matches &ldquo;${q}&rdquo;.</p>`;
        return;
      }

      results.innerHTML = list.map(p => `
        <button class="search__hit" data-hit="${p.id}">
          <span class="search__hit-art">${bottleSVG(p, 'mini')}</span>
          <span>
            <span class="search__hit-cat">${p.category}</span>
            <span class="search__hit-name">${p.name}</span>
          </span>
          <span class="search__hit-price">${money(p.price)}</span>
        </button>`).join('');
    }

    function open() {
      render('');
      panel.classList.add('is-open');
      panel.setAttribute('aria-hidden', 'false');
      document.body.classList.add('is-locked');
      setTimeout(() => input.focus(), 120);
    }

    function close() {
      panel.classList.remove('is-open');
      panel.setAttribute('aria-hidden', 'true');
      input.value = '';
      if (!drawer.classList.contains('is-open') && !modal.classList.contains('is-open')) {
        document.body.classList.remove('is-locked');
      }
    }

    $('#searchBtn').addEventListener('click', open);
    $('#closeSearch').addEventListener('click', close);
    panel.addEventListener('click', e => { if (e.target === panel) close(); });
    input.addEventListener('input', () => render(input.value));

    results.addEventListener('click', e => {
      const hit = e.target.closest('[data-hit]');
      if (!hit) return;
      const id = hit.dataset.hit;
      close();
      openQuick(id);
    });

    window.addEventListener('keydown', e => {
      if (e.key === 'Escape') close();
      if ((e.key === '/' || (e.key === 'k' && (e.metaKey || e.ctrlKey)))
          && !/^(INPUT|TEXTAREA)$/.test(document.activeElement.tagName)) {
        e.preventDefault();
        open();
      }
    });
  })();

  /* ---------------------------------------------------- TOAST */
  let toastTimer;
  function toast(message) {
    const el = $('#toast');
    el.textContent = message;
    el.classList.add('is-show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('is-show'), 2600);
  }

  /* ---------------------------------------------------- SMOOTH ANCHORS */
  $$('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const id = a.getAttribute('href');
      if (id === '#' || id.length < 2) return;
      const target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
    });
  });

})();
