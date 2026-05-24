/* ============================================================
   SCREEN: Admin / Shops
   All shops on the platform. Filter by status, search, drill in.
   ============================================================ */

Router.register('/admin/shops', () => {
  log('Admin/Shops', 'mounted');

  const mockShops = [
    { id: 1, name: 'Bilal Footwear', owner: 'Bilal Ahmed', city: 'Lahore', plan: 'Growth', mrr: 49, products: 12, status: 'active', joined: '4 mo' },
    { id: 2, name: 'Karachi Threads', owner: 'Ayesha Khan', city: 'Karachi', plan: 'Pro', mrr: 99, products: 47, status: 'active', joined: '2 mo' },
    { id: 3, name: 'Lahore Watches', owner: 'Hassan Ali', city: 'Lahore', plan: 'Starter', mrr: 19, products: 8, status: 'active', joined: '6 mo' },
    { id: 4, name: 'Multan Crafts', owner: 'Fatima Sheikh', city: 'Multan', plan: 'Growth', mrr: 49, products: 23, status: 'active', joined: '3 mo' },
    { id: 5, name: 'Islamabad Decor', owner: 'Ahmed Raza', city: 'Islamabad', plan: 'Growth', mrr: 49, products: 18, status: 'trial', joined: '5 d' },
    { id: 6, name: 'Faisalabad Style', owner: 'Sara Iqbal', city: 'Faisalabad', plan: 'Starter', mrr: 19, products: 6, status: 'active', joined: '2 mo' },
    { id: 7, name: 'Rawalpindi Kicks', owner: 'Bilal Tariq', city: 'Rawalpindi', plan: 'Pro', mrr: 99, products: 56, status: 'active', joined: '8 mo' },
    { id: 8, name: 'Peshawar Bazaar', owner: 'Imran Khan', city: 'Peshawar', plan: 'Starter', mrr: 0, products: 3, status: 'churned', joined: '1 mo' },
  ];

  return `
    <div class="screen ad-sh">
      <header class="ad-topbar">
        <button class="btn-icon" onclick="Router.go('/admin/home')" aria-label="back">
          ${icon('arrow_left')}
        </button>
        <div class="ad-brand">HOL<span>O</span>S<span class="adm">/admin</span></div>
        <button class="btn-icon" aria-label="filter">${icon('settings')}</button>
      </header>

      <main class="ad-sh-main">
        <section class="ad-sh-head stagger">
          <div class="ad-sh-label">SHOPS · ${mockShops.length} TOTAL</div>
          <h1 class="ad-sh-title">Every shop, watched.</h1>
        </section>

        <!-- Filter chips -->
        <section class="ad-sh-filters">
          <button class="ad-sh-filter active">All <span>${mockShops.length}</span></button>
          <button class="ad-sh-filter">Active <span>${mockShops.filter(s => s.status === 'active').length}</span></button>
          <button class="ad-sh-filter">Trial <span>${mockShops.filter(s => s.status === 'trial').length}</span></button>
          <button class="ad-sh-filter">Churned <span>${mockShops.filter(s => s.status === 'churned').length}</span></button>
        </section>

        <!-- Search bar -->
        <section class="ad-sh-search">
          <span class="ad-sh-search-icon">${icon('search')}</span>
          <input type="text" placeholder="Search shops, owners, cities..." class="ad-sh-search-input" />
        </section>

        <!-- Shops table -->
        <section class="ad-sh-table-wrap">
          <div class="ad-sh-table">
            <div class="ad-sh-th">
              <div>Shop</div>
              <div class="hide-mobile">Plan</div>
              <div class="hide-mobile">Products</div>
              <div>MRR</div>
              <div class="hide-mobile">Joined</div>
              <div></div>
            </div>
            ${mockShops.map(s => shopRow(s)).join('')}
          </div>
        </section>
      </main>
    </div>

    <style>
      .ad-sh { min-height: 100vh; background: var(--bg-deep); color: var(--ink-invert); }
      .ad-topbar {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: var(--s-4) var(--s-5);
        background: rgba(8,8,10,0.85);
        backdrop-filter: blur(20px);
        position: sticky; top: 0; z-index: var(--z-overlay);
        border-bottom: 1px solid var(--border-dark);
      }
      .ad-topbar .btn-icon {
        background: rgba(255,255,255,0.06);
        border-color: var(--border-dark);
        color: var(--ink-invert);
      }
      .ad-brand {
        font-family: var(--serif);
        font-size: 1.2rem;
        letter-spacing: 0.18em;
      }
      .ad-brand span { color: var(--accent); font-style: italic; }
      .ad-brand .adm {
        font-family: var(--mono);
        font-size: var(--t-micro);
        color: var(--ink-muted);
        margin-left: var(--s-2);
        letter-spacing: 0;
      }
      .ad-sh-main { padding: var(--s-6) var(--s-5) var(--s-7); max-width: 1200px; margin: 0 auto; }
      .ad-sh-head { margin-bottom: var(--s-5); }
      .ad-sh-label {
        font-family: var(--mono);
        font-size: var(--t-micro);
        letter-spacing: 0.18em;
        color: var(--accent);
        margin-bottom: var(--s-2);
      }
      .ad-sh-title {
        font-family: var(--serif);
        font-style: italic;
        font-size: var(--t-h1);
        line-height: 1;
      }

      .ad-sh-filters {
        display: flex;
        gap: var(--s-2);
        flex-wrap: wrap;
        margin-bottom: var(--s-4);
      }
      .ad-sh-filter {
        display: inline-flex;
        align-items: center;
        gap: var(--s-2);
        padding: var(--s-2) var(--s-4);
        background: rgba(255,255,255,0.04);
        border: 1px solid var(--border-dark);
        border-radius: var(--r-pill);
        color: var(--ink-muted);
        font-family: var(--mono);
        font-size: var(--t-small);
        transition: all var(--d-fast);
      }
      .ad-sh-filter span {
        padding: 1px 6px;
        background: rgba(255,255,255,0.06);
        border-radius: var(--r-pill);
        font-size: var(--t-micro);
      }
      .ad-sh-filter.active {
        background: var(--accent);
        color: var(--ink);
        border-color: var(--accent);
      }
      .ad-sh-filter.active span {
        background: rgba(0,0,0,0.15);
        color: var(--ink);
      }

      .ad-sh-search {
        position: relative;
        margin-bottom: var(--s-5);
      }
      .ad-sh-search-icon {
        position: absolute;
        left: var(--s-4);
        top: 50%;
        transform: translateY(-50%);
        color: var(--ink-muted);
      }
      .ad-sh-search-icon svg { width: 16px; height: 16px; }
      .ad-sh-search-input {
        width: 100%;
        padding: var(--s-4) var(--s-4) var(--s-4) var(--s-7);
        background: rgba(255,255,255,0.04);
        border: 1px solid var(--border-dark);
        border-radius: var(--r-md);
        color: var(--ink-invert);
        font-size: var(--t-body);
      }
      .ad-sh-search-input::placeholder { color: var(--ink-muted); }
      .ad-sh-search-input:focus {
        border-color: var(--accent);
        background: rgba(255,255,255,0.06);
      }

      .ad-sh-table-wrap { overflow-x: auto; }
      .ad-sh-table {
        background: rgba(255,255,255,0.03);
        border: 1px solid var(--border-dark);
        border-radius: var(--r-lg);
        overflow: hidden;
        min-width: 600px;
      }
      .ad-sh-th, .ad-sh-tr {
        display: grid;
        grid-template-columns: 2.5fr 1fr 1fr 1fr 1fr auto;
        gap: var(--s-4);
        padding: var(--s-4) var(--s-5);
        align-items: center;
        border-bottom: 1px solid var(--border-dark);
      }
      @media (max-width: 700px) {
        .ad-sh-th, .ad-sh-tr {
          grid-template-columns: 2fr 1fr auto;
        }
        .hide-mobile { display: none; }
      }
      .ad-sh-th {
        font-family: var(--mono);
        font-size: var(--t-micro);
        text-transform: uppercase;
        letter-spacing: 0.1em;
        color: var(--ink-muted);
        background: rgba(255,255,255,0.02);
      }
      .ad-sh-tr {
        font-size: var(--t-small);
        cursor: pointer;
        transition: background var(--d-fast);
      }
      .ad-sh-tr:hover { background: rgba(255,255,255,0.04); }
      .ad-sh-tr:last-child { border-bottom: none; }

      .ad-sh-shop { display: flex; align-items: center; gap: var(--s-3); }
      .ad-sh-shop-avatar {
        width: 36px; height: 36px;
        border-radius: var(--r-sm);
        background: linear-gradient(135deg, var(--accent), var(--accent-dim));
        display: flex;
        align-items: center;
        justify-content: center;
        font-family: var(--serif);
        font-style: italic;
        color: var(--ink);
        font-weight: 600;
      }
      .ad-sh-shop-meta { display: flex; flex-direction: column; gap: 2px; }
      .ad-sh-shop-name { color: var(--ink-invert); font-weight: 500; }
      .ad-sh-shop-owner {
        font-family: var(--mono);
        font-size: var(--t-micro);
        color: var(--ink-muted);
      }
      .ad-sh-plan-pill {
        display: inline-block;
        padding: 2px 10px;
        border-radius: var(--r-pill);
        font-family: var(--mono);
        font-size: var(--t-micro);
        text-transform: uppercase;
        letter-spacing: 0.08em;
        background: rgba(255,255,255,0.06);
      }
      .ad-sh-plan-pill.pro {
        background: var(--accent);
        color: var(--ink);
      }
      .ad-sh-status {
        display: inline-flex;
        align-items: center;
        gap: var(--s-2);
        font-family: var(--mono);
        font-size: var(--t-micro);
      }
      .ad-sh-status .dot {
        width: 6px; height: 6px;
        border-radius: 50%;
      }
      .ad-sh-status.active .dot { background: var(--success); }
      .ad-sh-status.trial .dot { background: var(--warn); }
      .ad-sh-status.churned .dot { background: var(--danger); }
      .ad-sh-mrr {
        font-family: var(--mono);
        font-weight: 500;
      }
      .ad-sh-go svg { width: 14px; height: 14px; color: var(--ink-muted); }
    </style>
  `;
});

function shopRow(s) {
  const initials = s.name.split(' ').map(w => w[0]).slice(0, 2).join('');
  return `
    <div class="ad-sh-tr" onclick="log('Admin/Shops', 'opened shop ${s.id}')">
      <div class="ad-sh-shop">
        <div class="ad-sh-shop-avatar">${initials}</div>
        <div class="ad-sh-shop-meta">
          <div class="ad-sh-shop-name">${s.name}</div>
          <div class="ad-sh-shop-owner">${s.owner} · ${s.city}</div>
        </div>
      </div>
      <div class="hide-mobile">
        <span class="ad-sh-plan-pill ${s.plan === 'Pro' ? 'pro' : ''}">${s.plan}</span>
      </div>
      <div class="hide-mobile">${s.products}</div>
      <div class="ad-sh-mrr">$${s.mrr}</div>
      <div class="hide-mobile">
        <div class="ad-sh-status ${s.status}">
          <span class="dot"></span>${s.joined}
        </div>
      </div>
      <span class="ad-sh-go">${icon('arrow_right')}</span>
    </div>
  `;
}
