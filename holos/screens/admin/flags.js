/* ============================================================
   SCREEN: Admin / Feature Flags
   Toggle features on/off across the platform. Roll out gradually,
   target specific shops, run A/B experiments.
   ============================================================ */

Router.register('/admin/flags', () => {
  log('Admin/Flags', 'mounted');

  const flags = [
    { key: 'tryon_body_v2',     label: 'Body try-on v2 (step-back)',     state: 'on',         rollout: 100, env: 'prod', updated: '2 d ago' },
    { key: 'ai_photo_tryon',    label: 'AI Photo Try-On (SDXL)',         state: 'partial',    rollout: 30,  env: 'prod', updated: '4 h ago' },
    { key: 'app_clip_shoes',    label: 'iOS App Clip · ARKit shoes',     state: 'partial',    rollout: 5,   env: 'prod', updated: '1 d ago' },
    { key: 'whatsapp_checkout', label: 'WhatsApp checkout',              state: 'on',         rollout: 100, env: 'prod', updated: '12 d ago' },
    { key: 'shop_subdomain',    label: 'Shop custom subdomain',          state: 'on',         rollout: 100, env: 'prod', updated: '8 d ago' },
    { key: 'urdu_language',     label: 'Urdu UI language',               state: 'partial',    rollout: 50,  env: 'prod', updated: '6 h ago' },
    { key: 'tryon_face_v3',     label: 'Face try-on v3 (rings/earrings)',state: 'off',        rollout: 0,   env: 'staging', updated: '1 d ago' },
    { key: 'voice_capture',     label: 'Voice guidance during capture',  state: 'off',        rollout: 0,   env: 'staging', updated: '5 d ago' },
    { key: 'social_share_card', label: 'Auto-generated share card',      state: 'partial',    rollout: 15,  env: 'prod', updated: '3 d ago' },
    { key: 'gaussian_splat',    label: 'Gaussian Splatting renderer',    state: 'off',        rollout: 0,   env: 'dev',  updated: '14 d ago' },
  ];

  return `
    <div class="screen ad-fl">
      <header class="ad-topbar">
        <button class="btn-icon" onclick="Router.go('/admin/home')" aria-label="back">
          ${icon('arrow_left')}
        </button>
        <div class="ad-brand">HOL<span>O</span>S<span class="adm">/admin</span></div>
        <button class="btn-icon" aria-label="new flag">${icon('plus')}</button>
      </header>

      <main class="ad-fl-main">
        <section class="ad-fl-head stagger">
          <div class="ad-fl-label">FEATURE FLAGS · ${flags.length} ACTIVE</div>
          <h1 class="ad-fl-title">Ship carefully.</h1>
          <p class="ad-fl-sub">Roll out gradually. Target shops, regions, plans. Kill switches one tap away.</p>
        </section>

        <!-- Quick filters -->
        <section class="ad-fl-filters">
          <button class="ad-fl-filter active">All <span>${flags.length}</span></button>
          <button class="ad-fl-filter">Production <span>${flags.filter(f => f.env === 'prod').length}</span></button>
          <button class="ad-fl-filter">Staging <span>${flags.filter(f => f.env === 'staging').length}</span></button>
          <button class="ad-fl-filter">Partial rollout <span>${flags.filter(f => f.state === 'partial').length}</span></button>
        </section>

        <!-- Flags list -->
        <section class="ad-fl-list">
          ${flags.map(f => flagCard(f)).join('')}
        </section>
      </main>
    </div>

    <style>
      .ad-fl { min-height: 100vh; background: var(--bg-deep); color: var(--ink-invert); }
      .ad-fl-main { padding: var(--s-6) var(--s-5) var(--s-7); max-width: 1100px; margin: 0 auto; }
      .ad-fl-head { margin-bottom: var(--s-5); }
      .ad-fl-label {
        font-family: var(--mono);
        font-size: var(--t-micro);
        letter-spacing: 0.18em;
        color: var(--accent);
        margin-bottom: var(--s-2);
      }
      .ad-fl-title {
        font-family: var(--serif);
        font-style: italic;
        font-size: var(--t-h1);
        line-height: 1;
        margin-bottom: var(--s-3);
      }
      .ad-fl-sub { color: var(--ink-muted); max-width: 480px; }

      .ad-fl-filters {
        display: flex;
        gap: var(--s-2);
        flex-wrap: wrap;
        margin-bottom: var(--s-5);
      }
      .ad-fl-filter {
        display: inline-flex;
        align-items: center;
        gap: var(--s-2);
        padding: var(--s-2) var(--s-4);
        background: rgba(255,255,255,0.04);
        border: 1px solid var(--border-dark);
        border-radius: var(--r-pill);
        color: var(--ink-muted);
        font-family: var(--mono);
        font-size: var(--t-small);
        transition: all var(--d-fast);
      }
      .ad-fl-filter span {
        padding: 1px 6px;
        background: rgba(255,255,255,0.06);
        border-radius: var(--r-pill);
        font-size: var(--t-micro);
      }
      .ad-fl-filter.active {
        background: var(--accent);
        color: var(--ink);
        border-color: var(--accent);
      }
      .ad-fl-filter.active span {
        background: rgba(0,0,0,0.15);
        color: var(--ink);
      }

      .ad-fl-list {
        display: flex;
        flex-direction: column;
        gap: var(--s-3);
      }

      .ad-fl-card {
        background: rgba(255,255,255,0.03);
        border: 1px solid var(--border-dark);
        border-radius: var(--r-lg);
        padding: var(--s-4) var(--s-5);
        display: grid;
        grid-template-columns: 1fr auto;
        gap: var(--s-5);
        align-items: center;
        transition: all var(--d-base);
      }
      .ad-fl-card:hover {
        background: rgba(255,255,255,0.05);
      }
      .ad-fl-card.on { border-left: 3px solid var(--success); }
      .ad-fl-card.partial { border-left: 3px solid var(--warn); }
      .ad-fl-card.off { border-left: 3px solid var(--ink-muted); opacity: 0.7; }

      .ad-fl-meta {
        display: flex;
        flex-direction: column;
        gap: var(--s-2);
      }
      .ad-fl-name-row {
        display: flex;
        align-items: center;
        gap: var(--s-2);
        flex-wrap: wrap;
      }
      .ad-fl-name {
        font-family: var(--sans);
        font-size: var(--t-body);
        font-weight: 500;
      }
      .ad-fl-key {
        font-family: var(--mono);
        font-size: var(--t-micro);
        color: var(--ink-muted);
        padding: 2px 6px;
        background: rgba(255,255,255,0.05);
        border-radius: var(--r-sm);
      }
      .ad-fl-env {
        font-family: var(--mono);
        font-size: var(--t-micro);
        padding: 2px 8px;
        border-radius: var(--r-pill);
        text-transform: uppercase;
        letter-spacing: 0.08em;
      }
      .ad-fl-env.prod {
        background: rgba(31,184,122,0.15);
        color: var(--success);
      }
      .ad-fl-env.staging {
        background: rgba(245,166,35,0.15);
        color: var(--warn);
      }
      .ad-fl-env.dev {
        background: rgba(77,159,255,0.15);
        color: var(--info);
      }

      .ad-fl-rollout {
        display: flex;
        align-items: center;
        gap: var(--s-3);
        font-family: var(--mono);
        font-size: var(--t-small);
        color: var(--ink-muted);
      }
      .ad-fl-rollout-bar {
        width: 120px;
        height: 4px;
        background: rgba(255,255,255,0.08);
        border-radius: 2px;
        overflow: hidden;
      }
      .ad-fl-rollout-fill {
        height: 100%;
        background: var(--accent);
        border-radius: 2px;
        transition: width var(--d-base);
      }
      .ad-fl-rollout-pct {
        min-width: 40px;
        color: var(--ink-invert);
        font-weight: 500;
      }
      .ad-fl-updated {
        font-family: var(--mono);
        font-size: var(--t-micro);
        color: var(--ink-muted);
      }

      .ad-fl-toggle {
        display: flex;
        flex-direction: column;
        align-items: flex-end;
        gap: var(--s-2);
      }
      .ad-fl-switch {
        width: 56px;
        height: 28px;
        background: rgba(255,255,255,0.1);
        border-radius: 14px;
        position: relative;
        cursor: pointer;
        transition: background var(--d-fast);
      }
      .ad-fl-switch::after {
        content: '';
        position: absolute;
        top: 3px; left: 3px;
        width: 22px; height: 22px;
        background: white;
        border-radius: 50%;
        transition: transform var(--d-fast) var(--ease-spring);
      }
      .ad-fl-card.on .ad-fl-switch {
        background: var(--success);
      }
      .ad-fl-card.on .ad-fl-switch::after { transform: translateX(28px); }
      .ad-fl-card.partial .ad-fl-switch {
        background: var(--warn);
      }
      .ad-fl-card.partial .ad-fl-switch::after { transform: translateX(14px); }

      @media (max-width: 600px) {
        .ad-fl-card {
          grid-template-columns: 1fr;
          gap: var(--s-3);
        }
        .ad-fl-toggle { align-items: flex-start; flex-direction: row; }
        .ad-fl-rollout { flex-wrap: wrap; }
      }
    </style>

    <script>
      // Wire toggle clicks
      document.querySelectorAll('.ad-fl-switch').forEach(sw => {
        sw.addEventListener('click', () => {
          const card = sw.closest('.ad-fl-card');
          const key = card.dataset.key;
          const currentState = card.classList.contains('on') ? 'on' :
                              card.classList.contains('partial') ? 'partial' : 'off';
          const next = currentState === 'on' ? 'off' : 'on';
          card.classList.remove('on', 'partial', 'off');
          card.classList.add(next);
          log('Admin/Flags', 'toggled ' + key + ' → ' + next, 'warn');
        });
      });
    </script>
  `;
});

function flagCard(f) {
  return `
    <div class="ad-fl-card ${f.state}" data-key="${f.key}">
      <div class="ad-fl-meta">
        <div class="ad-fl-name-row">
          <span class="ad-fl-name">${f.label}</span>
          <span class="ad-fl-key">${f.key}</span>
          <span class="ad-fl-env ${f.env}">${f.env}</span>
        </div>
        <div class="ad-fl-rollout">
          <span class="ad-fl-rollout-pct">${f.rollout}%</span>
          <div class="ad-fl-rollout-bar">
            <div class="ad-fl-rollout-fill" style="width: ${f.rollout}%"></div>
          </div>
          <span class="ad-fl-updated">· updated ${f.updated}</span>
        </div>
      </div>
      <div class="ad-fl-toggle">
        <div class="ad-fl-switch"></div>
      </div>
    </div>
  `;
}
