// Shop-ready checkout: Stripe PaymentIntent for The Cap Bar cart.
// Prices come from functions/_catalog.js, never from the browser.
// Shipping is added from functions/_fulfillment.js, never from the browser.
// Safety: refuses to charge unless SHOP_CHECKOUT_ENABLED=true AND a Stripe
// key is present. Live keys are refused unless SHOP_STRIPE_LIVE=true.
import CATALOG from "../../_catalog.js";
import FULFILLMENT from "../../_fulfillment.js";

const MAX_QTY = 10;
const json = (b, s = 200) => new Response(JSON.stringify(b), { status: s, headers: { "content-type": "application/json", "cache-control": "no-store" } });

// EWS fee: 50c + 1% per card sale, capped at $5. Only applied when a connected account is set.
export function ewsFee(cents) { return Math.min(500, 50 + Math.round(cents * 0.01)); }

export function priceCart(items, fulfillment) {
  if (!Array.isArray(items) || !items.length || items.length > 50) return { error: "Your cart is empty." };
  const method = fulfillment === "shipping" ? "shipping" : "pickup";
  const lines = []; const bad = [];
  let subtotal = 0;
  items.forEach((it, index) => {
    const v = CATALOG[it && it.color];
    const qty = Math.floor(Number(it && it.qty));
    if (!v || v.productId !== it.productId) return bad.push({ index, color: it && it.color, error: "This item is no longer available." });
    if (v.soldOut) return bad.push({ index, color: it.color, error: "Sold out." });
    if (!(qty >= 1 && qty <= MAX_QTY)) return bad.push({ index, color: it.color, error: "Choose 1 to " + MAX_QTY + "." });
    subtotal += v.cents * qty;
    lines.push({ variantId: it.color, name: v.name, qty, unitPrice: v.cents / 100 });
  });
  if (bad.length) return { error: "Please check your cart.", lines: bad };
  const shipping = method === "shipping" ? (FULFILLMENT.shippingCents || 0) : 0;
  return { lines, subtotal, shipping, total: subtotal + shipping, fulfillment: method };
}

function shippingFromBody(body) {
  const s = body && body.shipping;
  if (!s || typeof s !== "object") return null;
  const name = String(s.name || "").trim();
  const line1 = String(s.line1 || "").trim();
  const city = String(s.city || "").trim();
  const state = String(s.state || "").trim();
  const postal = String(s.postal_code || s.postal || "").trim();
  if (!name || !line1 || !city || !state || !postal) return { error: "Please add a shipping address." };
  return {
    name,
    address: {
      line1,
      line2: String(s.line2 || "").trim(),
      city,
      state,
      postal_code: postal,
      country: "US",
    },
  };
}

export async function onRequestPost({ request, env }) {
  if (String(env.SHOP_CHECKOUT_ENABLED || "") !== "true") {
    return json({ error: "Online ordering is coming soon." }, 503);
  }
  const key = env.STRIPE_SECRET_KEY || "";
  const liveOk = String(env.SHOP_STRIPE_LIVE || "") === "true";
  const testKey = key.startsWith("sk_test_") || key.startsWith("rk_test_");
  const liveKey = key.startsWith("sk_live_") || key.startsWith("rk_live_");
  if (!testKey && !(liveOk && liveKey)) {
    return json({ error: "Checkout is not set up on this site." }, 503);
  }
  let body; try { body = await request.json(); } catch { return json({ error: "Bad request." }, 400); }
  const priced = priceCart(body && body.items, body && body.fulfillment);
  if (priced.error) return json(priced, 400);
  if (priced.total < 50) return json({ error: "Checkout could not be started. Please try again." }, 400);

  const form = new URLSearchParams({
    amount: String(priced.total), currency: "usd",
    "automatic_payment_methods[enabled]": "true",
    description: liveOk ? "The Cap Bar web order" : "The Cap Bar web order (test)",
    "metadata[site]": "capbar-shop-ready",
    "metadata[fulfillment]": priced.fulfillment,
    "metadata[items]": priced.lines.map((l) => l.qty + "x " + l.variantId).join(", ").slice(0, 490),
  });

  if (priced.fulfillment === "shipping") {
    const ship = shippingFromBody(body);
    if (ship && ship.error) return json(ship, 400);
    if (ship) {
      form.set("shipping[name]", ship.name);
      form.set("shipping[address][line1]", ship.address.line1);
      if (ship.address.line2) form.set("shipping[address][line2]", ship.address.line2);
      form.set("shipping[address][city]", ship.address.city);
      form.set("shipping[address][state]", ship.address.state);
      form.set("shipping[address][postal_code]", ship.address.postal_code);
      form.set("shipping[address][country]", "US");
    }
  } else {
    form.set("metadata[pickup]", FULFILLMENT.pickupAddress || "348 South Main Street, Memphis, TN 38103");
  }

  const acct = env.STRIPE_CONNECTED_ACCOUNT || "";
  if (acct) { form.set("transfer_data[destination]", acct); form.set("application_fee_amount", String(ewsFee(priced.total))); }
  const r = await fetch("https://api.stripe.com/v1/payment_intents", {
    method: "POST", body: form,
    headers: { authorization: "Bearer " + key, "content-type": "application/x-www-form-urlencoded" },
  });
  const pi = await r.json();
  if (!r.ok) return json({ error: "Checkout could not be started. Please try again." }, 502);
  return json({
    clientSecret: pi.client_secret,
    publishableKey: env.STRIPE_PUBLISHABLE_KEY,
    subtotal: priced.subtotal / 100,
    shipping: priced.shipping / 100,
    total: priced.total / 100,
    fulfillment: priced.fulfillment,
    lines: priced.lines,
    testMode: !liveOk,
  });
}
