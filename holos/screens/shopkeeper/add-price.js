/* ============================================================
   SCREEN: Shopkeeper / Add / Price
   Set base price + optional sale price.
   When sale price is entered, the discount badge pops in with
   a zoom-bounce animation. Original price strikes through.
   ============================================================ */

Router.register('/shopkeeper/add/price', () => {
  log('Shopkeeper/AddPrice', 'mounted');
  const capture = State.get('capture');
  const productName = capture.productName || 'Untitled product';

  return `
    <div class="screen sk-price">
      <header class="sk-topbar">
        <button class="btn-icon" onclick="Router.go('/shopkeeper/add/review')" aria-label="back">
          ${icon('arrow_left')}
        </button>
        <div class="sk-step-pill">Step 5 of 5</div>
        <button class="btn-icon" onclick="Router.go('/shopkeeper/home')" aria-label="close">
          ${icon('close')}
        </button>
      </header>

      <main class="sk-price-main stagger">
        <div class="sk-price-label">SET YOUR PRICE</div>
        <h1 class="sk-price-title">How much is it?</h1>
        <p class="sk-price-sub">For <em>${productName}</em>. Add a sale price if you want a discount badge to appear.</p>

        <div class="sk-price-card">
          <div class="sk-price-row">
            <label class="sk-price-key">Regular price</label>
            <div class="sk-price-input-wrap">
              <span class="sk-price-currency">PKR</span>
              <input
                type="number"
                id="price-input"
                class="sk-price-input"
                placeholder="0"
                inputmode="numeric"
                oninput="onPriceChange()"
              />
            </div>
          </div>

          <div class="sk-price-divider"></div>

          <div class="sk-price-row">
            <label class="sk-price-key">
              Sale price <span class="sk-optional">(optional)</span>
            </label>
            <div class="sk-price-input-wrap">
              <span class="sk-price-currency">PKR</span>
              <input
                type="number"
                id="sale-input"
                class="sk-price-input"
                placeholder="0"
                inputmode="numeric"
                oninput="onPriceChange()"
              />
            </div>
          </div>
        </div>

        <!-- Live preview of what customer will see -->
        <div class="sk-price-preview">
          <div class="sk-price-preview-label">CUSTOMER WILL SEE</div>
          <div class="sk-price-preview-card" id="preview-card">
            <div class="sk-preview-name">${productName}</div>
            <div class="sk-preview-pricing" id="preview-pricing">
              <span class="sk-preview-price-main">PKR 0</span>
            </div>
          </div>
        </div>

        <div class="sk-price-tips">
          <div class="sk-tip">
            <div class="sk-tip-icon">💡</div>
            <div>Tip: A 10–25% discount often boosts conversions in WhatsApp orders.</div>
          </div>
        </div>
      </main>

      <footer class="sk-price-foot">
        <button class="btn btn-accent btn-large btn-block" id="submit-btn" onclick="submitProduct()" disabled>
          Add to my shop ${icon('arrow_right')}
        </button>
      </footer>
    </div>

    <style>
      .sk-price { min-height: 100vh; background: var(--bg); display: flex; flex-direction: column; }
      .sk-price-main { flex: 1; padding: var(--s-6) var(--s-5) var(--s-7); max-width: 540px; margin: 0 auto; width: 100%; }
      .sk-price-label {
        font-family: var(--mono);
        font-size: var(--t-micro);
        letter-spacing: 0.18em;
        color: var(--accent-dim);
        margin-bottom: var(--s-2);
      }
      .sk-price-title {
        font-family: var(--serif);
        font-style: italic;
        font-size: var(--t-h1);
        line-height: 1;
        margin-bottom: var(--s-3);
      }
      .sk-price-sub { color: var(--ink-dim); margin-bottom: var(--s-6); }
      .sk-price-sub em { font-style: italic; color: var(--ink); }

      .sk-price-card {
        background: var(--surface);
        border-radius: var(--r-lg);
        padding: var(--s-5);
        border: 1px solid var(--border);
        margin-bottom: var(--s-5);
      }
      .sk-price-row {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: var(--s-4);
        padding: var(--s-3) 0;
      }
      .sk-price-key {
        font-family: var(--mono);
        font-size: var(--t-small);
        text-transform: uppercase;
        letter-spacing: 0.08em;
        color: var(--ink-dim);
      }
      .sk-optional {
        text-transform: none;
        letter-spacing: 0;
        color: var(--ink-muted);
        font-size: var(--t-micro);
      }
      .sk-price-input-wrap {
        display: flex;
        align-items: baseline;
        gap: var(--s-2);
      }
      .sk-price-currency {
        font-family: var(--mono);
        font-size: var(--t-small);
        color: var(--ink-muted);
      }
      .sk-price-input {
        width: 120px;
        text-align: right;
        font-family: var(--serif);
        font-size: 1.6rem;
        font-style: italic;
        background: transparent;
        border: none;
        outline: none;
        padding: var(--s-2);
        border-bottom: 2px solid var(--border);
        transition: border-color var(--d-fast);
      }
      .sk-price-input:focus { border-bottom-color: var(--ink); }
      .sk-price-input::-webkit-outer-spin-button,
      .sk-price-input::-webkit-inner-spin-button { -webkit-appearance: none; margin: 0; }
      .sk-price-divider {
        height: 1px;
        background: var(--border);
        margin: var(--s-2) 0;
      }

      /* Live customer preview */
      .sk-price-preview {
        margin-bottom: var(--s-5);
      }
      .sk-price-preview-label {
        font-family: var(--mono);
        font-size: var(--t-micro);
        letter-spacing: 0.12em;
        color: var(--ink-muted);
        margin-bottom: var(--s-2);
      }
      .sk-price-preview-card {
        background: linear-gradient(135deg, var(--surface-elev), var(--surface));
        border-radius: var(--r-lg);
        padding: var(--s-5);
        border: 1px solid var(--border);
      }
      .sk-preview-name {
        font-family: var(--serif);
        font-style: italic;
        font-size: 1.3rem;
        margin-bottom: var(--s-3);
      }
      .sk-preview-pricing {
        display: flex;
        align-items: baseline;
        gap: var(--s-3);
        flex-wrap: wrap;
      }
      .sk-preview-price-main {
        font-family: var(--serif);
        font-style: italic;
        font-size: 2.2rem;
        font-weight: 400;
        color: var(--ink);
      }
      .sk-preview-price-was {
        font-family: var(--mono);
        font-size: var(--t-body);
        color: var(--ink-muted);
        text-decoration: line-through;
      }
      .sk-preview-discount-badge {
        display: inline-flex;
        align-items: center;
        gap: var(--s-1);
        background: var(--accent);
        color: var(--ink);
        font-family: var(--mono);
        font-size: var(--t-small);
        font-weight: 700;
        padding: var(--s-2) var(--s-3);
        border-radius: var(--r-pill);
        letter-spacing: 0.04em;
        animation: price-pop 0.7s var(--ease-spring) forwards;
      }

      .sk-price-tips { margin-bottom: var(--s-5); }
      .sk-tip {
        display: flex;
        gap: var(--s-3);
        padding: var(--s-4);
        background: rgba(215, 255, 58, 0.08);
        border-radius: var(--r-md);
        font-size: var(--t-small);
        color: var(--ink-dim);
        line-height: 1.5;
      }
      .sk-tip-icon { font-size: 1.2rem; }

      .sk-price-foot {
        padding: var(--s-5);
        background: var(--surface);
        border-top: 1px solid var(--border);
        position: sticky;
        bottom: 0;
      }
      #submit-btn:disabled {
        opacity: 0.4;
        cursor: not-allowed;
        filter: grayscale(0.8);
      }
    </style>
  `;
});

function onPriceChange() {
  const price = parseFloat(document.getElementById('price-input').value) || 0;
  const sale = parseFloat(document.getElementById('sale-input').value) || 0;
  const submitBtn = document.getElementById('submit-btn');
  const previewPricing = document.getElementById('preview-pricing');

  log('Shopkeeper/AddPrice', `price=${price} sale=${sale}`);

  // Update state
  State.update('capture', c => ({ ...c, price, salePrice: sale }));

  // Update submit button
  submitBtn.disabled = price <= 0;

  // Update preview
  if (price <= 0) {
    previewPricing.innerHTML = `<span class="sk-preview-price-main">PKR 0</span>`;
    return;
  }

  if (sale > 0 && sale < price) {
    const discountPct = Math.round((1 - sale / price) * 100);
    previewPricing.innerHTML = `
      <span class="sk-preview-price-main">PKR ${sale.toLocaleString()}</span>
      <span class="sk-preview-price-was">PKR ${price.toLocaleString()}</span>
      <span class="sk-preview-discount-badge" key="${sale}-${price}">-${discountPct}%</span>
    `;
  } else {
    previewPricing.innerHTML = `<span class="sk-preview-price-main">PKR ${price.toLocaleString()}</span>`;
  }
}

function submitProduct() {
  const capture = State.get('capture');
  log('Shopkeeper/AddPrice', 'submitting product');
  log('Shopkeeper/AddPrice', JSON.stringify({
    name: capture.productName,
    category: capture.category,
    price: capture.price,
    salePrice: capture.salePrice,
    photos: capture.photos.length
  }));
  Router.go('/shopkeeper/add/submit');
}
