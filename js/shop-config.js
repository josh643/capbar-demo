/* The Cap Bar online-shop launch switch and fulfillment settings.

   EWS POS: when posSlug is set, the shop's products, prices, stock, shipping rate and checkout
   come from the store's point of sale (js/pos-catalog.js, js/pos-checkout.js; see SHOP-LAUNCH.md).
   posSlug "" = not connected: the static js/products.js list and the checkoutEnabled switch below.
   If the POS catalog can't be loaded, the site falls back to the static list automatically.
   Preview another POS shop with ?pos=<slug> (and ?posbase=https://… for another POS server);
   ?pos=off shows the static list. Both stick for the browser tab (sessionStorage).

   checkoutEnabled is the old, non-POS switch (Stripe Elements via functions/api/public/checkout.js).
   Leave it false; it is not used while the POS catalog is connected.

   leadTime.currentOpenOrders is the editable stand-in for current online
   order volume. When it is at or above volumeThreshold, copy switches from
   the standard (3–5 business days) tier to the busy (7–10) tier. */
window.CAPBAR_SHOP = window.CAPBAR_SHOP || {
  checkoutEnabled: false,

  /* EWS POS connection (Marlon's live shop). */
  posBase: "https://ews-pos.pages.dev",
  posSlug: "the-cap-bar-0dabe5",
  /* Online checkout through the POS takes REAL card payments on Marlon's Stripe account.
     Keep false until (1) the POS inventory/shipping update is deployed and (2) Marlon OKs
     selling online. While false, products, prices and stock still come live from the POS,
     and the cart says online ordering opens soon. */
  posCheckout: false,

  /* Flat shipping rate in cents when the POS doesn't send one (and for the static preview).
     With the POS connected, the POS setting ship_cents wins (null there = pickup only).
     Pickup is always free. */
  shippingCents: 800,

  leadTime: {
    volumeThreshold: 10,
    currentOpenOrders: 0,
    standard: {
      days: "3–5 business days",
      shipping: "Ships in 3–5 business days",
      pickup: "Ready for pickup in 3–5 business days"
    },
    busy: {
      days: "7–10 business days",
      shipping: "Ships in 7–10 business days",
      pickup: "Ready for pickup in 7–10 business days"
    }
  }
};

window.capbarShop = (function () {
  "use strict";
  var cfg = window.CAPBAR_SHOP;
  var DEFAULT_POS_BASE = "https://ews-pos.pages.dev";
  var SLUG_RE = /^[A-Za-z0-9_-]{1,80}$/;
  var SS_SLUG = "capbar_pos_slug";
  var SS_BASE = "capbar_pos_base";

  function httpsOrigin(v) {
    try {
      var u = new URL(String(v || "").trim());
      return u.protocol === "https:" ? u.origin : "";
    } catch (e) { return ""; }
  }

  /* POS connection: config defaults, overridden by ?pos= / ?posbase= (kept for this tab). */
  var posCfg = (function () {
    var defBase = httpsOrigin(cfg.posBase) || DEFAULT_POS_BASE;
    var slug = String(cfg.posSlug || "").trim();
    if (!SLUG_RE.test(slug)) slug = "";
    var ss = null;
    try { ss = window.sessionStorage; } catch (e) { ss = null; }
    function get(k) { try { return ss ? ss.getItem(k) : null; } catch (e) { return null; } }
    function put(k, v) { try { if (!ss) return; if (v == null) ss.removeItem(k); else ss.setItem(k, v); } catch (e) {} }
    var oSlug = get(SS_SLUG), oBase = get(SS_BASE);
    var q = null;
    try { q = new URLSearchParams(window.location.search); } catch (e) { q = null; }
    if (q && q.has("pos")) {
      var s = (q.get("pos") || "").trim();
      if (!s) oSlug = null;
      else if (/^(off|none)$/i.test(s)) oSlug = "off";
      else if (SLUG_RE.test(s)) oSlug = s;
      put(SS_SLUG, oSlug);
    }
    if (q && q.has("posbase")) {
      var b = (q.get("posbase") || "").trim();
      if (!b) { oBase = null; put(SS_BASE, null); }
      else if (httpsOrigin(b)) { oBase = httpsOrigin(b); put(SS_BASE, oBase); }
      // not https: ignored
    }
    if (oSlug === "off") slug = "";
    else if (oSlug && SLUG_RE.test(oSlug)) slug = oSlug;
    var base = (oBase && httpsOrigin(oBase)) || defBase;
    // The same-origin proxy (/api/pos/...) only talks to the default POS.
    return { slug: slug, base: base, proxy: base === defBase };
  })();

  function pos() { return window.capbarPos || null; }
  function posConfig() { return { slug: posCfg.slug, base: posCfg.base, proxy: posCfg.proxy }; }
  function posConfigured() { return !!posCfg.slug; }
  function posLive() { var p = pos(); return !!(p && p.live && p.shop); }
  function posShop() { return posLive() ? pos().shop : null; }

  function checkoutEnabled() { return posLive() ? cfg.posCheckout === true : !!cfg.checkoutEnabled; }
  function shippingCents() {
    var s = posShop();
    if (s) return typeof s.shipCents === "number" ? s.shipCents : 0;
    return Math.max(0, Math.round(Number(cfg.shippingCents) || 0));
  }
  function shipOffered() { var s = posShop(); return s ? typeof s.shipCents === "number" : true; }
  function pickupOffered() { var s = posShop(); return s ? s.pickup !== false : true; }
  function taxBps() { var s = posShop(); return s ? s.taxBps : 0; }
  function isBusy() {
    var lt = cfg.leadTime || {};
    return (Number(lt.currentOpenOrders) || 0) >= (Number(lt.volumeThreshold) || 0);
  }
  function leadTime(kind) {
    var lt = cfg.leadTime || {};
    var tier = isBusy() ? (lt.busy || {}) : (lt.standard || {});
    if (kind === "pickup") return tier.pickup || ("Ready for pickup in " + (tier.days || "3–5 business days"));
    return tier.shipping || ("Ships in " + (tier.days || "3–5 business days"));
  }
  function money(cents) {
    return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format((cents || 0) / 100);
  }

  /* Page bits that depend on whether checkout is on (run at load, and again when the POS answers). */
  function applyCheckoutState() {
    if (typeof document === "undefined") return;
    var on = checkoutEnabled();
    var live = posLive();
    var de = document.documentElement;
    de.classList.toggle("checkout-on", on);
    de.classList.toggle("checkout-off", !on);
    de.classList.toggle("pos-live", live);
    document.querySelectorAll("[data-checkout-soon]").forEach(function (n) { n.hidden = on; });
    document.querySelectorAll("[data-checkout-secure]").forEach(function (n) { n.hidden = !on; });
    document.querySelectorAll("[data-static-only]").forEach(function (n) { n.hidden = live; });
    var rib = document.querySelector(".preview-ribbon");
    if (rib && on) rib.textContent = "Preview · this is not the live site";
  }

  return {
    checkoutEnabled: checkoutEnabled, shippingCents: shippingCents, shipOffered: shipOffered,
    pickupOffered: pickupOffered, taxBps: taxBps, isBusy: isBusy, leadTime: leadTime, money: money,
    posConfig: posConfig, posConfigured: posConfigured, posLive: posLive, posShop: posShop,
    applyCheckoutState: applyCheckoutState, config: cfg
  };
})();

(function () {
  if (typeof document === "undefined") return;
  var on = !!(window.CAPBAR_SHOP && window.CAPBAR_SHOP.checkoutEnabled);
  document.documentElement.classList.toggle("checkout-on", on);
  document.documentElement.classList.toggle("checkout-off", !on);
})();
