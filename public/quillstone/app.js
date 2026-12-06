/* Renders everything from window.SITE (config.js). No dependencies. */
(function () {
  "use strict";
  var S = window.SITE;
  if (!S) return;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var esc = function (v) { return String(v == null ? "" : v).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); };
  var get = function (path) { return path.split(".").reduce(function (o, k) { return o == null ? o : o[k]; }, S); };

  /* ---------- Icons (inline SVG, stroke = currentColor) ---------- */
  var P = {
    phone: '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"/>',
    mail: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 6-10 7L2 6"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    roof: '<path d="M3 11 12 4l9 7"/><path d="M5 10v10h14V10"/><path d="M10 20v-5h4v5"/>',
    bolt: '<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',
    drop: '<path d="M12 2.7s6 6.6 6 11.3a6 6 0 0 1-12 0c0-4.7 6-11.3 6-11.3z"/>',
    hammer: '<path d="m15 12-8.5 8.5a2.1 2.1 0 0 1-3-3L12 9"/><path d="M17.6 15 22 10.6"/><path d="m20.9 11.7-1.3-1.3c-.6-.6-.9-1.3-.9-2.1V7.3l-2.3-2.2a5.6 5.6 0 0 0-4-1.6H9l.9.8a6.2 6.2 0 0 1 2.1 4.6V10l2 2h2.2c.8 0 1.5.3 2.1.9l1.2 1.2"/>',
    deck: '<path d="M3 10h18"/><path d="M3 14h18"/><path d="M5 10v10M19 10v10M12 14v6"/><path d="M5 10V6M19 10V6"/>',
    paint: '<rect x="3" y="3" width="15" height="6" rx="1.5"/><path d="M18 6h2a1 1 0 0 1 1 1v3a1 1 0 0 1-1 1h-8v3"/><rect x="10" y="14" width="4" height="7" rx="1"/>',
    leaf: '<path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.5 19 2c1 2 2 4.2 2 8 0 5.5-4.8 10-10 10z"/><path d="M2 21c0-3 1.9-5.4 5.2-6"/>',
    snow: '<path d="M12 2v20M4.9 4.9l14.2 14.2M2 12h20M4.9 19.1 19.1 4.9"/>',
    shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/>',
    clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
    doc: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 13h8M8 17h5"/>',
    badge: '<circle cx="12" cy="8" r="6"/><path d="M15.5 13 17 22l-5-3-5 3 1.5-9"/>',
    tooth: '<path d="M7 3c-2.5 0-4 2-4 4.5 0 3 1.5 4.5 2 7.5.4 2.6 1 6 2.5 6s1.5-4 2.5-5.5h4c1 1.5 1 5.5 2.5 5.5s2.1-3.4 2.5-6c.5-3 2-4.5 2-7.5C21 5 19.5 3 17 3c-2 0-3 1-5 1S9 3 7 3z"/>',
    heart: '<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21.2l8.8-8.8a5.5 5.5 0 0 0 0-7.8z"/>',
    utensils: '<path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2M7 2v20M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3zm0 0v7"/>',
    pin: '<path d="M12 22s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12z"/><circle cx="12" cy="10" r="2.5"/>',
    star: '<path d="m12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z"/>',
  };
  function icon(name) {
    return '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' + (P[name] || P.check) + "</svg>";
  }

  /* ---------- Theme -> CSS variables ---------- */
  if (location.hash === "#og") document.documentElement.classList.add("og");
  var t = S.theme || {}, rs = document.documentElement.style;
  [["primary", "--primary"], ["primaryDark", "--primary-dark"], ["accent", "--accent"], ["ink", "--ink"], ["muted", "--muted"], ["surface", "--surface"], ["radius", "--radius"]]
    .forEach(function (p) { if (t[p[0]]) rs.setProperty(p[1], t[p[0]]); });

  var b = S.business;
  var telHref = "tel:+1" + String(b.phone).replace(/\D/g, "").replace(/^1(?=\d{10}$)/, "");

  /* ---------- Simple bindings ---------- */
  $$("[data-icon]").forEach(function (el) { el.outerHTML = icon(el.getAttribute("data-icon")); });
  $$("[data-bind]").forEach(function (el) {
    var k = el.getAttribute("data-bind");
    if (k === "tel") { el.setAttribute("href", telHref); return; }
    if (k === "mailto") { el.setAttribute("href", "mailto:" + b.email); return; }
    if (k === "phone") { el.textContent = b.phone; return; }
    if (k === "brand") {
      el.innerHTML = '<span class="brand-mark"><svg viewBox="0 0 24 24" fill="none" stroke="' + esc(t.accent || "#e8a33d") + '" stroke-width="2.6" stroke-linejoin="round" aria-hidden="true"><path d="M4 12 12 5l8 7v7H4z"/></svg></span>' +
        '<span>' + esc(b.shortName || b.name) + "<small>" + esc(b.industry) + "</small></span>";
      return;
    }
    var v = get(k);
    if (v != null) el.textContent = v;
  });
  var heroImg = $("#hero-img");
  if (heroImg && S.hero.image) {
    heroImg.src = S.hero.image;
    heroImg.srcset = (S.hero.imageSmall ? S.hero.imageSmall + " 800w, " : "") + S.hero.image + " 1600w";
  }
  $("#year").textContent = new Date().getFullYear();
  /* ---------- Studio demo banner + footer credit ---------- */
  var st = S.studio || {};
  var sl = $("#studio-link"); if (sl && st.url) sl.href = st.url;
  var wl = $("#wh-logo");
  if (wl && st.url) wl.href = st.url;
  var wli = wl && wl.querySelector("img");
  if (wli) { if (st.logo) wli.src = st.logo; if (st.name) wli.alt = st.name; }
  var wmk = sl && sl.querySelector(".wh-mark"); if (wmk && st.icon) wmk.src = st.icon;
  var bc = $("#wh-cta"); if (bc && (st.contactUrl || st.url)) bc.href = st.contactUrl || st.url;

  /* ---------- Lists ---------- */
  var R = {
    "hero.highlights": function (h) { return "<li>" + icon("check") + esc(h) + "</li>"; },
    services: function (s) {
      return '<article class="service">' + (s.image ? '<img src="' + esc(s.image) + '" alt="" loading="lazy" decoding="async" width="640" height="480">' : "") +
        '<div class="service-body"><span class="service-icon">' + icon(s.icon) + "</span><h3>" + esc(s.title) + "</h3><p>" + esc(s.text) + "</p></div></article>";
    },
    reasons: function (r) { return '<div class="reason"><span class="reason-icon">' + icon(r.icon) + "</span><div><h3>" + esc(r.title) + "</h3><p>" + esc(r.text) + "</p></div></div>"; },
    steps: function (s) { return "<li><strong>" + esc(s.title) + "</strong><span>" + esc(s.text) + "</span></li>"; },
    gallery: function (g, i) {
      return '<li><button type="button" data-lb="' + i + '" aria-label="Enlarge photo: ' + esc(g.caption || g.alt) + '"><img src="' + esc(g.thumb) + '" alt="' + esc(g.alt) +
        '" loading="lazy" decoding="async" width="640" height="480">' + (g.caption ? '<span class="cap" aria-hidden="true">' + esc(g.caption) + "</span>" : "") + "</button></li>";
    },
    hours: function (h) {
      return '<tr data-day="' + esc(h.day) + '"><th scope="row">' + esc(h.day) + "</th><td>" + (h.open ? fmt(h.open) + " – " + fmt(h.close) : "Closed") + "</td></tr>";
    },
    serviceArea: function (a) { return "<li>" + esc(a) + "</li>"; },
    faq: function (f) { return "<details><summary>" + esc(f.q) + "</summary><p>" + esc(f.a) + "</p></details>"; },
  };
  function fmt(hhmm) {
    var p = hhmm.split(":"), h = +p[0], m = p[1];
    return (h % 12 || 12) + (m !== "00" ? ":" + m : "") + (h < 12 ? " a.m." : " p.m.");
  }
  $$("[data-list]").forEach(function (el) {
    var k = el.getAttribute("data-list"), arr = get(k) || [];
    el.innerHTML = arr.map(R[k]).join("");
  });

  /* ---------- Open / closed badge in the business's time zone ---------- */
  try {
    var parts = new Intl.DateTimeFormat("en-CA", { timeZone: S.timeZone || undefined, weekday: "long", hour: "2-digit", minute: "2-digit", hour12: false }).formatToParts(new Date());
    var wd = parts.find(function (p) { return p.type === "weekday"; }).value;
    var hh = parts.find(function (p) { return p.type === "hour"; }).value, mm = parts.find(function (p) { return p.type === "minute"; }).value;
    var now = (hh === "24" ? "00" : hh) + ":" + mm;
    var today = S.hours.find(function (h) { return h.day === wd; });
    var row = $('.hours tr[data-day="' + wd + '"]'); if (row) row.classList.add("today");
    var open = today && today.open && now >= today.open && now < today.close;
    var badge = $("#open-badge");
    badge.textContent = open ? "Open now" : "Closed now";
    if (open) badge.classList.add("is-open");
  } catch (e) { /* older browsers: no badge */ }

  /* ---------- Map ---------- */
  var map = $("#map");
  if (map && S.map) { map.src = S.map.embedUrl; map.title = S.map.title || "Map"; $("#map-link").href = S.map.linkUrl; }

  /* ---------- Mobile nav ---------- */
  var tog = $(".nav-toggle"), hdr = $(".site-header");
  tog.addEventListener("click", function () {
    var o = hdr.classList.toggle("nav-open"); tog.setAttribute("aria-expanded", o);
  });
  $$(".nav-menu a").forEach(function (a) { a.addEventListener("click", function () { hdr.classList.remove("nav-open"); tog.setAttribute("aria-expanded", "false"); }); });

  /* ---------- Lightbox ---------- */
  var lb = $("#lightbox"), lbImg = $("#lb-img"), lbCap = $("#lb-cap"), cur = 0, lastFocus = null;
  function show(i) {
    var g = S.gallery; cur = (i + g.length) % g.length;
    lbImg.src = g[cur].full; lbImg.alt = g[cur].alt; lbCap.textContent = (g[cur].caption || "") + "  (" + (cur + 1) + " / " + g.length + ")";
    // preload neighbour
    var n = new Image(); n.src = g[(cur + 1) % g.length].full;
  }
  function openLb(i) { lastFocus = document.activeElement; show(i); lb.hidden = false; document.body.style.overflow = "hidden"; $(".lb-close").focus(); }
  function closeLb() { lb.hidden = true; document.body.style.overflow = ""; if (lastFocus) lastFocus.focus(); }
  $(".gallery").addEventListener("click", function (e) { var btn = e.target.closest("[data-lb]"); if (btn) openLb(+btn.getAttribute("data-lb")); });
  $(".lb-close").addEventListener("click", closeLb);
  $(".lb-prev").addEventListener("click", function () { show(cur - 1); });
  $(".lb-next").addEventListener("click", function () { show(cur + 1); });
  lb.addEventListener("click", function (e) { if (e.target === lb) closeLb(); });
  document.addEventListener("keydown", function (e) {
    if (lb.hidden) return;
    if (e.key === "Escape") closeLb();
    else if (e.key === "ArrowLeft") show(cur - 1);
    else if (e.key === "ArrowRight") show(cur + 1);
    else if (e.key === "Tab") { // focus trap
      var f = $$(".lb-btn", lb), first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
  var sx = null; // swipe
  lb.addEventListener("touchstart", function (e) { sx = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener("touchend", function (e) { if (sx == null) return; var dx = e.changedTouches[0].clientX - sx; if (Math.abs(dx) > 50) show(cur + (dx < 0 ? 1 : -1)); sx = null; });

  /* ---------- Quote form (client-side only, nothing is sent) ---------- */
  var form = $("#quote-form"), sel = $("#f-service");
  sel.innerHTML = '<option value="">Choose a service…</option>' + S.services.map(function (s) { return "<option>" + esc(s.title) + "</option>"; }).join("") + "<option>Something else</option>";
  var rules = {
    name: function (v) { return v.trim().length >= 2 ? "" : "Please enter your name."; },
    contact: function (v) {
      v = v.trim();
      if (v.indexOf("@") > -1) return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) ? "" : "That email doesn't look right.";
      var d = v.replace(/\D/g, "").replace(/^1(?=\d{10}$)/, "");
      return d.length === 10 ? "" : "Please enter a 10-digit phone number or an email address.";
    },
    service: function (v) { return v ? "" : "Please pick a service."; },
    message: function (v) { return v.trim().length >= 10 ? "" : "A sentence or two about the job helps us quote accurately."; },
  };
  function check(input) {
    var fn = rules[input.name]; if (!fn) return true;
    var msg = fn(input.value), err = document.getElementById(input.getAttribute("aria-describedby"));
    err.textContent = msg; input.setAttribute("aria-invalid", msg ? "true" : "false");
    return !msg;
  }
  $$("input,select,textarea", form).forEach(function (el) {
    el.addEventListener("blur", function () { if (el.value) check(el); });
    el.addEventListener("input", function () { if (el.getAttribute("aria-invalid") === "true") check(el); });
  });
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var bad = $$("input,select,textarea", form).filter(function (el) { return !check(el); });
    if (bad.length) { bad[0].focus(); return; }
    var first = $("#f-name").value.trim().split(/\s+/)[0];
    $("#success-title").textContent = S.form.successTitle.replace("{name}", first);
    form.hidden = true; var ok = $("#form-success"); ok.hidden = false; ok.focus();
  });
  $("#form-reset").addEventListener("click", function () {
    form.reset(); $$("[aria-invalid]", form).forEach(function (el) { el.removeAttribute("aria-invalid"); });
    $("#form-success").hidden = true; form.hidden = false; $("#f-name").focus();
  });

  /* No structured data on purpose: Quillstone is a fictional business on a noindex demo. */
})();
