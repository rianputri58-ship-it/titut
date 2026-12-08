/* animasi.js: motion tambahan pakai GSAP dan Motion */
(function () {
  "use strict";
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  var g = window.gsap, M = window.Motion;
  var ACC = getComputedStyle(document.documentElement).getPropertyValue("--accent").trim() || "#b4455f";

  /* ===== GSAP ===== */
  if (g) {
    // intro halaman sampul
    g.set(".hero h1 em", { display: "inline-block" });
    g.from(".hero .tag", { y: -24, opacity: 0, duration: 1, ease: "power3.out" });
    g.from(".hero h1 em", { scale: 0.5, opacity: 0, rotation: -6, duration: 1.2, delay: 0.3, ease: "back.out(1.8)" });
    g.from(".hero .hint", { opacity: 0, duration: 1, delay: 2.6 });

    // gumpalan warna yang melayang pelan di tiap halaman
    document.querySelectorAll(".pg").forEach(function (sec, i) {
      var s = 220 + i * 30, b = document.createElement("div");
      b.style.cssText = "position:absolute;z-index:-1;pointer-events:none;border-radius:50%;filter:blur(60px);opacity:.14;" +
        "background:" + ACC + ";width:" + s + "px;height:" + s + "px;top:20%;" + (i % 2 ? "right:-60px;" : "left:-60px;");
      sec.appendChild(b);
      g.to(b, { y: 70, x: i % 2 ? -30 : 30, duration: 6 + i, yoyo: true, repeat: -1, ease: "sine.inOut" });
    });

    // label bab melebar tiap halaman dibuka
    document.addEventListener("pagechange", function (e) {
      var d = e.detail.page.querySelector(".date");
      if (d) g.fromTo(d, { letterSpacing: "0.5em", opacity: 0 }, { letterSpacing: "0.18em", opacity: 1, duration: 1.2, ease: "power3.out" });
    });

    // cahaya halus mengikuti kursor (perangkat dengan mouse)
    if (matchMedia("(pointer: fine)").matches) {
      var gl = document.createElement("div");
      gl.style.cssText = "position:fixed;left:0;top:0;width:260px;height:260px;margin:-130px 0 0 -130px;border-radius:50%;" +
        "pointer-events:none;z-index:2;background:radial-gradient(circle," + ACC + "33,transparent 65%)";
      document.body.appendChild(gl);
      var qx = g.quickTo(gl, "x", { duration: 0.6, ease: "power3" }), qy = g.quickTo(gl, "y", { duration: 0.6, ease: "power3" });
      addEventListener("pointermove", function (e) { qx(e.clientX); qy(e.clientY); });
    }

    // konfeti hati saat pesan dibuka
    var ob = document.getElementById("open");
    if (ob) ob.addEventListener("click", function () {
      var cols = [ACC, "#f6c9d3", "#ffd166", "#ffffff"];
      for (var i = 0; i < 50; i++) {
        var c = document.createElement("div");
        c.textContent = i % 2 ? "\u2665" : "\u2726";
        c.style.cssText = "position:fixed;left:" + innerWidth / 2 + "px;top:" + innerHeight * 0.6 + "px;z-index:40;pointer-events:none;" +
          "font-size:" + (10 + Math.random() * 16) + "px;color:" + cols[i % 4];
        document.body.appendChild(c);
        (function (el) {
          g.timeline({ onComplete: function () { el.remove(); } })
            .to(el, { x: (Math.random() - 0.5) * innerWidth * 0.9, y: -(150 + Math.random() * innerHeight * 0.5),
              rotation: Math.random() * 540 - 270, duration: 1.1 + Math.random() * 0.6, ease: "power2.out" })
            .to(el, { y: "+=" + innerHeight, opacity: 0, duration: 1.5, ease: "power1.in" });
        })(c);
      }
    });
  }

  /* ===== Motion ===== */
  if (M && M.animate) {
    var A = M.animate;
    // kotak hitung mundur memantul saat halaman 12.12 dibuka
    document.addEventListener("pagechange", function (e) {
      if (e.detail.page.id !== "confess") return;
      A(".count div", { opacity: [0, 1], y: [30, 0], scale: [0.8, 1] },
        { delay: M.stagger ? M.stagger(0.12) : 0, type: "spring", duration: 0.9, bounce: 0.4 });
    });
    A("#mus", { opacity: [0, 1], y: [-20, 0] }, { delay: 1.4, duration: 0.8 });
    var fr = document.querySelector(".flip .front");
    if (fr) {
      fr.addEventListener("pointerenter", function () { A(fr, { scale: 1.03 }, { type: "spring", duration: 0.5, bounce: 0.4 }); });
      fr.addEventListener("pointerleave", function () { A(fr, { scale: 1 }, { type: "spring", duration: 0.5, bounce: 0.3 }); });
    }
  }
})();
