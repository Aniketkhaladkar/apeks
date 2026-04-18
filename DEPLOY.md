# Apeks Soltek Website — Deployment Guide

This is a **pure static site** — just HTML/CSS/JS + images. No build step, no server, no database. Drop the folder anywhere that serves static files and it works.

---

## What's in this folder

```
apeks/
├── index.html              # Homepage
├── about.html              # About Us
├── products.html           # Product catalog (54 SKUs)
├── manufacturing.html      # Manufacturing capabilities
├── industries.html         # Industries served
├── clients.html            # Client logos + certifications
├── contact.html            # Contact form
├── styles.css              # Global styles
├── scripts.js              # Global scripts
├── images/                 # 31 product/industry photos
│   └── logos/              # 9 client company logos (SVG)
├── AI-IMAGE-PROMPT-PACK.html   # ⚠️ Internal reference — exclude before deploy
└── DEPLOY.md               # This file — exclude before deploy
```

**Total size:** ~8 MB

**Files to exclude when zipping for production:**
- `AI-IMAGE-PROMPT-PACK.html` (internal prompt pack, not a site page)
- `DEPLOY.md` (this guide)

---

## Option 1 — Vercel (recommended, easiest, free)

**Best for:** Fast global CDN, automatic HTTPS, custom domain, free tier generous for this size.

### Steps (via web UI — no CLI needed):

1. Go to [vercel.com/new](https://vercel.com/new) and sign in (GitHub / GitLab / email)
2. Click **"Upload"** (bottom of the import page)
3. Drag the entire `apeks` folder into the drop zone
4. Click **Deploy**
5. Wait ~30 seconds. You'll get a live URL like `apeks-soltek.vercel.app`

### Add a custom domain (e.g. apekssoltek.com):

1. Buy the domain (Namecheap / GoDaddy / your registrar)
2. In Vercel project → Settings → Domains → Add
3. Type your domain → follow the DNS instructions shown (add CNAME or A record at your registrar)
4. Done. HTTPS SSL certificate issues automatically.

### Via CLI (alternative):

```bash
npm i -g vercel
cd apeks
vercel --prod
```

---

## Option 2 — Cloudflare Pages (free, fast in India)

**Best for:** Better India/Asia performance (Cloudflare's network is stronger there than Vercel's), free tier unlimited requests.

### Steps:

1. Sign in to [dash.cloudflare.com](https://dash.cloudflare.com) → **Pages** in sidebar
2. Click **"Create a project"** → **"Upload assets"**
3. Project name: `apeks-soltek`
4. Drag the `apeks` folder into the upload box
5. Click **Create & Deploy**
6. Live URL: `apeks-soltek.pages.dev` in ~60 seconds

### Add custom domain:

Settings → Custom domains → add your domain → Cloudflare walks you through DNS setup (easiest if your domain is already on Cloudflare).

---

## Option 3 — Netlify (free, drag-drop)

1. Go to [app.netlify.com](https://app.netlify.com) → sign in
2. **Sites** → scroll to **Drag and drop** zone at bottom
3. Drag the `apeks` folder in
4. Live URL instantly: `xxx-apeks.netlify.app`
5. Rename under Site Settings → Site name

---

## Option 4 — Traditional cPanel / Shared Hosting (GoDaddy, Hostinger, etc.)

If you already have a shared hosting plan:

1. Log in to cPanel
2. Open **File Manager** → navigate to `public_html/`
3. Click **Upload** → upload all files from the `apeks` folder
4. Ensure `index.html` is in the root of `public_html`
5. Your domain now serves the site

### Or via FTP:

- Host: `ftp.yourdomain.com`
- Username/Password: from your hosting provider
- Upload all `apeks/*` files into `/public_html/`

---

## Option 5 — GitHub Pages (free)

1. Create a new GitHub repo, e.g. `apeks-soltek-website`
2. Upload all files (drag-drop in the web UI works fine)
3. Repo → Settings → Pages → Source: `main` branch, `/ (root)` folder → Save
4. Live in ~1 minute at `yourusername.github.io/apeks-soltek-website`
5. Custom domain: Settings → Pages → Custom domain field

---

## After deploying — tell the world

Once live, update these to point to the new URL:

- [ ] Google Search Console (submit sitemap + request indexing)
- [ ] Google Business Profile (update website URL)
- [ ] LinkedIn / Facebook company pages
- [ ] Business cards & email signatures
- [ ] IndiaMART / TradeIndia / JustDial listings
- [ ] ISO 9001 / IATF 16949 certification body (if they list your URL)

## SEO checklist (before sharing publicly)

- [ ] Verify contact info on `contact.html` is correct (phone, email, address)
- [ ] Create `/sitemap.xml` (optional — I can generate if you need it)
- [ ] Add `robots.txt` (standard: `User-agent: *` / `Allow: /`)
- [ ] Set up Google Analytics or Plausible (add tracking snippet to `<head>` of each HTML file)
- [ ] Test on mobile (responsive design already in place)
- [ ] Test WhatsApp sharing preview (add `<meta property="og:image">` to index.html)

## Issues?

- **Broken images?** Check the `images/` folder was included in your upload
- **CSS not loading?** Make sure `styles.css` is in the root (same level as `index.html`)
- **Form not sending?** The contact form currently doesn't have a backend. Options: Netlify Forms (auto-works on Netlify), Formspree (free tier), or your own email handler

---

**You're all set — site is production-ready.** Pick a host above and you're live in under 5 minutes.
