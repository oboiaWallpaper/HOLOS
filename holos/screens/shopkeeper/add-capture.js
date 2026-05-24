/* ============================================================
   SCREEN: Shopkeeper / Add / Capture
   The guided camera screen. Sketch on side, ghost silhouette
   in center, manual shutter at bottom.
   ============================================================ */

Router.register('/shopkeeper/add/capture', () => {
  log('Shopkeeper/Capture', 'mounted');
  const cap = State.get('capture');
  const cat = cap.category || 'shoes';

  const anglesByCategory = {
    shoes:       ['Front', 'Back', 'Left side', 'Right side', 'Top'],
    bags:        ['Front', 'Back', 'Side', 'Inside'],
    clothing:    ['Front', 'Back', 'Left', 'Right', 'Detail'],
    watches:     ['Face', 'Back', 'Side', 'Strap'],
    jewelry:     ['Front', 'Side', 'Top', 'Detail'],
    food_plate:  ['Front', 'Top', 'Side'],
    food_pack:   ['Front of package', 'Back of package'],
    toys:        ['Front', 'Back', 'Side', 'Top'],
    decor:       ['Front', 'Back', 'Side', 'Top'],
    furniture:   ['Front', 'Back', 'Left', 'Right'],
    electronics: ['Front', 'Back', 'Ports', 'Top'],
    books:       ['Front cover', 'Back cover'],
  };
  const angles = anglesByCategory[cat] || anglesByCategory.shoes;
  const idx = cap.currentAngle || 0;
  const angleName = angles[idx];
  const lastAngle = idx === angles.length - 1;

  setTimeout(() => {
    const shutter = document.getElementById('shutter');
    if (shutter) {
      shutter.addEventListener('click', () => {
        log('Capture', `shutter tapped — angle ${idx + 1}/${angles.length} (${angleName})`);
        // Mock capture: brief flash then "confirm" screen
        const flash = document.getElementById('flash');
        flash.style.animation = 'fade-in 80ms forwards, fade-out 280ms 80ms forwards';

        setTimeout(() => {
          // store mock photo
          State.update('capture', c => ({
            ...c,
            photos: [...c.photos, { angle: angleName, verdict: 'good' }],
          }));
          Router.go('/shopkeeper/add/confirm');
        }, 380);
      });
    }
  }, 100);

  return `
    <div class="screen cap-screen">
      <div id="flash" class="cap-flash"></div>

      <header class="cap-topbar">
        <button class="btn-icon cap-icon" onclick="Router.back()">${icon('arrow_left')}</button>
        <div class="cap-progress">
          ${angles.map((_, i) => `<div class="cap-dot ${i < idx ? 'done' : i === idx ? 'active' : ''}"></div>`).join('')}
        </div>
        <button class="btn-icon cap-icon" onclick="document.getElementById('briefing-modal').classList.add('open')">
          <span style="font-family: var(--mono); font-size: 0.9rem;">?</span>
        </button>
      </header>

      <div class="cap-camera-stage">
        <div class="cap-camera-frame"></div>

        <div class="cap-angle-label">
          <div class="cap-angle-num">${idx + 1} / ${angles.length}</div>
          <div class="cap-angle-name">${angleName}</div>
        </div>

        <div class="cap-silhouette">${ghostSilhouette(cat, idx)}</div>

        <aside class="cap-sketch-panel">
          <div class="cap-sketch-label">Position like this</div>
          <div class="cap-sketch">${positioningSketch(cat, idx)}</div>
        </aside>

        <div class="cap-warning"></div>
      </div>

      <footer class="cap-footer">
        <div class="cap-instruction">
          ${idx === 0
            ? 'Place product on plain background, fill the silhouette.'
            : 'Rotate the product to the next angle. Keep phone still.'}
        </div>
        <button id="shutter" class="cap-shutter">
          <div class="cap-shutter-inner"></div>
        </button>
        <button class="cap-skip" onclick="Router.go('/shopkeeper/home')">Cancel</button>
      </footer>

      <div id="briefing-modal" class="cap-modal">
        <div class="cap-modal-card">
          <h3 style="font-family: var(--serif); font-size: 1.6rem; margin-bottom: var(--s-3);">Quick reminder</h3>
          <ul style="list-style: none; display: flex; flex-direction: column; gap: var(--s-3);">
            <li>✓ Plain background (white cloth works great)</li>
            <li>✓ Good light, near a window if you can</li>
            <li>✓ Product fills the silhouette</li>
            <li>✓ Hands out of frame</li>
          </ul>
          <button class="btn btn-primary btn-block" style="margin-top: var(--s-5);" onclick="document.getElementById('briefing-modal').classList.remove('open')">Got it</button>
        </div>
      </div>
    </div>

    <style>
      .cap-screen {
        position: fixed;
        inset: 0;
        background: linear-gradient(180deg, #1a1812 0%, #0d0c0a 100%);
        color: var(--ink-invert);
        display: flex;
        flex-direction: column;
        overflow: hidden;
      }

      .cap-flash {
        position: absolute;
        inset: 0;
        background: white;
        z-index: 100;
        opacity: 0;
        pointer-events: none;
      }
      @keyframes fade-out { to { opacity: 0; } }

      .cap-topbar {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: var(--s-5);
        z-index: 10;
      }
      .cap-icon {
        background: rgba(255,255,255,0.1);
        border: 1px solid rgba(255,255,255,0.15);
        color: var(--ink-invert);
        backdrop-filter: blur(10px);
      }
      .cap-progress {
        display: flex;
        gap: 5px;
      }
      .cap-dot {
        width: 24px;
        height: 3px;
        border-radius: var(--r-pill);
        background: rgba(255,255,255,0.2);
      }
      .cap-dot.active { background: var(--accent); }
      .cap-dot.done { background: rgba(215, 255, 58, 0.6); }

      .cap-camera-stage {
        flex: 1;
        position: relative;
        margin: var(--s-3) var(--s-5);
        border-radius: var(--r-lg);
        overflow: hidden;
        background:
          repeating-linear-gradient(45deg, #1f1c17 0, #1f1c17 8px, #1a1812 8px, #1a1812 16px);
      }
      .cap-camera-frame {
        position: absolute;
        inset: 0;
        background:
          radial-gradient(circle at 50% 60%, rgba(255, 220, 150, 0.06) 0%, transparent 50%);
      }
      .cap-camera-frame::before, .cap-camera-frame::after {
        content: '';
        position: absolute;
        width: 28px;
        height: 28px;
        border-color: var(--accent);
        border-style: solid;
      }
      .cap-camera-frame::before {
        top: var(--s-4); left: var(--s-4);
        border-width: 2px 0 0 2px;
      }
      .cap-camera-frame::after {
        bottom: var(--s-4); right: var(--s-4);
        border-width: 0 2px 2px 0;
      }

      .cap-angle-label {
        position: absolute;
        top: var(--s-5);
        left: 50%;
        transform: translateX(-50%);
        text-align: center;
        z-index: 5;
      }
      .cap-angle-num {
        font-family: var(--mono);
        font-size: var(--t-micro);
        text-transform: uppercase;
        letter-spacing: 0.15em;
        color: rgba(255,255,255,0.6);
        margin-bottom: 4px;
      }
      .cap-angle-name {
        font-family: var(--serif);
        font-style: italic;
        font-size: 2rem;
        line-height: 1;
        color: var(--accent);
      }

      .cap-silhouette {
        position: absolute;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -45%);
        width: 60%;
        max-width: 280px;
        opacity: 0.4;
        animation: breathing 3s ease-in-out infinite;
      }
      .cap-silhouette svg {
        width: 100%;
        height: auto;
        fill: none;
        stroke: white;
        stroke-width: 1.5;
        stroke-dasharray: 4 4;
      }

      .cap-sketch-panel {
        position: absolute;
        right: var(--s-3);
        top: 50%;
        transform: translateY(-50%);
        width: 100px;
        background: rgba(255,255,255,0.08);
        border: 1px solid rgba(255,255,255,0.12);
        border-radius: var(--r-md);
        padding: var(--s-3);
        backdrop-filter: blur(20px);
        -webkit-backdrop-filter: blur(20px);
      }
      .cap-sketch-label {
        font-family: var(--mono);
        font-size: 0.55rem;
        text-transform: uppercase;
        letter-spacing: 0.1em;
        color: rgba(255,255,255,0.6);
        text-align: center;
        margin-bottom: var(--s-2);
      }
      .cap-sketch {
        width: 100%;
        aspect-ratio: 1;
      }
      .cap-sketch svg {
        width: 100%;
        height: 100%;
        fill: none;
        stroke: var(--accent);
        stroke-width: 1.4;
        stroke-linecap: round;
        stroke-linejoin: round;
      }

      .cap-footer {
        padding: var(--s-5);
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: var(--s-4);
      }
      .cap-instruction {
        font-size: var(--t-small);
        color: rgba(255,255,255,0.7);
        text-align: center;
        max-width: 320px;
        line-height: 1.4;
      }
      .cap-shutter {
        width: 78px;
        height: 78px;
        border-radius: var(--r-pill);
        background: white;
        padding: 5px;
        cursor: pointer;
        transition: transform var(--d-fast);
        box-shadow: 0 0 0 4px rgba(255,255,255,0.15);
      }
      .cap-shutter:active { transform: scale(0.92); }
      .cap-shutter-inner {
        width: 100%;
        height: 100%;
        border-radius: var(--r-pill);
        background: white;
        border: 2px solid #0a0a0a;
      }
      .cap-skip {
        font-family: var(--mono);
        font-size: var(--t-micro);
        text-transform: uppercase;
        letter-spacing: 0.1em;
        color: rgba(255,255,255,0.5);
      }

      .cap-modal {
        position: fixed;
        inset: 0;
        background: rgba(0,0,0,0.6);
        backdrop-filter: blur(8px);
        z-index: 200;
        display: flex;
        align-items: flex-end;
        justify-content: center;
        opacity: 0;
        pointer-events: none;
        transition: opacity var(--d-base);
      }
      .cap-modal.open { opacity: 1; pointer-events: auto; }
      .cap-modal-card {
        background: var(--surface);
        color: var(--ink);
        padding: var(--s-5);
        border-radius: var(--r-xl) var(--r-xl) 0 0;
        width: 100%;
        max-width: 540px;
        transform: translateY(100%);
        transition: transform var(--d-base) var(--ease-out);
      }
      .cap-modal.open .cap-modal-card { transform: translateY(0); }
    </style>
  `;

  function ghostSilhouette(cat, idx) {
    // Bigger silhouette of product
    const silhouettes = {
      shoes: [
        // front
        '<svg viewBox="0 0 240 180"><path d="M40 130 Q 60 90 100 80 L 140 80 Q 180 90 200 130 Q 200 150 140 150 L 100 150 Q 40 150 40 130 Z"/></svg>',
        // back
        '<svg viewBox="0 0 240 180"><path d="M40 130 L 40 100 Q 60 80 120 80 Q 180 80 200 100 L 200 130 Q 200 150 140 150 L 100 150 Q 40 150 40 130 Z"/></svg>',
        // left side
        '<svg viewBox="0 0 240 180"><path d="M30 120 L 30 100 Q 50 70 100 70 L 150 70 Q 180 70 200 90 L 220 100 Q 220 130 200 140 L 60 140 Q 30 140 30 120 Z"/></svg>',
        // right side (mirrored)
        '<svg viewBox="0 0 240 180"><path d="M210 120 L 210 100 Q 190 70 140 70 L 90 70 Q 60 70 40 90 L 20 100 Q 20 130 40 140 L 180 140 Q 210 140 210 120 Z"/></svg>',
        // top
        '<svg viewBox="0 0 240 180"><ellipse cx="120" cy="90" rx="80" ry="40"/></svg>',
      ],
    };
    return (silhouettes[cat] && silhouettes[cat][idx])
      || '<svg viewBox="0 0 240 180"><rect x="60" y="60" width="120" height="60" rx="8"/></svg>';
  }

  function positioningSketch(cat, idx) {
    // Small sketch hinting at how to position
    const sketches = {
      shoes: [
        // front
        '<svg viewBox="0 0 64 64"><path d="M14 44 Q 20 30 32 28 L 44 28 Q 52 32 54 44 Z M14 44 L54 44"/><path d="M32 14 L32 24 M28 18 L32 14 L36 18" opacity="0.5"/></svg>',
        // back
        '<svg viewBox="0 0 64 64"><path d="M14 44 L 14 30 Q 20 24 32 24 L 44 24 Q 52 28 54 44 Z M14 44 L54 44"/><path d="M32 14 L32 24 M28 18 L32 14 L36 18" opacity="0.5"/></svg>',
        // left side - shoe pointing left
        '<svg viewBox="0 0 64 64"><path d="M10 40 Q 14 28 26 26 L 44 26 Q 54 30 54 40 L 56 44 L 10 44 Z"/><path d="M44 16 L52 16 M50 14 L52 16 L50 18" opacity="0.5"/></svg>',
        // right side - shoe pointing right (mirrored)
        '<svg viewBox="0 0 64 64"><path d="M54 40 Q 50 28 38 26 L 20 26 Q 10 30 10 40 L 8 44 L 54 44 Z"/><path d="M20 16 L12 16 M14 14 L12 16 L14 18" opacity="0.5"/></svg>',
        // top - shoe from above
        '<svg viewBox="0 0 64 64"><ellipse cx="32" cy="32" rx="20" ry="10"/><path d="M32 12 L32 22 M28 16 L32 12 L36 16" opacity="0.5"/></svg>',
      ],
    };
    return (sketches[cat] && sketches[cat][idx])
      || '<svg viewBox="0 0 64 64"><rect x="20" y="22" width="24" height="20" rx="3"/></svg>';
  }
});
