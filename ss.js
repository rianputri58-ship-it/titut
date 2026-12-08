/* ss.js: bingkai screenshot chat ala layar HP (isi dari data-src; kosong = slot untuk diisi nanti) */
(function () {
  "use strict";
  document.querySelectorAll(".shot").forEach(function (el) {
    var src = el.getAttribute("data-src"), cap = el.getAttribute("data-cap") || "";
    var ph = document.createElement("div"); ph.className = "phone";
    if (src) {
      var im = new Image(); im.src = src; im.alt = cap; ph.appendChild(im);
      im.style.cursor = "zoom-in";
      im.addEventListener("click", function () {
        var lb = document.createElement("div"); lb.className = "lb";
        var big = new Image(); big.src = src; big.alt = cap;
        var tip = document.createElement("div"); tip.className = "lbtip"; tip.textContent = "ketuk untuk menutup";
        lb.appendChild(big); lb.appendChild(tip);
        lb.addEventListener("click", function () { lb.remove(); });
        document.body.appendChild(lb);
      });
    } else {
      ph.classList.add("empty");
      ph.innerHTML = "<span>\uFF0B</span><small>taruh screenshot chat di sini</small>";
      ph.addEventListener("click", function () {
        var inp = document.createElement("input"); inp.type = "file"; inp.accept = "image/*";
        inp.onchange = function () {
          var f = inp.files[0]; if (!f) return;
          var r = new FileReader();
          r.onload = function () { ph.classList.remove("empty"); ph.innerHTML = ""; var i2 = new Image(); i2.src = r.result; ph.appendChild(i2); };
          r.readAsDataURL(f);
        };
        inp.click();
      });
    }
    el.appendChild(ph);
    if (src) { var zh = document.createElement("div"); zh.className = "zh"; zh.textContent = "ketuk gambar untuk memperbesar"; el.appendChild(zh); }
    if (cap) { var c = document.createElement("div"); c.className = "scap"; c.textContent = cap; el.appendChild(c); }
  });

  // zoom foto galeri penutup
  document.addEventListener("click", function (e) {
    var im = e.target.closest && e.target.closest(".gal-grid img");
    if (!im) return;
    var lb = document.createElement("div"); lb.className = "lb fit";
    var big = new Image(); big.src = im.src;
    var tip = document.createElement("div"); tip.className = "lbtip"; tip.textContent = "ketuk untuk menutup";
    lb.appendChild(big); lb.appendChild(tip);
    lb.addEventListener("click", function () { lb.remove(); });
    document.body.appendChild(lb);
  });
})();
