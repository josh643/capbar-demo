// Same-origin bridge from the Cap Bar website to the shop's EWS POS public order API.
// Products, prices, stock and orders live in EWS POS (Owner Admin -> Products / Inventory).
// The browser can also call the POS directly once the POS allows cross-site requests;
// this bridge keeps the site working either way and only ever talks to one fixed POS.
//
//   GET  /api/pos/order/<slug>             -> POS GET  /api/public/order/<slug>
//   POST /api/pos/order/<slug>/checkout    -> POS POST /api/public/order/<slug>/checkout
//   GET  /api/pos/order-status/<token>     -> POS GET  /api/public/order-status/<token>
//   POST /api/pos/order-cancel/<token>     -> POS POST /api/public/order-cancel/<token>
//
// Optional Pages variable POS_BASE (https origin) overrides the default POS.

const DEFAULT_POS = "https://ews-pos.pages.dev";
const SLUG = /^[a-z0-9][a-z0-9-]{0,79}$/;
const TOKEN = /^[A-Za-z0-9]{16,128}$/;
const MAX_BODY = 20000;

const json = (body, status = 200, extra = {}) =>
  new Response(JSON.stringify(body), { status, headers: { "content-type": "application/json", "cache-control": "no-store", ...extra } });

export function posBase(env) {
  const raw = String((env && env.POS_BASE) || "").trim().replace(/\/+$/, "");
  if (!raw) return DEFAULT_POS;
  try {
    const u = new URL(raw);
    if (u.protocol !== "https:" || u.username || u.password || u.pathname !== "/" || u.search || u.hash) return DEFAULT_POS;
    return u.origin;
  } catch (e) {
    return DEFAULT_POS;
  }
}

// Map /api/pos/<...> to the POS path, or null when it is not one of the four allowed routes.
export function routeFor(method, parts) {
  const p = Array.isArray(parts) ? parts : String(parts || "").split("/").filter(Boolean);
  if (method === "GET" && p.length === 2 && p[0] === "order" && SLUG.test(p[1])) return { path: "/api/public/order/" + p[1], cache: 30 };
  if (method === "POST" && p.length === 3 && p[0] === "order" && SLUG.test(p[1]) && p[2] === "checkout") return { path: "/api/public/order/" + p[1] + "/checkout" };
  if (method === "GET" && p.length === 2 && p[0] === "order-status" && TOKEN.test(p[1])) return { path: "/api/public/order-status/" + p[1] };
  if (method === "POST" && p.length === 2 && p[0] === "order-cancel" && TOKEN.test(p[1])) return { path: "/api/public/order-cancel/" + p[1] };
  return null;
}

export async function onRequest(context) {
  const { request, env, params } = context;
  const method = request.method.toUpperCase();
  if (method === "OPTIONS") return new Response(null, { status: 204, headers: { allow: "GET, POST, OPTIONS" } });
  const route = routeFor(method, params && params.path);
  if (!route) return json({ error: "Not found" }, 404);

  const headers = { accept: "application/json", "user-agent": "CapBarSite-POS-bridge/1.0" };
  const ip = request.headers.get("cf-connecting-ip");
  if (ip) headers["x-forwarded-for"] = ip;
  const init = { method, headers, redirect: "manual" };
  if (method === "POST") {
    const text = await request.text();
    if (text.length > MAX_BODY) return json({ error: "That cart is too large." }, 413);
    try { JSON.parse(text || "{}"); } catch (e) { return json({ error: "Bad request" }, 400); }
    headers["content-type"] = "application/json";
    init.body = text || "{}";
  }

  let upstream;
  try {
    upstream = await fetch(posBase(env) + route.path, init);
  } catch (e) {
    return json({ error: "The shop system is not reachable right now. Try again in a minute." }, 502);
  }
  const body = await upstream.text();
  let ok = true;
  try { JSON.parse(body); } catch (e) { ok = false; }
  if (!ok) return json({ error: "The shop system sent an unexpected answer (" + upstream.status + ")." }, 502);
  const cache = route.cache && upstream.status === 200 ? "public, max-age=" + route.cache : "no-store";
  return new Response(body, { status: upstream.status, headers: { "content-type": "application/json", "cache-control": cache } });
}
