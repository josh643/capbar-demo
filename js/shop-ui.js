/* Shop grid and product pages for pre-made collection designs.
   Products come from window.CAPBAR_PRODUCTS: the static js/products.js list, or the EWS POS
   catalog when js/pos-catalog.js loaded it (it sets window.CAPBAR_READY; we render after it). */
(function () {
  "use strict";
  var PRODUCTS = [];
  var shop = window.capbarShop || {};
  var whole = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });
  var exact = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", minimumFractionDigits: 2, maximumFractionDigits: 2 });
  // $30 stays "$30"; POS prices with cents show them ("$12.50").
  var money = { format: function (n) { n = Number(n) || 0; return Math.round(n * 100) % 100 === 0 ? whole.format(n) : exact.format(n); } };

  function checkoutOn() { return shop.checkoutEnabled ? shop.checkoutEnabled() : !!(window.CAPBAR_SHOP && window.CAPBAR_SHOP.checkoutEnabled); }
  function qs(sel, root) { return (root || document).querySelector(sel); }
  function param(name) {
    try { return new URLSearchParams(location.search).get(name); } catch (e) { return null; }
  }
  function el(tag, attrs, kids) {
    var n = document.createElement(tag);
    Object.keys(attrs || {}).forEach(function (k) {
      if (k === "class") n.className = attrs[k];
      else if (k === "text") n.textContent = attrs[k];
      else if (k === "html") n.innerHTML = attrs[k];
      else if (k.slice(0, 2) === "on") n.addEventListener(k.slice(2), attrs[k]);
      else if (attrs[k] === true) n.setAttribute(k, "");
      else if (attrs[k] != null && attrs[k] !== false) n.setAttribute(k, attrs[k]);
    });
    (kids || []).forEach(function (c) { if (c) n.appendChild(typeof c === "string" ? document.createTextNode(c) : c); });
    return n;
  }
  function findProduct(id) {
    for (var i = 0; i < PRODUCTS.length; i++) if (PRODUCTS[i].id === id) return PRODUCTS[i];
    return null;
  }
  function picture(srcSm, srcFull, alt, wide) {
    var img = el("img", { src: wide ? srcFull : srcSm, alt: alt || "", width: wide ? "900" : "720", height: wide ? "900" : "720", loading: wide ? "eager" : "lazy", decoding: "async" });
    return el("picture", null, [el("source", { type: "image/webp", srcset: wide ? srcFull : srcSm }), img]);
  }
  function isSoldOut(p) {
    if (p.soldOut) return true;
    return !!(p.colors && p.colors.length && p.colors.every(function (c) { return c.soldOut; }));
  }
  function lowStock(c) { return c && !c.soldOut && typeof c.left === "number" && c.left >= 1 && c.left <= 5 ? c.left : 0; }
  function leadCopy() {
    var pickup = shop.leadTime ? shop.leadTime("pickup") : "Ready for pickup in 3–5 business days";
    var ship = shop.leadTime ? shop.leadTime("shipping") : "Ships in 3–5 business days";
    var rate = shop.shippingCents ? shop.money(shop.shippingCents()) : "$8.00";
    var live = shop.posLive ? shop.posLive() : false;
    var canShip = shop.shipOffered ? shop.shipOffered() : true;
    var canPickup = shop.pickupOffered ? shop.pickupOffered() : true;
    if (!live) return "Free in-store pickup at 348 South Main Street, Memphis · " + pickup + ". Or ship for " + rate + " · " + ship + ".";
    var out = [];
    if (canPickup) out.push("Free in-store pickup at 348 South Main Street, Memphis · " + pickup + ".");
    if (canShip) out.push((canPickup ? "Or ship within the US for " : "Ships within the US for ") + rate + " · " + ship + ".");
    return out.join(" ");
  }

  function fillFulfillBlurbs() {
    document.querySelectorAll("[data-fulfill-blurb]").forEach(function (n) { n.textContent = leadCopy(); });
  }

  /* ---------- shop grid ---------- */
  var grid = document.getElementById("shop-grid");
  var jump = document.getElementById("shop-jump");
  var empty = document.getElementById("shop-empty");
  var filter = param("collection") || "";

  function collections() {
    var seen = {}; var list = [];
    PRODUCTS.forEach(function (p) {
      if (seen[p.collectionId]) return;
      seen[p.collectionId] = true;
      list.push({ id: p.collectionId, name: p.collection, comingSoon: !!p.comingSoon });
    });
    return list;
  }

  function renderJump() {
    if (!jump) return;
    jump.textContent = "";
    var all = el("a", { href: "shop.html", class: "chip" + (!filter ? " is-on" : ""), text: "All designs" });
    if (!filter) all.setAttribute("aria-current", "page");
    jump.appendChild(all);
    collections().forEach(function (c) {
      var a = el("a", { href: "shop.html?collection=" + encodeURIComponent(c.id), class: "chip" + (filter === c.id ? " is-on" : ""), text: c.name.replace(" Collection", "") });
      if (filter === c.id) a.setAttribute("aria-current", "page");
      jump.appendChild(a);
    });
  }

  function renderCard(p) {
    var soldOut = !p.comingSoon && isSoldOut(p);
    var alt = (p.colors[0] && p.colors[0].alt) || p.description || p.name;
    var media = el("div", { class: "card-media card-media-contain" }, [picture(p.image, p.imageFull, alt, false)]);
    if (p.comingSoon) media.appendChild(el("span", { class: "card-tag", text: "Coming soon" }));
    else if (soldOut) media.appendChild(el("span", { class: "card-tag", text: "Sold out" }));
    var href = "product.html?id=" + encodeURIComponent(p.id);
    var title = el("h3", null, [el("a", { href: href, text: p.name })]);
    var cta;
    if (p.comingSoon) cta = el("a", { class: "btn btn-ghost btn-block", href: href, text: "Coming soon" });
    else if (soldOut) cta = el("a", { class: "btn btn-ghost btn-block", href: href, text: "Sold out", "aria-label": p.name + " is sold out" });
    else cta = el("a", { class: "btn btn-gold btn-block", href: href, text: checkoutOn() ? "View · " + money.format(p.price) : "View this cap" });
    return el("article", { class: "card shop-card" + (p.comingSoon ? " is-soon" : "") + (soldOut ? " is-sold" : "") }, [
      el("a", { class: "card-media-link", href: href, "aria-hidden": "true", tabindex: "-1" }, [media]),
      el("div", { class: "card-body" }, [
        el("p", { class: "card-collection", text: p.collection }),
        el("div", { class: "card-head" }, [title, el("p", { class: "price", text: money.format(p.price) })]),
        p.style ? el("p", { class: "card-style", text: p.style }) : null,
        cta
      ])
    ]);
  }

  function renderGrid() {
    if (!grid) return;
    grid.textContent = "";
    grid.removeAttribute("aria-busy");
    var list = PRODUCTS.filter(function (p) { return !filter || p.collectionId === filter; });
    list.forEach(function (p) { grid.appendChild(renderCard(p)); });
    if (empty) empty.hidden = list.length > 0;
  }

  if (empty) {
    var allBtn = empty.querySelector("[data-shop-all]");
    if (allBtn) allBtn.addEventListener("click", function () { location.href = "shop.html"; });
  }

  /* ---------- product page ---------- */
  var productRoot = document.getElementById("product");
  function colorOf(p, colorId) {
    if (!colorId) return p.colors[0];
    for (var i = 0; i < p.colors.length; i++) if (p.colors[i].id === colorId) return p.colors[i];
    return p.colors[0];
  }
  function renderProduct() {
    if (!productRoot) return;
    var p = findProduct(param("id") || "");
    var missing = document.getElementById("product-missing");
    if (!p) {
      productRoot.hidden = true;
      if (missing) missing.hidden = false;
      return;
    }
    var soldOutAll = !p.comingSoon && isSoldOut(p);
    var state = { color: p.colors.filter(function (c) { return !c.soldOut; })[0] || p.colors[0] };
    function unitPrice() { return state.color && state.color.price != null ? Number(state.color.price) : p.price; }
    document.title = p.name + " | The Cap Bar";
    var crumb = qs("[data-crumb-collection]");
    if (crumb) {
      crumb.textContent = "";
      crumb.appendChild(el("a", { href: "shop.html?collection=" + encodeURIComponent(p.collectionId), text: p.collection }));
    }

    function media() {
      var c = state.color;
      var alt = c.alt || p.description || p.name;
      return el("div", { class: "product-media" }, [picture(c.image, c.imageFull || p.imageFull, alt, true)]);
    }
    var mediaWrap = el("div", { class: "product-media-col" }, [media()]);

    var swatches = null;
    if (p.colors.length > 1) {
      swatches = el("div", { class: "product-colors", role: "radiogroup", "aria-label": p.name + " options" });
      function paintSwatches() {
        swatches.textContent = "";
        p.colors.forEach(function (c) {
          var on = c === state.color;
          var low = lowStock(c);
          var note = c.soldOut ? "Sold out" : (low ? "Only " + low + " left" : "");
          var b = el("button", { class: "swatch-card" + (on ? " is-on" : "") + (c.soldOut ? " is-sold" : ""), type: "button", role: "radio", "aria-checked": on ? "true" : "false", disabled: !!c.soldOut }, [
            el("img", { src: c.image, alt: "", width: "72", height: "72" }),
            note
              ? el("span", null, [el("span", { class: "swatch-name", text: c.name }), el("span", { class: "swatch-note" + (c.soldOut ? "" : " is-low"), text: note })])
              : el("span", { text: c.name })
          ]);
          b.addEventListener("click", function () {
            if (c.soldOut) return;
            state.color = c;
            mediaWrap.textContent = "";
            mediaWrap.appendChild(media());
            paintSwatches();
            paintBuy();
          });
          swatches.appendChild(b);
        });
      }
      paintSwatches();
    }

    var buy = el("button", { class: "btn btn-gold btn-block", type: "button" });
    var priceEl = el("p", { class: "price product-price", text: money.format(unitPrice()) });
    var stockNote = el("p", { class: "stock-note", role: "status" });
    function paintBuy() {
      priceEl.textContent = money.format(unitPrice());
      var low = lowStock(state.color);
      stockNote.textContent = soldOutAll ? "Sold out for now. Check back soon, or visit us in the shop." : (low ? "Only " + low + " left" : "");
      stockNote.hidden = !stockNote.textContent;
      if (p.comingSoon) {
        buy.disabled = true;
        buy.textContent = "Coming soon";
        buy.setAttribute("aria-label", p.name + " is coming soon");
        return;
      }
      buy.disabled = soldOutAll || !!(state.color && state.color.soldOut);
      buy.textContent = buy.disabled ? "Sold out" : "Add to cart · " + money.format(unitPrice());
      buy.setAttribute("aria-label", buy.disabled ? p.name + " is sold out" : "Add " + p.name + " to cart, " + money.format(unitPrice()));
    }
    paintBuy();
    buy.addEventListener("click", function () {
      if (p.comingSoon || buy.disabled) return;
      if (window.CapBarCart) window.CapBarCart.add(p, state.color, 1);
    });

    var info = el("div", { class: "product-info" }, [
      el("p", { class: "eyebrow", text: p.collection }),
      el("h1", { text: p.name }),
      priceEl,
      p.style ? el("p", { class: "product-style", text: p.style }) : null,
      p.description ? el("p", { class: "product-desc", text: p.description }) : null,
      swatches,
      el("p", { class: "product-lead", text: leadCopy() }),
      stockNote,
      p.comingSoon ? el("p", { class: "shop-soon", text: "This design is not for sale yet. Check back, or request a custom quote." }) : null,
      checkoutOn() || p.comingSoon ? null : el("p", { class: "shop-soon", text: "Online ordering coming soon. You can still visit us in the shop." }),
      buy,
      el("a", { class: "btn btn-ghost btn-block", href: "contact.html?topic=custom", text: "Custom cap? Request a quote" })
    ]);

    productRoot.textContent = "";
    productRoot.appendChild(mediaWrap);
    productRoot.appendChild(info);
    productRoot.removeAttribute("aria-busy");
  }

  var started = false;
  function start() {
    if (started) return;
    started = true;
    PRODUCTS = window.CAPBAR_PRODUCTS || [];
    fillFulfillBlurbs();
    if (grid) { renderJump(); renderGrid(); }
    if (productRoot) renderProduct();
  }
  var ready = window.CAPBAR_READY;
  if (ready && typeof ready.then === "function") {
    if (grid && !grid.children.length) {
      grid.setAttribute("aria-busy", "true");
      grid.appendChild(el("p", { class: "shop-loading", role: "status", text: "Loading caps…" }));
    }
    ready.then(start, start);
  } else {
    start();
  }
})();
