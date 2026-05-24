/* ============================================================
   HOLOS — State Store
   Lightweight reactive store. Holds all mock data + UI state.
   Subscribe with State.on('key', cb), update with State.set(key, val).
   ============================================================ */

const State = (() => {
  const data = {
    // Current app context
    app: 'launcher',          // 'launcher' | 'shopkeeper' | 'customer' | 'admin'
    screen: 'home',

    // Mock authenticated shop
    shop: {
      id: 'shop_001',
      name: 'Bilal Footwear',
      owner: 'Bilal Ahmed',
      city: 'Lahore',
      plan: 'growth',
      products: 12,
      scansToday: 47,
      scansMonth: 1284,
      revenue: 184500,
    },

    // Mock products
    products: [
      {
        id: 'p_001',
        name: 'Suede Oxford',
        category: 'shoes',
        price: 14500,
        salePrice: 11900,
        status: 'live',
        scans: 142,
        thumb: '#8B6F47',
      },
      {
        id: 'p_002',
        name: 'Canvas High-Top',
        category: 'shoes',
        price: 8500,
        status: 'processing',
        scans: 0,
        thumb: '#E8E2D5',
      },
      {
        id: 'p_003',
        name: 'Leather Loafer',
        category: 'shoes',
        price: 16800,
        status: 'live',
        scans: 89,
        thumb: '#2A1F15',
      },
      {
        id: 'p_004',
        name: 'Running Knit',
        category: 'shoes',
        price: 12500,
        status: 'action_needed',
        scans: 0,
        thumb: '#D7FF3A',
      },
    ],

    // Current capture session (during add product flow)
    capture: {
      category: null,
      productName: '',
      photos: [],            // {angle, image, verdict}
      currentAngle: 0,
      price: '',
      salePrice: '',
    },

    // Admin context
    admin: {
      totalShops: 247,
      activeShops: 198,
      mrr: 8420,
      newSignups: 12,
    },
  };

  const subscribers = {};

  function get(key) {
    return key ? data[key] : data;
  }

  function set(key, value) {
    const prev = data[key];
    data[key] = value;
    log('State', `set ${key} = ${typeof value === 'object' ? JSON.stringify(value).slice(0, 60) + '...' : value}`);
    if (subscribers[key]) subscribers[key].forEach(cb => cb(value, prev));
  }

  function update(key, mutator) {
    const next = mutator(data[key]);
    set(key, next);
  }

  function on(key, callback) {
    if (!subscribers[key]) subscribers[key] = [];
    subscribers[key].push(callback);
    return () => {
      subscribers[key] = subscribers[key].filter(cb => cb !== callback);
    };
  }

  return { get, set, update, on };
})();

window.State = State;
