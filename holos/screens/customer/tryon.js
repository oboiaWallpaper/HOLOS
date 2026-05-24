/* ============================================================
   SCREEN: Customer / Try-On
   The step-back try-on flow mockup.
   Step 1: Prop your phone. Step 2: Step back. Step 3: See it.
   ============================================================ */

Router.register('/customer/tryon', () => {
  log('Customer/TryOn', 'mounted');

  setTimeout(() => {
    let stage = 0; // 0 = prop, 1 = framing, 2 = fit, 3 = inspect
    const stages = ['prop', 'framing', 'fit', 'inspect'];
    const update = () => {
      document.querySelectorAll('.tryon-stage-screen').forEach(s => s.classList.remove('active'));
      const el = document.getElementById(`tryon-${stages[stage]}`);
      if (el) el.classList.add('active');
      log('TryOn', `stage → ${stages[stage]}`);
    };

    document.querySelectorAll('[data-tryon-next]').forEach(btn => {
      btn.addEventListener('click', () => {
        stage = Math.min(stage + 1, stages.length - 1);
        update();
      });
    });
    document.querySelectorAll('[data-tryon-back]').forEach(btn => {
      btn.addEventListener('click', () => {
        if (stage === 0) {
          Router.back();
        } else {
          stage--;
          update();
        }
      });
    });
  }, 100);

  return `
    <div class="screen tryon-screen">
      <header class="tryon-topbar">
        <button class="btn-icon tryon-icon" data-tryon-back>${icon('arrow_left')}</button>
        <div class="tryon-label">Try-on</div>
        <button class="btn-icon tryon-icon" onclick="Router.go('/customer/product')">${icon('close')}</button>
      </header>

      <!-- STAGE 0: Prop your phone -->
      <section id="tryon-prop" class="tryon-stage-screen active">
        <div class="tryon-art">
          <svg viewBox="0 0 240 200" class="tryon-prop-art">
            <!-- table -->
            <rect x="40" y="140" width="160" height="6" rx="2" fill="rgba(255,255,255,0.15)"/>
            <!-- books -->
            <rect x="60" y="120" width="40" height="22" rx="1" fill="rgba(255,255,255,0.12)"/>
            <rect x="62" y="110" width="36" height="12" rx="1" fill="rgba(255,255,255,0.08)"/>
            <!-- phone leaning -->
            <g transform="rotate(-12 130 100)">
              <rect x="115" y="50" width="30" height="70" rx="4" fill="#0a0a0a" stroke="rgba(215,255,58,0.6)" stroke-width="1"/>
              <rect x="118" y="54" width="24" height="58" rx="2" fill="#1a1a1a"/>
              <circle cx="130" cy="58" r="1.5" fill="#333"/>
              <!-- camera lens -->
              <circle cx="130" cy="63" r="3" fill="none" stroke="rgba(215,255,58,0.8)" stroke-width="1.5"/>
            </g>
          </svg>
        </div>
        <div class="tryon-body">
          <div class="tryon-step-label">Step 1</div>
          <h2 class="tryon-title">Prop your phone <em>somewhere steady.</em></h2>
          <p class="tryon-sub">Lean it against a wall, books, or a stand. Camera should face the room.</p>
        </div>
        <div class="tryon-footer">
          <button class="btn btn-accent btn-large btn-block" data-tryon-next>Camera is steady →</button>
        </div>
      </section>

      <!-- STAGE 1: Step back -->
      <section id="tryon-framing" class="tryon-stage-screen">
        <div class="tryon-camera-stage">
          <div class="tryon-camera-bg"></div>
          <!-- person silhouette -->
          <svg viewBox="0 0 240 380" class="tryon-person-silhouette">
            <ellipse cx="120" cy="60" rx="22" ry="26" />
            <path d="M85 90 L 90 200 L 78 320 L 92 320 L 110 220 L 130 220 L 148 320 L 162 320 L 150 200 L 155 90 Q 145 80 120 80 Q 95 80 85 90 Z" />
            <ellipse cx="78" cy="335" rx="14" ry="6" />
            <ellipse cx="162" cy="335" rx="14" ry="6" />
          </svg>
          <!-- footprint markers -->
          <div class="tryon-footprints">
            <div class="tryon-foot"></div>
            <div class="tryon-foot"></div>
          </div>
          <!-- distance meter -->
          <div class="tryon-meter">
            <div class="tryon-meter-dot"></div>
            <div class="tryon-meter-text">2.8m — perfect</div>
          </div>
        </div>
        <div class="tryon-instruction">
          <h3>Step back until you fit the outline</h3>
          <p>Stand on the footprints. Whole body visible.</p>
        </div>
        <div class="tryon-footer">
          <button class="btn btn-accent btn-large btn-block" data-tryon-next>I'm in position →</button>
        </div>
      </section>

      <!-- STAGE 2: Fit view -->
      <section id="tryon-fit" class="tryon-stage-screen">
        <div class="tryon-camera-stage">
          <div class="tryon-camera-bg"></div>
          <!-- person with shoes overlaid -->
          <svg viewBox="0 0 240 380" class="tryon-person-real">
            <ellipse cx="120" cy="60" rx="22" ry="26" fill="rgba(255,220,180,0.6)"/>
            <path d="M85 90 L 90 200 L 78 320 L 92 320 L 110 220 L 130 220 L 148 320 L 162 320 L 150 200 L 155 90 Q 145 80 120 80 Q 95 80 85 90 Z"
                  fill="rgba(60, 90, 130, 0.5)"/>
            <!-- shoes overlay (lime to show it's AR) -->
            <g class="tryon-ar-shoes">
              <ellipse cx="78" cy="340" rx="16" ry="7" fill="#A67B5B" stroke="#D7FF3A" stroke-width="1"/>
              <ellipse cx="162" cy="340" rx="16" ry="7" fill="#A67B5B" stroke="#D7FF3A" stroke-width="1"/>
              <!-- shoe upper hint -->
              <path d="M64 336 Q 72 326 80 326 L 92 326 Q 94 336 94 340" fill="#A67B5B" stroke="#D7FF3A" stroke-width="1"/>
              <path d="M148 336 Q 156 326 164 326 L 176 326 Q 178 336 178 340" fill="#A67B5B" stroke="#D7FF3A" stroke-width="1"/>
            </g>
          </svg>
          <!-- AR indicator -->
          <div class="tryon-ar-badge">
            <div class="tryon-ar-dot"></div>
            AR ACTIVE
          </div>
        </div>
        <div class="tryon-fit-controls">
          <div class="tryon-fit-colors">
            <button class="tryon-swatch selected" style="background: #A67B5B"></button>
            <button class="tryon-swatch" style="background: #1a1a1a"></button>
            <button class="tryon-swatch" style="background: #5c1f1f"></button>
            <button class="tryon-swatch" style="background: #4a5a3a"></button>
          </div>
          <div class="tryon-fit-sizes">
            <button class="tryon-sz">8</button>
            <button class="tryon-sz selected">9.5</button>
            <button class="tryon-sz">10</button>
          </div>
        </div>
        <div class="tryon-instruction">
          <h3>You're wearing them.</h3>
          <p>Turn around, walk closer to inspect. Take a photo any time.</p>
        </div>
        <div class="tryon-footer tryon-footer-row">
          <button class="btn btn-ghost" data-tryon-back>${icon('rotate')} Try different</button>
          <button class="btn btn-accent" data-tryon-next>${icon('camera')} Capture</button>
        </div>
      </section>

      <!-- STAGE 3: Inspect / Photo result -->
      <section id="tryon-inspect" class="tryon-stage-screen">
        <div class="tryon-result-card">
          <div class="tryon-result-photo">
            <svg viewBox="0 0 240 380" class="tryon-person-real" style="max-height: 100%;">
              <ellipse cx="120" cy="60" rx="22" ry="26" fill="rgba(255,220,180,0.6)"/>
              <path d="M85 90 L 90 200 L 78 320 L 92 320 L 110 220 L 130 220 L 148 320 L 162 320 L 150 200 L 155 90 Q 145 80 120 80 Q 95 80 85 90 Z"
                    fill="rgba(60, 90, 130, 0.5)"/>
              <g>
                <ellipse cx="78" cy="340" rx="16" ry="7" fill="#A67B5B"/>
                <ellipse cx="162" cy="340" rx="16" ry="7" fill="#A67B5B"/>
                <path d="M64 336 Q 72 326 80 326 L 92 326 Q 94 336 94 340" fill="#A67B5B"/>
                <path d="M148 336 Q 156 326 164 326 L 176 326 Q 178 336 178 340" fill="#A67B5B"/>
              </g>
            </svg>
            <div class="tryon-watermark">
              <span class="tryon-wm-brand">HOL<em>O</em>S</span>
              <span class="tryon-wm-shop">@ Bilal Footwear</span>
            </div>
          </div>
        </div>
        <div class="tryon-instruction">
          <h3>Looking sharp.</h3>
          <p>Save, share to a friend, or send straight to checkout.</p>
        </div>
        <div class="tryon-footer">
          <div class="tryon-share-row">
            <button class="btn btn-ghost">${icon('share')} Share</button>
            <button class="btn btn-ghost">${icon('heart')} Save</button>
            <button class="btn btn-ghost" data-tryon-back>${icon('rotate')} Retry</button>
          </div>
          <button class="btn-swipe btn-block" onclick="Router.go('/customer/product')">
            ${icon('whatsapp')}
            <span>Order on WhatsApp</span>
            ${icon('arrow_right')}
          </button>
        </div>
      </section>
    </div>

    <style>
      .tryon-screen {
        position: fixed;
        inset: 0;
        background: var(--bg-deep);
        color: var(--ink-invert);
        display: flex;
        flex-direction: column;
        overflow: hidden;
      }
      .tryon-topbar {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: var(--s-5);
        z-index: 10;
      }
      .tryon-icon {
        background: rgba(255,255,255,0.1);
        border: 1px solid rgba(255,255,255,0.15);
        color: var(--ink-invert);
        backdrop-filter: blur(10px);
      }
      .tryon-label {
        font-family: var(--mono);
        font-size: var(--t-micro);
        text-transform: uppercase;
        letter-spacing: 0.15em;
        color: rgba(255,255,255,0.6);
      }

      .tryon-stage-screen {
        position: absolute;
        top: 80px;
        left: 0;
        right: 0;
        bottom: 0;
        display: flex;
        flex-direction: column;
        opacity: 0;
        transform: translateX(20px);
        pointer-events: none;
        transition: opacity var(--d-base), transform var(--d-base);
      }
      .tryon-stage-screen.active {
        opacity: 1;
        transform: translateX(0);
        pointer-events: auto;
      }

      .tryon-art {
        flex: 1;
        display: flex;
        align-items: center;
        justify-content: center;
        padding: var(--s-5);
      }
      .tryon-prop-art {
        max-width: 300px;
        width: 100%;
        height: auto;
        fill: none;
        stroke: rgba(255,255,255,0.4);
        stroke-width: 1.5;
        animation: float-y 4s ease-in-out infinite;
      }

      .tryon-body {
        padding: 0 var(--s-5) var(--s-5);
      }
      .tryon-step-label {
        font-family: var(--mono);
        font-size: var(--t-micro);
        text-transform: uppercase;
        letter-spacing: 0.15em;
        color: var(--accent);
        margin-bottom: var(--s-3);
      }
      .tryon-title {
        font-family: var(--serif);
        font-size: var(--t-h2);
        line-height: 1;
        margin-bottom: var(--s-3);
      }
      .tryon-title em { font-style: italic; color: var(--accent); }
      .tryon-sub {
        color: rgba(255,255,255,0.6);
        max-width: 320px;
      }

      .tryon-footer {
        padding: var(--s-5);
      }
      .tryon-footer-row {
        display: flex;
        gap: var(--s-3);
      }
      .tryon-footer-row .btn { flex: 1; }

      .tryon-camera-stage {
        flex: 1;
        position: relative;
        margin: 0 var(--s-5);
        border-radius: var(--r-lg);
        overflow: hidden;
        background: linear-gradient(180deg, #1a1812 0%, #0a0907 100%);
        min-height: 300px;
      }
      .tryon-camera-bg {
        position: absolute;
        inset: 0;
        background:
          radial-gradient(ellipse at 50% 70%, rgba(215, 255, 58, 0.05) 0%, transparent 60%);
      }
      .tryon-camera-bg::before, .tryon-camera-bg::after {
        content: '';
        position: absolute;
        width: 28px;
        height: 28px;
        border-color: var(--accent);
        border-style: solid;
      }
      .tryon-camera-bg::before {
        top: var(--s-3); left: var(--s-3);
        border-width: 2px 0 0 2px;
      }
      .tryon-camera-bg::after {
        bottom: var(--s-3); right: var(--s-3);
        border-width: 0 2px 2px 0;
      }

      .tryon-person-silhouette {
        position: absolute;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -52%);
        width: 70%;
        height: 90%;
        fill: none;
        stroke: rgba(215, 255, 58, 0.5);
        stroke-width: 1.5;
        stroke-dasharray: 4 4;
        animation: breathing 3s ease-in-out infinite;
      }
      .tryon-person-real {
        position: absolute;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -52%);
        width: 70%;
        height: 90%;
      }
      .tryon-ar-shoes {
        animation: pulse-soft 2s ease-in-out infinite;
      }

      .tryon-footprints {
        position: absolute;
        bottom: 20px;
        left: 50%;
        transform: translateX(-50%);
        display: flex;
        gap: var(--s-4);
      }
      .tryon-foot {
        width: 30px;
        height: 12px;
        background: var(--accent);
        border-radius: 50%;
        opacity: 0.4;
        animation: pulse-soft 1.5s ease-in-out infinite;
      }

      .tryon-meter {
        position: absolute;
        top: var(--s-4);
        left: 50%;
        transform: translateX(-50%);
        display: flex;
        align-items: center;
        gap: var(--s-3);
        padding: var(--s-2) var(--s-4);
        background: rgba(0,0,0,0.5);
        border: 1px solid rgba(215, 255, 58, 0.3);
        border-radius: var(--r-pill);
        backdrop-filter: blur(10px);
      }
      .tryon-meter-dot {
        width: 8px;
        height: 8px;
        border-radius: 50%;
        background: var(--success);
        animation: pulse-soft 2s ease-in-out infinite;
      }
      .tryon-meter-text {
        font-family: var(--mono);
        font-size: var(--t-micro);
        text-transform: uppercase;
        letter-spacing: 0.1em;
        color: var(--success);
      }

      .tryon-ar-badge {
        position: absolute;
        top: var(--s-4);
        right: var(--s-4);
        display: flex;
        align-items: center;
        gap: var(--s-2);
        padding: 4px 10px;
        background: rgba(215, 255, 58, 0.15);
        border: 1px solid var(--accent);
        border-radius: var(--r-pill);
        font-family: var(--mono);
        font-size: 0.55rem;
        letter-spacing: 0.15em;
        color: var(--accent);
      }
      .tryon-ar-dot {
        width: 6px;
        height: 6px;
        border-radius: 50%;
        background: var(--accent);
        animation: pulse-soft 1s ease-in-out infinite;
      }

      .tryon-fit-controls {
        position: absolute;
        bottom: 110px;
        left: var(--s-5);
        right: var(--s-5);
        display: flex;
        justify-content: space-between;
        align-items: center;
        z-index: 5;
      }
      .tryon-fit-colors, .tryon-fit-sizes {
        display: flex;
        gap: var(--s-2);
        background: rgba(0,0,0,0.5);
        padding: var(--s-2);
        border-radius: var(--r-pill);
        backdrop-filter: blur(10px);
      }
      .tryon-swatch {
        width: 28px;
        height: 28px;
        border-radius: 50%;
        border: 2px solid transparent;
      }
      .tryon-swatch.selected { border-color: var(--accent); }
      .tryon-sz {
        min-width: 36px;
        height: 28px;
        padding: 0 var(--s-2);
        border-radius: var(--r-pill);
        font-family: var(--mono);
        font-size: var(--t-micro);
        color: rgba(255,255,255,0.7);
      }
      .tryon-sz.selected { background: white; color: var(--ink); }

      .tryon-instruction {
        padding: var(--s-4) var(--s-5);
        text-align: center;
      }
      .tryon-instruction h3 {
        font-family: var(--serif);
        font-size: 1.6rem;
        margin-bottom: var(--s-2);
      }
      .tryon-instruction p {
        color: rgba(255,255,255,0.6);
        font-size: var(--t-small);
      }

      .tryon-result-card {
        flex: 1;
        padding: var(--s-5);
        display: flex;
        align-items: center;
        justify-content: center;
      }
      .tryon-result-photo {
        position: relative;
        width: 90%;
        max-width: 320px;
        aspect-ratio: 9 / 14;
        background: linear-gradient(180deg, #2a2520 0%, #0a0907 100%);
        border-radius: var(--r-lg);
        overflow: hidden;
        box-shadow: 0 30px 60px rgba(0,0,0,0.5);
      }
      .tryon-watermark {
        position: absolute;
        bottom: var(--s-3);
        left: var(--s-3);
        right: var(--s-3);
        display: flex;
        justify-content: space-between;
        font-family: var(--mono);
        font-size: var(--t-micro);
        color: rgba(255,255,255,0.7);
      }
      .tryon-wm-brand { font-family: var(--serif); font-size: 0.9rem; letter-spacing: 0.15em; }
      .tryon-wm-brand em { color: var(--accent); font-style: italic; }

      .tryon-share-row {
        display: flex;
        gap: var(--s-2);
        margin-bottom: var(--s-3);
      }
      .tryon-share-row .btn { flex: 1; }
    </style>
  `;
});
