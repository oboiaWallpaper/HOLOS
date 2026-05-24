/* ============================================================
   SCREEN: Admin / Pipeline
   Detailed 3D pipeline health. GPU queue, processing times,
   error rates, throughput, infrastructure cost.
   ============================================================ */

Router.register('/admin/pipeline', () => {
  log('Admin/Pipeline', 'mounted');

  return `
    <div class="screen ad-pl">
      <header class="ad-topbar">
        <button class="btn-icon" onclick="Router.go('/admin/home')" aria-label="back">
          ${icon('arrow_left')}
        </button>
        <div class="ad-brand">HOL<span>O</span>S<span class="adm">/admin</span></div>
        <div class="ad-pl-status-pill">
          <span class="dot pulse"></span> ALL SYSTEMS NOMINAL
        </div>
      </header>

      <main class="ad-pl-main">
        <section class="ad-pl-head stagger">
          <div class="ad-pl-label">3D PIPELINE · LIVE TELEMETRY</div>
          <h1 class="ad-pl-title">Under the<br/><em>hood</em>.</h1>
        </section>

        <!-- Live numbers -->
        <section class="ad-pl-kpis stagger">
          ${kpi('Avg. processing time', '18m 42s', '↓ 2m vs yesterday', 'good')}
          ${kpi('Success rate (24h)', '98.2%', '↗ +0.4pt', 'good')}
          ${kpi('Queue depth', '7 jobs', 'normal load', 'neutral')}
          ${kpi('GPU utilization', '63%', 'within budget', 'neutral')}
          ${kpi('Errors (24h)', '14', '4 retried, 10 manual', 'warn')}
          ${kpi('Infra cost (today)', '$24.80', '↓ $3 vs yesterday', 'good')}
        </section>

        <!-- Active jobs -->
        <section class="ad-pl-section">
          <h2 class="ad-pl-section-title">Active jobs · GPU queue</h2>
          <div class="ad-pl-jobs">
            ${jobRow('job_8421', 'Suede Oxford', 'Bilal Footwear', 'Building mesh', 67, 'gpu_01')}
            ${jobRow('job_8420', 'Cotton Kurta', 'Karachi Threads', 'Texture projection', 84, 'gpu_02')}
            ${jobRow('job_8419', 'Vase Set', 'Multan Crafts', 'Photo verification', 21, 'gpu_03')}
            ${jobRow('job_8418', 'Steel Watch', 'Lahore Watches', 'Quality check', 95, 'gpu_01')}
          </div>
        </section>

        <!-- Stage breakdown -->
        <section class="ad-pl-section">
          <h2 class="ad-pl-section-title">Stage breakdown · last 24h</h2>
          <div class="ad-pl-stages">
            ${stage('Photo verification', 4.2, 'sec avg', 99.5, 'high')}
            ${stage('Photo enhancement', 8.1, 'sec avg', 98.8, 'high')}
            ${stage('Mesh reconstruction', 12.3, 'min avg', 96.7, 'high')}
            ${stage('Texture projection', 4.8, 'min avg', 99.2, 'high')}
            ${stage('Quality check (AI)', 2.1, 'sec avg', 94.4, 'mid')}
          </div>
        </section>

        <!-- Recent errors -->
        <section class="ad-pl-section">
          <h2 class="ad-pl-section-title">Recent errors</h2>
          <div class="ad-pl-errors">
            ${errRow('job_8401', '2 min ago', 'Mesh reconstruction', 'Insufficient overlap between photos', true)}
            ${errRow('job_8398', '8 min ago', 'Photo enhancement', 'EXIF data missing', false)}
            ${errRow('job_8394', '17 min ago', 'GPU timeout', 'Job exceeded 30 min budget', true)}
          </div>
        </section>
      </main>
    </div>

    <style>
      .ad-pl { min-height: 100vh; background: var(--bg-deep); color: var(--ink-invert); }
      .ad-pl-status-pill {
        display: inline-flex;
        align-items: center;
        gap: var(--s-2);
        padding: var(--s-2) var(--s-3);
        background: rgba(31,184,122,0.15);
        border-radius: var(--r-pill);
        font-family: var(--mono);
        font-size: var(--t-micro);
        color: var(--success);
        letter-spacing: 0.1em;
      }
      .ad-pl-status-pill .dot { width: 6px; height: 6px; background: var(--success); border-radius: 50%; }
      .ad-pl-status-pill .pulse { animation: pulse-soft 2s ease-in-out infinite; }

      .ad-pl-main { padding: var(--s-6) var(--s-5) var(--s-7); max-width: 1100px; margin: 0 auto; }
      .ad-pl-head { margin-bottom: var(--s-5); }
      .ad-pl-label {
        font-family: var(--mono);
        font-size: var(--t-micro);
        letter-spacing: 0.18em;
        color: var(--accent);
        margin-bottom: var(--s-2);
      }
      .ad-pl-title {
        font-family: var(--serif);
        font-size: var(--t-h1);
        line-height: 1.05;
      }
      .ad-pl-title em { font-style: italic; color: var(--accent); }

      .ad-pl-kpis {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
        gap: var(--s-3);
        margin-bottom: var(--s-7);
      }
      .ad-pl-kpi {
        background: rgba(255,255,255,0.03);
        border: 1px solid var(--border-dark);
        border-radius: var(--r-lg);
        padding: var(--s-4);
      }
      .ad-pl-kpi-label {
        font-family: var(--mono);
        font-size: var(--t-micro);
        text-transform: uppercase;
        letter-spacing: 0.1em;
        color: var(--ink-muted);
        margin-bottom: var(--s-2);
      }
      .ad-pl-kpi-val {
        font-family: var(--serif);
        font-style: italic;
        font-size: 1.8rem;
        line-height: 1;
        margin-bottom: var(--s-2);
        color: var(--ink-invert);
      }
      .ad-pl-kpi-trend {
        font-family: var(--mono);
        font-size: var(--t-micro);
      }
      .ad-pl-kpi.good .ad-pl-kpi-trend { color: var(--success); }
      .ad-pl-kpi.warn .ad-pl-kpi-trend { color: var(--warn); }
      .ad-pl-kpi.neutral .ad-pl-kpi-trend { color: var(--ink-muted); }

      .ad-pl-section { margin-bottom: var(--s-6); }
      .ad-pl-section-title {
        font-family: var(--serif);
        font-style: italic;
        font-size: 1.4rem;
        margin-bottom: var(--s-3);
      }

      .ad-pl-jobs, .ad-pl-stages, .ad-pl-errors {
        background: rgba(255,255,255,0.03);
        border: 1px solid var(--border-dark);
        border-radius: var(--r-lg);
        overflow: hidden;
      }

      .ad-pl-job-row {
        display: grid;
        grid-template-columns: auto 1fr 1fr 100px;
        gap: var(--s-4);
        align-items: center;
        padding: var(--s-4);
        border-bottom: 1px solid var(--border-dark);
      }
      .ad-pl-job-row:last-child { border-bottom: none; }
      @media (max-width: 600px) {
        .ad-pl-job-row { grid-template-columns: auto 1fr 60px; }
        .ad-pl-job-stage { display: none; }
      }
      .ad-pl-job-id {
        font-family: var(--mono);
        font-size: var(--t-micro);
        color: var(--accent);
      }
      .ad-pl-job-meta .name { font-weight: 500; font-size: var(--t-small); }
      .ad-pl-job-meta .shop {
        font-family: var(--mono);
        font-size: var(--t-micro);
        color: var(--ink-muted);
        margin-top: 2px;
      }
      .ad-pl-job-stage {
        font-family: var(--mono);
        font-size: var(--t-micro);
        color: var(--ink-muted);
        text-transform: uppercase;
        letter-spacing: 0.08em;
      }
      .ad-pl-job-progress {
        display: flex;
        flex-direction: column;
        gap: var(--s-1);
      }
      .ad-pl-job-progress-bar {
        height: 4px;
        background: rgba(255,255,255,0.08);
        border-radius: 2px;
        overflow: hidden;
      }
      .ad-pl-job-progress-fill {
        height: 100%;
        background: var(--accent);
        border-radius: 2px;
      }
      .ad-pl-job-progress-text {
        font-family: var(--mono);
        font-size: var(--t-micro);
        color: var(--ink-muted);
      }

      .ad-pl-stage-row {
        display: grid;
        grid-template-columns: 1.5fr 1fr 1fr;
        gap: var(--s-4);
        padding: var(--s-4);
        align-items: center;
        border-bottom: 1px solid var(--border-dark);
        font-size: var(--t-small);
      }
      .ad-pl-stage-row:last-child { border-bottom: none; }
      .ad-pl-stage-name { font-weight: 500; }
      .ad-pl-stage-time {
        font-family: var(--mono);
        color: var(--ink-muted);
      }
      .ad-pl-stage-time strong { color: var(--ink-invert); }
      .ad-pl-stage-success {
        display: flex;
        align-items: center;
        gap: var(--s-2);
        justify-content: flex-end;
        font-family: var(--mono);
      }
      .ad-pl-stage-success.high { color: var(--success); }
      .ad-pl-stage-success.mid { color: var(--warn); }
      .ad-pl-stage-success::before {
        content: '';
        width: 6px; height: 6px;
        border-radius: 50%;
        background: currentColor;
      }

      .ad-pl-err-row {
        display: grid;
        grid-template-columns: auto 1fr auto;
        gap: var(--s-4);
        align-items: center;
        padding: var(--s-4);
        border-bottom: 1px solid var(--border-dark);
      }
      .ad-pl-err-row:last-child { border-bottom: none; }
      .ad-pl-err-meta { font-size: var(--t-small); }
      .ad-pl-err-job {
        font-family: var(--mono);
        font-size: var(--t-micro);
        color: var(--danger);
        margin-bottom: 2px;
      }
      .ad-pl-err-msg { color: var(--ink-invert); }
      .ad-pl-err-time {
        font-family: var(--mono);
        font-size: var(--t-micro);
        color: var(--ink-muted);
      }
      .ad-pl-err-retried {
        padding: 2px 8px;
        background: rgba(31,184,122,0.15);
        color: var(--success);
        border-radius: var(--r-pill);
        font-family: var(--mono);
        font-size: var(--t-micro);
        text-transform: uppercase;
        letter-spacing: 0.08em;
      }
    </style>
  `;
});

function kpi(label, val, trend, type) {
  return `
    <div class="ad-pl-kpi ${type}">
      <div class="ad-pl-kpi-label">${label}</div>
      <div class="ad-pl-kpi-val">${val}</div>
      <div class="ad-pl-kpi-trend">${trend}</div>
    </div>
  `;
}

function jobRow(id, name, shop, stage, progress, gpu) {
  return `
    <div class="ad-pl-job-row">
      <div class="ad-pl-job-id">${id}</div>
      <div class="ad-pl-job-meta">
        <div class="name">${name}</div>
        <div class="shop">${shop} · ${gpu}</div>
      </div>
      <div class="ad-pl-job-stage">${stage}</div>
      <div class="ad-pl-job-progress">
        <div class="ad-pl-job-progress-bar">
          <div class="ad-pl-job-progress-fill" style="width: ${progress}%"></div>
        </div>
        <div class="ad-pl-job-progress-text">${progress}%</div>
      </div>
    </div>
  `;
}

function stage(name, time, unit, success, cls) {
  return `
    <div class="ad-pl-stage-row">
      <div class="ad-pl-stage-name">${name}</div>
      <div class="ad-pl-stage-time"><strong>${time}</strong> ${unit}</div>
      <div class="ad-pl-stage-success ${cls}">${success}% success</div>
    </div>
  `;
}

function errRow(id, time, stage, msg, retried) {
  return `
    <div class="ad-pl-err-row">
      <div class="ad-pl-err-meta">
        <div class="ad-pl-err-job">${id} · ${stage}</div>
        <div class="ad-pl-err-msg">${msg}</div>
        <div class="ad-pl-err-time">${time}</div>
      </div>
      <div></div>
      ${retried ? `<span class="ad-pl-err-retried">Auto-retried</span>` : ''}
    </div>
  `;
}
