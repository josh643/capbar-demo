(function () {
  "use strict";
  var S = window.CAPBAR_SETTINGS || {};
  var T = (window.CAPBAR_TESTIMONIALS || []).filter(function (t) { return t && t.quote; });

  // ---- testimonials
  var grid = document.getElementById("reviews-grid");
  var empty = document.getElementById("reviews-empty");
  if (grid && !T.length) { grid.hidden = true; empty.hidden = false; }
  T.forEach(function (t) {
    var fig = document.createElement("figure"); fig.className = "review";
    var q = document.createElement("blockquote"); q.textContent = t.quote;
    var c = document.createElement("figcaption");
    var n = document.createElement("strong"); n.textContent = t.name || "Cap Bar customer";
    c.appendChild(n);
    if (t.detail) { var d = document.createElement("span"); d.textContent = t.detail; c.appendChild(d); }
    fig.appendChild(q); fig.appendChild(c); grid.appendChild(fig);
  });
  var share = document.getElementById("share-exp");
  if (share) share.href = "mailto:" + S.email + "?subject=" + encodeURIComponent("My Cap Bar experience") +
    "&body=" + encodeURIComponent("Hi Cap Bar!\n\nHere's how my experience went:\n\n\nOK to share this on your website? (yes/no)\nName to show:\n");

  // Prefill a custom-quote request from shop/product links (?topic=custom).
  var f = document.getElementById("contact-form");
  if (f) {
    var topicParam = "";
    try { topicParam = (new URLSearchParams(location.search).get("topic") || "").toLowerCase(); } catch (e) {}
    if (topicParam && f.topic) {
      var opt = Array.prototype.find.call(f.topic.options, function (o) { return o.value === topicParam; });
      if (opt) f.topic.value = opt.value;
    }
    if (topicParam === "custom") {
      var heading = document.getElementById("contact-title");
      if (heading) heading.textContent = "Request a custom cap quote";
      var lead = document.querySelector(".contact .lead");
      if (lead) lead.textContent = "Tell us about the cap you want — style, colors, a patch idea or a logo. We'll get back to you with a quote.";
      if (f.message && !f.message.value) {
        f.message.placeholder = "What kind of cap, which colors, and any design or logo notes…";
      }
    }
  }

  // ---- contact form -> email (no server in stage 1)
  if (f) f.addEventListener("submit", function (e) {
    e.preventDefault();
    var name = f.name.value.trim(), email = f.email.value.trim(), topic = f.topic.value, msg = f.message.value.trim();
    var out = f.querySelector(".form-msg");
    if (!name || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email) || !msg) {
      out.textContent = "Please add your name, a valid email and a message."; return;
    }
    var topicLabel = (f.topic.options[f.topic.selectedIndex] && f.topic.options[f.topic.selectedIndex].text) || topic;
    var subject = topicLabel + " from " + name;
    var body = msg + "\n\n— " + name + "\n" + email;
    window.location.href = "mailto:" + S.email + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
    out.textContent = "Thanks! Your email app should open with the message ready to send.";
  });
})();
