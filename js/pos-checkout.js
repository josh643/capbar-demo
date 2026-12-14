/* Checkout through EWS POS (checkout.html, used only when js/pos-catalog.js loaded the POS catalog).
   The buyer checks the cart, picks pickup or shipping (and an optional email), then we create the
   order in the POS and send the browser to Stripe's hosted checkout page. The POS prices every line,
   adds shipping and tax and checks stock again; totals shown here are estimates.
   Never calls the old /api/public/checkout function. */
window.capbarPosCheckout = function () {
  "use strict";
  var shop = window.capbarShop;
  var pos = window.capbarPos;
  var cart = window.CapBarCart;
  var FULFILL_KEY = "capbar_fulfillment";
  var MAX_LINES = 30;
  function $(id) { return document.getElementById(id); }
  function el(tag, attrs, kids) {
    var n = document.createElement(tag);
    Object.keys(attrs || {}).forEach(function (k) {
      if (k === "class") n.className = attrs[k];
      else if (k === "text") n.textContent = attrs[k];
      else if (attrs[k] === true) n.setAttribute(k, "");
      else if (attrs[k] != null && attrs[k] !== false) n.setAttribute(k, attrs[k]);
    });
    (kids || []).forEach(function (c) { if (c) n.appendChild(typeof c === "string" ? document.createTextNode(c) : c); });
    return n;
  }
  function cents(dollars) { return Math.round((Number(dollars) || 0) * 100); }
  function money(c) { return shop.money(c); }

  // shop-config.js posCheckout: false keeps this a preview. The POS creates REAL Stripe payments,
  // so while it is off nothing here may call the checkout endpoint.
  var payOn = !!(shop.checkoutEnabled && shop.checkoutEnabled());
  var banner = $("co-banner");
  banner.className = "co-soon";
  banner.textContent = payOn ? "Secure checkout · powered by Stripe"
    : "Preview · online ordering opens soon · nothing will be charged";
  $("order").hidden = true;

  var box = $("pos-co");
  var emptyEl = $("empty");
  var listEl = $("pos-lines");
  var msg = $("pos-msg");
  var hint = $("pos-hint");
  var btn = $("pos-pay");
  var form = $("pos-form");
  var emailEl = $("pos-email");
  var busy = false;
  var focusAfter = null;

  var canShip = shop.shipOffered();
  var canPickup = shop.pickupOffered();
  var how = "pickup";
  try { if (localStorage.getItem(FULFILL_KEY) === "shipping") how = "ship"; } catch (e) {}
  if (how === "ship" && !canShip) how = "pickup";
  if (how === "pickup" && !canPickup && canShip) how = "ship";

  $("pos-ship-opt").hidden = !canShip;
  $("pos-pickup-opt").hidden = !canPickup;
  $("pos-ship-rate").textContent = money(shop.shippingCents());
  form.querySelectorAll('input[name="pos-fulfill"]').forEach(function (r) {
    r.checked = r.value === how;
    r.addEventListener("change", function () {
      if (!r.checked) return;
      how = r.value === "ship" ? "ship" : "pickup";
      try { localStorage.setItem(FULFILL_KEY, how === "ship" ? "shipping" : "pickup"); } catch (e) {}
      render();
    });
  });

  function say(t) { msg.textContent = t; msg.hidden = !t; }
  function lines() { return cart.lines(); }
  function blocked(ls) { return ls.some(function (l) { return !!l.problem || !l.pos; }); }

  function lineNode(l) {
    var showOpt = l.color && l.color !== "As shown";
    var label = l.name + (showOpt ? ", " + l.color : "");
    var key = l.variantId;
    var minus = el("button", { class: "qty-btn", type: "button", "aria-label": "Decrease quantity of " + label, text: "−" });
    var plus = el("button", { class: "qty-btn", type: "button", "aria-label": "Increase quantity of " + label, text: "+" });
    var max = Math.max(1, Math.min(10, l.stock == null ? 10 : l.stock));
    minus.disabled = busy || l.qty <= 1;
    plus.disabled = busy || l.qty >= max;
    minus.addEventListener("click", function () { focusAfter = { key: key, sel: ".qty-btn:first-of-type" }; cart.setQty(key, l.qty - 1); });
    plus.addEventListener("click", function () { focusAfter = { key: key, sel: ".qty-btn:last-of-type" }; cart.setQty(key, l.qty + 1); });
    var rm = el("button", { class: "cl-remove", type: "button", "aria-label": "Remove " + label, text: "Remove" });
    rm.disabled = busy;
    rm.addEventListener("click", function () { focusAfter = { key: null, sel: ".cl-remove" }; cart.remove(key); });
    var img = el("img", { src: l.image || l.base || "images/cap-mark.png", alt: "", width: "84", height: "84", loading: "lazy" });
    var problem = l.problem || (!l.pos ? "No longer available." : "");
    return el("li", { class: "cart-line" + (problem ? " has-problem" : ""), "data-key": key }, [
      el("div", { class: "cl-img" }, [img]),
      el("div", { class: "cl-info" }, [
        el("p", { class: "cl-name", text: l.name }),
        showOpt ? el("p", { class: "cl-color", text: l.color }) : null,
        el("p", { class: "cl-each", text: money(cents(l.price)) + " each" }),
        problem ? el("p", { class: "cl-problem", text: problem + (/^Only/.test(problem) ? " Lower the quantity to continue." : " Remove it to continue.") }) : null,
        el("div", { class: "cl-row" }, [
          el("div", { class: "qty", role: "group", "aria-label": "Quantity of " + label }, [minus, el("span", { class: "qty-val", text: String(l.qty) }), plus]),
          rm
        ])
      ]),
      el("p", { class: "cl-total", text: money(cents(l.price) * l.qty) })
    ]);
  }

  function totals(ls) {
    var sub = 0;
    ls.forEach(function (l) { sub += cents(l.price) * l.qty; });
    var ship = how === "ship" ? shop.shippingCents() : 0;
    var bps = shop.taxBps();
    var tax = bps > 0 ? Math.round(sub * bps / 10000) : 0;
    return { sub: sub, ship: ship, tax: tax, bps: bps, total: sub + ship + tax };
  }

  function render() {
    var ls = lines();
    emptyEl.hidden = ls.length > 0;
    box.hidden = ls.length === 0;
    if (!ls.length) { say(""); return; }
    listEl.textContent = "";
    ls.forEach(function (l) { listEl.appendChild(lineNode(l)); });
    var t = totals(ls);
    $("pos-subtotal").textContent = money(t.sub);
    $("pos-ship-row").hidden = how !== "ship";
    $("pos-ship-amt").textContent = money(t.ship);
    $("pos-tax-row").hidden = !t.tax;
    $("pos-tax-label").textContent = "Est. tax (" + (t.bps / 100).toFixed(2).replace(/\.?0+$/, "") + "%)";
    $("pos-tax-amt").textContent = money(t.tax);
    $("pos-total").textContent = money(t.total);
    $("pos-lead").textContent = how === "ship"
      ? shop.leadTime("shipping") + ". Enter your US shipping address on the secure checkout page."
      : shop.leadTime("pickup") + " at 348 South Main Street, Memphis, TN 38103.";
    var stop = blocked(ls);
    var noWay = !canShip && !canPickup;
    hint.hidden = payOn && !(stop || noWay || ls.length > MAX_LINES);
    hint.textContent = !payOn ? "Preview only: online ordering opens soon. Until then, visit us at 348 South Main Street, Memphis."
      : noWay ? "Online orders aren't available right now. Please visit us in the shop."
      : ls.length > MAX_LINES ? "Checkout takes up to " + MAX_LINES + " different items at a time."
      : "Some items need your attention (see above) before you can check out.";
    btn.disabled = !payOn || busy || stop || noWay || ls.length > MAX_LINES;
    if (!busy) btn.textContent = payOn ? "Continue to secure checkout · " + money(t.total) : "Online ordering opens soon";
    if (focusAfter) {
      var f = focusAfter;
      focusAfter = null;
      var li = f.key ? listEl.querySelector('[data-key="' + (window.CSS && CSS.escape ? CSS.escape(f.key) : f.key) + '"]') : null;
      var target = li ? li.querySelector(f.sel) : listEl.querySelector(f.sel);
      if (target && !target.disabled) target.focus();
      else if (li) { var o = li.querySelector("button:not([disabled])"); if (o) o.focus(); }
      else if (!target) btn.focus();
    }
  }

  function setBusy(on, label) {
    busy = on;
    if (on && label) btn.textContent = label;
    render();
    btn.disabled = on || btn.disabled;
  }

  var FAIL_NET = "We couldn't reach the secure checkout. Check your connection and try again.";
  function handle(res) {
    var b = res.body || {};
    var err = typeof b.error === "string" && b.error.length <= 240 ? b.error : "";
    if (res.ok && typeof b.checkout_url === "string" && /^https:\/\//i.test(b.checkout_url)) {
      try {
        sessionStorage.setItem("capbar_pos_order", JSON.stringify({
          token: b.token || "", order_number: b.order_number || "", status_url: b.status_url || "", at: Date.now()
        }));
      } catch (e) {}
      btn.textContent = "Opening secure checkout…";
      window.location.href = b.checkout_url; // stay busy: no second order while the page changes
      return;
    }
    setBusy(false);
    if (res.status === 409 && Array.isArray(b.out_of_stock)) {
      b.out_of_stock.forEach(function (o) {
        if (o && o.id != null) cart.markStock(String(o.id), o.variant == null ? null : String(o.variant), Number(o.left));
      });
      say(err || "Some items just sold out. Update your cart, then try again.");
      return;
    }
    if (res.status === 409 && /stripe\s*connect/i.test(err)) {
      say("Online payments aren't switched on for The Cap Bar yet. Please try again soon, or visit us at 348 South Main Street, Memphis.");
      return;
    }
    if (res.status === 429) { say("Too many checkout tries in a row. Please wait a minute, then try again."); return; }
    if (res.status >= 500 || !res.json) { say("The secure checkout is having trouble right now. Please try again in a minute."); return; }
    say(err || "Checkout could not be started. Please check your cart and try again.");
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    if (busy || !payOn) return;
    var ls = lines();
    if (!ls.length || blocked(ls)) { render(); return; }
    var email = emailEl.value.trim();
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      say("Please check your email address, or leave it blank.");
      emailEl.focus();
      return;
    }
    say("");
    setBusy(true, "Checking stock…");
    // Refresh the POS catalog once before paying (unless it just loaded), then re-check the cart.
    var fresh = Date.now() - (pos.loadedAt || 0) > 30000 ? pos.reload() : Promise.resolve();
    fresh.then(function () { return cart.refresh(); }).then(function (now) {
      if (!now.length) { setBusy(false); return null; }
      if (blocked(now)) {
        setBusy(false);
        say("Some items changed since you added them. Check the notes on your cart, then try again.");
        return null;
      }
      setBusy(true, "Starting secure checkout…");
      var body = {
        items: now.map(function (l) {
          var it = { id: l.productId, qty: l.qty };
          if (l.variant != null) it.variant = l.variant;
          return it;
        }),
        fulfillment: how,
        return_url: window.location.origin + "/thanks.html"
      };
      if (email) body.email = email;
      return pos.request("POST", "order/" + encodeURIComponent(pos.config().slug) + "/checkout", body, { timeout: 20000 }).then(handle);
    }).catch(function () {
      setBusy(false);
      say(FAIL_NET);
    });
  });

  // Back button from Stripe can restore this page from the cache with the button still busy.
  window.addEventListener("pageshow", function (e) {
    if (!e.persisted) return;
    busy = false;
    cart.refresh().then(render, render);
  });

  cart.onChange(function () { render(); });
  render();
  cart.refresh().then(render, render); // flag lines against the POS catalog this page just loaded
};
