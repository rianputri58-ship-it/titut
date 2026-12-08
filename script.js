(function(){
  // ====== EDIT DI SINI ======
  var NAMA = "Puput";
  var TARGET = new Date(2026, 11, 12, 0, 0, 0); // 12 Desember 2026
  // ==========================
  document.getElementById("nama").textContent = NAMA;
  var nmEl = document.querySelector(".nm"); if(nmEl) nmEl.textContent = NAMA;

  var io = new IntersectionObserver(function(es){
    es.forEach(function(e){ if(e.isIntersecting && e.target.closest("section").classList.contains("cur")){ e.target.classList.add("on"); } });
  },{threshold:.3});
  document.querySelectorAll(".rv,.chat").forEach(function(el){ io.observe(el); });

  var bar = document.getElementById("bar");
  addEventListener("scroll",function(){
    var h = document.documentElement.scrollHeight - innerHeight;
    bar.style.width = (h>0 ? scrollY/h*100 : 0) + "%";
  },{passive:true});

  var hero = document.getElementById("hero");
  if(!matchMedia("(prefers-reduced-motion: reduce)").matches){
    for(var i=0;i<14;i++){
      var f = document.createElement("div");
      f.className="fl"; f.textContent = i%3 ? "♥" : "✦";
      f.style.left = Math.random()*100+"%";
      f.style.fontSize = (10+Math.random()*16)+"px";
      f.style.animationDuration = (9+Math.random()*9)+"s";
      f.style.animationDelay = (-Math.random()*12)+"s";
      hero.appendChild(f);
    }
  }

  var RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var ACC = getComputedStyle(document.documentElement).getPropertyValue("--accent").trim() || "#b4455f";

  // 0. Musik latar: About You
  var song = document.getElementById("song"), mPlay = false, fadeT = null;
  var mus = document.getElementById("mus"), mt = document.getElementById("mt");
  mus.title = "The 1975 \u2013 About You";
  function fade(to, done){
    clearInterval(fadeT);
    var n = 0;
    fadeT = setInterval(function(){
      n++;
      var v = song.volume, d = to - v;
      if(Math.abs(d) < .05 || n > 40){ try{ song.volume = to; }catch(e){} clearInterval(fadeT); if(done) done(); }
      else { try{ song.volume = Math.max(0, Math.min(1, v + (d > 0 ? .05 : -.05))); }catch(e){} }
    }, 80);
  }
  mus.addEventListener("click", function(){
    if(!mPlay){
      try{ song.volume = 0; }catch(e){}
      var pr = song.play();
      if(pr && pr.catch){ pr.catch(function(){ mt.textContent = "musik gagal diputar"; }); }
      fade(.8); mPlay = true;
      mus.classList.add("on"); mus.setAttribute("aria-pressed","true"); mt.textContent = "jeda musik";
    } else {
      mPlay = false;
      fade(0, function(){ if(!mPlay) song.pause(); });
      mus.classList.remove("on"); mus.setAttribute("aria-pressed","false"); mt.textContent = "\ud83c\udfb5 putar musik";
    }
  });
  document.addEventListener("visibilitychange", function(){
    if(!mPlay) return;
    if(document.hidden) song.pause(); else song.play();
  });

  // 1. Partikel melayang yang menjauh dari kursor/jari
  var cv = document.createElement("canvas"); cv.id = "fx"; document.body.prepend(cv);
  var cx = cv.getContext("2d"), W = 0, H = 0, pts = [], mx = -999, my = -999;
  function size(){ var r = devicePixelRatio || 1; W = innerWidth; H = innerHeight; cv.width = W*r; cv.height = H*r; cx.setTransform(r,0,0,r,0,0); }
  size(); addEventListener("resize", size);
  var N = Math.min(44, Math.floor(innerWidth/22));
  for(var q=0;q<N;q++){ pts.push({x:Math.random()*W, y:Math.random()*H, r:1+Math.random()*2.2, v:.15+Math.random()*.4, a:Math.random()*6.28, s:.4+Math.random()*.9, h:Math.random()<.25}); }
  function loop(){
    cx.clearRect(0,0,W,H); cx.fillStyle = ACC;
    for(var k=0;k<pts.length;k++){
      var p = pts[k];
      p.y -= p.v; p.a += .01; p.x += Math.sin(p.a)*.35;
      var dx = p.x-mx, dy = p.y-my, d = Math.sqrt(dx*dx+dy*dy);
      if(d < 110 && d > 0){ p.x += dx/d*2.2; p.y += dy/d*2.2; }
      if(p.y < -12){ p.y = H+12; p.x = Math.random()*W; }
      cx.globalAlpha = .12 + .22*Math.abs(Math.sin(p.a*p.s*3));
      if(p.h){ cx.font = (p.r*6+6)+"px serif"; cx.fillText("♥", p.x, p.y); }
      else { cx.beginPath(); cx.arc(p.x, p.y, p.r, 0, 6.283); cx.fill(); }
    }
    requestAnimationFrame(loop);
  }
  if(!RM) loop();

  // 2. Jejak kilau mengikuti kursor/jari
  var lastSp = 0;
  addEventListener("pointermove", function(e){
    mx = e.clientX; my = e.clientY;
    var t = Date.now();
    if(RM || t - lastSp < 45) return;
    lastSp = t;
    var s = document.createElement("div");
    s.className = "sp"; s.textContent = Math.random() < .5 ? "✦" : "♥";
    s.style.left = e.clientX+"px"; s.style.top = e.clientY+"px";
    s.style.fontSize = (8+Math.random()*10)+"px";
    s.style.setProperty("--dx", (Math.random()*40-20)+"px");
    document.body.appendChild(s);
    setTimeout(function(){ s.remove(); }, 900);
  }, {passive:true});

  // 3. Ledakan hati kecil tiap klik/ketuk
  document.addEventListener("click", function(e){
    if(RM) return;
    for(var j=0;j<9;j++){
      var h = document.createElement("div"), ang = Math.random()*6.283, dist = 40+Math.random()*60;
      h.className = "bh"; h.textContent = "♥";
      h.style.left = e.clientX+"px"; h.style.top = e.clientY+"px";
      h.style.fontSize = (10+Math.random()*12)+"px";
      h.style.setProperty("--tx", Math.cos(ang)*dist+"px");
      h.style.setProperty("--ty", Math.sin(ang)*dist+"px");
      document.body.appendChild(h);
      setTimeout(function(el){ el.remove(); }, 1000, h);
    }
  });

  // 4. Teks pembuka diketik satu-satu
  var tw = document.getElementById("tw"), full = tw.textContent;
  if(RM){ tw.classList.add("done"); }
  else {
    tw.textContent = ""; var ti = 0;
    function startT(){ setTimeout(function t(){
      ti++; tw.textContent = full.slice(0, ti);
      if(ti < full.length) setTimeout(t, 38+Math.random()*40); else tw.classList.add("done");
    }, 300); }
    if(document.getElementById("intro")) document.addEventListener("introdone", startT, {once:true}); else startT();
  }

  // 5. Judul bab muncul kata per kata
  if(!RM){
    document.querySelectorAll(".chap h2").forEach(function(hd){
      var words = hd.textContent.split(" "); hd.textContent = "";
      words.forEach(function(wd, n){
        var sp = document.createElement("span");
        sp.className = "w"; sp.textContent = wd; sp.style.transitionDelay = (n*0.14)+"s";
        hd.appendChild(sp); hd.appendChild(document.createTextNode(" "));
      });
    });
  }

  // 6. Kartu miring mengikuti kursor
  if(!RM){
    document.querySelectorAll(".card").forEach(function(c){
      c.addEventListener("pointermove", function(e){
        var r = c.getBoundingClientRect(), x = (e.clientX-r.left)/r.width-.5, y = (e.clientY-r.top)/r.height-.5;
        c.style.transform = "perspective(700px) rotateX("+(-y*5)+"deg) rotateY("+(x*6)+"deg)";
      });
      c.addEventListener("pointerleave", function(){ c.style.transform = ""; });
    });
  }

  // 7. Judul awal bergeser pelan & memudar saat digulir
  var h1 = document.querySelector(".hero h1");
  addEventListener("scroll", function(){
    if(RM) return;
    var y = scrollY;
    if(y < innerHeight){ h1.style.transform = "translateY("+(y*.25)+"px)"; h1.style.opacity = 1 - y/innerHeight*.9; }
  }, {passive:true});

  // 8. Poster/foto di samping tiap bab (isi 's' dengan foto, 'c' = keterangan)
  var POSTERS = [
    [ {c:"awal kita kenal", s:"foto/1.jpg"}, {c:"ternyata satu sekolah", s:"foto/2.jpg"} ],
    [ {c:"hari-hari itu", s:"foto/3.jpg"}, {c:"lagi mikirin apa ya?", s:"foto/4.jpg"} ],
    [ {c:"yang paling kusuka", s:"foto/5.jpg"}, {c:"gemesnya kamu", s:"foto/6.jpg"} ],
    [ {c:"lalu jadi asing", s:"foto/7.jpg"} ]
  ];
  var io2 = new IntersectionObserver(function(es){
    es.forEach(function(e){ if(e.isIntersecting && e.target.closest("section").classList.contains("cur")){ e.target.classList.add("on"); } });
  },{threshold:.2});
  function pick(ph){
    ph.addEventListener("click", function(){
      var inp = document.createElement("input"); inp.type = "file"; inp.accept = "image/*";
      inp.onchange = function(){
        var f = inp.files[0]; if(!f) return;
        var r = new FileReader();
        r.onload = function(){ ph.innerHTML = ""; var im = new Image(); im.src = r.result; ph.appendChild(im); ph.style.cursor = "default"; };
        r.readAsDataURL(f);
      };
      inp.click();
    });
  }
  document.querySelectorAll(".chap .wrap, .strangers .wrap").forEach(function(wr, idx){
    var set = POSTERS[idx]; if(!set) return;
    var sd = document.createElement("div"); sd.className = "sides";
    set.forEach(function(it, k){
      var po = document.createElement("div");
      po.className = "poster" + (wr.parentNode.classList.contains("strangers") ? " gray" : "");
      po.style.setProperty("--r", (k ? 5 : -4) + "deg");
      var pi = document.createElement("div"); pi.className = "pi";
      var ph = document.createElement("div"); ph.className = "ph";
      if(it.s){ var im = document.createElement("img"); im.src = it.s; im.alt = it.c; ph.appendChild(im); ph.style.cursor = "default"; }
      else { ph.innerHTML = "<span style=\"font-size:1.8rem\">\u2665</span><span>foto kita di sini</span>"; pick(ph); }
      var cp = document.createElement("div"); cp.className = "cap"; cp.textContent = it.c;
      pi.appendChild(ph); pi.appendChild(cp); po.appendChild(pi); sd.appendChild(po); io2.observe(po);
    });
    wr.appendChild(sd);
  });

  // 9. Stiker kecil biar lebih rame
  var STK = ["\u273f","\u2661","\u2726","\u2601"];
  var POS = [["left:6%","top:10%"],["right:7%","top:18%"],["left:10%","bottom:9%"],["right:12%","bottom:14%"]];
  document.querySelectorAll(".chap, .strangers").forEach(function(sec, i){
    for(var u=0; u<POS.length; u++){
      var st = document.createElement("div"); st.className = "stk";
      st.textContent = STK[(i+u)%STK.length];
      st.style.cssText = POS[u][0] + ";" + POS[u][1] + ";animation-delay:" + (-u*1.1) + "s";
      sec.appendChild(st);
    }
  });

  var btn = document.getElementById("open"), box = document.getElementById("confession");
  var preview = location.hash === "#preview";
  function tick(){
    var diff = TARGET - new Date();
    if(diff <= 0 || preview){
      ["d","h","m","s"].forEach(function(i){ document.getElementById(i).textContent = "0"; });
      btn.disabled = false;
      document.getElementById("status").textContent = (preview && diff>0) ? "Mode pratinjau: pesan sudah bisa dibuka." : "udah tanggalnya. buka aja.";
      return;
    }
    var s = Math.floor(diff/1000);
    document.getElementById("d").textContent = Math.floor(s/86400);
    document.getElementById("h").textContent = Math.floor(s%86400/3600);
    document.getElementById("m").textContent = Math.floor(s%3600/60);
    var se = document.getElementById("s"); se.textContent = s%60; se.classList.remove("pop"); void se.offsetWidth; se.classList.add("pop");
    setTimeout(tick,1000);
  }
  tick();

  function petals(){
    if(matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    for(var i=0;i<26;i++){
      var p = document.createElement("div");
      p.className="petal"; p.textContent="❀";
      p.style.left = Math.random()*100+"vw";
      p.style.fontSize = (12+Math.random()*14)+"px";
      p.style.animationDuration = (5+Math.random()*5)+"s";
      p.style.animationDelay = (Math.random()*3)+"s";
      document.body.appendChild(p);
      setTimeout(function(el){ el.remove(); },12000,p);
    }
  }
  var fl = document.getElementById("flip"), fr = fl.querySelector(".front");
  fr.addEventListener("click",function(){ fl.classList.add("on"); });
  fr.addEventListener("keydown",function(e){ if(e.key==="Enter"||e.key===" "){ e.preventDefault(); fl.classList.add("on"); } });
  document.getElementById("unflip").addEventListener("click",function(){ fl.classList.remove("on"); });

  btn.addEventListener("click",function(){
    box.classList.add("show");
    document.body.classList.add("msg-open"); document.dispatchEvent(new CustomEvent("msgopen"));
    btn.style.display="none";
    petals();
    box.scrollIntoView({behavior:"smooth",block:"start"});
    var pio = new IntersectionObserver(function(es){
      var n = 0;
      es.forEach(function(e){
        if(e.isIntersecting){ e.target.style.transitionDelay = (n++*0.4)+"s"; e.target.classList.add("in"); pio.unobserve(e.target); }
      });
    },{threshold:.25});
    box.querySelectorAll("p,.gal").forEach(function(p){ pio.observe(p); });
  });
})();
