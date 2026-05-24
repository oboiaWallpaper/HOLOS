/* ============================================================
   SCREEN: Shopkeeper / Add / Submit
   Final submission view. Shows the live status pipeline:
   Received → Photos verified → Building 3D → Quality check → Live
   Each step animates through over time (mocked with setTimeout).
   ============================================================ */

Router.register('/shopkeeper/add/submit', () => {
  log('Shopkeeper/AddSubmit', 'mounted');
  const capture = State.get('capture');
  const productName = capture.productName || 'New product';

  // Mock pipeline progression - in real app this comes from backend
  setTimeout(() => advanceStep(1), 800);
  setTimeout(() => advanceStep(2), 2400);
  setTimeout(() => advanceStep(3), 4400);
  setTimeout(() => advanceStep(4), 6800);

  return `
    <div class="screen sk-submit">
      <header class="sk-topbar topbar-dark">
        <button class="btn-icon" onclick="Router.go('/shopkeeper/home')" aria-label="back">
          ${icon('arrow_left')}
        </button>
        <div class="sk-step-pill" style="background: rgba(255,255,255,0.1); color: var(--ink-invert);">Live</div>
        <div style="width: 44px;"></div>
      </header>

      <main class="sk-submit-main">
        <section class="sk-submit-hero stagger">
          <div class="sk-submit-checkmark breathing">
            <svg viewBox="0 0 64 64" width="48" height="48">
              <circle cx="32" cy="32" r="28" stroke="var(--accent)" stroke-width="2" fill="none"/>
              <path d="M 20 32 L 28 40 L 44 24" stroke="var(--accent)" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </div>
          <div class="sk-submit-label">SUBMITTED — TRACKING LIVE</div>
          <h1 class="sk-submit-title">
            <em>${productName}</em><br/>is on its way.
          </h1>
          <p class="sk-submit-sub">
            We'll WhatsApp you when it's ready to scan. Usually under 30 minutes.
          </p>
        </section>

        <section class="sk-pipeline" id="pipeline">
          ${renderPipelineStep(0, 'Received', 'Photos uploaded to our pipeline', true, 'done')}
          ${renderPipelineStep(1, 'Photos verified', 'AI checking image quality', false, 'pending')}
          ${renderPipelineStep(2, 'Building 3D model', 'Photogrammetry reconstruction', false, 'pending')}
          ${renderPipelineStep(3, 'Quality check', 'Final inspection before going live', false, 'pending')}
          ${renderPipelineStep(4, 'Live', 'Your customers can scan and try it', false, 'pending')}
        </section>

        <section class="sk-submit-actions">
          <button class="btn btn-ghost btn-block" onclick="Router.go('/shopkeeper/home')">
            ${icon('home')} Back to dashboard
          </button>
          <button class="btn btn-primary btn-block" onclick="Router.go('/shopkeeper/add/category')">
            ${icon('plus')} Add another product
          </button>
        </section>
      </main>
    </div>

    <style>
      .sk-submit { min-height: 100vh; background: var(--bg-deep); color: var(--ink-invert); display: flex; flex-direction: column; }
      .sk-submit .sk-topbar { background: rgba(8,8,10,0.7); border-bottom-color: var(--border-dark); }

      .sk-submit-main { flex: 1; padding: var(--s-6) var(--s-5); max-width: 540px; margin: 0 auto; width: 100%; }

      .sk-submit-hero { text-align: center; margin-bottom: var(--s-7); }
      .sk-submit-checkmark {
        width: 96px;
        height: 96px;
        margin: 0 auto var(--s-5);
        background: rgba(215, 255, 58, 0.08);
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      .sk-submit-label {
        font-family: var(--mono);
        font-size: var(--t-micro);
        letter-spacing: 0.18em;
        color: var(--accent);
        margin-bottom: var(--s-3);
      }
      .sk-submit-title {
        font-family: var(--serif);
        font-size: var(--t-h1);
        line-height: 1.1;
        margin-bottom: var(--s-3);
      }
      .sk-submit-title em { font-style: italic; color: var(--accent); }
      .sk-submit-sub { color: var(--ink-muted); }

      .sk-pipeline {
        display: flex;
        flex-direction: column;
        gap: 0;
        margin-bottom: var(--s-7);
        background: rgba(255,255,255,0.03);
        border-radius: var(--r-lg);
        padding: var(--s-3);
        border: 1px solid var(--border-dark);
      }

      .sk-pipe-step {
        display: flex;
        gap: var(--s-4);
        padding: var(--s-4);
        position: relative;
        transition: all var(--d-base) var(--ease-out);
      }

      .sk-pipe-step:not(:last-child)::after {
        content: '';
        position: absolute;
        left: calc(var(--s-4) + 14px);
        top: 48px;
        bottom: -4px;
        width: 2px;
        background: rgba(255,255,255,0.1);
      }

      .sk-pipe-step.done:not(:last-child)::after {
        background: var(--accent);
      }

      .sk-pipe-marker {
        flex-shrink: 0;
        width: 32px;
        height: 32px;
        border-radius: 50%;
        background: rgba(255,255,255,0.06);
        border: 2px solid rgba(255,255,255,0.15);
        display: flex;
        align-items: center;
        justify-content: center;
        font-family: var(--mono);
        font-size: 0.9rem;
        color: var(--ink-muted);
        transition: all var(--d-base);
      }

      .sk-pipe-step.active .sk-pipe-marker {
        border-color: var(--accent);
        background: rgba(215, 255, 58, 0.15);
        color: var(--accent);
        animation: pulse-glow 2s ease-in-out infinite;
      }

      .sk-pipe-step.done .sk-pipe-marker {
        background: var(--accent);
        border-color: var(--accent);
        color: var(--ink);
      }

      .sk-pipe-meta {
        flex: 1;
      }

      .sk-pipe-name {
        font-family: var(--sans);
        font-size: var(--t-body);
        font-weight: 500;
        color: var(--ink-invert);
        margin-bottom: 2px;
      }

      .sk-pipe-step.pending .sk-pipe-name {
        color: var(--ink-muted);
      }

      .sk-pipe-desc {
        font-size: var(--t-small);
        color: var(--ink-muted);
        line-height: 1.4;
      }

      .sk-pipe-time {
        font-family: var(--mono);
        font-size: var(--t-micro);
        color: var(--ink-muted);
        letter-spacing: 0.05em;
        margin-top: var(--s-1);
      }

      .sk-pipe-step.active .sk-pipe-time { color: var(--accent); }
      .sk-pipe-step.done .sk-pipe-time { color: var(--accent-dim); }

      .sk-submit-actions {
        display: flex;
        flex-direction: column;
        gap: var(--s-3);
      }
      .sk-submit-actions .btn-ghost {
        color: var(--ink-invert);
        border-color: var(--border-dark);
      }
      .sk-submit-actions .btn-ghost:hover { background: rgba(255,255,255,0.04); }
      .sk-submit-actions .btn-primary {
        background: var(--accent);
        color: var(--ink);
      }
    </style>
  `;
});

function renderPipelineStep(idx, name, desc, isActive, status) {
  const stateClass = status === 'done' ? 'done' : isActive ? 'active' : 'pending';
  const time = status === 'done' ? 'Just now' : isActive ? 'in progress...' : 'pending';
  return `
    <div class="sk-pipe-step ${stateClass}" data-step="${idx}">
      <div class="sk-pipe-marker">${status === 'done' ? '✓' : idx + 1}</div>
      <div class="sk-pipe-meta">
        <div class="sk-pipe-name">${name}</div>
        <div class="sk-pipe-desc">${desc}</div>
        <div class="sk-pipe-time">${time}</div>
      </div>
    </div>
  `;
}

function advanceStep(stepIdx) {
  const steps = document.querySelectorAll('.sk-pipe-step');
  if (!steps.length) return; // screen may have unmounted

  log('Shopkeeper/AddSubmit', `pipeline step ${stepIdx} advancing`);

  steps.forEach((step, i) => {
    const marker = step.querySelector('.sk-pipe-marker');
    const time = step.querySelector('.sk-pipe-time');
    const name = step.querySelector('.sk-pipe-name');

    if (i < stepIdx) {
      step.classList.remove('active', 'pending');
      step.classList.add('done');
      if (marker) marker.textContent = '✓';
      if (time) time.textContent = 'Done';
    } else if (i === stepIdx) {
      step.classList.remove('pending', 'done');
      step.classList.add('active');
      if (time) time.textContent = 'in progress...';
    } else {
      step.classList.remove('active', 'done');
      step.classList.add('pending');
      if (time) time.textContent = 'pending';
    }
  });

  // Update final step on completion
  if (stepIdx === 4) {
    const lastStep = steps[4];
    if (lastStep) {
      lastStep.classList.remove('active', 'pending');
      lastStep.classList.add('done');
      const marker = lastStep.querySelector('.sk-pipe-marker');
      const time = lastStep.querySelector('.sk-pipe-time');
      if (marker) marker.textContent = '✓';
      if (time) time.textContent = 'Live now ✨';
      log('Shopkeeper/AddSubmit', '🎉 product is live');
    }
  }
}
