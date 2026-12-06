/* Youssef Amin — small interaction layer. No dependencies. */
(function () {
  "use strict";

  /* ---------- scroll reveal ---------- */
  var revealables = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            io.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );
    revealables.forEach(function (el) { io.observe(el); });
  } else {
    revealables.forEach(function (el) { el.classList.add("in"); });
  }

  /* ---------- work index -> preview panel ---------- */
  var rows = Array.prototype.slice.call(document.querySelectorAll(".row"));
  var preview = document.getElementById("preview");
  var cap = document.getElementById("pv-cap");
  var url = document.getElementById("pv-url");

  var meta = [
    { cap: "01 — Souq", url: "souq.co/checkout" },
    { cap: "02 — Northwind", url: "northwind.studio/research" },
    { cap: "03 — Kestrel", url: "app.kestrel.io/overview" },
    { cap: "04 — Halcyon", url: "halcyon.group/en" }
  ];

  function activate(row) {
    var shot = row.getAttribute("data-shot");
    if (!preview || !shot) return;
    preview.setAttribute("data-shot", shot);
    rows.forEach(function (r) { r.classList.toggle("is-active", r === row); });
    var m = meta[Number(shot)] || meta[0];
    if (cap) cap.textContent = m.cap;
    if (url) url.textContent = m.url;
  }

  rows.forEach(function (row, i) {
    row.addEventListener("mouseenter", function () { activate(row); });
    row.addEventListener("focus", function () { activate(row); });
    row.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        activate(row);
      }
    });
    /* slow, silent rotation until the visitor takes over */
    if (i === 0) activate(row);
  });

  var takenOver = false;
  rows.forEach(function (row) {
    row.addEventListener("mouseenter", function () { takenOver = true; });
  });

  var rotation = 1;
  setInterval(function () {
    if (takenOver || !rows.length) return;
    activate(rows[rotation % rows.length]);
    rotation += 1;
  }, 4200);

  /* ---------- local clock ---------- */
  var clock = document.getElementById("clock");
  function tick() {
    if (!clock) return;
    var now = new Date();
    var hh = String(now.getHours()).padStart(2, "0");
    var mm = String(now.getMinutes()).padStart(2, "0");
    clock.textContent = hh + ":" + mm;
  }
  tick();
  setInterval(tick, 30000);
})();
