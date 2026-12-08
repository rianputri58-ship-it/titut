/* intro.js: layar pembuka "ketuk untuk membuka" (sekaligus menyalakan lagu) */
(function () {
  "use strict";
  var RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var el = document.createElement("div");
  el.id = "intro"; el.setAttribute("role", "button"); el.tabIndex = 0; el.setAttribute("aria-label", "Ketuk untuk membuka");
  el.innerHTML = '<div class="env"><div class="paper">\uD83D\uDC8C</div><div class="flap"></div></div>' +
    '<div class="serif it1">Untuk <span id="inama"></span></div><div class="it2">ketuk untuk membuka</div>' +
    '<div class="it3">\uD83C\uDFA7 nyalakan suara biar lebih dapet</div>';
  document.body.appendChild(el);
  document.addEventListener("DOMContentLoaded", function () {
    var n = document.getElementById("nama");
    document.getElementById("inama").textContent = n ? n.textContent : "kamu";
  });
  var done = false;
  function open() {
    if (done) return; done = true;
    var mus = document.getElementById("mus");
    if (mus && !mus.classList.contains("on")) mus.click();   // ketukan ini yang mengizinkan lagu berbunyi
    el.classList.add("open");
    setTimeout(function () { el.classList.add("leave"); }, RM ? 0 : 1000);
    setTimeout(function () {
      el.remove();
      document.dispatchEvent(new CustomEvent("introdone"));
      if (window.gsap && !RM) gsap.from(".hero .wrap > *", { y: 30, opacity: 0, stagger: 0.15, duration: 0.9, ease: "power3.out" });
    }, RM ? 50 : 1800);
  }
  el.addEventListener("click", open);
  el.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(); } });
})();
