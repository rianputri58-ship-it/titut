/* buku.js: tiap bagian jadi halaman buku yang dibalik ke samping */
(function () {
  "use strict";
  var pages = [].slice.call(document.querySelectorAll("body > section"));
  var N = pages.length, cur = 0, busy = false;
  var bar = document.getElementById("bar");

  var nav = document.createElement("div");
  nav.id = "bnav";
  nav.innerHTML = '<button id="bprev" type="button" aria-label="Halaman sebelumnya">\u2039</button>' +
    '<div id="bdots"></div><button id="bnext" type="button" aria-label="Halaman berikutnya">\u203a</button>';
  document.body.appendChild(nav);
  var dots = document.getElementById("bdots"), prev = document.getElementById("bprev"), next = document.getElementById("bnext");
  pages.forEach(function (p) { p.classList.add("pg"); dots.appendChild(document.createElement("i")); });

  function canNext() {
    var n = pages[cur + 1];
    if (!n) return false;
    if (n.hasAttribute("data-lock") && !document.body.classList.contains("msg-open")) return false;
    return true;
  }
  document.addEventListener("msgopen", function () { next.disabled = !canNext(); if (canNext()) next.classList.add("pulse"); });
  function paint() {
    pages.forEach(function (p, i) {
      p.classList.remove("past", "cur", "nxt", "hid");
      p.classList.add(i < cur ? "past" : i === cur ? "cur" : "nxt");
      if (Math.abs(i - cur) > 1) { p.classList.add("hid"); p.scrollTop = 0; }
    });
    [].forEach.call(dots.children, function (d, i) { d.classList.toggle("on", i === cur); });
    prev.disabled = cur === 0;
    next.disabled = !canNext();
    if (bar) bar.style.width = ((cur + 1) / N * 100) + "%";
    pages[cur].querySelectorAll(".rv,.chat,.poster").forEach(function (el) { el.classList.add("on"); });
    document.dispatchEvent(new CustomEvent("pagechange", { detail: { index: cur, page: pages[cur] } }));
  }
  function go(d) {
    var n = cur + d;
    if (busy || n < 0 || n >= N || (d > 0 && !canNext())) return;
    next.classList.remove("pulse");
    busy = true; cur = n; paint();
    setTimeout(function () { busy = false; }, 950);
  }

  prev.addEventListener("click", function () { go(-1); });
  next.addEventListener("click", function () { go(1); });
  addEventListener("keydown", function (e) {
    if (e.key === "ArrowRight") go(1); else if (e.key === "ArrowLeft") go(-1);
  });
  var sx = 0, sy = 0;
  addEventListener("touchstart", function (e) { sx = e.touches[0].clientX; sy = e.touches[0].clientY; }, { passive: true });
  addEventListener("touchend", function (e) {
    var t = e.changedTouches[0], dx = t.clientX - sx, dy = t.clientY - sy;
    if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.4) go(dx < 0 ? 1 : -1);
  }, { passive: true });
  paint();
})();
