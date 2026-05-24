/* ============================================================
   SCREEN: Shopkeeper / Add Product / Category
   First step of the capture flow. Pick what kind of product.
   ============================================================ */

Router.register('/shopkeeper/add/category', () => {
  log('Shopkeeper/AddCategory', 'mounted');

  const categories = [
    { id: 'shoes',      label: 'Shoes',         icon: 'shoe' },
    { id: 'bags',       label: 'Bags',          icon: 'bag' },
    { id: 'clothing',   label: 'Clothing',      icon: 'shirt' },
    { id: 'watches',    label: 'Watches',       icon: 'watch' },
    { id: 'jewelry',    label: 'Jewelry',       icon: 'jewelry' },
    { id: 'food_plate', label: 'Plated food',   icon: 'food' },
    { id: 'food_pack',  label: 'Packaged food', icon: 'packaged' },
    { id: 'toys',       label: 'Toys',          icon: 'toy' },
    { id: 'decor',      label: 'Decoration',    icon: 'decor' },
    { id: 'furniture',  label: 'Furniture',     icon: 'furniture' },
    { id: 'electronics',label: 'Electronics',   icon: 'electronics' },
    { id: 'books',      label: 'Books',         icon: 'books' },
  ];

  setTimeout(() => {
    document.querySelectorAll('.cat-tile').forEach(tile => {
      tile.addEventListener('click', () => {
        const id = tile.dataset.id;
        log('AddCategory', `selected: ${id}`);
        document.querySelectorAll('.cat-tile').forEach(t => t.classList.remove('selected'));
        tile.classList.add('selected');
        State.update('capture', c => ({ ...c, category: id }));
        setTimeout(() => Router.go('/shopkeeper/add/briefing'), 320);
      });
    });
  }, 100);

  return `
    <div class="screen sk-cat">
      <header class="sk-topbar">
        <button class="btn-icon" onclick="Router.go('/shopkeeper/home')">
          ${icon('arrow_left')}
        </button>
        <div class="sk-step-indicator">
          <div class="sk-step active"></div>
          <div class="sk-step"></div>
          <div class="sk-step"></div>
          <div class="sk-step"></div>
        </div>
        <button class="btn-icon" onclick="Router.go('/shopkeeper/home')">
          ${icon('close')}
        </button>
      </header>

      <main class="sk-cat-main">
        <div class="sk-cat-head">
          <div class="sk-step-label">Step 1 of 4</div>
          <h1 class="sk-cat-title">What are you<br><em>uploading?</em></h1>
          <p class="sk-cat-sub">Pick the category that matches your product. We'll guide you from here.</p>
        </div>

        <div class="cat-grid stagger">
          ${categories.map(c => `
            <button class="cat-tile" data-id="${c.id}">
              <div class="cat-tile-icon">${icon(c.icon)}</div>
              <div class="cat-tile-label">${c.label}</div>
            </button>
          `).join('')}
        </div>
      </main>
    </div>

    <style>
      .sk-cat {
        background: var(--bg);
        min-height: 100vh;
      }
      .sk-step-indicator {
        display: flex;
        gap: 6px;
      }
      .sk-step {
        width: 28px;
        height: 3px;
        border-radius: var(--r-pill);
        background: var(--border-strong);
        transition: background var(--d-base);
      }
      .sk-step.active { background: var(--ink); }
      .sk-step.done { background: var(--accent); }

      .sk-cat-main {
        padding: var(--s-6) var(--s-5);
        max-width: 540px;
        margin: 0 auto;
      }
      .sk-cat-head {
        margin-bottom: var(--s-6);
      }
      .sk-step-label {
        font-family: var(--mono);
        font-size: var(--t-micro);
        text-transform: uppercase;
        letter-spacing: 0.12em;
        color: var(--ink-muted);
        margin-bottom: var(--s-3);
      }
      .sk-cat-title {
        font-family: var(--serif);
        font-size: var(--t-h1);
        line-height: 0.95;
        margin-bottom: var(--s-3);
      }
      .sk-cat-title em { font-style: italic; color: var(--accent-dim); }
      .sk-cat-sub {
        color: var(--ink-dim);
        max-width: 360px;
      }

      .cat-grid {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: var(--s-3);
      }
      .cat-tile {
        background: var(--surface);
        border: 1px solid var(--border);
        border-radius: var(--r-lg);
        padding: var(--s-4);
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: var(--s-3);
        aspect-ratio: 1;
        cursor: pointer;
        transition: all var(--d-base) var(--ease-out);
        position: relative;
      }
      .cat-tile:hover {
        transform: translateY(-3px);
        border-color: var(--ink);
        box-shadow: var(--shadow-md);
      }
      .cat-tile.selected {
        background: var(--ink);
        color: var(--ink-invert);
        border-color: var(--ink);
      }
      .cat-tile.selected svg { stroke: var(--accent); }
      .cat-tile-icon {
        width: 44px;
        height: 44px;
      }
      .cat-tile-icon svg {
        width: 100%;
        height: 100%;
        stroke: var(--ink);
        stroke-width: 1.5;
        fill: none;
        transition: stroke var(--d-base);
      }
      .cat-tile-label {
        font-size: var(--t-small);
        font-weight: 500;
        text-align: center;
      }

      @media (max-width: 380px) {
        .cat-grid { grid-template-columns: repeat(2, 1fr); }
      }
    </style>
  `;
});
