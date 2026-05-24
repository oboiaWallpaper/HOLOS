/* ============================================================
   SCREEN: Admin / Home
   Platform-wide dashboard for HOLOS team.
   ============================================================ */

Router.register('/admin/home', () => {
  log('Admin/Home', 'mounted');
  const a = State.get('admin');

  return `
    <div class="screen ad-home">
      <header class="ad-topbar">
        <button class="btn-icon" onclick="Router.go('/')">${icon('arrow_left')}</button>
        <div class="ad-brand">HOL<span>O</span>S <em>· Admin</em></div>
        <button class="btn-icon">${icon('settings')}</button>
      </header>

      <main class="ad-main">
        <section class="ad-hero stagger">
          <div class="ad-step-label">Platform overview · Today</div>
          <h1 class="ad-hero-title">$ ${a.mrr.toLocaleString()}<em>/mo</em></h1>
          <div class="ad-hero-sub">Monthly recurring revenue · ↗ 18% MoM</div>
        </section>

        <section class="ad-grid stagger">
          <div class="ad-card">
            <div class="ad-card-label">Total shops</div>
            <div class="ad-card-value">${a.totalShops}</div>
            <div class="ad-card-bar">
              <div class="ad-card-bar-fill" style="width: ${(a.activeShops/a.totalShops)*100}%"></div>
            </div>
            <div class="ad-card-foot">${a.activeShops} active · ${a.totalShops - a.activeShops} paused</div>
          </div>
          <div class="ad-card">
            <div class="ad-card-label">New signups</div>
            <div class="ad-card-value">${a.newSignups}</div>
            <div class="ad-card-foot up">↗ 4 vs yesterday</div>
          </div>
          <div class="ad-card featured">
            <div class="ad-card-label">3D pipeline</div>
            <div class="ad-card-value">98<em>%</em></div>
            <div class="ad-card-foot">success rate · 24h</div>
          </div>
          <div class="ad-card">
            <div class="ad-card-label">GPU queue</div>
            <div class="ad-card-value">7</div>
            <div class="ad-card-foot">jobs processing</div>
          </div>
        </section>

        <section class="ad-section">
          <div class="ad-section-head">
            <h2 class="ad-section-title">Live pipeline</h2>
            <button class="ad-section-link">View all</button>
          </div>
          <div class="ad-pipeline">
            ${pipelineRow('p_241', 'Saira Bridal', 'Lehenga, full set', 'Building 3D', 78)}
            ${pipelineRow('p_240', 'Bilal Footwear', 'Canvas High-Top', 'Quality check', 92)}
            ${pipelineRow('p_239', 'Khan Watches', 'Leather strap', 'Photos verified', 35)}
            ${pipelineRow('p_238', 'Lahore Toys', 'Wooden train', 'Received', 8)}
          </div>
        </section>

        <section class="ad-section">
          <div class="ad-section-head">
            <h2 class="ad-section-title">Top shops · This week</h2>
          </div>
          <div class="ad-leaderboard">
            ${leaderRow(1, 'Bilal Footwear', 'Lahore', 1284, '$ 49/mo')}
            ${leaderRow(2, 'Saira Bridal', 'Karachi', 892, '$ 49/mo')}
            ${leaderRow(3, 'Khan Watches', 'Lahore', 743, '$ 99/mo')}
            ${leaderRow(4, 'Lahore Toys', 'Lahore', 612, '$ 19/mo')}
          </div>
        </section>

        <!-- Quick links to other admin sections -->
        <section class="ad-section">
          <div class="ad-section-head">
            <h2 class="ad-section-title">Tools</h2>
          </div>
          <div class="ad-tool-grid">
            <button class="ad-tool" onclick="Router.go('/admin/shops')">
              ${icon('package')}
              <div>
                <div class="ad-tool-name">All shops</div>
                <div class="ad-tool-sub">Browse, filter, drill in</div>
              </div>
              ${icon('arrow_right')}
            </button>
            <button class="ad-tool" onclick="Router.go('/admin/quality')">
              ${icon('eye')}
              <div>
                <div class="ad-tool-name">Quality queue</div>
                <div class="ad-tool-sub">5 models pending review</div>
              </div>
              ${icon('arrow_right')}
            </button>
            <button class="ad-tool" onclick="Router.go('/admin/pipeline')">
              ${icon('cube')}
              <div>
                <div class="ad-tool-name">Pipeline health</div>
                <div class="ad-tool-sub">Live telemetry, GPU queue</div>
              </div>
              ${icon('arrow_right')}
            </button>
            <button class="ad-tool" onclick="Router.go('/admin/subscriptions')">
              ${icon('chart')}
              <div>
                <div class="ad-tool-name">Subscriptions</div>
                <div class="ad-tool-sub">MRR · churn · billing</div>
              </div>
              ${icon('arrow_right')}
            </button>
            <button class="ad-tool" onclick="Router.go('/admin/flags')">
              ${icon('zap')}
              <div>
                <div class="ad-tool-name">Feature flags</div>
                <div class="ad-tool-sub">Roll out features safely</div>
              </div>
              ${icon('arrow_right')}
            </button>
          </div>
        </section>
      </main>
    </div>

    <style>
      .ad-home {
        background: var(--bg);
        min-height: 100vh;
        padding-bottom: var(--s-7);
      }
      .ad-topbar {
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
      .ad-brand {
        font-family: var(--serif);
        font-size: 1.1rem;
        letter-spacing: 0.18em;
      }
      .ad-brand span { color: var(--accent-dim); font-style: italic; }
      .ad-brand em { font-style: italic; color: var(--ink-muted); font-size: 0.85rem; letter-spacing: 0.1em; }

      .ad-main { padding: var(--s-5); max-width: 720px; margin: 0 auto; }

      .ad-hero { margin-bottom: var(--s-6); }
      .ad-step-label {
        font-family: var(--mono);
        font-size: var(--t-micro);
        text-transform: uppercase;
        letter-spacing: 0.15em;
        color: var(--ink-muted);
        margin-bottom: var(--s-3);
      }
      .ad-hero-title {
        font-family: var(--serif);
        font-size: var(--t-display);
        line-height: 0.9;
        margin-bottom: var(--s-2);
      }
      .ad-hero-title em {
        font-style: italic;
        color: var(--ink-muted);
        font-size: 0.4em;
        margin-left: 0.1em;
      }
      .ad-hero-sub {
        color: var(--success);
        font-family: var(--mono);
        font-size: var(--t-small);
      }

      .ad-grid {
        display: grid;
        grid-template-columns: repeat(2, 1fr);
        gap: var(--s-3);
        margin-bottom: var(--s-6);
      }
      .ad-card {
        background: var(--surface);
        border: 1px solid var(--border);
        border-radius: var(--r-lg);
        padding: var(--s-4);
      }
      .ad-card.featured {
        background: var(--ink);
        color: var(--ink-invert);
      }
      .ad-card-label {
        font-family: var(--mono);
        font-size: var(--t-micro);
        text-transform: uppercase;
        letter-spacing: 0.1em;
        opacity: 0.7;
        margin-bottom: var(--s-2);
      }
      .ad-card-value {
        font-family: var(--serif);
        font-size: 2.4rem;
        line-height: 1;
        margin-bottom: var(--s-3);
      }
      .ad-card.featured .ad-card-value { color: var(--accent); }
      .ad-card-value em { font-style: italic; font-size: 0.5em; opacity: 0.6; }
      .ad-card-bar {
        height: 4px;
        background: var(--border);
        border-radius: var(--r-pill);
        overflow: hidden;
        margin-bottom: var(--s-2);
      }
      .ad-card-bar-fill {
        height: 100%;
        background: var(--success);
        border-radius: var(--r-pill);
      }
      .ad-card-foot {
        font-family: var(--mono);
        font-size: var(--t-micro);
        opacity: 0.7;
      }
      .ad-card-foot.up { color: var(--success); }

      .ad-section { margin-bottom: var(--s-6); }
      .ad-section-head {
        display: flex;
        align-items: baseline;
        justify-content: space-between;
        margin-bottom: var(--s-4);
      }
      .ad-section-title {
        font-family: var(--serif);
        font-style: italic;
        font-size: var(--t-h2);
      }
      .ad-section-link {
        font-family: var(--mono);
        font-size: var(--t-micro);
        text-transform: uppercase;
        letter-spacing: 0.1em;
        color: var(--ink-dim);
      }

      .ad-pipeline { display: flex; flex-direction: column; gap: var(--s-2); }
      .ad-pipe-row {
        display: grid;
        grid-template-columns: 80px 1fr auto;
        gap: var(--s-4);
        align-items: center;
        padding: var(--s-3) var(--s-4);
        background: var(--surface);
        border: 1px solid var(--border);
        border-radius: var(--r-md);
      }
      .ad-pipe-id { font-family: var(--mono); font-size: var(--t-micro); color: var(--ink-muted); }
      .ad-pipe-shop { font-weight: 500; font-size: var(--t-small); }
      .ad-pipe-product { font-size: var(--t-micro); color: var(--ink-dim); }
      .ad-pipe-status-wrap { display: flex; align-items: center; gap: var(--s-3); }
      .ad-pipe-status {
        font-family: var(--mono);
        font-size: var(--t-micro);
        text-transform: uppercase;
        letter-spacing: 0.08em;
        color: var(--accent-dim);
      }
      .ad-pipe-progress {
        width: 60px;
        height: 4px;
        background: var(--border);
        border-radius: var(--r-pill);
        overflow: hidden;
      }
      .ad-pipe-progress-fill {
        height: 100%;
        background: var(--accent);
        border-radius: var(--r-pill);
      }

      .ad-leaderboard {
        background: var(--surface);
        border: 1px solid var(--border);
        border-radius: var(--r-lg);
        overflow: hidden;
      }
      .ad-lead-row {
        display: grid;
        grid-template-columns: 40px 1fr auto auto;
        gap: var(--s-4);
        align-items: center;
        padding: var(--s-4);
        border-bottom: 1px solid var(--border);
      }
      .ad-lead-row:last-child { border-bottom: none; }
      .ad-lead-rank {
        font-family: var(--serif);
        font-size: 1.4rem;
        font-style: italic;
        color: var(--ink-muted);
      }
      .ad-lead-row:nth-child(1) .ad-lead-rank { color: var(--accent-dim); }
      .ad-lead-name { font-weight: 500; }
      .ad-lead-city { font-family: var(--mono); font-size: var(--t-micro); color: var(--ink-muted); }
      .ad-lead-scans {
        font-family: var(--mono);
        font-size: var(--t-small);
      }
      .ad-lead-plan {
        font-family: var(--mono);
        font-size: var(--t-micro);
        color: var(--ink-muted);
        text-transform: uppercase;
      }

      /* ===== Tools grid (links to other admin sections) ===== */
      .ad-tool-grid {
        display: grid;
        grid-template-columns: 1fr;
        gap: var(--s-3);
      }
      @media (min-width: 600px) {
        .ad-tool-grid { grid-template-columns: 1fr 1fr; }
      }
      .ad-tool {
        display: grid;
        grid-template-columns: 40px 1fr auto;
        align-items: center;
        gap: var(--s-4);
        padding: var(--s-4);
        background: var(--surface);
        border: 1px solid var(--border);
        border-radius: var(--r-lg);
        text-align: left;
        transition: all var(--d-base);
      }
      .ad-tool:hover {
        transform: translateY(-2px);
        box-shadow: var(--shadow-md);
        border-color: var(--ink);
      }
      .ad-tool > svg:first-child {
        width: 24px;
        height: 24px;
        color: var(--ink);
      }
      .ad-tool > svg:last-child {
        width: 16px;
        height: 16px;
        color: var(--ink-muted);
      }
      .ad-tool-name {
        font-weight: 500;
        margin-bottom: 2px;
      }
      .ad-tool-sub {
        font-family: var(--mono);
        font-size: var(--t-micro);
        color: var(--ink-muted);
      }
    </style>
  `;

  function pipelineRow(id, shop, product, status, pct) {
    return `
      <div class="ad-pipe-row">
        <div class="ad-pipe-id">${id}</div>
        <div>
          <div class="ad-pipe-shop">${shop}</div>
          <div class="ad-pipe-product">${product}</div>
        </div>
        <div class="ad-pipe-status-wrap">
          <div class="ad-pipe-progress">
            <div class="ad-pipe-progress-fill" style="width: ${pct}%"></div>
          </div>
          <div class="ad-pipe-status">${status}</div>
        </div>
      </div>
    `;
  }

  function leaderRow(rank, name, city, scans, plan) {
    return `
      <div class="ad-lead-row">
        <div class="ad-lead-rank">0${rank}</div>
        <div>
          <div class="ad-lead-name">${name}</div>
          <div class="ad-lead-city">${city}</div>
        </div>
        <div class="ad-lead-scans">${scans.toLocaleString()} scans</div>
        <div class="ad-lead-plan">${plan}</div>
      </div>
    `;
  }
});
