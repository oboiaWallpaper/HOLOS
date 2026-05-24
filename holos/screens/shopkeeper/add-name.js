/* ============================================================
   SCREEN: Shopkeeper / Add / Name
   Optional product name. User can skip and we'll auto-name.
   ============================================================ */

Router.register('/shopkeeper/add/name', () => {
  log('Shopkeeper/AddName', 'mounted');
  const capture = State.get('capture');
  const category = capture.category || 'product';

  return `
    <div class="screen sk-name">
      <header class="sk-topbar">
        <button class="btn-icon" onclick="Router.go('/shopkeeper/add/category')" aria-label="back">
          ${icon('arrow_left')}
        </button>
        <div class="sk-step-pill">Step 2 of 5</div>
        <button class="btn-icon" onclick="Router.go('/shopkeeper/home')" aria-label="close">
          ${icon('close')}
        </button>
      </header>

      <main class="sk-name-main stagger">
        <div class="sk-name-label">${category.toUpperCase()}</div>
        <h1 class="sk-name-title">What's it called?</h1>
        <p class="sk-name-sub">A short name helps customers find it. Optional — we'll auto-name it if you skip.</p>

        <div class="sk-name-input-wrap">
          <input
            type="text"
            id="product-name"
            class="sk-name-input"
            placeholder="e.g. Suede Oxford, Cotton Kurta..."
            maxlength="60"
            oninput="updateNameLen(this.value.length)"
          />
          <div class="sk-name-count" id="name-count">0 / 60</div>
        </div>

        <div class="sk-name-suggestions">
          <div class="sk-name-suggestions-label">Quick ideas</div>
          <div class="sk-name-chips">
            ${getSuggestions(category).map(s =>
              `<button class="sk-name-chip" onclick="useSuggestion('${s}')">${s}</button>`
            ).join('')}
          </div>
        </div>
      </main>

      <footer class="sk-name-foot">
        <button class="btn btn-ghost" onclick="skipName()">Skip — auto-name it</button>
        <button class="btn btn-primary btn-large" onclick="continueWithName()">
          Continue ${icon('arrow_right')}
        </button>
      </footer>
    </div>

    <style>
      .sk-name { min-height: 100vh; background: var(--bg); display: flex; flex-direction: column; }
      .sk-topbar {
        display: flex; align-items: center; justify-content: space-between;
        padding: var(--s-4) var(--s-5);
        background: rgba(255,255,255,0.85);
        backdrop-filter: blur(20px);
        position: sticky; top: 0; z-index: var(--z-overlay);
        border-bottom: 1px solid var(--border);
      }
      .sk-step-pill {
        font-family: var(--mono);
        font-size: var(--t-micro);
        text-transform: uppercase;
        letter-spacing: 0.1em;
        color: var(--ink-dim);
        padding: var(--s-2) var(--s-4);
        background: var(--surface-elev);
        border-radius: var(--r-pill);
      }
      .sk-name-main {
        flex: 1;
        padding: var(--s-6) var(--s-5);
        max-width: 540px;
        margin: 0 auto;
        width: 100%;
      }
      .sk-name-label {
        font-family: var(--mono);
        font-size: var(--t-micro);
        letter-spacing: 0.18em;
        color: var(--accent-dim);
        margin-bottom: var(--s-2);
      }
      .sk-name-title {
        font-family: var(--serif);
        font-style: italic;
        font-size: var(--t-h1);
        line-height: 1;
        margin-bottom: var(--s-3);
      }
      .sk-name-sub {
        color: var(--ink-dim);
        font-size: var(--t-body);
        margin-bottom: var(--s-6);
        line-height: 1.5;
      }
      .sk-name-input-wrap {
        position: relative;
        margin-bottom: var(--s-6);
      }
      .sk-name-input {
        width: 100%;
        padding: var(--s-5) var(--s-5);
        padding-right: 80px;
        font-size: 1.2rem;
        font-family: var(--serif);
        background: var(--surface);
        border: 2px solid var(--border);
        border-radius: var(--r-lg);
        transition: all var(--d-fast);
      }
      .sk-name-input:focus { border-color: var(--ink); box-shadow: 0 0 0 4px rgba(10,10,15,0.04); }
      .sk-name-count {
        position: absolute;
        right: var(--s-5);
        top: 50%;
        transform: translateY(-50%);
        font-family: var(--mono);
        font-size: var(--t-micro);
        color: var(--ink-muted);
        pointer-events: none;
      }
      .sk-name-suggestions-label {
        font-family: var(--mono);
        font-size: var(--t-micro);
        text-transform: uppercase;
        letter-spacing: 0.12em;
        color: var(--ink-muted);
        margin-bottom: var(--s-3);
      }
      .sk-name-chips {
        display: flex;
        flex-wrap: wrap;
        gap: var(--s-2);
      }
      .sk-name-chip {
        padding: var(--s-3) var(--s-4);
        background: var(--surface);
        border: 1px solid var(--border);
        border-radius: var(--r-pill);
        font-size: var(--t-small);
        transition: all var(--d-fast);
      }
      .sk-name-chip:hover { border-color: var(--ink); background: var(--surface-elev); }
      .sk-name-chip:active { transform: scale(0.96); }
      .sk-name-foot {
        padding: var(--s-5);
        display: flex;
        gap: var(--s-3);
        background: var(--surface);
        border-top: 1px solid var(--border);
        position: sticky; bottom: 0;
      }
      .sk-name-foot .btn-ghost { flex: 1; }
      .sk-name-foot .btn-primary { flex: 1.6; }
    </style>
  `;
});

function getSuggestions(category) {
  const map = {
    shoes: ['Casual Sneaker', 'Leather Loafer', 'Running Shoe'],
    shirt: ['Cotton Kurta', 'Polo Tee', 'Linen Shirt'],
    bag: ['Tote Bag', 'Leather Wallet', 'Backpack'],
    watch: ['Classic Watch', 'Sport Watch'],
    jewelry: ['Gold Earrings', 'Silver Bracelet'],
    food: ['Premium Tea', 'Spice Box'],
    packaged: ['Gift Box', 'Set of 3'],
    toy: ['Plush Bear', 'Wooden Toy'],
    decor: ['Wall Lamp', 'Vase'],
    furniture: ['Side Table', 'Floor Cushion'],
    electronics: ['Wireless Buds', 'Power Bank'],
    books: ['Hardcover Edition', 'Collector\'s Set'],
    other: ['Premium Item'],
  };
  return map[category] || map.other;
}

function updateNameLen(len) {
  document.getElementById('name-count').textContent = `${len} / 60`;
  log('Shopkeeper/AddName', `name length: ${len}`);
}

function useSuggestion(text) {
  const input = document.getElementById('product-name');
  input.value = text;
  updateNameLen(text.length);
  input.focus();
  log('Shopkeeper/AddName', `used suggestion: ${text}`);
}

function skipName() {
  log('Shopkeeper/AddName', 'skipped — will auto-name');
  State.update('capture', c => ({ ...c, productName: '' }));
  Router.go('/shopkeeper/add/briefing');
}

function continueWithName() {
  const input = document.getElementById('product-name');
  const name = input.value.trim();
  log('Shopkeeper/AddName', `continue with name: "${name || '(empty)'}"`);
  State.update('capture', c => ({ ...c, productName: name }));
  Router.go('/shopkeeper/add/briefing');
}
