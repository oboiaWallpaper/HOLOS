/* ============================================================
   SCREEN: Shopkeeper / Analytics
   Performance metrics, scan trends, top products, conversion.
   ============================================================ */

Router.register('/shopkeeper/analytics', () => {
  log('Shopkeeper/Analytics', 'mounted');
  const shop = State.get('shop');
  const products = State.get('products');

  // Mock 30-day trend
  const trend = Array.from({ length: 30 }, (_, i) => {
    const base = 25 + i * 0.8;
    const noise = Math.sin(i * 0.7) * 12 + Math.cos(i * 0.3) * 8;
    return Math.max(0, Math.round(base + noise));
  });
  const maxTrend = Math.max(...trend);

  return `
    <div class="screen sk-an">
      <header class="sk-topbar">
        <button class="btn-icon" onclick="Router.go('/shopkeeper/home')" aria-label="back">
          ${icon('arrow_left')}
        </button>
        <div class="sk-brand">HOL<span>O</span>S</div>
        <button class="btn-icon" aria-label="share">${icon('share')}</button>
      </header>

      <main class="sk-an-main stagger">
        <section class="sk-an-head">
          <div class="sk-an-label">ANALYTICS · LAST 30 DAYS</div>
          <h1 class="sk-an-title">Your shop's<br/><em>pulse</em>.</h1>
        </section>

        <section class="sk-an-headline">
          <div class="sk-an-bigstat">
            <div class="sk-an-bigstat-value">${shop.scansMonth.toLocaleString()}</div>
            <div class="sk-an-bigstat-label">Total scans this month</div>
            <div class="sk-an-bigstat-trend">↗ 34% vs previous 30 days</div>
          </div>
        </section>

        <!-- Mini bar chart -->
        <section class="sk-an-chart">
          <div class="sk-an-chart-head">
            <h3 class="sk-an-chart-title">Daily scans</h3>
            <div class="sk-an-chart-legend">
              <span class="dot"></span>
              <span>Scans / day</span>
            </div>
          </div>
          <div class="sk-an-bars">
            ${trend.map((v, i) => `
              <div class="sk-an-bar" style="--h: ${(v / maxTrend) * 100}%; --delay: ${i * 20}ms;" title="Day ${i + 1}: ${v} scans">
                <span class="sk-an-bar-fill"></span>
              </div>
            `).join('')}
          </div>
          <div class="sk-an-axis">
            <span>30 days ago</span>
            <span>Today</span>
          </div>
        </section>

        <!-- KPI grid -->
        <section class="sk-an-kpis">
          ${kpiCard('Scan → Try-on rate', '23.4%', '+2.1pt')}
          ${kpiCard('Try-on → Order rate', '11.8%', '+0.7pt')}
          ${kpiCard('Avg. order value', 'PKR 4,840', '+8%')}
          ${kpiCard('Repeat scan rate', '32%', '-1.2pt', true)}
        </section>

        <!-- Top products -->
        <section class="sk-an-section">
          <h2 class="sk-an-section-title">Top performers</h2>
          <div class="sk-an-table">
            ${[...products].sort((a, b) => b.scans - a.scans).slice(0, 5).map((p, i) => `
              <div class="sk-an-row" onclick="Router.go('/shopkeeper/product')">
                <div class="sk-an-rank">#${i + 1}</div>
                <div class="sk-an-prod">
                  <div class="sk-an-prod-thumb" style="background:${p.thumb}"></div>
                  <div>
                    <div class="sk-an-prod-name">${p.name}</div>
                    <div class="sk-an-prod-cat">${p.category}</div>
                  </div>
                </div>
                <div class="sk-an-prod-scans">${p.scans} scans</div>
              </div>
            `).join('')}
          </div>
        </section>

        <!-- Customer geography (mocked) -->
        <section class="sk-an-section">
          <h2 class="sk-an-section-title">Where scans come from</h2>
          <div class="sk-an-geo">
            ${geoRow('Lahore', 68)}
            ${geoRow('Karachi', 18)}
            ${geoRow('Islamabad', 9)}
            ${geoRow('Other', 5)}
          </div>
        </section>
      </main>
    </div>

    <style>
      .sk-an { min-height: 100vh; background: var(--bg); }
      .sk-an-main { padding: var(--s-6) var(--s-5) var(--s-7); max-width: 720px; margin: 0 auto; }

      .sk-an-head { margin-bottom: var(--s-5); }
      .sk-an-label {
        font-family: var(--mono);
        font-size: var(--t-micro);
        letter-spacing: 0.18em;
        color: var(--accent-dim);
        margin-bottom: var(--s-2);
      }
      .sk-an-title {
        font-family: var(--serif);
        font-size: var(--t-h1);
        line-height: 1;
      }
      .sk-an-title em { font-style: italic; color: var(--accent-dim); }

      .sk-an-bigstat {
        background: linear-gradient(135deg, var(--ink), #1a1a20);
        color: var(--ink-invert);
        border-radius: var(--r-lg);
        padding: var(--s-6);
        margin-bottom: var(--s-5);
        position: relative;
        overflow: hidden;
      }
      .sk-an-bigstat::after {
        content: '';
        position: absolute;
        top: -30%;
        right: -10%;
        width: 200px;
        height: 200px;
        background: radial-gradient(circle, rgba(215,255,58,0.2), transparent 70%);
        filter: blur(40px);
      }
      .sk-an-bigstat-value {
        font-family: var(--serif);
        font-style: italic;
        font-size: clamp(2.4rem, 8vw, 4rem);
        line-height: 1;
        margin-bottom: var(--s-2);
      }
      .sk-an-bigstat-label {
        font-family: var(--mono);
        font-size: var(--t-small);
        text-transform: uppercase;
        letter-spacing: 0.12em;
        color: var(--ink-muted);
        margin-bottom: var(--s-3);
      }
      .sk-an-bigstat-trend {
        display: inline-block;
        padding: var(--s-2) var(--s-3);
        background: rgba(215, 255, 58, 0.15);
        color: var(--accent);
        border-radius: var(--r-pill);
        font-family: var(--mono);
        font-size: var(--t-small);
      }

      .sk-an-chart {
        background: var(--surface);
        border: 1px solid var(--border);
        border-radius: var(--r-lg);
        padding: var(--s-5);
        margin-bottom: var(--s-5);
      }
      .sk-an-chart-head {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: var(--s-4);
      }
      .sk-an-chart-title {
        font-family: var(--serif);
        font-style: italic;
        font-size: 1.2rem;
      }
      .sk-an-chart-legend {
        display: flex;
        align-items: center;
        gap: var(--s-2);
        font-family: var(--mono);
        font-size: var(--t-micro);
        color: var(--ink-muted);
      }
      .sk-an-chart-legend .dot { width: 8px; height: 8px; background: var(--accent); border-radius: 50%; }
      .sk-an-bars {
        display: flex;
        align-items: flex-end;
        gap: 3px;
        height: 140px;
        padding: var(--s-2) 0;
      }
      .sk-an-bar {
        flex: 1;
        height: 100%;
        position: relative;
        display: flex;
        align-items: flex-end;
      }
      .sk-an-bar-fill {
        width: 100%;
        height: var(--h);
        background: linear-gradient(180deg, var(--accent), var(--accent-dim));
        border-radius: 2px 2px 0 0;
        animation: rise 0.6s var(--ease-out) backwards;
        animation-delay: var(--delay);
        opacity: 0.9;
        transition: opacity var(--d-fast);
      }
      .sk-an-bar:hover .sk-an-bar-fill { opacity: 1; }
      .sk-an-axis {
        display: flex;
        justify-content: space-between;
        margin-top: var(--s-3);
        font-family: var(--mono);
        font-size: var(--t-micro);
        color: var(--ink-muted);
        letter-spacing: 0.08em;
        text-transform: uppercase;
      }

      .sk-an-kpis {
        display: grid;
        grid-template-columns: repeat(2, 1fr);
        gap: var(--s-3);
        margin-bottom: var(--s-6);
      }
      .sk-an-kpi {
        background: var(--surface);
        border: 1px solid var(--border);
        border-radius: var(--r-lg);
        padding: var(--s-4);
      }
      .sk-an-kpi-key {
        font-family: var(--mono);
        font-size: var(--t-micro);
        text-transform: uppercase;
        letter-spacing: 0.1em;
        color: var(--ink-muted);
        margin-bottom: var(--s-2);
        line-height: 1.4;
      }
      .sk-an-kpi-val {
        font-family: var(--serif);
        font-style: italic;
        font-size: 1.8rem;
        line-height: 1;
        margin-bottom: var(--s-1);
      }
      .sk-an-kpi-delta {
        font-family: var(--mono);
        font-size: var(--t-small);
        color: var(--success);
      }
      .sk-an-kpi-delta.neg { color: var(--danger); }

      .sk-an-section { margin-bottom: var(--s-6); }
      .sk-an-section-title {
        font-family: var(--serif);
        font-style: italic;
        font-size: 1.4rem;
        margin-bottom: var(--s-3);
      }

      .sk-an-table {
        background: var(--surface);
        border: 1px solid var(--border);
        border-radius: var(--r-lg);
        overflow: hidden;
      }
      .sk-an-row {
        display: grid;
        grid-template-columns: auto 1fr auto;
        gap: var(--s-4);
        align-items: center;
        padding: var(--s-4) var(--s-5);
        border-bottom: 1px solid var(--border);
        cursor: pointer;
        transition: background var(--d-fast);
      }
      .sk-an-row:hover { background: var(--surface-elev); }
      .sk-an-row:last-child { border-bottom: none; }
      .sk-an-rank {
        font-family: var(--serif);
        font-style: italic;
        font-size: 1.4rem;
        color: var(--ink-muted);
      }
      .sk-an-prod { display: flex; align-items: center; gap: var(--s-3); }
      .sk-an-prod-thumb {
        width: 40px;
        height: 40px;
        border-radius: var(--r-sm);
      }
      .sk-an-prod-name { font-weight: 500; }
      .sk-an-prod-cat {
        font-family: var(--mono);
        font-size: var(--t-micro);
        text-transform: uppercase;
        letter-spacing: 0.08em;
        color: var(--ink-muted);
      }
      .sk-an-prod-scans {
        font-family: var(--mono);
        font-size: var(--t-small);
        color: var(--ink);
      }

      .sk-an-geo {
        background: var(--surface);
        border: 1px solid var(--border);
        border-radius: var(--r-lg);
        padding: var(--s-5);
        display: flex;
        flex-direction: column;
        gap: var(--s-4);
      }
      .sk-an-geo-row { display: flex; flex-direction: column; gap: var(--s-2); }
      .sk-an-geo-top {
        display: flex;
        justify-content: space-between;
        font-size: var(--t-small);
      }
      .sk-an-geo-city { font-weight: 500; }
      .sk-an-geo-pct { font-family: var(--mono); color: var(--ink-muted); }
      .sk-an-geo-bar {
        height: 6px;
        background: var(--surface-elev);
        border-radius: 3px;
        overflow: hidden;
      }
      .sk-an-geo-bar-fill {
        height: 100%;
        background: linear-gradient(90deg, var(--accent), var(--accent-dim));
        border-radius: 3px;
        animation: rise 0.8s var(--ease-out);
      }
    </style>
  `;
});

function kpiCard(key, val, delta, neg = false) {
  return `
    <div class="sk-an-kpi">
      <div class="sk-an-kpi-key">${key}</div>
      <div class="sk-an-kpi-val">${val}</div>
      <div class="sk-an-kpi-delta ${neg ? 'neg' : ''}">${delta}</div>
    </div>
  `;
}

function geoRow(city, pct) {
  return `
    <div class="sk-an-geo-row">
      <div class="sk-an-geo-top">
        <span class="sk-an-geo-city">${city}</span>
        <span class="sk-an-geo-pct">${pct}%</span>
      </div>
      <div class="sk-an-geo-bar">
        <div class="sk-an-geo-bar-fill" style="width: ${pct}%"></div>
      </div>
    </div>
  `;
}
