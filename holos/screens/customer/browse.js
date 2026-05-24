/* ============================================================
   SCREEN: Customer / Browse
   The shop's product list. Customer entry point when they scan
   a QR or visit the shop URL.
   ============================================================ */

Router.register('/customer/browse', () => {
  log('Customer/Browse', 'mounted');
  const shop = State.get('shop');
  const products = State.get('products').filter(p => p.status === 'live');

  return `
    <div class="screen cu-br">
      <header class="cu-br-topbar">
        <button class="btn-icon" onclick="Router.go('/')" aria-label="back">
          ${icon('arrow_left')}
        </button>
        <div class="cu-br-shop-name">${shop.name}</div>
        <button class="btn-icon" aria-label="search">${icon('search')}</button>
      </header>

      <main class="cu-br-main">
        <!-- Hero card -->
        <section class="cu-br-hero stagger">
          <div class="cu-br-hero-card">
            <div class="cu-br-hero-meta">
              <div class="cu-br-hero-collection">NEW IN · MAY 2026</div>
              <h2 class="cu-br-hero-title">Suede<br/>Oxford</h2>
              <button class="btn btn-primary" onclick="Router.go('/customer/product')">
                See in AR ${icon('arrow_right')}
              </button>
            </div>
            <div class="cu-br-hero-product float">
              <div class="cu-br-hero-glow"></div>
            </div>
          </div>
          <div class="cu-br-hero-dots">
            <span class="dot active"></span>
            <span class="dot"></span>
            <span class="dot"></span>
          </div>
        </section>

        <!-- Categories tabs -->
        <section class="cu-br-cats">
          <button class="cu-br-cat active">
            Running <span class="num">${products.length}</span>
          </button>
          <button class="cu-br-cat">
            Lifestyle <span class="num">9</span>
          </button>
          <button class="cu-br-cat">
            Casual <span class="num">5</span>
          </button>
        </section>

        <!-- Products grid -->
        <section class="cu-br-grid stagger">
          ${products.map((p, i) => productCard(p, i)).join('')}
        </section>
      </main>

      <!-- Bottom nav (like Image 1 reference) -->
      <nav class="cu-br-nav">
        <button class="cu-br-nav-btn">${icon('home')}</button>
        <button class="cu-br-nav-btn featured">${icon('search')}</button>
        <button class="cu-br-nav-btn">${icon('heart')}</button>
      </nav>
    </div>

    <style>
      .cu-br { min-height: 100vh; background: var(--bg); padding-bottom: 100px; }
      .cu-br-topbar {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: var(--s-4) var(--s-5);
        background: rgba(255,255,255,0.85);
        backdrop-filter: blur(20px);
        position: sticky; top: 0; z-index: var(--z-overlay);
        border-bottom: 1px solid var(--border);
      }
      .cu-br-shop-name {
        font-family: var(--serif);
        font-style: italic;
        font-size: 1.2rem;
      }

      .cu-br-main { padding: var(--s-5); max-width: 720px; margin: 0 auto; }

      /* Hero - styled like Image 2 reference */
      .cu-br-hero { margin-bottom: var(--s-6); }
      .cu-br-hero-card {
        background: var(--surface);
        border-radius: var(--r-xl);
        padding: var(--s-6);
        display: grid;
        grid-template-columns: 1fr auto;
        gap: var(--s-4);
        align-items: center;
        position: relative;
        overflow: hidden;
        box-shadow: var(--shadow-sm);
      }
      .cu-br-hero-collection {
        font-family: var(--mono);
        font-size: var(--t-micro);
        text-transform: uppercase;
        letter-spacing: 0.12em;
        color: var(--ink-muted);
        margin-bottom: var(--s-2);
      }
      .cu-br-hero-title {
        font-family: var(--serif);
        font-style: italic;
        font-size: clamp(2rem, 8vw, 2.6rem);
        line-height: 1;
        margin-bottom: var(--s-4);
      }
      .cu-br-hero-product {
        position: relative;
        width: 140px;
        height: 140px;
        background: linear-gradient(135deg, #C8B89A, #6B5840);
        border-radius: 50%;
        flex-shrink: 0;
      }
      .cu-br-hero-glow {
        position: absolute;
        inset: -10px;
        border-radius: 50%;
        background: radial-gradient(circle, rgba(215,255,58,0.15), transparent 70%);
        filter: blur(15px);
        z-index: -1;
      }
      .cu-br-hero-dots {
        display: flex;
        justify-content: center;
        gap: var(--s-2);
        margin-top: var(--s-3);
      }
      .cu-br-hero-dots .dot {
        width: 6px; height: 6px;
        border-radius: 50%;
        background: var(--border-strong);
        transition: width var(--d-base);
      }
      .cu-br-hero-dots .dot.active {
        width: 20px;
        border-radius: 3px;
        background: var(--ink);
      }

      /* Category tabs */
      .cu-br-cats {
        display: flex;
        gap: var(--s-5);
        margin-bottom: var(--s-5);
        padding-bottom: var(--s-3);
        border-bottom: 1px solid var(--border);
        overflow-x: auto;
      }
      .cu-br-cat {
        display: flex;
        align-items: baseline;
        gap: var(--s-2);
        font-family: var(--serif);
        font-style: italic;
        font-size: 1.5rem;
        color: var(--ink-muted);
        white-space: nowrap;
        transition: color var(--d-fast);
        padding: var(--s-2) 0;
      }
      .cu-br-cat.active { color: var(--ink); }
      .cu-br-cat .num {
        font-family: var(--mono);
        font-style: normal;
        font-size: var(--t-micro);
        color: var(--ink-muted);
        letter-spacing: 0;
      }

      /* Product grid */
      .cu-br-grid {
        display: grid;
        grid-template-columns: repeat(2, 1fr);
        gap: var(--s-3);
      }
      .cu-br-pcard {
        background: var(--surface);
        border-radius: var(--r-lg);
        padding: var(--s-4);
        cursor: pointer;
        transition: all var(--d-base) var(--ease-out);
        position: relative;
      }
      .cu-br-pcard:hover {
        transform: translateY(-4px);
        box-shadow: var(--shadow-md);
      }
      .cu-br-pcard-thumb {
        aspect-ratio: 1;
        border-radius: var(--r-md);
        margin-bottom: var(--s-3);
        position: relative;
        overflow: hidden;
      }
      .cu-br-pcard-thumb::after {
        content: '';
        position: absolute;
        inset: 0;
        background: radial-gradient(circle at 70% 30%, rgba(255,255,255,0.4), transparent 60%);
      }
      .cu-br-pcard-name {
        font-family: var(--sans);
        font-size: var(--t-body);
        font-weight: 500;
        margin-bottom: var(--s-2);
      }
      .cu-br-pcard-colors {
        display: flex;
        gap: 4px;
        margin-bottom: var(--s-3);
      }
      .cu-br-pcard-color {
        width: 8px; height: 8px;
        border-radius: 50%;
      }
      .cu-br-pcard-price-row {
        display: flex;
        justify-content: space-between;
        align-items: center;
      }
      .cu-br-pcard-price {
        font-family: var(--mono);
        font-size: var(--t-body);
        font-weight: 500;
      }
      .cu-br-pcard-go {
        width: 32px;
        height: 32px;
        background: var(--ink);
        color: var(--ink-invert);
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      .cu-br-pcard-go svg { width: 14px; height: 14px; }

      /* Bottom nav */
      .cu-br-nav {
        position: fixed;
        bottom: var(--s-5);
        left: 50%;
        transform: translateX(-50%);
        display: flex;
        gap: var(--s-5);
        align-items: center;
        padding: var(--s-3) var(--s-4);
        background: var(--surface);
        border: 1px solid var(--border);
        border-radius: var(--r-pill);
        box-shadow: var(--shadow-lg);
        z-index: var(--z-overlay);
      }
      .cu-br-nav-btn {
        width: 44px;
        height: 44px;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        color: var(--ink-dim);
        transition: all var(--d-fast);
      }
      .cu-br-nav-btn:hover { color: var(--ink); }
      .cu-br-nav-btn.featured {
        background: var(--ink);
        color: var(--ink-invert);
        box-shadow: var(--shadow-md);
      }
      .cu-br-nav-btn svg { width: 20px; height: 20px; }
    </style>
  `;
});

function productCard(p, i) {
  const gradients = [
    'linear-gradient(135deg, #EFEAE0, #BFB4A0)',
    'linear-gradient(135deg, #2A2024, #4A3A38)',
    'linear-gradient(135deg, #D4C4A8, #8B7858)',
    'linear-gradient(135deg, #B8C8D8, #708090)',
  ];
  const colors = ['#8B6F47', '#2A1F15', '#E8E2D5'];
  const price = p.salePrice || p.price;
  return `
    <div class="cu-br-pcard" onclick="Router.go('/customer/product')">
      <div class="cu-br-pcard-thumb" style="background: ${gradients[i % gradients.length]};"></div>
      <div class="cu-br-pcard-name">${p.name}</div>
      <div class="cu-br-pcard-colors">
        ${colors.map(c => `<span class="cu-br-pcard-color" style="background:${c}"></span>`).join('')}
      </div>
      <div class="cu-br-pcard-price-row">
        <span class="cu-br-pcard-price">PKR ${price.toLocaleString()}</span>
        <span class="cu-br-pcard-go">${icon('arrow_right')}</span>
      </div>
    </div>
  `;
}
