# SHG Digital Ledger — ಸ್ವಸಹಾಯ ಸಂಘ ಡಿಜಿಟಲ್ ಲೆಡ್ಜರ್

A mobile-first Progressive Web App for digitising financial records of Women's Self-Help Groups (SHGs).  
Works **100% offline** out of the box. Supabase sync is optional.

---

## Quick Start (zero configuration)

```
SHG_digital_ledger/
├── index.html           ← Open this in any modern browser
├── app.js               ← All application logic
├── style.css            ← Custom styles
├── manifest.json        ← PWA manifest
├── service-worker.js    ← Offline caching
├── supabase_schema.sql  ← Run in Supabase SQL Editor (optional)
├── generate-icons.html  ← Open once to generate PWA icons
└── icons/
    ├── icon-192.png     ← Generate from generate-icons.html
    └── icon-512.png
```

1. Open `index.html` in Chrome, Edge, or Firefox.  
2. The app seeds six sample members and 48 historical transactions automatically.  
3. No server or internet connection needed.

---

## Supabase Setup (optional — enables cloud sync)

### Step 1 — Create a Supabase project
Go to [app.supabase.com](https://app.supabase.com) → New Project.

### Step 2 — Run the schema
Open **SQL Editor** in your project, paste the contents of `supabase_schema.sql`, and click **Run**.

### Step 3 — Get your credentials
Go to **Project Settings → API**:
- Copy **Project URL** (looks like `https://xyzxyz.supabase.co`)
- Copy **anon public** key

### Step 4 — Paste into app.js
Open `app.js` and replace lines 20–21:

```js
const SUPABASE_URL  = 'https://YOUR-PROJECT.supabase.co';
const SUPABASE_ANON = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...';
```

Save and reload. The app will now sync to Supabase when online and queue entries when offline.

---

## Features at a Glance

| Feature | How it works |
|---|---|
| **Bilingual toggle (EN / ಕನ್ನಡ)** | Top-right button; every label switches instantly |
| **Role switcher** | Secretary / President / Member tabs in the header |
| **Offline queue** | `navigator.onLine` checked on every save; queued entries sync automatically when internet returns |
| **SHA-256 hash chain** | Every transaction stores `hash` = SHA-256(fields + prev_hash); "Verify Ledger Integrity" replays the chain |
| **Reversal entries** | No edit/delete; Secretary posts a negative `REVERSAL_ADJUSTMENT` linked to original ID with mandatory reason |
| **Maker-Checker PIN** | Secretary submits loan as `PENDING_APPROVAL`; President approves by entering PIN `1234` |
| **Camera proof** | `<input capture="environment">`; SHA-256 of image bytes computed via Web Crypto API |
| **Monthly statement** | Modal with corpus, savings, active loans, member table, and a SHA-256 document ID; one-click print/PDF |
| **IndexedDB + localStorage fallback** | Transactions stored locally; app works as a full offline ledger without any server |

---

## Demo Credentials

| Role | Access |
|---|---|
| Secretary | Full data-entry access (no PIN needed) |
| President | Approve loans with PIN: **1234** |
| Member | Read-only passbook |

---

## Technology Stack

- **HTML5 + Tailwind CSS** (CDN) — no build step
- **Vanilla ES2022 JavaScript** (ES modules)
- **Web Crypto API** — `crypto.subtle.digest('SHA-256')` for hash chaining and image hashing
- **IndexedDB** (with localStorage fallback) — offline persistence
- **Supabase JS v2** (optional) — PostgreSQL cloud sync
- **Service Worker** — offline caching + background sync

---

## Deployment

The app is a static site — deploy to any static host:

**Netlify:** Drag-and-drop the `SHG_digital_ledger/` folder.  
**Vercel:** `vercel --cwd SHG_digital_ledger`  
**GitHub Pages:** Push the folder contents to the `gh-pages` branch.  
**Local:** Double-click `index.html` or use `npx serve SHG_digital_ledger`.

> **Important:** Service workers require HTTPS (or `localhost`).  
> For local testing, run `npx serve` rather than opening the file directly.

---

## Generating PWA Icons

1. Open `generate-icons.html` in a browser.
2. Click the two download links.
3. Save the files as `icons/icon-192.png` and `icons/icon-512.png`.

---

## Licence

MIT — free to use, modify, and distribute for SHG and rural finance applications.
