/* Shop grid and product pages for pre-made collection designs. */
(function () {
  "use strict";
  var PRODUCTS = window.CAPBAR_PRODUCTS || [];
  var shop = window.capbarShop || {};
  var money = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });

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
  function leadCopy() {
    var pickup = shop.leadTime ? shop.leadTime("pickup") : "Ready for pickup in 3–5 business days";
    var ship = shop.leadTime ? shop.leadTime("shipping") : "Ships in 3–5 business days";
    var rate = shop.shippingCents ? shop.money(shop.shippingCents()) : "$8.00";
    return "Free in-store pickup at 348 South Main Street, Memphis · " + pickup + ". Or ship for " + rate + " · " + ship + ".";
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
    var alt = (p.colors[0] && p.colors[0].alt) || p.description || p.name;
    var media = el("div", { class: "card-media card-media-contain" }, [picture(p.image, p.imageFull, alt, false)]);
    if (p.comingSoon) media.appendChild(el("span", { class: "card-tag", text: "Coming soon" }));
    var href = "product.html?id=" + encodeURIComponent(p.id);
    var title = el("h3", null, [el("a", { href: href, text: p.name })]);
    return el("article", { class: "card shop-card" + (p.comingSoon ? " is-soon" : "") }, [
      el("a", { class: "card-media-link", href: href, "aria-hidden": "true", tabindex: "-1" }, [media]),
      el("div", { class: "card-body" }, [
        el("p", { class: "card-collection", text: p.collection }),
        el("div", { class: "card-head" }, [title, el("p", { class: "price", text: money.format(p.price) })]),
        el("p", { class: "card-style", text: p.style }),
        p.comingSoon
          ? el("a", { class: "btn btn-ghost btn-block", href: href, text: "Coming soon" })
          : el("a", { class: "btn btn-gold btn-block", href: href, text: checkoutOn() ? "View · " + money.format(p.price) : "View this cap" })
      ])
    ]);
  }

  function renderGrid() {
    if (!grid) return;
    grid.textContent = "";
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
    var state = { color: p.colors[0] };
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
          var b = el("button", { class: "swatch-card" + (on ? " is-on" : ""), type: "button", role: "radio", "aria-checked": on ? "true" : "false" }, [
            el("img", { src: c.image, alt: "", width: "72", height: "72" }),
            el("span", { text: c.name })
          ]);
          b.addEventListener("click", function () {
            state.color = c;
            mediaWrap.textContent = "";
            mediaWrap.appendChild(media());
            paintSwatches();
          });
          swatches.appendChild(b);
        });
      }
      paintSwatches();
    }

    var buy = el("button", { class: "btn btn-gold btn-block", type: "button" });
    function paintBuy() {
      if (p.comingSoon) {
        buy.disabled = true;
        buy.textContent = "Coming soon";
        buy.setAttribute("aria-label", p.name + " is coming soon");
        return;
      }
      buy.disabled = !!(state.color && state.color.soldOut);
      buy.textContent = buy.disabled ? "Sold out" : "Add to cart · " + money.format(p.price);
      buy.setAttribute("aria-label", buy.disabled ? p.name + " is sold out" : "Add " + p.name + " to cart, " + money.format(p.price));
    }
    paintBuy();
    buy.addEventListener("click", function () {
      if (p.comingSoon || buy.disabled) return;
      if (window.CapBarCart) window.CapBarCart.add(p, state.color, 1);
    });

    var info = el("div", { class: "product-info" }, [
      el("p", { class: "eyebrow", text: p.collection }),
      el("h1", { text: p.name }),
      el("p", { class: "price product-price", text: money.format(p.price) }),
      el("p", { class: "product-style", text: p.style }),
      el("p", { class: "product-desc", text: p.description }),
      swatches,
      el("p", { class: "product-lead", text: leadCopy() }),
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

  fillFulfillBlurbs();
  if (grid) { renderJump(); renderGrid(); }
  if (productRoot) renderProduct();
})();
