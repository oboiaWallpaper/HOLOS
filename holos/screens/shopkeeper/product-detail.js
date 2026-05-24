/* ============================================================
   SCREEN: Shopkeeper / Product Detail
   View one product: status, QR code, scans, edit controls.
   ============================================================ */

Router.register('/shopkeeper/product', () => {
  log('Shopkeeper/ProductDetail', 'mounted');
  // For prototype, use first product
  const product = State.get('products')[0];

  return `
    <div class="screen sk-pd">
      <header class="sk-topbar">
        <button class="btn-icon" onclick="Router.go('/shopkeeper/home')" aria-label="back">
          ${icon('arrow_left')}
        </button>
        <div class="sk-step-pill">${product.status.toUpperCase()}</div>
        <button class="btn-icon" aria-label="share">${icon('share')}</button>
      </header>

      <main class="sk-pd-main stagger">
        <!-- Hero: floating product preview -->
        <section class="sk-pd-hero">
          <div class="sk-pd-letterform">${product.name.split(' ').map(w => w[0]).join('')}</div>
          <div class="sk-pd-product float" style="background: ${product.thumb};">
            <div class="sk-pd-product-glow"></div>
          </div>
          <div class="sk-pd-meta">
            <div class="sk-pd-category">${product.category}</div>
            <h1 class="sk-pd-name">${product.name}</h1>
            <div class="sk-pd-price-row">
              ${product.salePrice
                ? `<span class="sk-pd-price">PKR ${product.salePrice.toLocaleString()}</span>
                   <span class="sk-pd-price-was">PKR ${product.price.toLocaleString()}</span>`
                : `<span class="sk-pd-price">PKR ${product.price.toLocaleString()}</span>`
              }
            </div>
          </div>
        </section>

        <!-- Stats -->
        <section class="sk-pd-stats">
          <div class="sk-pd-stat">
            <div class="sk-pd-stat-value">${product.scans}</div>
            <div class="sk-pd-stat-label">Total scans</div>
          </div>
          <div class="sk-pd-stat">
            <div class="sk-pd-stat-value">${Math.round(product.scans * 0.18)}</div>
            <div class="sk-pd-stat-label">Tried on</div>
          </div>
          <div class="sk-pd-stat">
            <div class="sk-pd-stat-value">${Math.round(product.scans * 0.12)}</div>
            <div class="sk-pd-stat-label">WhatsApp orders</div>
          </div>
        </section>

        <!-- QR section -->
        <section class="sk-pd-section">
          <div class="sk-pd-section-head">
            <h2 class="sk-pd-section-title">Your QR code</h2>
            <button class="sk-pd-section-link" onclick="Router.go('/shopkeeper/qr')">
              All codes ${icon('arrow_right')}
            </button>
          </div>
          <div class="sk-pd-qr-card">
            <div class="sk-pd-qr">
              ${renderMockQR()}
            </div>
            <div class="sk-pd-qr-meta">
              <div class="sk-pd-qr-label">SCAN TO VIEW IN AR</div>
              <div class="sk-pd-qr-url">holos.app/p/${product.id}</div>
              <div class="sk-pd-qr-actions">
                <button class="btn btn-ghost btn-block">${icon('share')} Share to WhatsApp</button>
                <button class="btn btn-primary btn-block">Print A4 poster</button>
              </div>
            </div>
          </div>
        </section>

        <!-- Variants -->
        <section class="sk-pd-section">
          <h2 class="sk-pd-section-title">Variants</h2>
          <div class="sk-pd-variants">
            <div class="sk-pd-variant-group">
              <div class="sk-pd-variant-key">Colors</div>
              <div class="sk-pd-variant-chips">
                <span class="sk-pd-color" style="background:#8B6F47" title="Tan"></span>
                <span class="sk-pd-color" style="background:#2A1F15" title="Black"></span>
                <span class="sk-pd-color" style="background:#E8E2D5" title="Off white"></span>
                <button class="sk-pd-add">+ Add</button>
              </div>
            </div>
            <div class="sk-pd-variant-group">
              <div class="sk-pd-variant-key">Sizes</div>
              <div class="sk-pd-variant-chips">
                <span class="sk-pd-size">UK 7</span>
                <span class="sk-pd-size">UK 8</span>
                <span class="sk-pd-size">UK 9</span>
                <span class="sk-pd-size">UK 10</span>
                <button class="sk-pd-add">+ Add</button>
              </div>
            </div>
          </div>
        </section>

        <!-- Actions -->
        <section class="sk-pd-actions">
          <button class="btn btn-ghost btn-large btn-block">Edit details</button>
          <button class="btn btn-ghost btn-large btn-block" style="color: var(--danger); border-color: var(--danger);">
            Remove from shop
          </button>
        </section>
      </main>
    </div>

    <style>
      .sk-pd { min-height: 100vh; background: var(--bg); }
      .sk-pd-main { padding: 0 var(--s-5) var(--s-7); max-width: 720px; margin: 0 auto; }

      .sk-pd-hero {
        position: relative;
        padding: var(--s-7) var(--s-3);
        text-align: center;
        margin-bottom: var(--s-6);
        overflow: hidden;
      }
      .sk-pd-letterform {
        position: absolute;
        top: 50%; left: 50%;
        transform: translate(-50%, -50%);
        font-family: var(--serif);
        font-style: italic;
        font-size: clamp(10rem, 30vw, 14rem);
        color: var(--surface-elev);
        z-index: 0;
        pointer-events: none;
        line-height: 1;
        opacity: 0.7;
      }
      .sk-pd-product {
        position: relative;
        width: 180px;
        height: 180px;
        margin: 0 auto var(--s-5);
        border-radius: 50%;
        z-index: 1;
        box-shadow: 0 30px 60px rgba(10,10,15,0.15);
      }
      .sk-pd-product-glow {
        position: absolute;
        inset: -20px;
        border-radius: 50%;
        background: radial-gradient(circle, rgba(215,255,58,0.2), transparent 70%);
        filter: blur(20px);
        z-index: -1;
      }
      .sk-pd-meta { position: relative; z-index: 2; }
      .sk-pd-category {
        font-family: var(--mono);
        font-size: var(--t-micro);
        letter-spacing: 0.18em;
        text-transform: uppercase;
        color: var(--ink-muted);
        margin-bottom: var(--s-2);
      }
      .sk-pd-name {
        font-family: var(--serif);
        font-style: italic;
        font-size: var(--t-h1);
        line-height: 1;
        margin-bottom: var(--s-3);
      }
      .sk-pd-price-row {
        display: inline-flex;
        align-items: baseline;
        gap: var(--s-3);
      }
      .sk-pd-price {
        font-family: var(--mono);
        font-size: 1.4rem;
        font-weight: 500;
      }
      .sk-pd-price-was {
        font-family: var(--mono);
        font-size: var(--t-body);
        color: var(--ink-muted);
        text-decoration: line-through;
      }

      .sk-pd-stats {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: var(--s-3);
        margin-bottom: var(--s-6);
      }
      .sk-pd-stat {
        background: var(--surface);
        border: 1px solid var(--border);
        border-radius: var(--r-lg);
        padding: var(--s-5) var(--s-3);
        text-align: center;
      }
      .sk-pd-stat-value {
        font-family: var(--serif);
        font-style: italic;
        font-size: 2rem;
        line-height: 1;
        margin-bottom: var(--s-2);
      }
      .sk-pd-stat-label {
        font-family: var(--mono);
        font-size: var(--t-micro);
        text-transform: uppercase;
        letter-spacing: 0.1em;
        color: var(--ink-muted);
      }

      .sk-pd-section { margin-bottom: var(--s-6); }
      .sk-pd-section-head {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: var(--s-3);
      }
      .sk-pd-section-title {
        font-family: var(--serif);
        font-style: italic;
        font-size: 1.4rem;
      }
      .sk-pd-section-link {
        display: inline-flex;
        align-items: center;
        gap: var(--s-2);
        font-family: var(--mono);
        font-size: var(--t-micro);
        text-transform: uppercase;
        letter-spacing: 0.1em;
        color: var(--ink-dim);
      }
      .sk-pd-section-link svg { width: 14px; height: 14px; }

      .sk-pd-qr-card {
        display: grid;
        grid-template-columns: auto 1fr;
        gap: var(--s-5);
        background: var(--surface);
        border-radius: var(--r-lg);
        padding: var(--s-5);
        border: 1px solid var(--border);
      }
      .sk-pd-qr {
        width: 140px;
        height: 140px;
        padding: var(--s-3);
        background: var(--ink);
        border-radius: var(--r-md);
        display: flex;
        align-items: center;
        justify-content: center;
      }
      .sk-pd-qr svg { width: 100%; height: 100%; }
      .sk-pd-qr-meta { display: flex; flex-direction: column; justify-content: center; }
      .sk-pd-qr-label {
        font-family: var(--mono);
        font-size: var(--t-micro);
        text-transform: uppercase;
        letter-spacing: 0.12em;
        color: var(--ink-muted);
        margin-bottom: var(--s-2);
      }
      .sk-pd-qr-url {
        font-family: var(--mono);
        font-size: var(--t-small);
        color: var(--ink);
        margin-bottom: var(--s-4);
        word-break: break-all;
      }
      .sk-pd-qr-actions {
        display: flex;
        flex-direction: column;
        gap: var(--s-2);
      }

      .sk-pd-variants {
        display: flex;
        flex-direction: column;
        gap: var(--s-4);
        background: var(--surface);
        border-radius: var(--r-lg);
        padding: var(--s-5);
        border: 1px solid var(--border);
      }
      .sk-pd-variant-key {
        font-family: var(--mono);
        font-size: var(--t-micro);
        text-transform: uppercase;
        letter-spacing: 0.1em;
        color: var(--ink-muted);
        margin-bottom: var(--s-2);
      }
      .sk-pd-variant-chips {
        display: flex;
        flex-wrap: wrap;
        gap: var(--s-2);
        align-items: center;
      }
      .sk-pd-color {
        width: 32px;
        height: 32px;
        border-radius: 50%;
        border: 2px solid var(--surface);
        box-shadow: 0 0 0 1px var(--border);
        cursor: pointer;
      }
      .sk-pd-size {
        padding: var(--s-2) var(--s-3);
        background: var(--surface-elev);
        border-radius: var(--r-sm);
        font-family: var(--mono);
        font-size: var(--t-small);
      }
      .sk-pd-add {
        padding: var(--s-2) var(--s-3);
        font-family: var(--mono);
        font-size: var(--t-small);
        color: var(--ink-dim);
        border: 1px dashed var(--border-strong);
        border-radius: var(--r-sm);
      }
      .sk-pd-add:hover { color: var(--ink); border-color: var(--ink); }

      .sk-pd-actions {
        display: flex;
        flex-direction: column;
        gap: var(--s-2);
      }

      @media (max-width: 480px) {
        .sk-pd-qr-card { grid-template-columns: 1fr; text-align: center; }
        .sk-pd-qr { margin: 0 auto; }
      }
    </style>
  `;
});

// Mock QR code (a simple pattern - in real app, generate from product URL)
function renderMockQR() {
  const grid = [];
  const size = 21;
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      // Corner finders
      const isCorner = (x < 7 && y < 7) || (x >= size - 7 && y < 7) || (x < 7 && y >= size - 7);
      const cornerInner = isCorner && (
        (x === 0 || x === 6 || y === 0 || y === 6) ||
        (x >= 2 && x <= 4 && y >= 2 && y <= 4) ||
        (x >= size - 7 && x <= size - 1 && (x === size - 7 || x === size - 1 || y === 0 || y === 6)) ||
        (x >= size - 5 && x <= size - 3 && y >= 2 && y <= 4) ||
        (y >= size - 7 && y <= size - 1 && (y === size - 7 || y === size - 1 || x === 0 || x === 6)) ||
        (y >= size - 5 && y <= size - 3 && x >= 2 && x <= 4)
      );
      const random = (x * 7 + y * 13) % 5 === 0;
      const fill = cornerInner || (random && !isCorner);
      if (fill) grid.push(`<rect x="${x}" y="${y}" width="1" height="1" fill="white"/>`);
    }
  }
  return `<svg viewBox="0 0 ${size} ${size}" xmlns="http://www.w3.org/2000/svg" shape-rendering="crispEdges">${grid.join('')}</svg>`;
}
