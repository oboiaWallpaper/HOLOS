/* ============================================================
   SCREEN: Admin / Subscriptions
   MRR control panel. Plan distribution, churn, billing health.
   ============================================================ */

Router.register('/admin/subscriptions', () => {
  log('Admin/Subscriptions', 'mounted');

  return `
    <div class="screen ad-sb">
      <header class="ad-topbar">
        <button class="btn-icon" onclick="Router.go('/admin/home')" aria-label="back">
          ${icon('arrow_left')}
        </button>
        <div class="ad-brand">HOL<span>O</span>S<span class="adm">/admin</span></div>
        <button class="btn-icon" aria-label="export">${icon('share')}</button>
      </header>

      <main class="ad-sb-main">
        <section class="ad-sb-head stagger">
          <div class="ad-sb-label">SUBSCRIPTIONS · REVENUE</div>
          <h1 class="ad-sb-title">The <em>money</em> view.</h1>
        </section>

        <!-- Top MRR card -->
        <section class="ad-sb-hero">
          <div class="ad-sb-hero-label">MONTHLY RECURRING REVENUE</div>
          <div class="ad-sb-hero-val">$8,420</div>
          <div class="ad-sb-hero-row">
            <span class="ad-sb-hero-trend">↗ $1,280 (18%) vs last month</span>
            <span class="ad-sb-hero-arr">$101,040 ARR</span>
          </div>
        </section>

        <!-- Plan distribution -->
        <section class="ad-sb-section">
          <h2 class="ad-sb-section-title">Plan distribution</h2>
          <div class="ad-sb-plans">
            ${planDistRow('Pro', 99, 32, 3168, 'var(--accent)')}
            ${planDistRow('Growth', 49, 89, 4361, 'var(--info)')}
            ${planDistRow('Starter', 19, 47, 893, 'var(--ink-muted)')}
          </div>
        </section>

        <!-- Movement -->
        <section class="ad-sb-grid">
          <div class="ad-sb-card">
            <div class="ad-sb-card-label">New subscriptions · 30d</div>
            <div class="ad-sb-card-val">+34</div>
            <div class="ad-sb-card-meta">$1,420 new MRR</div>
          </div>
          <div class="ad-sb-card">
            <div class="ad-sb-card-label">Upgrades · 30d</div>
            <div class="ad-sb-card-val">+12</div>
            <div class="ad-sb-card-meta">$540 expansion MRR</div>
          </div>
          <div class="ad-sb-card warn">
            <div class="ad-sb-card-label">Churn · 30d</div>
            <div class="ad-sb-card-val">-6</div>
            <div class="ad-sb-card-meta">$280 lost MRR</div>
          </div>
          <div class="ad-sb-card">
            <div class="ad-sb-card-label">Net new MRR</div>
            <div class="ad-sb-card-val">+$1,680</div>
            <div class="ad-sb-card-meta">healthy growth</div>
          </div>
        </section>

        <!-- Recent events -->
        <section class="ad-sb-section">
          <h2 class="ad-sb-section-title">Recent billing events</h2>
          <div class="ad-sb-events">
            ${eventRow('upgrade', 'Bilal Footwear', 'Growth → Pro', '+$50 MRR', '12 min ago')}
            ${eventRow('new', 'Sialkot Saddles', 'New · Starter', '+$19 MRR', '1 h ago')}
            ${eventRow('renewed', 'Karachi Threads', 'Renewed · Pro', '$99', '3 h ago')}
            ${eventRow('churn', 'Peshawar Bazaar', 'Cancelled · Starter', '-$19 MRR', '6 h ago')}
            ${eventRow('failed', 'Quetta Crafts', 'Payment failed · retry scheduled', '$49 at risk', '8 h ago')}
            ${eventRow('upgrade', 'Lahore Watches', 'Starter → Growth', '+$30 MRR', '12 h ago')}
          </div>
        </section>

        <!-- Health metrics -->
        <section class="ad-sb-section">
          <h2 class="ad-sb-section-title">Health metrics</h2>
          <div class="ad-sb-health">
            ${healthRow('Churn rate', '3.2%', 'monthly · benchmark <5%', 'good')}
            ${healthRow('Customer LTV', '$1,840', 'avg lifetime value', 'good')}
            ${healthRow('Payback period', '4.2 months', 'CAC recovered', 'good')}
            ${healthRow('Failed payment rate', '2.8%', 'retry success: 64%', 'warn')}
          </div>
        </section>
      </main>
    </div>

    <style>
      .ad-sb { min-height: 100vh; background: var(--bg-deep); color: var(--ink-invert); }
      .ad-sb-main { padding: var(--s-6) var(--s-5) var(--s-7); max-width: 1100px; margin: 0 auto; }
      .ad-sb-head { margin-bottom: var(--s-5); }
      .ad-sb-label {
        font-family: var(--mono);
        font-size: var(--t-micro);
        letter-spacing: 0.18em;
        color: var(--accent);
        margin-bottom: var(--s-2);
      }
      .ad-sb-title {
        font-family: var(--serif);
        font-size: var(--t-h1);
      }
      .ad-sb-title em { font-style: italic; color: var(--accent); }

      .ad-sb-hero {
        background: linear-gradient(135deg, #1a1820, #0a0a0f);
        border: 1px solid var(--border-dark);
        border-radius: var(--r-lg);
        padding: var(--s-6);
        margin-bottom: var(--s-6);
        position: relative;
        overflow: hidden;
      }
      .ad-sb-hero::after {
        content: '';
        position: absolute;
        top: -30%; right: -10%;
        width: 250px; height: 250px;
        background: radial-gradient(circle, rgba(215,255,58,0.2), transparent 70%);
        filter: blur(40px);
      }
      .ad-sb-hero-label {
        font-family: var(--mono);
        font-size: var(--t-micro);
        letter-spacing: 0.18em;
        color: var(--ink-muted);
        margin-bottom: var(--s-2);
        position: relative; z-index: 2;
      }
      .ad-sb-hero-val {
        font-family: var(--serif);
        font-style: italic;
        font-size: clamp(2.6rem, 10vw, 4.6rem);
        line-height: 1;
        margin-bottom: var(--s-3);
        position: relative; z-index: 2;
        color: var(--ink-invert);
      }
      .ad-sb-hero-row {
        display: flex;
        gap: var(--s-4);
        align-items: center;
        flex-wrap: wrap;
        position: relative; z-index: 2;
      }
      .ad-sb-hero-trend {
        font-family: var(--mono);
        font-size: var(--t-small);
        color: var(--success);
        padding: 4px 10px;
        background: rgba(31,184,122,0.15);
        border-radius: var(--r-pill);
      }
      .ad-sb-hero-arr {
        font-family: var(--mono);
        font-size: var(--t-small);
        color: var(--accent);
      }

      .ad-sb-section { margin-bottom: var(--s-6); }
      .ad-sb-section-title {
        font-family: var(--serif);
        font-style: italic;
        font-size: 1.4rem;
        margin-bottom: var(--s-3);
      }

      .ad-sb-plans {
        background: rgba(255,255,255,0.03);
        border: 1px solid var(--border-dark);
        border-radius: var(--r-lg);
        padding: var(--s-5);
        display: flex;
        flex-direction: column;
        gap: var(--s-4);
      }
      .ad-sb-plan {
        display: grid;
        grid-template-columns: 1fr 80px;
        gap: var(--s-4);
        align-items: center;
      }
      .ad-sb-plan-name {
        font-family: var(--serif);
        font-style: italic;
        font-size: 1.2rem;
        margin-bottom: var(--s-2);
      }
      .ad-sb-plan-name span {
        font-family: var(--mono);
        font-size: var(--t-micro);
        color: var(--ink-muted);
        margin-left: var(--s-2);
        font-style: normal;
      }
      .ad-sb-plan-bar {
        height: 8px;
        background: rgba(255,255,255,0.06);
        border-radius: 4px;
        overflow: hidden;
        margin-bottom: var(--s-1);
      }
      .ad-sb-plan-bar-fill {
        height: 100%;
        border-radius: 4px;
      }
      .ad-sb-plan-meta {
        font-family: var(--mono);
        font-size: var(--t-micro);
        color: var(--ink-muted);
      }
      .ad-sb-plan-mrr {
        text-align: right;
        font-family: var(--mono);
        font-weight: 500;
        font-size: var(--t-body);
      }

      .ad-sb-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
        gap: var(--s-3);
        margin-bottom: var(--s-6);
      }
      .ad-sb-card {
        background: rgba(255,255,255,0.03);
        border: 1px solid var(--border-dark);
        border-radius: var(--r-lg);
        padding: var(--s-4);
      }
      .ad-sb-card.warn { border-color: rgba(245,166,35,0.3); }
      .ad-sb-card-label {
        font-family: var(--mono);
        font-size: var(--t-micro);
        text-transform: uppercase;
        letter-spacing: 0.08em;
        color: var(--ink-muted);
        margin-bottom: var(--s-2);
      }
      .ad-sb-card-val {
        font-family: var(--serif);
        font-style: italic;
        font-size: 1.8rem;
        line-height: 1;
        margin-bottom: var(--s-2);
        color: var(--ink-invert);
      }
      .ad-sb-card.warn .ad-sb-card-val { color: var(--warn); }
      .ad-sb-card-meta {
        font-family: var(--mono);
        font-size: var(--t-micro);
        color: var(--ink-muted);
      }

      .ad-sb-events {
        background: rgba(255,255,255,0.03);
        border: 1px solid var(--border-dark);
        border-radius: var(--r-lg);
        overflow: hidden;
      }
      .ad-sb-event {
        display: grid;
        grid-template-columns: auto 1fr auto auto;
        gap: var(--s-4);
        padding: var(--s-4);
        align-items: center;
        border-bottom: 1px solid var(--border-dark);
      }
      .ad-sb-event:last-child { border-bottom: none; }
      .ad-sb-event-marker {
        width: 8px; height: 8px;
        border-radius: 50%;
      }
      .ad-sb-event-marker.upgrade { background: var(--accent); }
      .ad-sb-event-marker.new { background: var(--success); }
      .ad-sb-event-marker.renewed { background: var(--info); }
      .ad-sb-event-marker.churn { background: var(--danger); }
      .ad-sb-event-marker.failed { background: var(--warn); }
      .ad-sb-event-meta { font-size: var(--t-small); }
      .ad-sb-event-shop { font-weight: 500; }
      .ad-sb-event-desc {
        font-family: var(--mono);
        font-size: var(--t-micro);
        color: var(--ink-muted);
        margin-top: 2px;
      }
      .ad-sb-event-amt {
        font-family: var(--mono);
        font-size: var(--t-small);
        color: var(--ink-invert);
      }
      .ad-sb-event-amt.neg { color: var(--danger); }
      .ad-sb-event-time {
        font-family: var(--mono);
        font-size: var(--t-micro);
        color: var(--ink-muted);
      }
      @media (max-width: 600px) {
        .ad-sb-event { grid-template-columns: auto 1fr auto; }
        .ad-sb-event-time { display: none; }
      }

      .ad-sb-health {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
        gap: var(--s-3);
      }
      .ad-sb-health-card {
        background: rgba(255,255,255,0.03);
        border: 1px solid var(--border-dark);
        border-radius: var(--r-lg);
        padding: var(--s-4);
      }
      .ad-sb-health-key {
        font-family: var(--mono);
        font-size: var(--t-micro);
        text-transform: uppercase;
        letter-spacing: 0.08em;
        color: var(--ink-muted);
        margin-bottom: var(--s-2);
      }
      .ad-sb-health-val {
        font-family: var(--serif);
        font-style: italic;
        font-size: 1.8rem;
        line-height: 1;
        margin-bottom: var(--s-2);
      }
      .ad-sb-health-card.good .ad-sb-health-val { color: var(--success); }
      .ad-sb-health-card.warn .ad-sb-health-val { color: var(--warn); }
      .ad-sb-health-desc {
        font-family: var(--mono);
        font-size: var(--t-micro);
        color: var(--ink-muted);
      }
    </style>
  `;
});

function planDistRow(name, price, count, mrr, color) {
  const total = 32 + 89 + 47;
  const pct = (count / total) * 100;
  return `
    <div class="ad-sb-plan">
      <div>
        <div class="ad-sb-plan-name">${name} <span>$${price}/mo</span></div>
        <div class="ad-sb-plan-bar">
          <div class="ad-sb-plan-bar-fill" style="width: ${pct}%; background: ${color};"></div>
        </div>
        <div class="ad-sb-plan-meta">${count} shops · ${pct.toFixed(0)}%</div>
      </div>
      <div class="ad-sb-plan-mrr">$${mrr.toLocaleString()}</div>
    </div>
  `;
}

function eventRow(type, shop, desc, amt, time) {
  const isNeg = type === 'churn' || amt.startsWith('-');
  return `
    <div class="ad-sb-event">
      <div class="ad-sb-event-marker ${type}"></div>
      <div class="ad-sb-event-meta">
        <div class="ad-sb-event-shop">${shop}</div>
        <div class="ad-sb-event-desc">${desc}</div>
      </div>
      <div class="ad-sb-event-amt ${isNeg ? 'neg' : ''}">${amt}</div>
      <div class="ad-sb-event-time">${time}</div>
    </div>
  `;
}

function healthRow(key, val, desc, type) {
  return `
    <div class="ad-sb-health-card ${type}">
      <div class="ad-sb-health-key">${key}</div>
      <div class="ad-sb-health-val">${val}</div>
      <div class="ad-sb-health-desc">${desc}</div>
    </div>
  `;
}
