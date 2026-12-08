/* rame.js: bikin halaman lebih ramai (stiker, catatan tulisan tangan, pita teks, efek saat balik halaman) */
(function () {
  "use strict";
  var RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var g = window.gsap;
  var ACC = getComputedStyle(document.documentElement).getPropertyValue("--accent").trim() || "#b4455f";
  var nama = (document.getElementById("nama") || {}).textContent || "kamu";
  var pages = [].slice.call(document.querySelectorAll(".pg"));

  // 1. Stiker emoji berwarna di belakang konten tiap halaman
  var EM = ["\uD83C\uDF38", "\u2728", "\uD83D\uDC8C", "\uD83C\uDF80", "\uD83E\uDD8B", "\u2B50", "\u2601\uFE0F", "\uD83C\uDF53", "\uD83C\uDF9E\uFE0F", "\uD83D\uDCAB"];
  pages.forEach(function (pg, i) {
    for (var k = 0; k < 7; k++) {
      var s = document.createElement("div");
      s.className = "emo";
      s.textContent = EM[(i * 3 + k) % EM.length];
      s.style.left = (4 + Math.random() * 88) + "%";
      s.style.top = (5 + Math.random() * 80) + "%";
      s.style.fontSize = (18 + Math.random() * 26) + "px";
      s.style.setProperty("--r", (Math.random() * 50 - 25) + "deg");
      s.style.animationDelay = (-Math.random() * 5) + "s";
      pg.appendChild(s);
    }
  });

  // 2. Catatan tulisan tangan di tiap halaman
  var NOTES = [null, "awal dari semuanya \u2728", "dunia sempit banget ya \uD83D\uDE06", "ketuk kartunya ya \uD83D\uDC47", "lalu... sepi \uD83C\uDF2B\uFE0F", "kenangan yang aku simpan, tapi harus dihapus", "tinggal nunggu 12.12 \u23F3"];
  pages.forEach(function (pg, i) {
    if (!NOTES[i]) return;
    var n = document.createElement("div");
    n.className = "note";
    n.textContent = NOTES[i];
    var w = pg.querySelector(".wrap");
    w.insertBefore(n, w.firstChild);
  });

  // 3. Pita teks berjalan di bagian atas layar
  var mq = document.createElement("div"); mq.id = "tick";
  var unit = nama.toLowerCase() + " \u2665 12.12 \u2665 tanggal cantik \u2665 ", half = "";
  for (var k = 0; k < 10; k++) half += unit;
  var inn = document.createElement("div"); inn.textContent = half + half;
  mq.appendChild(inn); document.body.appendChild(mq);
  if (g && !RM) g.to(inn, { xPercent: -50, duration: 40, ease: "none", repeat: -1 });

  if (!g || RM) return;

  // 4. Percikan hati/bintang tiap membalik halaman
  document.addEventListener("pagechange", function () {
    for (var n = 0; n < 22; n++) {
      var p = document.createElement("div");
      p.textContent = n % 3 ? "\u2726" : "\u2665";
      p.style.cssText = "position:fixed;left:" + (Math.random() * innerWidth * 0.12) + "px;top:" + (Math.random() * innerHeight) +
        "px;z-index:26;pointer-events:none;color:" + ACC + ";font-size:" + (10 + Math.random() * 14) + "px";
      document.body.appendChild(p);
      g.to(p, { x: innerWidth * (0.3 + Math.random() * 0.6), y: (Math.random() - 0.5) * 200, rotation: Math.random() * 360,
        opacity: 0, duration: 1.1 + Math.random() * 0.6, ease: "power2.out",
        onComplete: (function (el) { return function () { el.remove(); }; })(p) });
    }
  });

  // 5. Not balok melayang dari tombol musik saat lagu diputar
  var mus = document.getElementById("mus");
  if (mus) setInterval(function () {
    if (!mus.classList.contains("on")) return;
    var r = mus.getBoundingClientRect(), n = document.createElement("div");
    n.textContent = ["\u266A", "\u266B", "\u266C"][Math.floor(Math.random() * 3)];
    n.style.cssText = "position:fixed;left:" + (r.left + 10 + Math.random() * 30) + "px;top:" + r.bottom +
      "px;z-index:29;pointer-events:none;color:" + ACC + ";font-size:" + (14 + Math.random() * 10) + "px";
    document.body.appendChild(n);
    g.to(n, { y: 120 + Math.random() * 80, x: (Math.random() - 0.5) * 80, opacity: 0, rotation: Math.random() * 60 - 30,
      duration: 2.2, ease: "sine.out", onComplete: function () { n.remove(); } });
  }, 650);
})();
