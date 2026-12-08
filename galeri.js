/* galeri.js: foto jatuh dari atas satu-satu, lalu perlahan jadi hitam-putih (seperti dihapus dari ingatan) */
(function () {
  "use strict";
  var page = document.getElementById("akhir");
  var figs = [].slice.call(document.querySelectorAll("#akhir .gal-grid figure"));
  if (!page || !figs.length) return;
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
    figs.forEach(function (f) { f.classList.add("drop", "bw"); });
    return;
  }
  var io = new IntersectionObserver(function (es) {
    if (!page.classList.contains("cur")) return;
    var n = 0;
    es.forEach(function (e) {
      if (!e.isIntersecting) return;
      var f = e.target; io.unobserve(f);
      setTimeout(function () { f.classList.add("drop"); }, n * 220);
      setTimeout(function () { f.classList.add("bw"); }, n * 220 + 1800);
      n++;
    });
  }, { threshold: 0.2 });
  figs.forEach(function (f) { io.observe(f); });
  // saat halaman galeri dibuka, cek ulang foto yang belum jatuh
  document.addEventListener("pagechange", function (e) {
    if (e.detail.page !== page) return;
    figs.forEach(function (f) {
      if (!f.classList.contains("drop")) { io.unobserve(f); io.observe(f); }
    });
  });
})();
