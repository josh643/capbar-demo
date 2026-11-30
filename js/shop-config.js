/* The Cap Bar online-shop launch switch and fulfillment settings.
   Leave checkoutEnabled false until Marlon is ready to sell caps online.
   Turning this on does NOT take payments by itself — see SHOP-LAUNCH.md.

   leadTime.currentOpenOrders is the editable stand-in for current online
   order volume. When it is at or above volumeThreshold, copy switches from
   the standard (3–5 business days) tier to the busy (7–10) tier. */
window.CAPBAR_SHOP = window.CAPBAR_SHOP || {
  checkoutEnabled: false,

  /* Proposed flat shipping rate in cents. Pickup is always free.
     Marlon must confirm the shipping rate before launch. */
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
  function checkoutEnabled() { return !!cfg.checkoutEnabled; }
  function shippingCents() { return Math.max(0, Math.round(Number(cfg.shippingCents) || 0)); }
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
  return { checkoutEnabled: checkoutEnabled, shippingCents: shippingCents, isBusy: isBusy, leadTime: leadTime, money: money, config: cfg };
})();

(function () {
  if (typeof document === "undefined") return;
  var on = !!(window.CAPBAR_SHOP && window.CAPBAR_SHOP.checkoutEnabled);
  document.documentElement.classList.toggle("checkout-on", on);
  document.documentElement.classList.toggle("checkout-off", !on);
})();
