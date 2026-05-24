/* ============================================================
   SCREEN: Shopkeeper / Add / Briefing
   The "good photo vs bad photo" visual lesson, by category.
   ============================================================ */

Router.register('/shopkeeper/add/briefing', () => {
  log('Shopkeeper/Briefing', 'mounted');
  const cap = State.get('capture');
  const cat = cap.category || 'shoes';

  const photoCount = {
    shoes: 5, bags: 4, clothing: 5, watches: 4, jewelry: 4,
    food_plate: 3, food_pack: 2, toys: 4, decor: 4,
    furniture: 4, electronics: 4, books: 2,
  }[cat] || 5;

  return `
    <div class="screen sk-brief">
      <header class="sk-topbar">
        <button class="btn-icon" onclick="Router.back()">${icon('arrow_left')}</button>
        <div class="sk-step-indicator">
          <div class="sk-step done"></div>
          <div class="sk-step active"></div>
          <div class="sk-step"></div>
          <div class="sk-step"></div>
        </div>
        <button class="btn-icon" onclick="Router.go('/shopkeeper/home')">${icon('close')}</button>
      </header>

      <main class="sk-brief-main">
        <div class="sk-brief-head stagger">
          <div class="sk-step-label">Step 2 of 4 — Before you start</div>
          <h1 class="sk-brief-title">Good photo,<br><em>bad photo.</em></h1>
          <p class="sk-brief-sub">A few seconds here saves you a re-upload later.</p>
        </div>

        <div class="brief-grid stagger">
          ${briefRow('Background', 'Plain wall, white cloth, paper.', 'Patterned cloth, busy table.', cat, 'background')}
          ${briefRow('Lighting', 'Near a window. Soft, even light.', 'Harsh overhead bulb, dark shadow.', cat, 'lighting')}
          ${briefRow('Surface', 'Flat, clean table or floor.', 'Mirror, glass, reflective surfaces.', cat, 'surface')}
          ${briefRow('Frame', 'Product fills the photo.', 'Hand in frame, product tiny.', cat, 'frame')}
        </div>

        <div class="sk-brief-count">
          <div class="brief-count-num">${photoCount}</div>
          <div class="brief-count-body">
            <div class="brief-count-label">Photos we'll need</div>
            <div class="brief-count-desc">We'll guide you angle by angle. About 2 minutes total.</div>
          </div>
        </div>

        <div class="sk-brief-cta">
          <button class="btn btn-accent btn-large btn-block" onclick="Router.go('/shopkeeper/add/capture')">
            I'm ready ${icon('arrow_right')}
          </button>
        </div>
      </main>
    </div>

    <style>
      .sk-brief { background: var(--bg); min-height: 100vh; padding-bottom: var(--s-7); }
      .sk-brief-main {
        padding: var(--s-6) var(--s-5);
        max-width: 540px;
        margin: 0 auto;
      }
      .sk-brief-head { margin-bottom: var(--s-6); }
      .sk-brief-title {
        font-family: var(--serif);
        font-size: var(--t-h1);
        line-height: 0.95;
        margin-bottom: var(--s-3);
      }
      .sk-brief-title em { font-style: italic; color: var(--danger); }
      .sk-brief-sub { color: var(--ink-dim); }

      .brief-grid {
        display: flex;
        flex-direction: column;
        gap: var(--s-4);
        margin-bottom: var(--s-6);
      }
      .brief-row {
        background: var(--surface);
        border: 1px solid var(--border);
        border-radius: var(--r-lg);
        padding: var(--s-4);
      }
      .brief-row-head {
        font-family: var(--mono);
        font-size: var(--t-micro);
        text-transform: uppercase;
        letter-spacing: 0.12em;
        color: var(--ink-muted);
        margin-bottom: var(--s-3);
      }
      .brief-compare {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: var(--s-3);
      }
      .brief-compare-cell {
        padding: var(--s-3);
        border-radius: var(--r-md);
        text-align: center;
      }
      .brief-compare-cell.good {
        background: rgba(31, 184, 122, 0.06);
        border: 1px solid rgba(31, 184, 122, 0.2);
      }
      .brief-compare-cell.bad {
        background: rgba(255, 77, 77, 0.06);
        border: 1px solid rgba(255, 77, 77, 0.2);
      }
      .brief-compare-icon {
        width: 56px;
        height: 56px;
        margin: 0 auto var(--s-2);
        opacity: 0.85;
      }
      .brief-compare-icon svg {
        width: 100%;
        height: 100%;
        fill: none;
        stroke-width: 1.4;
        stroke-linecap: round;
        stroke-linejoin: round;
      }
      .brief-compare-cell.good .brief-compare-icon svg { stroke: var(--success); }
      .brief-compare-cell.bad .brief-compare-icon svg { stroke: var(--danger); }
      .brief-compare-label {
        font-family: var(--mono);
        font-size: var(--t-micro);
        text-transform: uppercase;
        letter-spacing: 0.08em;
        font-weight: 500;
        margin-bottom: 4px;
      }
      .brief-compare-cell.good .brief-compare-label { color: var(--success); }
      .brief-compare-cell.bad .brief-compare-label { color: var(--danger); }
      .brief-compare-desc {
        font-size: var(--t-small);
        color: var(--ink-dim);
        line-height: 1.3;
      }

      .sk-brief-count {
        display: flex;
        gap: var(--s-4);
        align-items: center;
        background: var(--ink);
        color: var(--ink-invert);
        padding: var(--s-5);
        border-radius: var(--r-lg);
        margin-bottom: var(--s-5);
      }
      .brief-count-num {
        font-family: var(--serif);
        font-size: 4rem;
        line-height: 1;
        color: var(--accent);
        font-style: italic;
      }
      .brief-count-label {
        font-family: var(--mono);
        font-size: var(--t-micro);
        text-transform: uppercase;
        letter-spacing: 0.12em;
        opacity: 0.7;
        margin-bottom: var(--s-2);
      }
      .brief-count-desc {
        font-size: var(--t-small);
        opacity: 0.85;
      }
    </style>
  `;

  function briefRow(label, good, bad, cat, sketch) {
    return `
      <div class="brief-row">
        <div class="brief-row-head">${label}</div>
        <div class="brief-compare">
          <div class="brief-compare-cell good">
            <div class="brief-compare-icon">${sketchSvg(sketch, 'good', cat)}</div>
            <div class="brief-compare-label">Do this</div>
            <div class="brief-compare-desc">${good}</div>
          </div>
          <div class="brief-compare-cell bad">
            <div class="brief-compare-icon">${sketchSvg(sketch, 'bad', cat)}</div>
            <div class="brief-compare-label">Avoid this</div>
            <div class="brief-compare-desc">${bad}</div>
          </div>
        </div>
      </div>
    `;
  }
});

/* Sketch SVGs — simple line drawings that change per category */
function sketchSvg(type, variant, cat) {
  // Product silhouette by category (just a hint shape)
  const productPath = {
    shoes:     '<path d="M14 38 L14 32 Q 14 28 18 28 L 32 28 Q 36 28 40 24 L 46 22 Q 50 22 50 26 L 50 32 Q 50 38 46 38 Z M14 38 L50 38"/>',
    bags:      '<path d="M20 22 L20 42 Q 20 44 22 44 L42 44 Q 44 44 44 42 L 44 22 Z M24 22 L24 18 Q 24 14 28 14 L 36 14 Q 40 14 40 18 L 40 22"/>',
    clothing:  '<path d="M22 20 L16 22 L18 28 L20 26 L20 42 L44 42 L44 26 L46 28 L48 22 L42 20 L36 22 Q 32 26 28 22 Z"/>',
    watches:   '<rect x="22" y="22" width="20" height="20" rx="3"/><circle cx="32" cy="32" r="2" fill="currentColor"/>',
    jewelry:   '<path d="M22 28 L32 16 L42 28 L32 46 Z M22 28 L42 28"/>',
    food_plate:'<ellipse cx="32" cy="36" rx="18" ry="4"/><path d="M14 36 Q 32 20 50 36"/>',
    food_pack: '<path d="M16 24 L32 16 L48 24 L48 44 L32 52 L16 44 Z M16 24 L32 32 L48 24 M32 32 L32 52"/>',
    toys:      '<circle cx="32" cy="32" r="14"/><circle cx="27" cy="29" r="2" fill="currentColor"/><circle cx="37" cy="29" r="2" fill="currentColor"/><path d="M27 36 Q 32 39 37 36"/>',
    decor:     '<path d="M24 46 L24 30 Q 24 22 32 18 Q 40 22 40 30 L 40 46 Z"/>',
    furniture: '<path d="M14 32 L14 42 M50 32 L50 42 M14 36 L50 36 L50 42 L14 42 Z"/>',
    electronics:'<rect x="16" y="22" width="32" height="20" rx="2"/><path d="M22 46 L42 46"/>',
    books:     '<path d="M16 18 L16 46 Q 24 44 32 46 Q 40 44 48 46 L 48 18 Q 40 16 32 18 Q 24 16 16 18 Z M32 18 L32 46"/>',
    other:     '<rect x="20" y="20" width="24" height="24"/>',
  }[cat] || '<rect x="20" y="20" width="24" height="24"/>';

  if (type === 'background') {
    if (variant === 'good') {
      return `<svg viewBox="0 0 64 56">${productPath}<rect x="6" y="46" width="52" height="2" rx="1" fill="currentColor" opacity="0.3"/></svg>`;
    }
    return `<svg viewBox="0 0 64 56">${productPath}<path d="M6 8 L14 16 M22 8 L30 16 M38 8 L46 16 M54 8 L62 16 M6 24 L14 32 M22 24 L30 32 M38 24 L46 32" opacity="0.4"/></svg>`;
  }
  if (type === 'lighting') {
    if (variant === 'good') {
      return `<svg viewBox="0 0 64 56">${productPath}<circle cx="56" cy="12" r="4"/><path d="M50 14 L20 30" opacity="0.3"/></svg>`;
    }
    return `<svg viewBox="0 0 64 56">${productPath}<circle cx="32" cy="6" r="3"/><path d="M14 44 Q 32 50 50 44" opacity="0.5"/></svg>`;
  }
  if (type === 'surface') {
    if (variant === 'good') {
      return `<svg viewBox="0 0 64 56">${productPath}<rect x="4" y="44" width="56" height="8" rx="1" fill="currentColor" opacity="0.15"/></svg>`;
    }
    return `<svg viewBox="0 0 64 56">${productPath}<g opacity="0.4" transform="translate(0,52) scale(1,-0.6)">${productPath}</g></svg>`;
  }
  // frame
  if (variant === 'good') {
    return `<svg viewBox="0 0 64 56"><rect x="6" y="6" width="52" height="44" rx="2" fill="none"/>${productPath}</svg>`;
  }
  return `<svg viewBox="0 0 64 56"><rect x="6" y="6" width="52" height="44" rx="2" fill="none"/><g transform="translate(-8,8) scale(0.6)">${productPath}</g><path d="M40 36 Q 50 30 56 38 L 58 48 L 46 48 Z" opacity="0.5"/></svg>`;
}
