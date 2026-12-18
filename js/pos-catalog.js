/* EWS POS catalog for The Cap Bar shop.

   When a POS shop is set (posSlug in js/shop-config.js, or ?pos=<slug>), this loads the shop's
   products, prices, stock and shop info from the store's point of sale and maps them to the
   window.CAPBAR_PRODUCTS shape that shop-ui.js and cart.js already use.

   Requests go to the same-origin proxy first (/api/pos/..., a Pages Function), and straight to
   the POS ({posBase}/api/public/...) only if the proxy isn't there (network error, or an answer
   that isn't JSON: 404/405 from a static server, 200 index.html from Pages' SPA fallback).
   With ?posbase= they always go straight to the POS.

   If the catalog can't be loaded (not connected, timeout, error, empty), the static
   js/products.js list stays, and checkout works exactly as before.

   <script src="js/pos-catalog.js">           loads at once and sets window.CAPBAR_READY (a Promise).
   <script src="js/pos-catalog.js" data-lazy> only loads when something asks (cart drawer, thanks page). */
(function (root) {
  "use strict";

  var CATALOG_TIMEOUT = 8000;
  var FALLBACK_IMG = "images/cap-mark.png";

  // ------------------------------------------------------------------ mapping (pure, testable in Node)
  function slugify(s) {
    return String(s == null ? "" : s).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 60);
  }
  // POS images are https://... or relative /api/img/... (served by the POS): make them absolute.
  function absUrl(u, base) {
    if (typeof u !== "string") return "";
    u = u.trim();
    if (!u) return "";
    if (/^https:\/\//i.test(u)) return u;
    if (u.charAt(0) === "/" && u.charAt(1) !== "/" && base) return base + u;
    return "";
  }
  function cents(n) { n = Number(n); return isFinite(n) ? Math.round(n) : NaN; }
  function leftOf(x) { return typeof x === "number" && isFinite(x) && x >= 0 ? Math.floor(x) : null; }
  function text(x) { return typeof x === "string" ? x.trim() : ""; }

  function mapProduct(p, base) {
    if (!p || typeof p !== "object") return null;
    var id = p.id == null ? "" : String(p.id);
    var name = text(p.name);
    var priceCents = cents(p.price_cents);
    if (!id || !name || !(priceCents >= 0)) return null;
    var img = absUrl(p.image_url, base) || FALLBACK_IMG;
    var category = text(p.category) || "Shop";
    var used = {};
    function uniqueId(s, i) {
      var v = s || ("option-" + (i + 1));
      var out = v, n = 2;
      while (used[out]) out = v + "-" + (n++);
      used[out] = true;
      return out;
    }
    var variants = Array.isArray(p.variants) ? p.variants.filter(function (v) { return v && typeof v.name === "string" && v.name.trim(); }) : [];
    var colors;
    if (variants.length) {
      colors = variants.map(function (v, i) {
        var vImg = absUrl(v.image, base) || img;
        var delta = cents(v.delta);
        if (!isFinite(delta)) delta = 0;
        var left = leftOf(v.left);
        return {
          id: uniqueId(slugify(v.name), i),
          name: v.name.trim(),
          variant: v.name, // exact POS option name, sent back at checkout
          image: vImg,
          imageFull: vImg,
          alt: name + ", " + v.name.trim(),
          soldOut: v.in_stock === false,
          left: left,
          stock: left,
          price: Math.max(0, priceCents + delta) / 100
        };
      });
    } else {
      var pLeft = leftOf(p.left);
      colors = [{
        id: "default",
        name: "As shown",
        variant: null,
        image: img,
        imageFull: img,
        alt: name,
        soldOut: p.in_stock === false,
        left: pLeft,
        stock: pLeft,
        price: priceCents / 100
      }];
    }
    var allSold = colors.every(function (c) { return c.soldOut; });
    return {
      id: id,
      name: name,
      price: priceCents / 100,
      collection: category,
      collectionId: slugify(category) || "shop",
      // POS register types like "Other" mean nothing to a shopper: show only real styles (Beanie, Snapback...).
      style: /^(other|others|misc|miscellaneous|none|n\/a|-)?$/i.test(text(p.product_type).trim()) ? "" : text(p.product_type),
      description: text(p.description),
      image: img,
      imageFull: img,
      comingSoon: false,
      soldOut: p.in_stock === false || allSold,
      left: leftOf(p.left),
      trackStock: !!p.track_stock,
      pos: true,
      colors: colors
    };
  }

  function mapShop(s, shipFallbackCents) {
    s = s && typeof s === "object" ? s : {};
    var tax = cents(s.tax_bps);
    var ship;
    if (!("ship_cents" in s)) {
      // Older POS without the field: use the site's own flat rate.
      var fb = cents(shipFallbackCents);
      ship = fb >= 0 ? fb : null;
    } else {
      var sc = cents(s.ship_cents);
      ship = s.ship_cents === null || s.ship_cents === "" || !(sc >= 0) ? null : sc; // null = pickup only
    }
    return {
      name: text(s.name) || "The Cap Bar",
      currency: (text(s.currency) || "usd").toLowerCase(),
      taxBps: tax >= 0 && tax <= 5000 ? tax : 0,
      shipCents: ship,
      pickup: s.pickup !== false
    };
  }

  // data: the JSON of GET /api/public/order/<slug>. opts: { base: POS origin, shipFallbackCents }.
  function mapCatalog(data, opts) {
    opts = opts || {};
    if (!data || typeof data !== "object" || !Array.isArray(data.products)) return null;
    var base = String(opts.base || "").replace(/\/+$/, "");
    var seen = {};
    var products = [];
    data.products.forEach(function (p) {
      var m = mapProduct(p, base);
      if (m && !seen[m.id]) { seen[m.id] = true; products.push(m); }
    });
    return { shop: mapShop(data.shop, opts.shipFallbackCents), products: products };
  }

  var mapping = { mapCatalog: mapCatalog, mapProduct: mapProduct, mapShop: mapShop, slugify: slugify, absUrl: absUrl };
  if (typeof module === "object" && module && module.exports) module.exports = mapping;
  if (typeof document === "undefined" || !root || !root.capbarShop) return;

  // ------------------------------------------------------------------ network
  var shopApi = root.capbarShop;
  var conf = shopApi.posConfig();
  var route = conf.proxy ? "proxy" : "direct";

  // One request with a deadline. Resolves { ok, status, body (parsed JSON or null), json }.
  function attempt(url, method, body, sameOrigin, deadline) {
    return new Promise(function (resolve, reject) {
      var ctl = typeof AbortController === "function" ? new AbortController() : null;
      var finished = false;
      var timer = setTimeout(function () {
        if (finished) return;
        finished = true;
        if (ctl) { try { ctl.abort(); } catch (e) {} }
        var err = new Error("timeout");
        err.timeout = true;
        reject(err);
      }, Math.max(1, deadline - Date.now()));
      var init = { method: method, mode: sameOrigin ? "same-origin" : "cors", credentials: sameOrigin ? "same-origin" : "omit", cache: "no-store" };
      if (body != null) { init.headers = { "Content-Type": "application/json" }; init.body = JSON.stringify(body); }
      if (ctl) init.signal = ctl.signal;
      fetch(url, init).then(function (r) {
        return r.text().then(function (t) {
          var j = null;
          try { j = t ? JSON.parse(t) : null; } catch (e) { j = null; }
          if (finished) return;
          finished = true;
          clearTimeout(timer);
          resolve({ ok: r.ok, status: r.status, body: j && typeof j === "object" ? j : null, json: !!(j && typeof j === "object") });
        });
      }).catch(function (e) {
        if (finished) return;
        finished = true;
        clearTimeout(timer);
        reject(e);
      });
    });
  }

  // path: "order/<slug>", "order/<slug>/checkout", "order-status/<token>" (already URL-encoded).
  function request(method, path, body, opts) {
    var deadline = Date.now() + ((opts && opts.timeout) || CATALOG_TIMEOUT);
    function direct() { return attempt(conf.base + "/api/public/" + path, method, body, false, deadline); }
    if (route !== "proxy") return direct();
    // Checkout, cancel and status polling go straight to the POS first, so the POS rate-limits each
    // buyer on their own address. A POS without cross-site access refuses the preflight before anything
    // is sent (TypeError), and then the same-origin proxy is used.
    if (conf.proxy && (method !== "GET" || path.indexOf("order-status/") === 0)) {
      return direct().catch(function (err) {
        if (err && err.timeout) throw err;
        return attempt("/api/pos/" + path, method, body, true, deadline);
      });
    }
    return attempt("/api/pos/" + path, method, body, true, deadline).then(function (res) {
      // No proxy here: a static host without Functions answers 404/405/501, and Cloudflare Pages
      // without a 404.html answers 200 with index.html. Not JSON either way: try the POS itself.
      if (!res.json && (res.status === 404 || res.status === 405 || res.status === 501 || (res.status >= 200 && res.status < 300))) {
        route = "direct";
        return direct();
      }
      return res;
    }, function (err) {
      if (err && err.timeout) throw err;
      return direct();
    });
  }

  // ------------------------------------------------------------------ catalog
  var api = {
    live: false,
    shop: null,
    loadedAt: 0,
    error: null,
    configured: function () { return !!conf.slug; },
    config: function () { return { slug: conf.slug, base: conf.base, proxy: conf.proxy }; },
    request: request,
    ready: ready,
    reload: function () { return load(true); },
    mapCatalog: mapCatalog,
    slugify: slugify,
    absUrl: absUrl
  };
  root.capbarPos = api;
  root.CAPBAR_PRODUCTS_STATIC = root.CAPBAR_PRODUCTS || [];

  var pending = null;
  function result() { return { live: api.live, shop: api.shop, products: root.CAPBAR_PRODUCTS || [] }; }

  function load(fresh) {
    if (!conf.slug) return Promise.resolve(result());
    if (pending && !fresh) return pending;
    var showLoading = !api.live && !fresh && !lazy;
    if (showLoading) document.documentElement.classList.add("pos-loading");
    pending = request("GET", "order/" + encodeURIComponent(conf.slug), null, { timeout: CATALOG_TIMEOUT })
      .then(function (res) {
        if (!res.ok || !res.json) throw new Error("POS catalog answered " + res.status);
        var m = mapCatalog(res.body, { base: conf.base, shipFallbackCents: shopApi.config.shippingCents });
        if (!m || !m.products.length) throw new Error("POS catalog is empty");
        root.CAPBAR_PRODUCTS = m.products;
        api.shop = m.shop;
        api.live = true;
        api.loadedAt = Date.now();
        api.error = null;
      })
      .catch(function (err) {
        // Keep what we have: the last POS catalog if there was one, else the static list.
        api.error = (err && err.message) || "POS catalog unavailable";
        if (root.console && console.warn) console.warn("Cap Bar shop: " + api.error + (api.live ? " (keeping the last POS catalog)" : " (showing the static list)"));
      })
      .then(function () {
        document.documentElement.classList.remove("pos-loading");
        shopApi.applyCheckoutState();
        return result();
      });
    return pending;
  }
  function ready() { return pending || load(false); }

  var me = document.currentScript;
  var lazy = !!(me && me.hasAttribute("data-lazy"));
  if (!lazy) root.CAPBAR_READY = load(false);
})(typeof window !== "undefined" ? window : this);
