# Deploy HOLOS to the web — step by step

Pure static site. Pick one of the four options below.

## Fastest: Vercel via GitHub

### 1. Put on GitHub

```bash
cd holos
git init
git add .
git commit -m "Initial HOLOS prototype"
git branch -M main
```

Create a new repo at https://github.com/new (e.g. `holos-prototype`), then:

```bash
git remote add origin https://github.com/<YOUR_USERNAME>/holos-prototype.git
git push -u origin main
```

### 2. Deploy to Vercel

1. Go to https://vercel.com — sign in with GitHub.
2. Click **Add New… → Project**.
3. Find `holos-prototype` in the list → **Import**.
4. Leave all settings as default (it's pure static, Vercel detects this).
5. Click **Deploy**.

After ~30 seconds you get a URL like `holos-prototype.vercel.app`. Open it on your phone, save to home screen, send to friends.

### Every change after this

```bash
# edit files...
git add .
git commit -m "what you changed"
git push
```

Vercel auto-deploys every push. Branches get preview URLs.

---

## Alternative: GitHub Pages (no Vercel account)

After step 1 above:

1. On GitHub, go to repo → **Settings → Pages**.
2. Source: **Deploy from a branch**.
3. Branch: **main** / folder: **/ (root)**.
4. Click **Save**.
5. Wait ~1 minute → site is at `https://<YOUR_USERNAME>.github.io/holos-prototype/`.

---

## Alternative: Netlify drag-and-drop (no Git)

1. Go to https://app.netlify.com/drop
2. Drag the `holos/` folder onto the page.
3. Done. Get a `random-name.netlify.app` URL instantly.

Useful for quick share links without committing to Git first.

---

## Alternative: Cloudflare Pages

After step 1 (GitHub):

1. Go to https://dash.cloudflare.com → **Workers & Pages → Create → Pages → Connect to Git**.
2. Pick the repo.
3. Build settings: **None** (it's static). Output directory: `/`.
4. Save and Deploy.

Fastest CDN globally. Free.

---

## Custom domain (any host)

All four support custom domains free. You buy a domain (Namecheap, Cloudflare, Porkbun — ~$10/yr), point its DNS at the host, done. Each host has a "Domains" section in their dashboard with copy-paste DNS values.

---

## Testing on your phone

The URLs above work on any device. For maximum app-feel:

- **iOS:** Open in Safari → tap Share → **Add to Home Screen**. Launches full-screen, no browser chrome.
- **Android:** Chrome → ⋮ menu → **Add to Home screen**. Same effect.

This works out of the box because of the `apple-mobile-web-app-capable` meta tags in `index.html`.

---

## When you're ready to add real backend

For when the prototype is locked and you start building real features:

- **Backend:** Supabase (Postgres + auth + storage + edge functions). Generous free tier.
- **GPU jobs:** Modal, Replicate, or self-hosted RunPod for photogrammetry.
- **Email + WhatsApp:** Resend + WhatsApp Business API (or Twilio).
- **Payments:** Lemon Squeezy (simpler than Stripe for SaaS, handles VAT/tax globally).

Vercel will keep working as your frontend host even as you add backend. That's why I recommended it.

---

Built in Lahore.
