/* ============================================================
   SCREEN: Shopkeeper / QR Center
   All product QR codes in one place. Print as A4 posters,
   share via WhatsApp, generate window-display sheets.
   ============================================================ */

Router.register('/shopkeeper/qr', () => {
  log('Shopkeeper/QRCenter', 'mounted');
  const products = State.get('products');
  const live = products.filter(p => p.status === 'live');

  return `
    <div class="screen sk-qr">
      <header class="sk-topbar">
        <button class="btn-icon" onclick="Router.go('/shopkeeper/home')" aria-label="back">
          ${icon('arrow_left')}
        </button>
        <div class="sk-brand">HOL<span>O</span>S</div>
        <button class="btn-icon" aria-label="settings">${icon('settings')}</button>
      </header>

      <main class="sk-qr-main">
        <section class="sk-qr-head stagger">
          <div class="sk-qr-label">QR CODE CENTER</div>
          <h1 class="sk-qr-title">Spread the codes.</h1>
          <p class="sk-qr-sub">${live.length} live products. Print, share, stick on shelves.</p>
        </section>

        <section class="sk-qr-bulk">
          <button class="btn btn-accent btn-block">
            ${icon('package')} Print all as A4 sheet
          </button>
          <button class="btn btn-ghost btn-block">
            ${icon('whatsapp')} Send shop catalog via WhatsApp
          </button>
        </section>

        <section class="sk-qr-grid stagger">
          ${live.map(p => renderQRCard(p)).join('')}
          ${live.length === 0 ? `<div class="sk-qr-empty">No live products yet. Add one to generate a QR code.</div>` : ''}
        </section>

        <section class="sk-qr-tips">
          <h3 class="sk-qr-tips-head">PLACEMENT TIPS</h3>
          <ul class="sk-qr-tips-list">
            <li>Stick QR on each physical product or near it on the shelf.</li>
            <li>Print one large window poster — the most viral way for walk-bys.</li>
            <li>Send via WhatsApp Status — customers can scan their own screen.</li>
            <li>Add to your receipts — repeat-visit boost.</li>
          </ul>
        </section>
      </main>
    </div>

    <style>
      .sk-qr { min-height: 100vh; background: var(--bg); }
      .sk-qr-main { padding: var(--s-6) var(--s-5) var(--s-7); max-width: 900px; margin: 0 auto; }
      .sk-qr-head { margin-bottom: var(--s-6); }
      .sk-qr-label {
        font-family: var(--mono);
        font-size: var(--t-micro);
        letter-spacing: 0.18em;
        color: var(--accent-dim);
        margin-bottom: var(--s-2);
      }
      .sk-qr-title {
        font-family: var(--serif);
        font-style: italic;
        font-size: var(--t-h1);
        line-height: 1;
        margin-bottom: var(--s-3);
      }
      .sk-qr-sub { color: var(--ink-dim); }

      .sk-qr-bulk {
        display: flex;
        flex-direction: column;
        gap: var(--s-2);
        margin-bottom: var(--s-6);
      }
      @media (min-width: 600px) {
        .sk-qr-bulk { flex-direction: row; }
        .sk-qr-bulk .btn { flex: 1; }
      }

      .sk-qr-grid {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
        gap: var(--s-3);
        margin-bottom: var(--s-6);
      }
      .sk-qr-card {
        background: var(--surface);
        border: 1px solid var(--border);
        border-radius: var(--r-lg);
        padding: var(--s-4);
        text-align: center;
        cursor: pointer;
        transition: all var(--d-base);
      }
      .sk-qr-card:hover { transform: translateY(-2px); box-shadow: var(--shadow-md); }
      .sk-qr-card-code {
        width: 100%;
        aspect-ratio: 1;
        background: var(--ink);
        border-radius: var(--r-md);
        padding: var(--s-3);
        margin-bottom: var(--s-3);
      }
      .sk-qr-card-code svg { width: 100%; height: 100%; }
      .sk-qr-card-name {
        font-family: var(--serif);
        font-style: italic;
        font-size: 1rem;
        margin-bottom: var(--s-1);
      }
      .sk-qr-card-meta {
        font-family: var(--mono);
        font-size: var(--t-micro);
        text-transform: uppercase;
        letter-spacing: 0.08em;
        color: var(--ink-muted);
      }
      .sk-qr-empty {
        grid-column: 1 / -1;
        padding: var(--s-7);
        text-align: center;
        color: var(--ink-muted);
        background: var(--surface);
        border: 1px dashed var(--border-strong);
        border-radius: var(--r-lg);
      }

      .sk-qr-tips {
        background: var(--surface);
        border-radius: var(--r-lg);
        padding: var(--s-5);
        border: 1px solid var(--border);
      }
      .sk-qr-tips-head {
        font-family: var(--mono);
        font-size: var(--t-micro);
        text-transform: uppercase;
        letter-spacing: 0.12em;
        color: var(--ink-muted);
        margin-bottom: var(--s-3);
      }
      .sk-qr-tips-list {
        list-style: none;
        display: flex;
        flex-direction: column;
        gap: var(--s-3);
        color: var(--ink-dim);
        font-size: var(--t-small);
        line-height: 1.5;
      }
      .sk-qr-tips-list li {
        padding-left: var(--s-4);
        position: relative;
      }
      .sk-qr-tips-list li::before {
        content: '→';
        position: absolute;
        left: 0;
        color: var(--accent-dim);
        font-family: var(--mono);
      }
    </style>
  `;
});

function renderQRCard(p) {
  return `
    <div class="sk-qr-card" onclick="Router.go('/shopkeeper/product')">
      <div class="sk-qr-card-code">${renderMockQR ? renderMockQR() : ''}</div>
      <div class="sk-qr-card-name">${p.name}</div>
      <div class="sk-qr-card-meta">${p.scans} scans</div>
    </div>
  `;
}
