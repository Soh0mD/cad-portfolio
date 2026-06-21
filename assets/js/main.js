/* =================================================================
   Sohom Das — CAD portfolio. Vanilla JS, no dependencies.
   - Click-to-enlarge lightbox (keyboard + prev/next across a gallery)
   - Active-section highlight in nav
   - Footer year + decorative cursor-coordinate HUD
   ================================================================= */
(function () {
  "use strict";

  /* ---------- footer year ---------- */
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  /* ---------- lightbox ---------- */
  var lb = document.getElementById("lightbox");
  var lbImg = document.getElementById("lightbox-img");
  var lbCap = document.getElementById("lightbox-cap");
  var btnClose = lb && lb.querySelector(".lightbox__close");
  var btnPrev = lb && lb.querySelector(".lightbox__nav--prev");
  var btnNext = lb && lb.querySelector(".lightbox__nav--next");

  // All shots across every gallery, in document order. Each remembers
  // which gallery it belongs to so prev/next stay within one project.
  var shots = [].slice.call(document.querySelectorAll("[data-gallery] .shot__btn"));
  var current = -1;
  var lastFocused = null;

  function groupOf(i) {
    return shots[i] ? shots[i].closest("[data-gallery]") : null;
  }

  function show(i) {
    var btn = shots[i];
    if (!btn) return;
    current = i;
    lbImg.setAttribute("src", btn.getAttribute("data-full"));
    var cap = btn.getAttribute("data-caption") || "";
    lbImg.setAttribute("alt", cap);
    lbCap.textContent = cap;

    // Show prev/next only if more than one image in this gallery.
    var group = groupOf(i);
    var siblings = group ? group.querySelectorAll(".shot__btn").length : 1;
    var multi = siblings > 1;
    if (btnPrev) btnPrev.style.visibility = multi ? "visible" : "hidden";
    if (btnNext) btnNext.style.visibility = multi ? "visible" : "hidden";
  }

  function open(i) {
    lastFocused = document.activeElement;
    show(i);
    lb.hidden = false;
    document.body.style.overflow = "hidden";
    if (btnClose) btnClose.focus();
    document.addEventListener("keydown", onKey);
  }

  function close() {
    lb.hidden = true;
    document.body.style.overflow = "";
    document.removeEventListener("keydown", onKey);
    if (lastFocused && lastFocused.focus) lastFocused.focus();
    current = -1;
  }

  function step(dir) {
    if (current < 0) return;
    var group = groupOf(current);
    // collect indices belonging to the same gallery
    var inGroup = [];
    for (var k = 0; k < shots.length; k++) {
      if (groupOf(k) === group) inGroup.push(k);
    }
    var pos = inGroup.indexOf(current);
    var next = inGroup[(pos + dir + inGroup.length) % inGroup.length];
    show(next);
  }

  function onKey(e) {
    if (e.key === "Escape") close();
    else if (e.key === "ArrowRight") step(1);
    else if (e.key === "ArrowLeft") step(-1);
  }

  shots.forEach(function (btn, i) {
    btn.addEventListener("click", function () { open(i); });
  });
  if (btnClose) btnClose.addEventListener("click", close);
  if (btnPrev) btnPrev.addEventListener("click", function () { step(-1); });
  if (btnNext) btnNext.addEventListener("click", function () { step(1); });
  if (lb) lb.addEventListener("click", function (e) {
    // click on the dark backdrop (not the image/controls) closes
    if (e.target === lb || e.target.classList.contains("lightbox__stage")) close();
  });

  /* ---------- active-section nav highlight ---------- */
  var navLinks = [].slice.call(document.querySelectorAll('.nav > a[href^="#"]'));
  var linkFor = {};
  navLinks.forEach(function (a) { linkFor[a.getAttribute("href").slice(1)] = a; });
  var sections = Object.keys(linkFor)
    .map(function (id) { return document.getElementById(id); })
    .filter(Boolean);

  if ("IntersectionObserver" in window && sections.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        var link = linkFor[en.target.id];
        if (!link) return;
        if (en.isIntersecting) {
          navLinks.forEach(function (l) { l.classList.remove("is-active"); });
          link.classList.add("is-active");
        }
      });
    }, { rootMargin: "-45% 0px -50% 0px", threshold: 0 });
    sections.forEach(function (s) { io.observe(s); });
  }

  /* ---------- decorative cursor-coordinate HUD ---------- */
  var coord = document.getElementById("hud-coord");
  if (coord && window.matchMedia && window.matchMedia("(pointer: fine)").matches) {
    var pad = function (n) { return String(n).padStart(3, "0").slice(-4); };
    var ticking = false, mx = 0, my = 0;
    window.addEventListener("mousemove", function (e) {
      mx = e.clientX; my = e.clientY;
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(function () {
          coord.textContent = "X:" + pad(mx) + " Y:" + pad(my);
          ticking = false;
        });
      }
    }, { passive: true });
  }
})();
