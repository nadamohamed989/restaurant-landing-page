# Restaurant Landing Page 🍽️

A polished, single-page landing page for a restaurant or store — **Arabic RTL** with English touches, built with plain **HTML + CSS + vanilla JavaScript**. No build step, no frameworks: open `index.html` or drop the folder on any static host (GitHub Pages, Netlify, Vercel…) and it works.

Demo restaurant: **مطعم الشام (Sham Restaurant)** — Levantine grill house.

## Features

- 🌐 **Arabic-first RTL layout** with English section labels, Cairo + Inter fonts
- 🦸 **Hero section** with rating badge, dual CTAs (WhatsApp + Telegram), and trust points (delivery time, cash on delivery, hours)
- 🗂 **Filterable menu grid** — categories (grill / mains / sides / desserts) with emoji visuals, descriptions, and prices
- 🧺 **Working cart** — add items, adjust quantities, live subtotal + delivery fee + total
- 📝 **Order form** (name / phone / address / notes) that builds a ready-to-send **WhatsApp order message** (`wa.me` deep link) with the full cart and totals
- ✈️ **Telegram bot CTA** for shops that take orders through a bot
- 📱 **Fully responsive** — sticky header, mobile nav, floating "order now" button with cart count on small screens
- 🎨 Clean modern design with CSS variables — rebrand by changing a few colors

## Quick start

```bash
git clone <your-repo-url>
cd restaurant-landing-page
# just open it:
open index.html        # macOS — or double-click the file
```

Or serve it locally:

```bash
python -m http.server 8000
# then visit http://localhost:8000
```

## Customization

Everything a shop owner needs to change is in two places:

**`script.js`** (top of file)
- `WHATSAPP_NUMBER` — the shop's WhatsApp number in international format, digits only (e.g. `201012345678`)
- `DELIVERY_FEE` and `CURRENCY`
- `MENU` — the products: `id`, category (`cat`), emoji, name, description, price. Add/remove items freely; the grid, filters, and cart update automatically.

**`index.html`**
- Restaurant name, hero text, about section, address, phone, email, hours
- Telegram bot link (`https://t.me/your_restaurant_bot` → your bot's username)
- WhatsApp links in the hero/footer (`wa.me/201000000000` → your number)

**`style.css`**
- Brand colors live in `:root` (`--brand`, `--accent`, …) — change them once and the whole page follows.

> Tip: swap the emoji visuals for real food photos by replacing the `.emoji` div in the menu-card template (`script.js`) with an `<img>` tag.

## How ordering works

```
Visitor picks dishes → cart updates with totals → fills name/phone/address
→ "Confirm via WhatsApp" opens WhatsApp with the full order pre-typed
→ shop confirms in chat and delivers (cash on delivery)
```

No backend, no database, no payment gateway needed — perfect for small restaurants and stores that already take orders over chat. Pair it with a Telegram order bot for fully automated ordering with Google Sheets logging.

## Project structure

```
restaurant-landing-page/
├── index.html   # page structure & content (Arabic RTL)
├── style.css    # design system, layout, responsive rules
├── script.js    # menu data, filters, cart, WhatsApp order builder
└── README.md
```

## Browser support

All modern browsers (Chrome, Edge, Firefox, Safari). Uses CSS grid/flexbox, custom properties, and vanilla ES6 — no polyfills required.

---

Built by **Nada Mohamed** — landing pages, Telegram bots, and Python automation for small businesses.
