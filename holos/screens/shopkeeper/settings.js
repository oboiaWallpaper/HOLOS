/* ============================================================
   SCREEN: Shopkeeper / Settings
   Shop profile, language, notifications, account.
   ============================================================ */

Router.register('/shopkeeper/settings', () => {
  log('Shopkeeper/Settings', 'mounted');
  const shop = State.get('shop');

  return `
    <div class="screen sk-set">
      <header class="sk-topbar">
        <button class="btn-icon" onclick="Router.go('/shopkeeper/home')" aria-label="back">
          ${icon('arrow_left')}
        </button>
        <div class="sk-brand">HOL<span>O</span>S</div>
        <div style="width: 44px;"></div>
      </header>

      <main class="sk-set-main stagger">
        <h1 class="sk-set-title">Settings</h1>

        <!-- Shop profile -->
        <section class="sk-set-section">
          <h2 class="sk-set-section-title">Shop</h2>
          <div class="sk-set-card">
            ${row('Shop name', shop.name)}
            ${row('Owner', shop.owner)}
            ${row('City', shop.city)}
            ${row('Languages', 'English, Urdu')}
            ${row('WhatsApp number', '+92 3XX XXX XXXX')}
          </div>
        </section>

        <!-- Plan -->
        <section class="sk-set-section">
          <h2 class="sk-set-section-title">Plan</h2>
          <div class="sk-set-plan-card">
            <div class="sk-set-plan-head">
              <div class="sk-set-plan-name">Growth</div>
              <button class="btn btn-ghost" onclick="Router.go('/shopkeeper/billing')">Manage</button>
            </div>
            <div class="sk-set-plan-meta">
              <div class="sk-set-plan-feature">${icon('check')} Up to 50 products</div>
              <div class="sk-set-plan-feature">${icon('check')} Live AR & body try-on</div>
              <div class="sk-set-plan-feature">${icon('check')} WhatsApp checkout</div>
              <div class="sk-set-plan-feature">${icon('check')} Custom QR posters</div>
            </div>
            <div class="sk-set-plan-price">$49 / month · Next billing Jun 23</div>
          </div>
        </section>

        <!-- Notifications -->
        <section class="sk-set-section">
          <h2 class="sk-set-section-title">Notifications</h2>
          <div class="sk-set-card">
            ${toggleRow('New scans', true)}
            ${toggleRow('Product status updates', true)}
            ${toggleRow('Weekly performance summary', true)}
            ${toggleRow('Tips & new features', false)}
          </div>
        </section>

        <!-- Account -->
        <section class="sk-set-section">
          <h2 class="sk-set-section-title">Account</h2>
          <div class="sk-set-card">
            ${linkRow('Privacy & data', 'eye')}
            ${linkRow('Help & support', 'user')}
            ${linkRow('Terms of service', 'package')}
          </div>
        </section>

        <section class="sk-set-danger">
          <button class="btn btn-ghost btn-block sk-set-logout">Sign out</button>
        </section>

        <div class="sk-set-version">
          v0.1 — built in Lahore<br/>
          <span>HOLOS · prototype</span>
        </div>
      </main>
    </div>

    <style>
      .sk-set { min-height: 100vh; background: var(--bg); }
      .sk-set-main { padding: var(--s-6) var(--s-5) var(--s-7); max-width: 540px; margin: 0 auto; }
      .sk-set-title {
        font-family: var(--serif);
        font-style: italic;
        font-size: var(--t-h1);
        line-height: 1;
        margin-bottom: var(--s-6);
      }
      .sk-set-section { margin-bottom: var(--s-6); }
      .sk-set-section-title {
        font-family: var(--mono);
        font-size: var(--t-micro);
        text-transform: uppercase;
        letter-spacing: 0.12em;
        color: var(--ink-muted);
        margin-bottom: var(--s-3);
      }
      .sk-set-card {
        background: var(--surface);
        border: 1px solid var(--border);
        border-radius: var(--r-lg);
        overflow: hidden;
      }
      .sk-set-row {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: var(--s-4) var(--s-5);
        border-bottom: 1px solid var(--border);
        font-size: var(--t-body);
        cursor: pointer;
        transition: background var(--d-fast);
      }
      .sk-set-row:hover { background: var(--surface-elev); }
      .sk-set-row:last-child { border-bottom: none; }
      .sk-set-row-key { color: var(--ink-dim); font-size: var(--t-small); }
      .sk-set-row-val { color: var(--ink); font-weight: 500; }
      .sk-set-row-icon { color: var(--ink-muted); }
      .sk-set-row-icon svg { width: 16px; height: 16px; }

      /* Toggle */
      .sk-set-toggle {
        width: 44px;
        height: 24px;
        background: var(--border-strong);
        border-radius: 12px;
        position: relative;
        cursor: pointer;
        transition: background var(--d-fast);
      }
      .sk-set-toggle::after {
        content: '';
        position: absolute;
        top: 2px; left: 2px;
        width: 20px; height: 20px;
        background: white;
        border-radius: 50%;
        box-shadow: 0 1px 3px rgba(0,0,0,0.2);
        transition: transform var(--d-fast) var(--ease-spring);
      }
      .sk-set-toggle.on { background: var(--ink); }
      .sk-set-toggle.on::after { transform: translateX(20px); }

      /* Plan card */
      .sk-set-plan-card {
        background: linear-gradient(135deg, var(--ink), #1a1a20);
        color: var(--ink-invert);
        border-radius: var(--r-lg);
        padding: var(--s-5);
        position: relative;
        overflow: hidden;
      }
      .sk-set-plan-card::after {
        content: '';
        position: absolute;
        top: -20%; right: -10%;
        width: 150px; height: 150px;
        background: radial-gradient(circle, rgba(215,255,58,0.2), transparent 70%);
        filter: blur(40px);
      }
      .sk-set-plan-head {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: var(--s-4);
        position: relative; z-index: 2;
      }
      .sk-set-plan-name {
        font-family: var(--serif);
        font-style: italic;
        font-size: 1.6rem;
      }
      .sk-set-plan-head .btn-ghost {
        color: var(--ink-invert);
        border-color: var(--border-dark);
      }
      .sk-set-plan-meta {
        display: flex;
        flex-direction: column;
        gap: var(--s-2);
        margin-bottom: var(--s-4);
        position: relative; z-index: 2;
      }
      .sk-set-plan-feature {
        display: flex;
        align-items: center;
        gap: var(--s-2);
        color: var(--ink-muted);
        font-size: var(--t-small);
      }
      .sk-set-plan-feature svg { width: 14px; height: 14px; color: var(--accent); }
      .sk-set-plan-price {
        font-family: var(--mono);
        font-size: var(--t-small);
        color: var(--ink-muted);
        position: relative; z-index: 2;
      }

      .sk-set-danger { margin-bottom: var(--s-5); }
      .sk-set-logout {
        color: var(--danger);
        border-color: rgba(255,77,77,0.3);
      }
      .sk-set-logout:hover {
        background: rgba(255,77,77,0.05);
        border-color: var(--danger);
      }

      .sk-set-version {
        text-align: center;
        font-family: var(--mono);
        font-size: var(--t-micro);
        color: var(--ink-muted);
        letter-spacing: 0.1em;
        line-height: 1.5;
      }
      .sk-set-version span {
        color: var(--accent-dim);
      }
    </style>
  `;
});

function row(key, val) {
  return `
    <div class="sk-set-row">
      <span class="sk-set-row-key">${key}</span>
      <span class="sk-set-row-val">${val}</span>
    </div>
  `;
}

function toggleRow(key, on) {
  return `
    <div class="sk-set-row" onclick="this.querySelector('.sk-set-toggle').classList.toggle('on'); log('Settings', 'toggled: ${key}');">
      <span class="sk-set-row-key">${key}</span>
      <div class="sk-set-toggle ${on ? 'on' : ''}"></div>
    </div>
  `;
}

function linkRow(key, iconName) {
  return `
    <div class="sk-set-row">
      <span class="sk-set-row-key">${key}</span>
      <span class="sk-set-row-icon">${icon('arrow_right')}</span>
    </div>
  `;
}
