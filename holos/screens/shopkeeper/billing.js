/* ============================================================
   SCREEN: Shopkeeper / Billing
   Plan selection, invoice history, payment method.
   ============================================================ */

Router.register('/shopkeeper/billing', () => {
  log('Shopkeeper/Billing', 'mounted');

  return `
    <div class="screen sk-bill">
      <header class="sk-topbar">
        <button class="btn-icon" onclick="Router.go('/shopkeeper/settings')" aria-label="back">
          ${icon('arrow_left')}
        </button>
        <div class="sk-brand">HOL<span>O</span>S</div>
        <div style="width: 44px;"></div>
      </header>

      <main class="sk-bill-main">
        <section class="sk-bill-head stagger">
          <div class="sk-bill-label">PLANS · CHOOSE YOUR FIT</div>
          <h1 class="sk-bill-title">Grow at your pace.</h1>
          <p class="sk-bill-sub">No hidden fees. Cancel anytime. Switch plans whenever.</p>
        </section>

        <!-- Billing cycle toggle -->
        <section class="sk-bill-cycle">
          <button class="sk-bill-cycle-btn active" data-cycle="monthly">Monthly</button>
          <button class="sk-bill-cycle-btn" data-cycle="yearly">Yearly <span class="save">save 20%</span></button>
        </section>

        <section class="sk-bill-plans stagger">
          ${planCard({
            name: 'Starter',
            tag: 'Just starting out',
            price: 19,
            features: [
              'Up to 10 products',
              'Live AR viewing',
              'Face & hand try-on',
              'Basic QR codes',
              'WhatsApp checkout',
            ],
            current: false,
            cta: 'Switch down',
          })}

          ${planCard({
            name: 'Growth',
            tag: 'Most shops pick this',
            price: 49,
            features: [
              'Up to 50 products',
              'Everything in Starter',
              'Full body try-on',
              'AI photo try-on (clothing & shoes)',
              'Custom QR posters',
              'Performance analytics',
            ],
            current: true,
            featured: true,
            cta: 'Your plan',
          })}

          ${planCard({
            name: 'Pro',
            tag: 'Scale & polish',
            price: 99,
            features: [
              'Unlimited products',
              'Everything in Growth',
              'Premium AR (App Clip quality)',
              'White-label QR & store page',
              'Priority pipeline (15 min vs 30 min)',
              'Custom domain',
              'Bulk import via spreadsheet',
            ],
            current: false,
            cta: 'Upgrade',
          })}
        </section>

        <!-- Current usage -->
        <section class="sk-bill-usage">
          <h3 class="sk-bill-usage-title">CURRENT USAGE</h3>
          <div class="sk-bill-usage-card">
            <div class="sk-bill-usage-row">
              <span>Products</span>
              <span><strong>12</strong> / 50</span>
            </div>
            <div class="sk-bill-usage-bar">
              <div class="sk-bill-usage-fill" style="width: 24%"></div>
            </div>
            <div class="sk-bill-usage-row">
              <span>Scans this month</span>
              <span><strong>1,284</strong> · unlimited</span>
            </div>
          </div>
        </section>

        <!-- Invoice history -->
        <section class="sk-bill-section">
          <h3 class="sk-bill-section-title">Invoices</h3>
          <div class="sk-bill-invoices">
            ${invoiceRow('May 23, 2026', 'Growth · monthly', 49)}
            ${invoiceRow('Apr 23, 2026', 'Growth · monthly', 49)}
            ${invoiceRow('Mar 23, 2026', 'Growth · monthly', 49)}
            ${invoiceRow('Feb 23, 2026', 'Starter · monthly', 19)}
          </div>
        </section>
      </main>
    </div>

    <style>
      .sk-bill { min-height: 100vh; background: var(--bg); }
      .sk-bill-main { padding: var(--s-6) var(--s-5) var(--s-7); max-width: 1100px; margin: 0 auto; }
      .sk-bill-head { margin-bottom: var(--s-5); }
      .sk-bill-label {
        font-family: var(--mono);
        font-size: var(--t-micro);
        letter-spacing: 0.18em;
        color: var(--accent-dim);
        margin-bottom: var(--s-2);
      }
      .sk-bill-title {
        font-family: var(--serif);
        font-style: italic;
        font-size: var(--t-h1);
        margin-bottom: var(--s-3);
      }
      .sk-bill-sub { color: var(--ink-dim); margin-bottom: 0; }

      .sk-bill-cycle {
        display: inline-flex;
        background: var(--surface);
        border: 1px solid var(--border);
        border-radius: var(--r-pill);
        padding: 4px;
        margin-bottom: var(--s-6);
      }
      .sk-bill-cycle-btn {
        padding: var(--s-3) var(--s-5);
        font-family: var(--mono);
        font-size: var(--t-small);
        text-transform: uppercase;
        letter-spacing: 0.06em;
        color: var(--ink-dim);
        border-radius: var(--r-pill);
        transition: all var(--d-fast);
        display: flex;
        align-items: center;
        gap: var(--s-2);
      }
      .sk-bill-cycle-btn.active {
        background: var(--ink);
        color: var(--ink-invert);
      }
      .sk-bill-cycle-btn .save {
        padding: 2px 8px;
        background: var(--accent);
        color: var(--ink);
        border-radius: var(--r-pill);
        font-size: var(--t-micro);
        text-transform: none;
      }

      .sk-bill-plans {
        display: grid;
        grid-template-columns: 1fr;
        gap: var(--s-3);
        margin-bottom: var(--s-7);
      }
      @media (min-width: 720px) {
        .sk-bill-plans { grid-template-columns: repeat(3, 1fr); }
      }

      .sk-bill-plan {
        background: var(--surface);
        border: 1px solid var(--border);
        border-radius: var(--r-lg);
        padding: var(--s-6);
        display: flex;
        flex-direction: column;
        gap: var(--s-4);
        transition: all var(--d-base);
      }
      .sk-bill-plan.featured {
        background: linear-gradient(135deg, var(--ink), #1a1a20);
        color: var(--ink-invert);
        border-color: transparent;
        transform: scale(1.02);
        position: relative;
        overflow: hidden;
      }
      .sk-bill-plan.featured::after {
        content: '';
        position: absolute;
        top: -30%; right: -20%;
        width: 250px; height: 250px;
        background: radial-gradient(circle, rgba(215,255,58,0.15), transparent 70%);
        filter: blur(40px);
        pointer-events: none;
      }
      .sk-bill-plan-current-pill {
        align-self: flex-start;
        padding: var(--s-1) var(--s-3);
        background: var(--accent);
        color: var(--ink);
        font-family: var(--mono);
        font-size: var(--t-micro);
        text-transform: uppercase;
        letter-spacing: 0.1em;
        border-radius: var(--r-pill);
      }
      .sk-bill-plan-head {
        position: relative; z-index: 2;
      }
      .sk-bill-plan-name {
        font-family: var(--serif);
        font-style: italic;
        font-size: 2rem;
        line-height: 1;
        margin-bottom: var(--s-1);
      }
      .sk-bill-plan-tag {
        font-family: var(--mono);
        font-size: var(--t-micro);
        text-transform: uppercase;
        letter-spacing: 0.1em;
        color: var(--ink-muted);
      }
      .sk-bill-plan-price-row {
        display: flex;
        align-items: baseline;
        gap: var(--s-2);
        position: relative; z-index: 2;
      }
      .sk-bill-plan-price {
        font-family: var(--serif);
        font-style: italic;
        font-size: 2.6rem;
        line-height: 1;
      }
      .sk-bill-plan-unit {
        font-family: var(--mono);
        font-size: var(--t-small);
        color: var(--ink-muted);
      }
      .sk-bill-plan-features {
        list-style: none;
        display: flex;
        flex-direction: column;
        gap: var(--s-2);
        position: relative; z-index: 2;
      }
      .sk-bill-plan-features li {
        display: flex;
        align-items: flex-start;
        gap: var(--s-2);
        font-size: var(--t-small);
        line-height: 1.4;
      }
      .sk-bill-plan-features li::before {
        content: '✓';
        color: var(--accent);
        font-family: var(--mono);
        flex-shrink: 0;
      }
      .sk-bill-plan-cta { margin-top: auto; position: relative; z-index: 2; }
      .sk-bill-plan-cta .btn { width: 100%; }
      .sk-bill-plan.featured .btn-primary {
        background: var(--accent);
        color: var(--ink);
      }
      .sk-bill-plan.featured .btn-ghost {
        color: var(--ink-invert);
        border-color: var(--border-dark);
      }

      .sk-bill-usage { margin-bottom: var(--s-6); }
      .sk-bill-usage-title {
        font-family: var(--mono);
        font-size: var(--t-micro);
        text-transform: uppercase;
        letter-spacing: 0.12em;
        color: var(--ink-muted);
        margin-bottom: var(--s-3);
      }
      .sk-bill-usage-card {
        background: var(--surface);
        border: 1px solid var(--border);
        border-radius: var(--r-lg);
        padding: var(--s-5);
        display: flex;
        flex-direction: column;
        gap: var(--s-3);
      }
      .sk-bill-usage-row {
        display: flex;
        justify-content: space-between;
        font-size: var(--t-small);
        color: var(--ink-dim);
      }
      .sk-bill-usage-row strong { color: var(--ink); }
      .sk-bill-usage-bar {
        height: 6px;
        background: var(--surface-elev);
        border-radius: 3px;
      }
      .sk-bill-usage-fill {
        height: 100%;
        background: var(--accent);
        border-radius: 3px;
      }

      .sk-bill-section { margin-bottom: var(--s-6); }
      .sk-bill-section-title {
        font-family: var(--mono);
        font-size: var(--t-micro);
        text-transform: uppercase;
        letter-spacing: 0.12em;
        color: var(--ink-muted);
        margin-bottom: var(--s-3);
      }
      .sk-bill-invoices {
        background: var(--surface);
        border: 1px solid var(--border);
        border-radius: var(--r-lg);
        overflow: hidden;
      }
      .sk-bill-invoice {
        display: grid;
        grid-template-columns: auto 1fr auto auto;
        gap: var(--s-4);
        align-items: center;
        padding: var(--s-4) var(--s-5);
        border-bottom: 1px solid var(--border);
        font-size: var(--t-small);
      }
      .sk-bill-invoice:last-child { border-bottom: none; }
      .sk-bill-invoice-date {
        font-family: var(--mono);
        color: var(--ink-dim);
      }
      .sk-bill-invoice-desc { color: var(--ink-dim); }
      .sk-bill-invoice-amt {
        font-family: var(--mono);
        font-weight: 500;
      }
      .sk-bill-invoice-dl {
        color: var(--ink-dim);
        font-family: var(--mono);
        font-size: var(--t-micro);
        text-transform: uppercase;
        letter-spacing: 0.08em;
      }
      .sk-bill-invoice-dl:hover { color: var(--ink); }
    </style>

    <script>
      // Cycle toggle
      document.querySelectorAll('.sk-bill-cycle-btn').forEach(btn => {
        btn.addEventListener('click', e => {
          document.querySelectorAll('.sk-bill-cycle-btn').forEach(b => b.classList.remove('active'));
          btn.classList.add('active');
          log('Billing', 'cycle: ' + btn.dataset.cycle);
        });
      });
    </script>
  `;
});

function planCard({ name, tag, price, features, current, featured, cta }) {
  return `
    <div class="sk-bill-plan ${featured ? 'featured' : ''}">
      ${current ? `<div class="sk-bill-plan-current-pill">Current</div>` : ''}
      <div class="sk-bill-plan-head">
        <div class="sk-bill-plan-name">${name}</div>
        <div class="sk-bill-plan-tag">${tag}</div>
      </div>
      <div class="sk-bill-plan-price-row">
        <span class="sk-bill-plan-price">$${price}</span>
        <span class="sk-bill-plan-unit">/ mo</span>
      </div>
      <ul class="sk-bill-plan-features">
        ${features.map(f => `<li>${f}</li>`).join('')}
      </ul>
      <div class="sk-bill-plan-cta">
        ${current
          ? `<button class="btn btn-ghost" disabled>${cta}</button>`
          : `<button class="btn ${featured ? 'btn-primary' : 'btn-ghost'}">${cta}</button>`
        }
      </div>
    </div>
  `;
}

function invoiceRow(date, desc, amt) {
  return `
    <div class="sk-bill-invoice">
      <span class="sk-bill-invoice-date">${date}</span>
      <span class="sk-bill-invoice-desc">${desc}</span>
      <span class="sk-bill-invoice-amt">$${amt}</span>
      <button class="sk-bill-invoice-dl">Download</button>
    </div>
  `;
}
