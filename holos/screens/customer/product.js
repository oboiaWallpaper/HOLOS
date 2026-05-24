/* ============================================================
   SCREEN: Customer / Product
   The AR product page customers see after scanning a QR.
   Inspired by Image 2 & 3 — letterform bg, floating 3D, sizes,
   colors, swipe-to-act.
   ============================================================ */

Router.register('/customer/product', () => {
  log('Customer/Product', 'mounted');

  const product = {
    name: 'Suede Oxford',
    shop: 'Bilal Footwear',
    price: 14500,
    salePrice: 11900,
    description: 'Hand-stitched suede oxford. Soft leather lining. Built to last seasons.',
    sizes: ['8', '8.5', '9', '9.5', '10', '10.5', '11'],
    colors: [
      { id: 'tan',    hex: '#A67B5B', label: 'Tan' },
      { id: 'black',  hex: '#1a1a1a', label: 'Black' },
      { id: 'oxblood',hex: '#5c1f1f', label: 'Oxblood' },
      { id: 'olive',  hex: '#4a5a3a', label: 'Olive' },
    ],
  };

  setTimeout(() => {
    // Color switching
    document.querySelectorAll('.cust-color').forEach(btn => {
      btn.addEventListener('click', () => {
        const hex = btn.dataset.hex;
        const name = btn.dataset.label;
        log('Customer', `color → ${name}`);
        document.querySelectorAll('.cust-color').forEach(b => b.classList.remove('selected'));
        btn.classList.add('selected');
        // Animate the product re-color
        const productEl = document.querySelector('.cust-product-3d');
        if (productEl) {
          productEl.style.transition = 'filter 400ms';
          productEl.style.filter = `drop-shadow(0 30px 50px ${hex}55)`;
          const fills = productEl.querySelectorAll('.color-target');
          fills.forEach(f => f.style.transition = 'fill 400ms');
          fills.forEach(f => f.style.fill = hex);
        }
      });
    });

    // Size selecting
    document.querySelectorAll('.cust-size').forEach(btn => {
      btn.addEventListener('click', () => {
        const sz = btn.textContent.trim();
        log('Customer', `size → ${sz}`);
        document.querySelectorAll('.cust-size').forEach(b => b.classList.remove('selected'));
        btn.classList.add('selected');
      });
    });

    // Auto-rotate 3D
    let angle = 0;
    const productEl = document.querySelector('.cust-product-3d');
    if (productEl) {
      setInterval(() => {
        angle += 0.3;
        productEl.style.transform = `rotateY(${angle}deg) rotateX(-8deg)`;
      }, 30);
    }
  }, 100);

  return `
    <div class="screen cust-prod">

      <!-- BACKDROP: huge letterform that brand uses (like Nike's NIKE letters) -->
      <div class="cust-backdrop">${product.shop.split(' ')[0].toUpperCase()}</div>

      <header class="cust-topbar">
        <button class="btn-icon" onclick="Router.go('/')">${icon('arrow_left')}</button>
        <button class="cust-shop-label" onclick="Router.go('/customer/browse')" style="background:none; border:none; cursor:pointer;">
          <span class="cust-shop-dot"></span>
          ${product.shop}
        </button>
        <button class="btn-icon">${icon('share')}</button>
      </header>

      <main class="cust-prod-main">
        <div class="cust-prod-meta">
          <h1 class="cust-prod-name">${product.name}</h1>
          <div class="cust-prod-shop">By ${product.shop} · Lahore</div>
        </div>

        <div class="cust-stage">
          <div class="cust-sizes">
            <div class="cust-axis-label">Size · UK</div>
            <div class="cust-sizes-list">
              ${product.sizes.map((s, i) => `
                <button class="cust-size ${i === 3 ? 'selected' : ''}">${s}</button>
              `).join('')}
            </div>
          </div>

          <div class="cust-product-wrap">
            <div class="cust-product-3d">
              <!-- Stylized shoe SVG that we can recolor -->
              <svg viewBox="0 0 320 180" class="cust-shoe">
                <defs>
                  <linearGradient id="shoeShadow" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stop-color="rgba(0,0,0,0)" />
                    <stop offset="100%" stop-color="rgba(0,0,0,0.5)" />
                  </linearGradient>
                </defs>
                <!-- ground shadow -->
                <ellipse cx="160" cy="160" rx="120" ry="10" fill="rgba(0,0,0,0.18)" filter="blur(2px)" />
                <!-- sole -->
                <path d="M30 130 Q 50 145 100 145 L 240 145 Q 280 145 290 130 L 290 138 Q 280 152 240 152 L 100 152 Q 50 152 30 138 Z" fill="#1a1a1a"/>
                <!-- upper -->
                <path class="color-target" d="M40 130 L 40 110 Q 50 75 100 75 L 200 75 Q 240 78 260 95 L 285 110 Q 290 125 280 130 Z" fill="#A67B5B"/>
                <!-- toe cap -->
                <path d="M260 95 L 285 110 Q 290 125 280 130 L 250 130 Q 240 110 260 95 Z" fill="rgba(0,0,0,0.15)"/>
                <!-- lace area highlight -->
                <path d="M100 80 Q 130 90 160 88 L 180 86" stroke="rgba(0,0,0,0.2)" stroke-width="1" fill="none"/>
                <path d="M105 95 L 175 92 M108 105 L 175 102 M111 115 L 175 112" stroke="rgba(255,255,255,0.4)" stroke-width="1" stroke-dasharray="3 2"/>
              </svg>
            </div>
          </div>

          <div class="cust-colors">
            <div class="cust-axis-label">Color</div>
            <div class="cust-colors-list">
              ${product.colors.map((c, i) => `
                <button class="cust-color ${i === 0 ? 'selected' : ''}" data-hex="${c.hex}" data-label="${c.label}">
                  <div class="cust-color-swatch" style="background: ${c.hex}"></div>
                  <div class="cust-color-name">${c.label}</div>
                </button>
              `).join('')}
            </div>
          </div>
        </div>

        <div class="cust-price-bar">
          <div class="cust-price">
            <div class="cust-price-label">Price</div>
            <div class="cust-price-row">
              <span class="cust-price-now">PKR ${product.salePrice.toLocaleString()}</span>
              ${product.salePrice < product.price ? `<span class="cust-price-was">PKR ${product.price.toLocaleString()}</span>` : ''}
            </div>
          </div>
          <button class="btn-icon" onclick="document.getElementById('info-sheet').classList.toggle('open')">
            ${icon('eye')}
          </button>
        </div>

        <div class="cust-actions stagger">
          <button class="cust-action-card" onclick="Router.go('/customer/room-ar')">
            <div class="cust-action-icon">${icon('cube')}</div>
            <div class="cust-action-body">
              <div class="cust-action-title">Place in your room</div>
              <div class="cust-action-sub">See it on the floor, life-size.</div>
            </div>
            <div class="cust-action-arrow">${icon('arrow_right')}</div>
          </button>

          <button class="cust-action-card featured" onclick="Router.go('/customer/tryon')">
            <div class="cust-action-badge">New</div>
            <div class="cust-action-icon">${icon('user')}</div>
            <div class="cust-action-body">
              <div class="cust-action-title">Try on your feet</div>
              <div class="cust-action-sub">Step back, see yourself in them.</div>
            </div>
            <div class="cust-action-arrow">${icon('arrow_right')}</div>
          </button>

          <button class="btn-swipe btn-block">
            ${icon('whatsapp')}
            <span>Order on WhatsApp</span>
            ${icon('arrow_right')}
          </button>
        </div>

        <section class="cust-info">
          <h3 style="font-family: var(--serif); font-size: 1.4rem; font-style: italic; margin-bottom: var(--s-3);">About this product</h3>
          <p style="color: var(--ink-dim); line-height: 1.6;">${product.description}</p>
        </section>
      </main>
    </div>

    <style>
      .cust-prod {
        background: var(--bg);
        min-height: 100vh;
        position: relative;
        overflow-x: hidden;
        padding-bottom: var(--s-7);
      }
      .cust-backdrop {
        position: absolute;
        top: 180px;
        right: -40px;
        font-family: var(--serif);
        font-style: italic;
        font-size: 18rem;
        font-weight: 400;
        color: var(--ink);
        opacity: 0.04;
        pointer-events: none;
        line-height: 0.8;
        z-index: 0;
        white-space: nowrap;
      }
      .cust-topbar {
        position: sticky;
        top: 0;
        z-index: 10;
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: var(--s-4) var(--s-5);
        background: rgba(250, 250, 247, 0.85);
        backdrop-filter: blur(20px);
        -webkit-backdrop-filter: blur(20px);
        border-bottom: 1px solid var(--border);
      }
      .cust-shop-label {
        display: flex;
        align-items: center;
        gap: var(--s-2);
        font-family: var(--mono);
        font-size: var(--t-micro);
        text-transform: uppercase;
        letter-spacing: 0.1em;
        color: var(--ink-dim);
      }
      .cust-shop-dot {
        width: 8px;
        height: 8px;
        border-radius: 50%;
        background: var(--success);
        animation: pulse-soft 2s ease-in-out infinite;
      }

      .cust-prod-main {
        padding: var(--s-5);
        max-width: 540px;
        margin: 0 auto;
        position: relative;
        z-index: 1;
      }
      .cust-prod-meta {
        margin-bottom: var(--s-4);
      }
      .cust-prod-name {
        font-family: var(--serif);
        font-size: var(--t-h1);
        line-height: 1;
        margin-bottom: var(--s-2);
      }
      .cust-prod-shop {
        color: var(--ink-muted);
        font-size: var(--t-small);
      }

      .cust-stage {
        position: relative;
        display: grid;
        grid-template-columns: 1fr 2fr 1fr;
        align-items: center;
        gap: var(--s-2);
        margin: var(--s-5) 0;
        min-height: 300px;
      }

      .cust-axis-label {
        font-family: var(--mono);
        font-size: var(--t-micro);
        text-transform: uppercase;
        letter-spacing: 0.12em;
        color: var(--ink-muted);
        margin-bottom: var(--s-3);
        text-align: center;
      }
      .cust-sizes-list {
        display: flex;
        flex-direction: column;
        gap: var(--s-2);
        align-items: center;
      }
      .cust-size {
        width: 44px;
        height: 44px;
        border-radius: var(--r-md);
        border: 1px solid var(--border);
        background: var(--surface);
        font-family: var(--mono);
        font-size: var(--t-small);
        transition: all var(--d-fast);
      }
      .cust-size:hover { border-color: var(--ink); }
      .cust-size.selected {
        background: var(--ink);
        color: var(--ink-invert);
        border-color: var(--ink);
      }

      .cust-product-wrap {
        perspective: 800px;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      .cust-product-3d {
        width: 100%;
        max-width: 320px;
        transform-style: preserve-3d;
        transition: transform 80ms linear;
        animation: float-y 6s ease-in-out infinite;
        filter: drop-shadow(0 30px 50px rgba(166, 123, 91, 0.3));
      }
      .cust-shoe {
        width: 100%;
        height: auto;
      }

      .cust-colors-list {
        display: flex;
        flex-direction: column;
        gap: var(--s-3);
        align-items: center;
      }
      .cust-color {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 2px;
        transition: transform var(--d-fast);
      }
      .cust-color:hover { transform: scale(1.1); }
      .cust-color.selected .cust-color-swatch {
        box-shadow: 0 0 0 2px var(--bg), 0 0 0 4px var(--ink);
      }
      .cust-color-swatch {
        width: 22px;
        height: 22px;
        border-radius: 50%;
        transition: box-shadow var(--d-fast);
      }
      .cust-color-name {
        font-family: var(--mono);
        font-size: 0.55rem;
        text-transform: uppercase;
        letter-spacing: 0.08em;
        color: var(--ink-muted);
      }

      .cust-price-bar {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: var(--s-4) var(--s-5);
        background: var(--surface);
        border: 1px solid var(--border);
        border-radius: var(--r-lg);
        margin-bottom: var(--s-5);
      }
      .cust-price-label {
        font-family: var(--mono);
        font-size: var(--t-micro);
        text-transform: uppercase;
        letter-spacing: 0.12em;
        color: var(--ink-muted);
        margin-bottom: var(--s-2);
      }
      .cust-price-row {
        display: flex;
        align-items: baseline;
        gap: var(--s-3);
      }
      .cust-price-now {
        font-family: var(--serif);
        font-size: 2.2rem;
        line-height: 1;
        animation: price-pop var(--d-page) var(--ease-spring);
      }
      .cust-price-was {
        font-family: var(--mono);
        color: var(--ink-muted);
        text-decoration: line-through;
        font-size: var(--t-small);
      }

      .cust-actions {
        display: flex;
        flex-direction: column;
        gap: var(--s-3);
        margin-bottom: var(--s-6);
      }
      .cust-action-card {
        display: grid;
        grid-template-columns: auto 1fr auto;
        gap: var(--s-4);
        align-items: center;
        padding: var(--s-4);
        background: var(--surface);
        border: 1px solid var(--border);
        border-radius: var(--r-lg);
        text-align: left;
        transition: all var(--d-base);
        position: relative;
        overflow: hidden;
      }
      .cust-action-card:hover {
        transform: translateY(-2px);
        box-shadow: var(--shadow-md);
        border-color: var(--ink);
      }
      .cust-action-card.featured {
        background: linear-gradient(135deg, var(--accent) 0%, #c8ee2c 100%);
        border-color: var(--accent);
        color: var(--ink);
      }
      .cust-action-badge {
        position: absolute;
        top: var(--s-2);
        right: var(--s-3);
        font-family: var(--mono);
        font-size: 0.55rem;
        text-transform: uppercase;
        letter-spacing: 0.1em;
        padding: 2px 6px;
        background: var(--ink);
        color: var(--accent);
        border-radius: var(--r-pill);
      }
      .cust-action-icon {
        width: 44px;
        height: 44px;
        border-radius: var(--r-md);
        background: var(--surface-elev);
        display: flex;
        align-items: center;
        justify-content: center;
      }
      .cust-action-card.featured .cust-action-icon {
        background: rgba(0,0,0,0.1);
      }
      .cust-action-icon svg { width: 20px; height: 20px; }
      .cust-action-title {
        font-weight: 500;
        margin-bottom: 2px;
      }
      .cust-action-sub {
        font-size: var(--t-small);
        color: var(--ink-dim);
      }
      .cust-action-card.featured .cust-action-sub { color: rgba(0,0,0,0.7); }
      .cust-action-arrow svg { width: 18px; height: 18px; }

      .cust-info {
        background: var(--surface-elev);
        padding: var(--s-5);
        border-radius: var(--r-lg);
      }
    </style>
  `;
});
