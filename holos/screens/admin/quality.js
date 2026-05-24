/* ============================================================
   SCREEN: Admin / Quality Queue
   3D models awaiting human quality check before going live.
   Reviewer can approve, reject, or request retake.
   ============================================================ */

Router.register('/admin/quality', () => {
  log('Admin/Quality', 'mounted');

  const queue = [
    { id: 'm_001', shop: 'Bilal Footwear', name: 'Suede Oxford', score: 92, submitted: '12 min ago', ai_flag: null, thumb: 'linear-gradient(135deg,#8B6F47,#6B5840)' },
    { id: 'm_002', shop: 'Karachi Threads', name: 'Cotton Kurta', score: 88, submitted: '24 min ago', ai_flag: null, thumb: 'linear-gradient(135deg,#F5E6D3,#C9A878)' },
    { id: 'm_003', shop: 'Lahore Watches', name: 'Classic Steel', score: 74, submitted: '38 min ago', ai_flag: 'reflective surface', thumb: 'linear-gradient(135deg,#D4D4D4,#888888)' },
    { id: 'm_004', shop: 'Multan Crafts', name: 'Vase Set', score: 95, submitted: '1 h ago', ai_flag: null, thumb: 'linear-gradient(135deg,#A8C8A8,#688868)' },
    { id: 'm_005', shop: 'Rawalpindi Kicks', name: 'High-Top Sneaker', score: 68, submitted: '2 h ago', ai_flag: 'sole texture missing', thumb: 'linear-gradient(135deg,#E8E2D5,#A8A39A)' },
  ];

  return `
    <div class="screen ad-q">
      <header class="ad-topbar">
        <button class="btn-icon" onclick="Router.go('/admin/home')" aria-label="back">
          ${icon('arrow_left')}
        </button>
        <div class="ad-brand">HOL<span>O</span>S<span class="adm">/admin</span></div>
        <button class="btn-icon" aria-label="refresh">${icon('rotate')}</button>
      </header>

      <main class="ad-q-main">
        <section class="ad-q-head stagger">
          <div class="ad-q-label">QUALITY QUEUE · ${queue.length} PENDING</div>
          <h1 class="ad-q-title">The human eye<br/><em>still matters</em>.</h1>
          <p class="ad-q-sub">3D models the AI flagged. Approve, reject, or request retake.</p>
        </section>

        <!-- Stats bar -->
        <section class="ad-q-stats">
          <div class="ad-q-stat">
            <div class="ad-q-stat-val">${queue.length}</div>
            <div class="ad-q-stat-key">Pending review</div>
          </div>
          <div class="ad-q-stat">
            <div class="ad-q-stat-val">847</div>
            <div class="ad-q-stat-key">Auto-approved today</div>
          </div>
          <div class="ad-q-stat">
            <div class="ad-q-stat-val">23</div>
            <div class="ad-q-stat-key">Retake requested</div>
          </div>
          <div class="ad-q-stat">
            <div class="ad-q-stat-val">94%</div>
            <div class="ad-q-stat-key">AI accuracy</div>
          </div>
        </section>

        <!-- Queue -->
        <section class="ad-q-list stagger">
          ${queue.map(m => queueCard(m)).join('')}
        </section>
      </main>
    </div>

    <style>
      .ad-q { min-height: 100vh; background: var(--bg-deep); color: var(--ink-invert); }
      .ad-q-main { padding: var(--s-6) var(--s-5) var(--s-7); max-width: 1100px; margin: 0 auto; }
      .ad-q-head { margin-bottom: var(--s-5); }
      .ad-q-label {
        font-family: var(--mono);
        font-size: var(--t-micro);
        letter-spacing: 0.18em;
        color: var(--accent);
        margin-bottom: var(--s-2);
      }
      .ad-q-title {
        font-family: var(--serif);
        font-size: var(--t-h1);
        line-height: 1.05;
        margin-bottom: var(--s-3);
      }
      .ad-q-title em { font-style: italic; color: var(--accent); }
      .ad-q-sub { color: var(--ink-muted); }

      .ad-q-stats {
        display: grid;
        grid-template-columns: repeat(4, 1fr);
        gap: var(--s-3);
        margin-bottom: var(--s-6);
      }
      @media (max-width: 600px) {
        .ad-q-stats { grid-template-columns: repeat(2, 1fr); }
      }
      .ad-q-stat {
        background: rgba(255,255,255,0.03);
        border: 1px solid var(--border-dark);
        border-radius: var(--r-md);
        padding: var(--s-4);
        text-align: center;
      }
      .ad-q-stat-val {
        font-family: var(--serif);
        font-style: italic;
        font-size: 2rem;
        line-height: 1;
        color: var(--accent);
        margin-bottom: var(--s-2);
      }
      .ad-q-stat-key {
        font-family: var(--mono);
        font-size: var(--t-micro);
        text-transform: uppercase;
        letter-spacing: 0.08em;
        color: var(--ink-muted);
      }

      .ad-q-list {
        display: flex;
        flex-direction: column;
        gap: var(--s-3);
      }

      .ad-q-card {
        display: grid;
        grid-template-columns: auto 1fr auto;
        gap: var(--s-5);
        align-items: center;
        padding: var(--s-4);
        background: rgba(255,255,255,0.03);
        border: 1px solid var(--border-dark);
        border-radius: var(--r-lg);
        transition: all var(--d-base);
      }
      .ad-q-card:hover {
        background: rgba(255,255,255,0.05);
        border-color: var(--border-strong);
      }

      .ad-q-card-thumb {
        width: 80px;
        height: 80px;
        border-radius: var(--r-md);
        position: relative;
        overflow: hidden;
      }
      .ad-q-card-thumb::after {
        content: '';
        position: absolute;
        inset: 0;
        background: radial-gradient(circle at 70% 30%, rgba(255,255,255,0.3), transparent 60%);
      }

      .ad-q-card-meta { flex: 1; }
      .ad-q-card-name {
        font-family: var(--sans);
        font-size: var(--t-body);
        font-weight: 500;
        margin-bottom: 2px;
      }
      .ad-q-card-shop {
        font-family: var(--mono);
        font-size: var(--t-micro);
        color: var(--ink-muted);
        text-transform: uppercase;
        letter-spacing: 0.08em;
        margin-bottom: var(--s-2);
      }
      .ad-q-card-flags {
        display: flex;
        gap: var(--s-2);
        flex-wrap: wrap;
      }
      .ad-q-score {
        display: inline-flex;
        align-items: center;
        gap: var(--s-2);
        padding: 4px 10px;
        background: rgba(255,255,255,0.06);
        border-radius: var(--r-pill);
        font-family: var(--mono);
        font-size: var(--t-micro);
      }
      .ad-q-score.high { color: var(--success); }
      .ad-q-score.mid { color: var(--warn); }
      .ad-q-score.low { color: var(--danger); }
      .ad-q-flag {
        display: inline-flex;
        align-items: center;
        gap: var(--s-1);
        padding: 4px 10px;
        background: rgba(245,166,35,0.15);
        color: var(--warn);
        border-radius: var(--r-pill);
        font-family: var(--mono);
        font-size: var(--t-micro);
      }
      .ad-q-time {
        font-family: var(--mono);
        font-size: var(--t-micro);
        color: var(--ink-muted);
      }

      .ad-q-card-actions {
        display: flex;
        flex-direction: column;
        gap: var(--s-2);
      }
      .ad-q-btn {
        padding: var(--s-2) var(--s-4);
        background: transparent;
        border: 1px solid var(--border-dark);
        color: var(--ink-invert);
        border-radius: var(--r-pill);
        font-family: var(--mono);
        font-size: var(--t-micro);
        text-transform: uppercase;
        letter-spacing: 0.08em;
        transition: all var(--d-fast);
        cursor: pointer;
        white-space: nowrap;
      }
      .ad-q-btn.approve {
        background: var(--accent);
        color: var(--ink);
        border-color: var(--accent);
      }
      .ad-q-btn.approve:hover { box-shadow: var(--shadow-glow); }
      .ad-q-btn.reject:hover {
        background: rgba(255,77,77,0.1);
        border-color: var(--danger);
        color: var(--danger);
      }
      .ad-q-btn.retake:hover {
        background: rgba(245,166,35,0.1);
        border-color: var(--warn);
        color: var(--warn);
      }

      @media (max-width: 600px) {
        .ad-q-card {
          grid-template-columns: 1fr;
          gap: var(--s-3);
        }
        .ad-q-card-actions { flex-direction: row; justify-content: stretch; }
        .ad-q-btn { flex: 1; text-align: center; }
      }
    </style>
  `;
});

function queueCard(m) {
  const scoreClass = m.score >= 85 ? 'high' : m.score >= 70 ? 'mid' : 'low';
  return `
    <div class="ad-q-card">
      <div class="ad-q-card-thumb" style="background: ${m.thumb};"></div>
      <div class="ad-q-card-meta">
        <div class="ad-q-card-name">${m.name}</div>
        <div class="ad-q-card-shop">${m.shop} · submitted ${m.submitted}</div>
        <div class="ad-q-card-flags">
          <span class="ad-q-score ${scoreClass}">AI score · ${m.score}</span>
          ${m.ai_flag ? `<span class="ad-q-flag">${icon('warning')} ${m.ai_flag}</span>` : ''}
        </div>
      </div>
      <div class="ad-q-card-actions">
        <button class="ad-q-btn approve" onclick="log('Admin/Quality', 'approved ${m.id}')">Approve</button>
        <button class="ad-q-btn retake" onclick="log('Admin/Quality', 'retake ${m.id}')">Request retake</button>
        <button class="ad-q-btn reject" onclick="log('Admin/Quality', 'rejected ${m.id}')">Reject</button>
      </div>
    </div>
  `;
}
