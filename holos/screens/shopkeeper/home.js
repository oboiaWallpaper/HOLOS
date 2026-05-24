/* ============================================================
   SCREEN: Shopkeeper / Home
   The shopkeeper's main dashboard.
   ============================================================ */

Router.register('/shopkeeper/home', () => {
  log('Shopkeeper/Home', 'mounted');
  const shop = State.get('shop');
  const products = State.get('products');

  return `
    <div class="screen sk-home">
      <header class="sk-topbar">
        <button class="btn-icon" onclick="Router.go('/')" aria-label="back">
          ${icon('arrow_left')}
        </button>
        <div class="sk-brand">HOL<span>O</span>S</div>
        <button class="btn-icon" onclick="Router.go('/shopkeeper/settings')" aria-label="settings">
          ${icon('settings')}
        </button>
      </header>

      <main class="sk-main">
        <section class="sk-greet">
          <div class="sk-greet-label">Good morning</div>
          <h1 class="sk-greet-name">${shop.owner}</h1>
          <div class="sk-greet-shop">${shop.name} · ${shop.city}</div>
        </section>

        <section class="sk-stats stagger">
          <div class="sk-stat">
            <div class="sk-stat-label">Scans today</div>
            <div class="sk-stat-value">${shop.scansToday}</div>
            <div class="sk-stat-trend up">↗ 12% vs yesterday</div>
          </div>
          <div class="sk-stat featured">
            <div class="sk-stat-label">This month</div>
            <div class="sk-stat-value">${shop.scansMonth.toLocaleString()}</div>
            <div class="sk-stat-trend up">↗ 34% vs last month</div>
          </div>
          <div class="sk-stat">
            <div class="sk-stat-label">Products live</div>
            <div class="sk-stat-value">${shop.products}</div>
            <div class="sk-stat-trend">of 50 in Growth plan</div>
          </div>
        </section>

        <section class="sk-actions">
          <button class="btn btn-accent btn-large btn-block" onclick="Router.go('/shopkeeper/add/category')">
            ${icon('plus')} Add new product
          </button>
        </section>

        <section class="sk-section">
          <div class="sk-section-head">
            <h2 class="sk-section-title">Your products</h2>
            <button class="sk-section-link">View all</button>
          </div>

          <div class="sk-products stagger">
            ${products.map(p => `
              <article class="sk-product" onclick="Router.go('/shopkeeper/product/${p.id}')">
                <div class="sk-product-thumb" style="background: ${p.thumb};">
                  <span class="badge ${p.status === 'live' ? 'badge-success badge-live' : p.status === 'processing' ? 'badge-warn' : p.status === 'action_needed' ? 'badge-danger' : ''}">
                    ${p.status.replace('_', ' ')}
                  </span>
                </div>
                <div class="sk-product-body">
                  <h3 class="sk-product-name">${p.name}</h3>
                  <div class="sk-product-meta">
                    <span class="sk-product-price">PKR ${p.price.toLocaleString()}</span>
                    ${p.scans > 0 ? `<span class="sk-product-scans">${p.scans} scans</span>` : ''}
                  </div>
                </div>
                <button class="btn-icon">${icon('arrow_right')}</button>
              </article>
            `).join('')}
          </div>
        </section>

        <section class="sk-section">
          <div class="sk-section-head">
            <h2 class="sk-section-title">AI insights</h2>
          </div>
          <div class="sk-insight">
            <div class="sk-insight-icon">${icon('zap')}</div>
            <div class="sk-insight-body">
              <div class="sk-insight-title">Saturdays 3–6 PM are your peak</div>
              <div class="sk-insight-desc">Your Suede Oxford gets 3× more scans during this window. Consider a flash discount.</div>
            </div>
          </div>
          <div class="sk-insight">
            <div class="sk-insight-icon">${icon('warning')}</div>
            <div class="sk-insight-body">
              <div class="sk-insight-title">Running Knit needs attention</div>
              <div class="sk-insight-desc">Photo #3 came out blurry. Re-upload to make it live.</div>
            </div>
          </div>
        </section>
      </main>

      <!-- Bottom nav for shopkeeper -->
      <nav class="sk-bottom-nav">
        <button class="sk-nav-btn active" onclick="Router.go('/shopkeeper/home')">
          ${icon('home')}
          <span>Home</span>
        </button>
        <button class="sk-nav-btn" onclick="Router.go('/shopkeeper/analytics')">
          ${icon('chart')}
          <span>Stats</span>
        </button>
        <button class="sk-nav-btn sk-nav-fab" onclick="Router.go('/shopkeeper/add/category')">
          ${icon('plus')}
        </button>
        <button class="sk-nav-btn" onclick="Router.go('/shopkeeper/qr')">
          ${icon('qr')}
          <span>QR</span>
        </button>
        <button class="sk-nav-btn" onclick="Router.go('/shopkeeper/settings')">
          ${icon('settings')}
          <span>More</span>
        </button>
      </nav>
    </div>

    <style>
      .sk-home {
        background: var(--bg);
        min-height: 100vh;
        padding-bottom: 100px;
      }

      .sk-bottom-nav {
        position: fixed;
        bottom: var(--s-4);
        left: 50%;
        transform: translateX(-50%);
        display: flex;
        gap: var(--s-3);
        align-items: center;
        padding: var(--s-2);
        background: var(--surface);
        border: 1px solid var(--border);
        border-radius: var(--r-pill);
        box-shadow: var(--shadow-lg);
        z-index: 50;
      }
      .sk-nav-btn {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 2px;
        padding: var(--s-2) var(--s-3);
        min-width: 56px;
        border-radius: var(--r-pill);
        color: var(--ink-muted);
        font-family: var(--mono);
        font-size: 0.6rem;
        text-transform: uppercase;
        letter-spacing: 0.08em;
        transition: all var(--d-fast);
      }
      .sk-nav-btn svg { width: 18px; height: 18px; }
      .sk-nav-btn:hover { color: var(--ink); }
      .sk-nav-btn.active { color: var(--ink); }
      .sk-nav-fab {
        background: var(--ink);
        color: var(--ink-invert);
        min-width: 48px;
        height: 48px;
        padding: 0;
        border-radius: 50%;
      }
      .sk-nav-fab svg { width: 22px; height: 22px; }
      .sk-nav-fab span { display: none; }
      .sk-nav-fab:hover {
        background: var(--accent);
        color: var(--ink);
        box-shadow: var(--shadow-glow);
      }
      .sk-topbar {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: var(--s-4) var(--s-5);
        background: rgba(250, 250, 247, 0.85);
        backdrop-filter: blur(20px);
        -webkit-backdrop-filter: blur(20px);
        position: sticky;
        top: 0;
        z-index: 100;
        border-bottom: 1px solid var(--border);
      }
      .sk-brand {
        font-family: var(--serif);
        font-size: 1.1rem;
        letter-spacing: 0.18em;
      }
      .sk-brand span { color: var(--accent-dim); font-style: italic; }

      .sk-main {
        padding: var(--s-5);
        max-width: 540px;
        margin: 0 auto;
      }
      .sk-greet {
        margin-bottom: var(--s-6);
      }
      .sk-greet-label {
        font-family: var(--mono);
        font-size: var(--t-micro);
        text-transform: uppercase;
        letter-spacing: 0.12em;
        color: var(--ink-muted);
        margin-bottom: var(--s-2);
      }
      .sk-greet-name {
        font-family: var(--serif);
        font-size: var(--t-h1);
        line-height: 1;
        margin-bottom: var(--s-2);
      }
      .sk-greet-shop {
        color: var(--ink-dim);
        font-size: var(--t-small);
      }

      .sk-stats {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: var(--s-3);
        margin-bottom: var(--s-5);
      }
      .sk-stat {
        background: var(--surface);
        border: 1px solid var(--border);
        border-radius: var(--r-md);
        padding: var(--s-4);
      }
      .sk-stat.featured {
        background: var(--ink);
        color: var(--ink-invert);
        border-color: var(--ink);
      }
      .sk-stat-label {
        font-family: var(--mono);
        font-size: var(--t-micro);
        text-transform: uppercase;
        letter-spacing: 0.1em;
        opacity: 0.7;
        margin-bottom: var(--s-2);
      }
      .sk-stat-value {
        font-family: var(--serif);
        font-size: 2rem;
        line-height: 1;
        margin-bottom: var(--s-2);
      }
      .sk-stat.featured .sk-stat-value { color: var(--accent); }
      .sk-stat-trend {
        font-family: var(--mono);
        font-size: var(--t-micro);
        color: var(--ink-muted);
      }
      .sk-stat.featured .sk-stat-trend { color: rgba(255,255,255,0.6); }
      .sk-stat-trend.up { color: var(--success); }
      .sk-stat.featured .sk-stat-trend.up { color: var(--accent); }

      .sk-actions {
        margin-bottom: var(--s-6);
      }

      .sk-section {
        margin-bottom: var(--s-6);
      }
      .sk-section-head {
        display: flex;
        align-items: baseline;
        justify-content: space-between;
        margin-bottom: var(--s-4);
      }
      .sk-section-title {
        font-family: var(--serif);
        font-size: var(--t-h2);
        font-style: italic;
        line-height: 1;
      }
      .sk-section-link {
        font-family: var(--mono);
        font-size: var(--t-micro);
        text-transform: uppercase;
        letter-spacing: 0.1em;
        color: var(--ink-dim);
      }

      .sk-products {
        display: flex;
        flex-direction: column;
        gap: var(--s-3);
      }
      .sk-product {
        display: grid;
        grid-template-columns: 80px 1fr auto;
        gap: var(--s-4);
        align-items: center;
        background: var(--surface);
        border: 1px solid var(--border);
        border-radius: var(--r-md);
        padding: var(--s-3);
        cursor: pointer;
        transition: all var(--d-base);
      }
      .sk-product:hover {
        transform: translateY(-1px);
        box-shadow: var(--shadow-md);
      }
      .sk-product-thumb {
        width: 80px;
        height: 80px;
        border-radius: var(--r-sm);
        position: relative;
        display: flex;
        align-items: flex-end;
        justify-content: flex-start;
        padding: 6px;
        overflow: hidden;
      }
      .sk-product-thumb .badge {
        font-size: 0.55rem;
        padding: 2px 6px;
        background: rgba(255,255,255,0.9);
      }
      .sk-product-name {
        font-family: var(--serif);
        font-size: 1.25rem;
        line-height: 1;
        margin-bottom: var(--s-2);
      }
      .sk-product-meta {
        display: flex;
        gap: var(--s-3);
        font-family: var(--mono);
        font-size: var(--t-micro);
        color: var(--ink-dim);
      }
      .sk-product-price { color: var(--ink); }

      .sk-insight {
        display: flex;
        gap: var(--s-4);
        padding: var(--s-4);
        background: var(--surface);
        border: 1px solid var(--border);
        border-radius: var(--r-md);
        margin-bottom: var(--s-3);
      }
      .sk-insight-icon {
        width: 36px;
        height: 36px;
        border-radius: var(--r-pill);
        background: var(--accent);
        display: flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
      }
      .sk-insight-icon svg { width: 18px; height: 18px; }
      .sk-insight-title {
        font-weight: 500;
        margin-bottom: 2px;
      }
      .sk-insight-desc {
        font-size: var(--t-small);
        color: var(--ink-dim);
      }
    </style>
  `;
});
