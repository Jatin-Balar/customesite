# Kin — clothing store template

A modern, static e-commerce front end for a clothing brand selling **men's, women's, and kids'** clothing. Pure HTML/CSS/JS — no build step, no framework, deploys straight to GitHub Pages.

## What's included

- `index.html` — homepage with an autoplaying hero slider (for sales/promos), a "shop by department" section (Men / Women / Kids), a tabbed featured-products grid (Bestsellers / New Arrivals / Sale), an editorial banner, a values strip, and a newsletter signup.
- `men.html`, `women.html`, `kids.html` — category listing pages with filter chips, sorting, and "load more" pagination.
- `product.html` — product detail page (image gallery, colour/size selection, quantity, add-to-cart, accordion for shipping/care info, related products). Reads the product via `?id=`.
- `cart.html` — cart page backed by `localStorage`, with quantity controls, removal, and an order summary.
- `css/style.css` — all styling, built from CSS custom properties (colors, type, spacing) defined at the top of the file.
- `js/products.js` — the product catalog (edit this to add/remove/change products).
- `js/main.js` — all interactive behavior: hero slider, mobile menu, search overlay, tabs, filtering/sorting, cart logic, product page, cart page.

## Design

- **Type**: Fraunces (display/headlines) + Inter (body) + Space Mono (prices, labels, eyebrows), loaded from Google Fonts.
- **Colour**: warm stone background, deep forest green as the primary accent, muted gold and rust used sparingly for tags/sale pricing.
- **Placeholder images** are served from `picsum.photos` with fixed seeds, so the site always renders even before you have real product photography. Swap the `img` / `img2` URLs in `js/products.js` (and the hero/category images in the HTML) for your own photos when ready.

## Editing products

Open `js/products.js`. Each product is a plain object:

```js
{ id: "m01", cat: "men", type: "outerwear", name: "Harbor Wool Overcoat",
  price: 248, sale: null, colors: ["Charcoal","Camel"], sizes: ["S","M","L","XL"],
  tag: "NEW", img: "...", img2: "...", desc: "..." }
```

- `cat` must be `"men"`, `"women"`, or `"kids"` — it controls which listing page the product appears on.
- `sale` is either `null` or a number lower than `price`.
- `tag` is `"NEW"`, `"SALE"`, or `null`.
- Add as many products as you like; listing pages paginate automatically.

## Running locally

No build tools needed. From this folder:

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000`.

## Deploying to GitHub Pages

1. Create a new GitHub repository and push the contents of this folder to the `main` branch (root of the repo, or a `/docs` folder).
2. In the repo, go to **Settings → Pages**.
3. Under **Build and deployment**, set **Source** to "Deploy from a branch," pick `main` and `/ (root)` (or `/docs` if you used that).
4. Save — GitHub will publish the site at `https://<your-username>.github.io/<repo-name>/`.

No environment variables, servers, or databases required — it's fully static.

## Notes

- The cart uses `localStorage`, so it persists per-browser but isn't shared across devices — you'll want a real backend/checkout provider (Shopify, Stripe, etc.) before taking real orders.
- The newsletter and checkout buttons are intentionally non-functional placeholders — wire them up to your email provider and payment processor of choice.
