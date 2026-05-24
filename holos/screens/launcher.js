/* ============================================================
   SCREEN: Launcher
   The entry point. Tap one of three apps to demo.
   ============================================================ */

Router.register('/', () => {
  log('Launcher', 'mounted');

  return `
    <div class="screen launcher">
      <div class="launcher-bg"></div>

      <div class="launcher-header stagger">
        <div class="launcher-brand">HOL<span>O</span>S</div>
        <div class="launcher-tag">AR commerce, reborn.</div>
        <div class="launcher-sub">Tap a role to explore the prototype.</div>
      </div>

      <div class="launcher-grid stagger">
        <button class="launcher-card" onclick="Router.go('/shopkeeper/home')">
          <div class="launcher-card-icon">${icon('package', 'lci')}</div>
          <div class="launcher-card-meta">
            <div class="launcher-card-label">App 01</div>
            <h2 class="launcher-card-title">Shopkeeper</h2>
            <p class="launcher-card-desc">Upload products, manage QR codes, watch sales come in.</p>
          </div>
          <div class="launcher-card-arrow">${icon('arrow_right')}</div>
        </button>

        <button class="launcher-card featured" onclick="Router.go('/customer/product')">
          <div class="launcher-card-badge">Live AR</div>
          <div class="launcher-card-icon">${icon('cube', 'lci')}</div>
          <div class="launcher-card-meta">
            <div class="launcher-card-label">App 02</div>
            <h2 class="launcher-card-title">Customer</h2>
            <p class="launcher-card-desc">Scan, place in your room, try on your body. No app needed.</p>
          </div>
          <div class="launcher-card-arrow">${icon('arrow_right')}</div>
        </button>

        <button class="launcher-card" onclick="Router.go('/admin/home')">
          <div class="launcher-card-icon">${icon('chart', 'lci')}</div>
          <div class="launcher-card-meta">
            <div class="launcher-card-label">App 03</div>
            <h2 class="launcher-card-title">Admin</h2>
            <p class="launcher-card-desc">Revenue, shops, pipeline, quality. Run the platform.</p>
          </div>
          <div class="launcher-card-arrow">${icon('arrow_right')}</div>
        </button>
      </div>

      <div class="launcher-foot">
        <span>v0.1 prototype</span>
        <span>·</span>
        <span>tap log icon below to see events</span>
      </div>
    </div>

    <style>
      .launcher {
        min-height: 100vh;
        background: var(--bg-deep);
        color: var(--ink-invert);
        padding: var(--s-7) var(--s-5) var(--s-8);
        position: relative;
        overflow: hidden;
      }
      .launcher-bg {
        position: absolute;
        inset: 0;
        background:
          radial-gradient(circle at 20% 30%, rgba(215, 255, 58, 0.08) 0%, transparent 40%),
          radial-gradient(circle at 80% 70%, rgba(77, 159, 255, 0.06) 0%, transparent 40%);
        pointer-events: none;
      }
      .launcher-header {
        position: relative;
        z-index: 2;
        margin-bottom: var(--s-7);
        max-width: 540px;
      }
      .launcher-brand {
        font-family: var(--serif);
        font-size: 1.5rem;
        letter-spacing: 0.18em;
        margin-bottom: var(--s-7);
      }
      .launcher-brand span {
        color: var(--accent);
        font-style: italic;
      }
      .launcher-tag {
        font-family: var(--serif);
        font-size: var(--t-display);
        font-style: italic;
        line-height: 1;
        margin-bottom: var(--s-3);
      }
      .launcher-sub {
        color: var(--ink-muted);
        font-family: var(--mono);
        font-size: var(--t-micro);
        text-transform: uppercase;
        letter-spacing: 0.12em;
      }
      .launcher-grid {
        position: relative;
        z-index: 2;
        display: grid;
        gap: var(--s-3);
        max-width: 540px;
      }
      .launcher-card {
        display: grid;
        grid-template-columns: auto 1fr auto;
        align-items: center;
        gap: var(--s-5);
        padding: var(--s-5);
        background: rgba(255, 255, 255, 0.04);
        border: 1px solid rgba(255, 255, 255, 0.08);
        border-radius: var(--r-lg);
        text-align: left;
        color: var(--ink-invert);
        transition: all var(--d-base) var(--ease-out);
        position: relative;
        overflow: hidden;
      }
      .launcher-card:hover {
        background: rgba(255, 255, 255, 0.07);
        border-color: rgba(255, 255, 255, 0.16);
        transform: translateY(-2px);
      }
      .launcher-card.featured {
        background: linear-gradient(135deg, rgba(215, 255, 58, 0.08), rgba(255, 255, 255, 0.04));
        border-color: rgba(215, 255, 58, 0.3);
      }
      .launcher-card-badge {
        position: absolute;
        top: var(--s-3);
        right: var(--s-3);
        font-family: var(--mono);
        font-size: var(--t-micro);
        text-transform: uppercase;
        letter-spacing: 0.1em;
        color: var(--accent);
        padding: 4px 8px;
        background: rgba(215, 255, 58, 0.1);
        border-radius: var(--r-pill);
      }
      .launcher-card-icon {
        width: 56px;
        height: 56px;
        display: flex;
        align-items: center;
        justify-content: center;
        background: rgba(255, 255, 255, 0.06);
        border-radius: var(--r-md);
      }
      .lci { width: 28px; height: 28px; color: var(--accent); }
      .launcher-card-label {
        font-family: var(--mono);
        font-size: var(--t-micro);
        text-transform: uppercase;
        letter-spacing: 0.12em;
        color: var(--ink-muted);
        margin-bottom: 4px;
      }
      .launcher-card-title {
        font-family: var(--serif);
        font-size: 1.8rem;
        font-style: italic;
        line-height: 1;
        margin-bottom: var(--s-2);
      }
      .launcher-card-desc {
        font-size: var(--t-small);
        color: var(--ink-muted);
        line-height: 1.4;
      }
      .launcher-card-arrow {
        width: 36px;
        height: 36px;
        display: flex;
        align-items: center;
        justify-content: center;
        color: var(--ink-muted);
        transition: transform var(--d-base);
      }
      .launcher-card-arrow svg { width: 18px; height: 18px; }
      .launcher-card:hover .launcher-card-arrow { transform: translateX(4px); color: var(--accent); }
      .launcher-foot {
        position: relative;
        z-index: 2;
        margin-top: var(--s-7);
        display: flex;
        gap: var(--s-3);
        font-family: var(--mono);
        font-size: var(--t-micro);
        color: var(--ink-muted);
        text-transform: uppercase;
        letter-spacing: 0.1em;
      }
    </style>
  `;
});
