/* ============================================================
   SCREEN: Shopkeeper / Add / Confirm
   After each photo: show captured image, confirm or retake.
   Also handles the rotation animation between photos.
   ============================================================ */

Router.register('/shopkeeper/add/confirm', () => {
  log('Shopkeeper/Confirm', 'mounted');
  const cap = State.get('capture');
  const cat = cap.category || 'shoes';
  const idx = cap.currentAngle || 0;
  const photoCount = cap.photos.length;

  const angleNamesByCategory = {
    shoes: ['Front', 'Back', 'Left side', 'Right side', 'Top'],
  };
  const angles = angleNamesByCategory[cat] || angleNamesByCategory.shoes;
  const justCaptured = angles[idx];
  const isLast = idx >= angles.length - 1;
  const nextAngle = !isLast ? angles[idx + 1] : null;

  setTimeout(() => {
    const goodBtn = document.getElementById('btn-good');
    const retakeBtn = document.getElementById('btn-retake');

    if (goodBtn) {
      goodBtn.addEventListener('click', () => {
        log('Confirm', `accepted photo ${idx + 1} (${justCaptured})`);
        if (isLast) {
          State.update('capture', c => ({ ...c, currentAngle: 0 }));
          Router.go('/shopkeeper/add/review');
        } else {
          // Show rotation animation, then next capture
          showRotation(idx, idx + 1, cat, () => {
            State.update('capture', c => ({ ...c, currentAngle: idx + 1 }));
            Router.go('/shopkeeper/add/capture');
          });
        }
      });
    }
    if (retakeBtn) {
      retakeBtn.addEventListener('click', () => {
        log('Confirm', `retake photo ${idx + 1}`);
        // Remove last captured photo
        State.update('capture', c => ({
          ...c,
          photos: c.photos.slice(0, -1),
        }));
        Router.back();
      });
    }
  }, 100);

  return `
    <div class="screen conf-screen">
      <header class="cap-topbar" style="position: relative; z-index: 5;">
        <button class="btn-icon cap-icon" onclick="Router.back()">${icon('arrow_left')}</button>
        <div class="cap-progress">
          ${angles.map((_, i) => `<div class="cap-dot ${i <= idx ? 'done' : ''}"></div>`).join('')}
        </div>
        <div style="width: 44px;"></div>
      </header>

      <div class="conf-stage">
        <div class="conf-label">${justCaptured} captured</div>
        <div class="conf-preview">
          <div class="conf-preview-frame">
            ${ghostSilhouette(cat, idx)}
            <div class="conf-preview-shine"></div>
          </div>
        </div>
        <div class="conf-quality">
          <div class="conf-dot ok"></div>
          <div class="conf-quality-label">Looks sharp</div>
        </div>
      </div>

      <footer class="conf-footer">
        ${!isLast ? `<div class="conf-next">Next: <strong>${nextAngle}</strong></div>` : `<div class="conf-next conf-done">All angles captured!</div>`}
        <button id="btn-good" class="btn btn-accent btn-large btn-block">
          ${icon('check')} ${isLast ? 'Review all photos' : 'Looks good — next'}
        </button>
        <button id="btn-retake" class="btn btn-ghost">${icon('rotate')} Retake</button>
      </footer>
    </div>

    <style>
      .conf-screen {
        position: fixed;
        inset: 0;
        background: linear-gradient(180deg, var(--bg-deep) 0%, #1a1812 100%);
        color: var(--ink-invert);
        display: flex;
        flex-direction: column;
      }
      .conf-stage {
        flex: 1;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: var(--s-5);
        padding: var(--s-5);
      }
      .conf-label {
        font-family: var(--mono);
        font-size: var(--t-micro);
        text-transform: uppercase;
        letter-spacing: 0.15em;
        color: var(--accent);
        animation: fade-in var(--d-page);
      }
      .conf-preview {
        width: 280px;
        height: 280px;
        max-width: 80vw;
        max-height: 50vh;
        animation: scale-in var(--d-page) var(--ease-spring);
      }
      .conf-preview-frame {
        width: 100%;
        height: 100%;
        background: linear-gradient(135deg, #2a2520 0%, #1a1612 100%);
        border-radius: var(--r-lg);
        position: relative;
        overflow: hidden;
        display: flex;
        align-items: center;
        justify-content: center;
        box-shadow: 0 30px 60px rgba(0,0,0,0.4);
      }
      .conf-preview-frame svg {
        width: 70%;
        height: 70%;
        fill: rgba(255,255,255,0.08);
        stroke: rgba(255,255,255,0.3);
        stroke-width: 2;
      }
      .conf-preview-shine {
        position: absolute;
        inset: 0;
        background: linear-gradient(135deg, transparent 30%, rgba(255,255,255,0.06) 50%, transparent 70%);
        animation: shine 3s ease-in-out infinite;
      }
      @keyframes shine {
        0%, 100% { transform: translateX(-100%); }
        50% { transform: translateX(100%); }
      }
      .conf-quality {
        display: flex;
        align-items: center;
        gap: var(--s-3);
        padding: var(--s-2) var(--s-4);
        background: rgba(31, 184, 122, 0.1);
        border: 1px solid rgba(31, 184, 122, 0.3);
        border-radius: var(--r-pill);
        animation: fade-in var(--d-page) 200ms backwards;
      }
      .conf-dot {
        width: 8px;
        height: 8px;
        border-radius: 50%;
        background: var(--success);
        animation: pulse-soft 2s ease-in-out infinite;
      }
      .conf-quality-label {
        font-family: var(--mono);
        font-size: var(--t-micro);
        text-transform: uppercase;
        letter-spacing: 0.1em;
        color: var(--success);
      }

      .conf-footer {
        padding: var(--s-5) var(--s-5) var(--s-6);
        display: flex;
        flex-direction: column;
        gap: var(--s-3);
      }
      .conf-next {
        text-align: center;
        font-family: var(--mono);
        font-size: var(--t-micro);
        text-transform: uppercase;
        letter-spacing: 0.12em;
        color: rgba(255,255,255,0.5);
        margin-bottom: var(--s-3);
      }
      .conf-next strong { color: var(--accent); font-weight: 500; }
      .conf-done { color: var(--accent) !important; font-size: var(--t-body); }
    </style>
  `;

  function ghostSilhouette(cat, idx) {
    // Same as capture screen, simplified
    return '<svg viewBox="0 0 240 180"><path d="M30 120 L 30 100 Q 50 70 100 70 L 150 70 Q 180 70 200 90 L 220 100 Q 220 130 200 140 L 60 140 Q 30 140 30 120 Z"/></svg>';
  }
});

/* Helper: full-screen rotation animation between photos */
function showRotation(fromIdx, toIdx, cat, done) {
  log('Rotation', `${fromIdx} → ${toIdx}`);
  const overlay = document.createElement('div');
  overlay.className = 'rot-overlay';
  overlay.innerHTML = `
    <div class="rot-card">
      <div class="rot-label">Now rotate</div>
      <div class="rot-anim">
        <svg viewBox="0 0 120 80" class="rot-svg">
          <path d="M20 60 Q 30 35 50 30 L 70 30 Q 90 35 100 60 Z M20 60 L100 60"/>
          <g class="rot-arrow">
            <path d="M40 12 Q 60 4 80 12" />
            <path d="M75 6 L80 12 L74 16" />
          </g>
        </svg>
      </div>
      <div class="rot-tip">Keep phone still. Just turn the product.</div>
    </div>
    <style>
      .rot-overlay {
        position: fixed;
        inset: 0;
        background: rgba(8, 8, 10, 0.92);
        backdrop-filter: blur(20px);
        -webkit-backdrop-filter: blur(20px);
        z-index: 9999;
        display: flex;
        align-items: center;
        justify-content: center;
        animation: fade-in 220ms;
        color: white;
      }
      .rot-card {
        text-align: center;
        max-width: 320px;
      }
      .rot-label {
        font-family: var(--mono);
        font-size: var(--t-micro);
        text-transform: uppercase;
        letter-spacing: 0.18em;
        color: var(--accent);
        margin-bottom: var(--s-4);
      }
      .rot-anim {
        margin-bottom: var(--s-5);
      }
      .rot-svg {
        width: 200px;
        height: 140px;
        fill: none;
        stroke: white;
        stroke-width: 2;
        stroke-linecap: round;
        stroke-linejoin: round;
      }
      .rot-arrow {
        animation: arrow-pulse 1.2s ease-in-out infinite;
        stroke: var(--accent);
      }
      @keyframes arrow-pulse {
        0%, 100% { opacity: 0.4; transform: translateX(0); }
        50% { opacity: 1; transform: translateX(6px); }
      }
      .rot-tip {
        font-size: var(--t-small);
        color: rgba(255,255,255,0.6);
        line-height: 1.4;
      }
    </style>
  `;
  document.body.appendChild(overlay);
  setTimeout(() => {
    overlay.style.animation = 'fade-in 220ms reverse forwards';
    setTimeout(() => {
      overlay.remove();
      done();
    }, 220);
  }, 1800);
}

window.showRotation = showRotation;
