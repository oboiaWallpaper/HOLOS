# HOLOS — AR Commerce Prototype

Clickable visual prototype for the AR commerce platform.
Built as pure static HTML / CSS / JS — no build step, no dependencies, no backend.
Deploy to any free static host. Open `index.html` to run locally.

---

## What's inside

Three apps, fully clickable, all wrapped in one URL with hash-based routing:

| App | Path | What's there |
|---|---|---|
| **Shopkeeper** | `#/shopkeeper/home` | Dashboard, add product (10-step capture flow), product detail, QR center, analytics, settings, billing |
| **Customer** | `#/customer/product` | AR product page, browse catalog, room AR, body try-on (step-back flow) |
| **Admin** | `#/admin/home` | Revenue, shops table, 3D pipeline, quality queue, subscriptions, feature flags |

Pick one from the launcher (`#/`) to start.

---

## File map

```
holos/
│
├── index.html                          ← entry point, loads everything in order
│
├── styles/
│   ├── tokens.css                      ← colors, type, spacing, motion. ALL visual decisions
│   ├── components.css                  ← buttons, cards, badges, inputs, status pills
│   └── animations.css                  ← every @keyframe and motion utility
│
├── scripts/
│   ├── logger.js                       ← log(source, msg) → visible debug panel (tap LOG button)
│   ├── icons.js                        ← icon('name') → SVG string. All icons centralised here
│   ├── state.js                        ← State.get/set/update — central reactive store + mock data
│   └── router.js                       ← hash router. Router.go('/path'), Router.register('/path', fn)
│
└── screens/
    ├── launcher.js                     ← entry — pick shopkeeper / customer / admin
    │
    ├── shopkeeper/
    │   ├── home.js                     ← dashboard: stats, products, AI insights, bottom nav
    │   ├── add-category.js             ← step 1: pick category from 12 tiles
    │   ├── add-name.js                 ← step 2: name product (optional)
    │   ├── add-briefing.js             ← step 3: good vs bad photo lesson
    │   ├── add-capture.js              ← step 4: camera screen with sketch guide + manual shutter
    │   ├── add-confirm.js              ← step 4b: per-photo confirm + rotation animation
    │   ├── add-review.js               ← step 4c: thumbnail grid with AI verdict dots
    │   ├── add-price.js                ← step 5: price + sale price with zoom-bounce on discount
    │   ├── add-submit.js               ← submitted: 5-step live pipeline tracker
    │   ├── product-detail.js           ← individual product: QR, stats, variants
    │   ├── qr-center.js                ← all QR codes, bulk print/share
    │   ├── analytics.js                ← 30-day chart, KPIs, top products, geography
    │   ├── settings.js                 ← shop info, plan, notifications, account
    │   └── billing.js                  ← 3-tier pricing (Starter $19 / Growth $49 / Pro $99), invoices
    │
    ├── customer/
    │   ├── browse.js                   ← shop product list (JMDA-style hero + grid)
    │   ├── product.js                  ← AR product page: auto-rotating 3D, color/size switcher
    │   ├── room-ar.js                  ← "place in your room" launcher with mock camera
    │   └── tryon.js                    ← 4-stage step-back try-on flow
    │
    └── admin/
        ├── home.js                     ← platform overview: MRR, shops, pipeline, leaderboard
        ├── shops.js                    ← shops table with filters + search
        ├── quality.js                  ← 3D quality review queue (approve / retake / reject)
        ├── pipeline.js                 ← GPU queue, stage breakdown, recent errors
        ├── subscriptions.js            ← MRR control panel, churn, billing events
        └── flags.js                    ← feature flags management
```

**29 files total**, each one small enough to understand at a glance.

---

## How it works

### Routing
- Every screen registers itself: `Router.register('/path', () => htmlString)`.
- Navigate with `Router.go('/path')` or `Router.back()`.
- The hash in the URL is the source of truth — bookmark any screen, share its URL, refresh and you land back on it.

### State
- A single store in `scripts/state.js`. Read with `State.get('shop')`, write with `State.set('shop', value)` or `State.update('shop', s => ({ ...s, name: 'X' }))`.
- All mock data lives here. Replace with real API calls when wiring up the backend.

### Logging
- Every meaningful action calls `log('Source', 'message')`.
- Tap the **LOG** button bottom-right to see the live event stream — works on real devices, perfect for catching bugs in the field.

### Adding a new screen
1. Create `screens/foo.js`.
2. `Router.register('/foo', () => '<div>your html</div>')`.
3. Add `<script src="screens/foo.js"></script>` to `index.html` (load order matters — must come after `scripts/router.js`).
4. Link to it with `<button onclick="Router.go('/foo')">`.

That's it. No bundler, no framework.

---

## Running locally

Open `index.html` in any modern browser. That's the whole setup.

For a slightly nicer experience (so links and refresh work cleanly), serve it:

```bash
# Python (already installed almost everywhere)
cd holos
python3 -m http.server 8000
# then open http://localhost:8000

# Or Node
npx serve .
```

---

## Deploying to free hosting

All four options work identically — pick one. **Vercel** is recommended for easy growth path later.

### Option 1 — Vercel (recommended)

1. Push this folder to a GitHub repo.
2. Go to [vercel.com](https://vercel.com), sign in with GitHub.
3. "Import project" → pick the repo → click Deploy.
4. Done. You get `holos.vercel.app` (or custom domain free).

Every `git push` auto-deploys. Branches get preview URLs.

### Option 2 — GitHub Pages

1. Push to GitHub repo.
2. Repo Settings → Pages → Source: `main` branch, `/` folder.
3. Site lives at `<username>.github.io/<repo-name>`.

Free, simple, no signup beyond GitHub.

### Option 3 — Netlify

1. Push to GitHub repo.
2. [netlify.com](https://netlify.com) → New site from Git → pick repo → Deploy.

### Option 4 — Cloudflare Pages

1. Push to GitHub repo.
2. [pages.cloudflare.com](https://pages.cloudflare.com) → Create project → Connect repo → Deploy.

Fastest CDN globally. Free.

---

## Visual language

- **Type:** Instrument Serif (italic display) + Geist (UI) + JetBrains Mono (labels & data)
- **Color:** off-white `#FAFAF7` + obsidian `#08080A` + electric lime `#D7FF3A`
- **Motion:** spring + ease-out, layered staggers on screen entry
- **Density:** generous spacing, card-on-color, big italic headlines
- **Inspirations:** JMDA shoe app (hero card + grid), Nike Air Step (letterform backdrop), Urban Street Force (foot-perspective AR), Invincible Fan Hub (bold display type + 3D character motion)

Every visual decision lives in `styles/tokens.css`. Change a value there and it propagates everywhere.

---

## What's NOT real (yet)

This is a **visual prototype**. None of these are real yet:

- Camera capture is a mock flash + status update
- AI photo verification is randomized colored dots
- 3D models are gradient circles that float and rotate
- WhatsApp checkout is a button that logs
- Auth, billing, real-time pipeline — all mocked
- The "AR" in customer/room-ar.js is a styled mockup, not real ARKit

The next step is to swap each mock for the real implementation, one piece at a time. The file structure is designed so each one is replaceable independently.

---

## Suggested order to build for real

1. **Auth + Supabase backend** — replace the mocked `State.get('shop')` with real session data
2. **Photo upload + storage** — Firebase or Supabase Storage; the capture flow stays the same UI, just sends real files
3. **AI photo verification** — server-side; pipeline status in `add-submit.js` becomes real-time from the backend
4. **Photogrammetry pipeline** — GPU worker (Modal, Replicate, or self-hosted RunPod) — outputs `.glb` files
5. **AR rendering** — Model Viewer for room AR (iOS QuickLook + Android Scene Viewer); MediaPipe Pose for body try-on
6. **WhatsApp checkout** — WhatsApp Business API or Twilio
7. **Admin pipeline dashboard** — real telemetry via your backend metrics endpoint
8. **Billing** — Lemon Squeezy or Stripe

Each one is its own ticket. Don't try to do it all at once.

---

Built in Lahore.
v0.1 — May 2026.
