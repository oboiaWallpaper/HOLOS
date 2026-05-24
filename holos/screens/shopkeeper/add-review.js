/* ============================================================
   SCREEN: Shopkeeper / Add / Review
   After all photos captured: grid view with AI verdicts.
   User can retake any photo or proceed to pricing.
   ============================================================ */

Router.register('/shopkeeper/add/review', () => {
  log('Shopkeeper/AddReview', 'mounted');
  const capture = State.get('capture');
  const photos = capture.photos.length > 0 ? capture.photos : mockPhotos();
  const verdicts = photos.map(p => p.verdict || randomVerdict());

  // Save back so verdicts stay stable
  State.update('capture', c => ({
    ...c,
    photos: photos.map((p, i) => ({ ...p, verdict: verdicts[i] }))
  }));

  const allGood = verdicts.every(v => v === 'good');
  const hasBad = verdicts.some(v => v === 'bad');

  return `
    <div class="screen sk-review">
      <header class="sk-topbar">
        <button class="btn-icon" onclick="Router.go('/shopkeeper/add/capture')" aria-label="back">
          ${icon('arrow_left')}
        </button>
        <div class="sk-step-pill">Step 4 of 5</div>
        <button class="btn-icon" onclick="Router.go('/shopkeeper/home')" aria-label="close">
          ${icon('close')}
        </button>
      </header>

      <main class="sk-review-main">
        <section class="sk-review-head stagger">
          <div class="sk-review-label">REVIEW YOUR PHOTOS</div>
          <h1 class="sk-review-title">
            ${allGood ? 'All looking great.' : hasBad ? 'A couple need work.' : 'Almost there.'}
          </h1>
          <p class="sk-review-sub">
            Our AI checked each photo. Green = perfect, amber = okay, red = retake.
          </p>
        </section>

        <section class="sk-review-grid stagger">
          ${photos.map((p, i) => renderThumb(p, verdicts[i], i)).join('')}
        </section>

        <section class="sk-review-summary">
          <div class="sk-review-counts">
            <div class="sk-count good">
              <span class="dot"></span>
              <span>${verdicts.filter(v => v === 'good').length} perfect</span>
            </div>
            <div class="sk-count warn">
              <span class="dot"></span>
              <span>${verdicts.filter(v => v === 'okay').length} okay</span>
            </div>
            <div class="sk-count bad">
              <span class="dot"></span>
              <span>${verdicts.filter(v => v === 'bad').length} needs retake</span>
            </div>
          </div>
        </section>
      </main>

      <footer class="sk-review-foot">
        ${hasBad
          ? `<button class="btn btn-primary btn-large btn-block" onclick="retakeBad()">
              ${icon('camera')} Retake ${verdicts.filter(v => v === 'bad').length} photo${verdicts.filter(v => v === 'bad').length > 1 ? 's' : ''}
            </button>`
          : `<button class="btn btn-accent btn-large btn-block" onclick="proceedToPrice()">
              Looks good — set price ${icon('arrow_right')}
            </button>`
        }
      </footer>
    </div>

    <style>
      .sk-review { min-height: 100vh; background: var(--bg); display: flex; flex-direction: column; }
      .sk-review-main { flex: 1; padding: var(--s-6) var(--s-5); max-width: 720px; margin: 0 auto; width: 100%; }
      .sk-review-head { margin-bottom: var(--s-6); }
      .sk-review-label {
        font-family: var(--mono);
        font-size: var(--t-micro);
        letter-spacing: 0.18em;
        color: var(--accent-dim);
        margin-bottom: var(--s-2);
      }
      .sk-review-title {
        font-family: var(--serif);
        font-style: italic;
        font-size: var(--t-h1);
        line-height: 1;
        margin-bottom: var(--s-3);
      }
      .sk-review-sub { color: var(--ink-dim); font-size: var(--t-body); }
      .sk-review-grid {
        display: grid;
        grid-template-columns: repeat(2, 1fr);
        gap: var(--s-3);
        margin-bottom: var(--s-6);
      }
      @media (min-width: 600px) {
        .sk-review-grid { grid-template-columns: repeat(3, 1fr); }
      }
      .sk-thumb {
        position: relative;
        aspect-ratio: 1;
        background: var(--surface);
        border: 2px solid var(--border);
        border-radius: var(--r-lg);
        overflow: hidden;
        cursor: pointer;
        transition: all var(--d-base) var(--ease-out);
      }
      .sk-thumb:hover { transform: translateY(-2px); box-shadow: var(--shadow-md); }
      .sk-thumb:active { transform: scale(0.98); }
      .sk-thumb-img {
        position: absolute;
        inset: 0;
        display: flex;
        align-items: center;
        justify-content: center;
        font-family: var(--serif);
        font-style: italic;
        font-size: 2rem;
        color: var(--ink-muted);
      }
      .sk-thumb-label {
        position: absolute;
        bottom: var(--s-3);
        left: var(--s-3);
        font-family: var(--mono);
        font-size: var(--t-micro);
        text-transform: uppercase;
        letter-spacing: 0.1em;
        color: var(--ink-invert);
        background: rgba(0,0,0,0.6);
        backdrop-filter: blur(8px);
        padding: 4px 8px;
        border-radius: var(--r-sm);
      }
      .sk-thumb-verdict {
        position: absolute;
        top: var(--s-3);
        right: var(--s-3);
        width: 22px;
        height: 22px;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        font-family: var(--mono);
        font-size: 11px;
        font-weight: 700;
        box-shadow: 0 2px 8px rgba(0,0,0,0.15);
      }
      .sk-thumb-verdict.good { background: var(--success); color: #fff; }
      .sk-thumb-verdict.okay { background: var(--warn); color: #fff; }
      .sk-thumb-verdict.bad { background: var(--danger); color: #fff; animation: pulse-soft 1.8s ease-in-out infinite; }
      .sk-thumb.bad { border-color: var(--danger); }
      .sk-review-summary { margin-top: var(--s-5); }
      .sk-review-counts {
        display: flex;
        gap: var(--s-5);
        justify-content: center;
        flex-wrap: wrap;
        padding: var(--s-4);
        background: var(--surface);
        border-radius: var(--r-lg);
        border: 1px solid var(--border);
      }
      .sk-count {
        display: flex;
        align-items: center;
        gap: var(--s-2);
        font-family: var(--mono);
        font-size: var(--t-small);
        color: var(--ink-dim);
      }
      .sk-count .dot { width: 8px; height: 8px; border-radius: 50%; }
      .sk-count.good .dot { background: var(--success); }
      .sk-count.warn .dot { background: var(--warn); }
      .sk-count.bad .dot { background: var(--danger); }
      .sk-review-foot {
        padding: var(--s-5);
        background: var(--surface);
        border-top: 1px solid var(--border);
        position: sticky;
        bottom: 0;
      }
    </style>
  `;
});

function renderThumb(photo, verdict, idx) {
  const verdictMark = { good: '✓', okay: '!', bad: '✕' }[verdict];
  return `
    <button class="sk-thumb ${verdict}" onclick="retakePhoto(${idx})">
      <div class="sk-thumb-img" style="background: ${photo.bgColor || 'linear-gradient(135deg, #E8E2D5, #D4C9B5)'}">
        ${photo.angleName || 'Angle ' + (idx + 1)}
      </div>
      <div class="sk-thumb-label">${photo.angleName || 'Angle ' + (idx + 1)}</div>
      <div class="sk-thumb-verdict ${verdict}">${verdictMark}</div>
    </button>
  `;
}

function mockPhotos() {
  // Default mock when capture session doesn't have real photos yet
  return [
    { angleName: 'Front', bgColor: 'linear-gradient(135deg, #C8B89A, #A89878)' },
    { angleName: 'Side', bgColor: 'linear-gradient(135deg, #D8C8A8, #B8A888)' },
    { angleName: 'Back', bgColor: 'linear-gradient(135deg, #B8A888, #98886A)' },
    { angleName: 'Top', bgColor: 'linear-gradient(135deg, #E0D0B0, #C0B090)' },
    { angleName: 'Sole', bgColor: 'linear-gradient(135deg, #A89878, #887858)' },
  ];
}

function randomVerdict() {
  const r = Math.random();
  if (r > 0.8) return 'bad';
  if (r > 0.65) return 'okay';
  return 'good';
}

function retakePhoto(idx) {
  log('Shopkeeper/AddReview', `retake photo ${idx}`);
  State.update('capture', c => ({ ...c, currentAngle: idx }));
  Router.go('/shopkeeper/add/capture');
}

function retakeBad() {
  const capture = State.get('capture');
  const firstBad = capture.photos.findIndex(p => p.verdict === 'bad');
  log('Shopkeeper/AddReview', `retaking first bad photo at index ${firstBad}`);
  State.update('capture', c => ({ ...c, currentAngle: Math.max(0, firstBad) }));
  Router.go('/shopkeeper/add/capture');
}

function proceedToPrice() {
  log('Shopkeeper/AddReview', 'proceeding to price entry');
  Router.go('/shopkeeper/add/price');
}
