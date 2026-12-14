# Cap Bar shop-ready: how to turn online sales on

This branch is a **preview only**. It is not the live site.
Do not merge it to `staging` or `main` until Joshua and Marlon have approved a launch.

Preview URL: https://shop-ready.capbar.pages.dev

The live showcase stays on https://capbarexperience.com (`main`) and
https://staging.capbar.pages.dev (`staging`).

## What’s on this preview (30 Nov 2026)

- Current live showcase content from `main` (`f233e03`), including the
  **901 Collection** rename (no longer “901 Grizz”), jacket details,
  storefront, hours, logo and follow-us. Staging also has an unreleased
  floating assistant; that was left off this branch on purpose.
- The shop sells **pre-made collection designs** with real photos from the
  site, at proposed set prices. Custom caps are quote-on-request
  (`contact.html?topic=custom`).
- **In-store pickup** (free, 348 South Main Street, Memphis) and
  **shipping** (proposed $8 flat rate).
- A **lead-time** setting in `js/shop-config.js`: “3–5 business days”
  automatically becomes “7–10 business days” when `currentOpenOrders` is at
  or above `volumeThreshold` (default 10). Shown on the shop, product pages,
  cart and checkout. Edit those two numbers to bump the copy.
- Checkout payments stay **off**. You can add designs to the cart and
  preview pickup vs shipping totals. Nothing is charged.

## Connected to EWS POS

The shop can take its products, prices, stock and checkout from The Cap Bar's
point of sale (EWS POS) instead of `js/products.js`.

- **Turn it on/off:** `posSlug` in `js/shop-config.js` (default
  `the-cap-bar-0dabe5`, Marlon's shop). `""` = not connected: the static list and
  the old checkout switch below. `posBase` is the POS server
  (`https://ews-pos.pages.dev`).
- **Preview another shop:** add `?pos=<slug>` to any shop URL (and
  `?posbase=https://…` for another POS server; non-https is ignored). It sticks for
  that browser tab. `?pos=off` shows the static list; `?pos=` clears the override.
- **Products, stock and prices** are managed in POS **Owner Admin → Products**
  (name, price, category = collection, type, photo, description, options) and
  **Owner Admin → Inventory** (counts). Sold-out options show as “Sold out”,
  5 or fewer show “Only N left”, a product with nothing in stock shows “Sold out”.
- **POS settings needed** (Owner Admin settings):
  - `web_origins` must list every site origin buyers check out from, e.g.
    `https://capbarexperience.com, https://shop-pos.capbar.pages.dev`. Otherwise
    Stripe sends buyers to the POS order page instead of `thanks.html`.
  - `ship_cents`: the flat US shipping price; empty = pickup only (the site hides
    shipping). `tax_bps` drives the tax estimate shown before checkout.
  - Stripe Connect must be finished, or checkout says online payments aren’t on yet.
- **How it works:** `js/pos-catalog.js` loads the catalog (same-origin
  `/api/pos/...` proxy first, then the POS directly; 8 s timeout).
  `checkout.html` (`js/pos-checkout.js`) sends `{ id, variant, qty }` lines,
  pickup/ship and an optional email to the POS, which prices everything and
  redirects to Stripe’s hosted checkout. `thanks.html?order=<token>` shows the
  order status and empties the cart once paid. Totals on the site are estimates.
- **If the POS can’t be reached**, the site quietly falls back to the static
  `js/products.js` list with “Online ordering coming soon”, exactly as before.
  The old Stripe Elements function (`functions/api/public/checkout.js`) is never
  called while the POS catalog is connected.

## The launch switch (off by default)

Two things must both be on before a card can be charged. Either one alone is not enough.

1. **Front-end flag** in `js/shop-config.js`:

   ```js
   window.CAPBAR_SHOP = { checkoutEnabled: false, ... }
   ```

   Set `checkoutEnabled: true` to take payment on the checkout page
   (after pickup/shipping is chosen, and a shipping address if needed).

2. **Pages Function env vars** on the Cloudflare Pages project `capbar`,
   for the `shop-ready` preview only at first (and later, only after
   approval, for production):

   | Variable | What it does |
   | --- | --- |
   | `SHOP_CHECKOUT_ENABLED` | Must be the string `true` or the function answers “coming soon” and creates no PaymentIntent. |
   | `STRIPE_SECRET_KEY` | Stripe secret key. Test keys (`sk_test_` / `rk_test_`) are accepted. Live keys are **refused** unless `SHOP_STRIPE_LIVE=true`. |
   | `STRIPE_PUBLISHABLE_KEY` | Matching publishable key (`pk_test_…` or `pk_live_…`). |
   | `SHOP_STRIPE_LIVE` | Set to `true` only when going live with real charges. Leave unset for test mode. |
   | `STRIPE_CONNECTED_ACCOUNT` | Optional. If set, the function applies the EWS fee (50¢ + 1% per sale, capped at $5) and transfers the rest to that connected account. Leave unset if Marlon’s Stripe account is the platform account that receives the money directly. |

   Do not put keys in the repo or in chat.

The function prices every line from `functions/_catalog.js` (built from
`js/products.js`) and adds shipping from `functions/_fulfillment.js`.
The browser cannot set the price or the shipping rate.

If you change `shippingCents` in `js/shop-config.js`, update
`functions/_fulfillment.js` to the same number and redeploy.

### After you change products or prices

```bash
node tools/build_catalog.mjs
```

Commit the updated `functions/_catalog.js` with the product change.

### Lead time

In `js/shop-config.js`:

```js
leadTime: {
  volumeThreshold: 10,
  currentOpenOrders: 0, // raise this when the online queue is busy
  standard: { shipping: "Ships in 3–5 business days", pickup: "Ready for pickup in 3–5 business days" },
  busy:     { shipping: "Ships in 7–10 business days", pickup: "Ready for pickup in 7–10 business days" }
}
```

When `currentOpenOrders >= volumeThreshold`, every shop, product, cart and
checkout page shows the busy copy. This is a manual, editable setting
until real order volume can be wired up.

## Catalog (proposed prices — Marlon must confirm)

Finished collection caps **$30**, beanies **$20**. These are consistent
proposed prices based on the earlier shop catalog ($25–$30 caps, $17 beanies)
with a single finished-design price. 40 designs are for sale, each with a
real photo from the site. Group shots and side/back-only duplicates are
not listed as their own products (for example most Trinity photos are
group shots, so only “I Will Trust” is a SKU today).

**Coming soon (not for sale yet):** The Official Cap Bar Cap (black/gold and
caramel trucker) and the 901 Collection truckers. The 901 varsity jacket
stays on the homepage as merch coming mid-December and is not in the shop
until Marlon sets a price.

**Custom caps** are not add-to-cart items. The shop and product pages link
to the contact form as a quote request.

## Checklist before going live on capbarexperience.com

Nothing below should be done without Joshua’s approval, and a live merge still
goes staging-first, then main, with a separate yes for the merge.

### What Marlon must provide

- [ ] Final **prices** for each design (or a yes on $30 caps / $20 beanies).
- [ ] Which designs are actually for sale, including whether to add ones
      that today only have group photos, The Official Cap Bar Cap, the
      901 Collection truckers, and the varsity jacket.
- [ ] **Shipping** rates (the preview uses a proposed $8 flat US rate) and
      whether he wants more than one shipping option.
- [ ] **Tax** (Stripe Tax, a manual rate, or collected in-store only).
      Tax is not charged in this preview.
- [ ] His **Stripe account** (his own account, or a Stripe Connect
      destination in `STRIPE_CONNECTED_ACCOUNT`).
- [ ] Confirmation of pickup at 348 South Main Street and the lead-time
      wording / busy threshold.

### Flip-on steps (after the above)

- [ ] Catalog updated and `node tools/build_catalog.mjs` re-run.
- [ ] `functions/_fulfillment.js` matches the agreed shipping rate.
- [ ] Test-mode end-to-end on this preview: set `checkoutEnabled: true`
      and `SHOP_CHECKOUT_ENABLED=true` with **test keys only**. Place one
      pickup order and one shipping order. No live charges.
- [ ] Set `SHOP_STRIPE_LIVE=true` only when switching to live keys,
      after the test pass.
- [ ] Restore `robots.txt` and remove the preview `X-Robots-Tag: noindex`
      from `_headers` so the public site can be indexed. Add `/shop` and
      `/product` to the sitemap.
- [ ] Take `shop-ready` out of `.github/workflows/deploy.yml`’s production
      copy. The live workflow on `main` / `staging` must stay
      `[staging, main]` until a launch merge is approved.
- [ ] Remove the “Preview · this is not the live site” ribbon (`js/site.js`)
      and the “proposed prices / $8 shipping” note on the shop page.
- [ ] Deploy to **staging** first (https://staging.capbar.pages.dev), get
      Marlon’s approval (relayed through Joshua), then merge to `main` only
      with a fresh yes.

## What flipping the switch does *not* do by itself

- It does not create a Stripe account, products, or Payment Links.
- It does not charge anyone while `SHOP_CHECKOUT_ENABLED` is unset/false,
  or while only test keys are configured.
- It does not change capbarexperience.com. Only a merge to `main` would.
