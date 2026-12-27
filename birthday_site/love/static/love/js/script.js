/* ============================================================
   script.js  (password page + wish page)
   ============================================================ */

// ---- Rising hearts (both pages) ----
(function () {
  "use strict";
  var boxes = document.querySelectorAll(".hearts");
  if (!boxes.length) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  boxes.forEach(function (box) {
    var count = Number(box.dataset.count) || (window.innerWidth < 600 ? 20 : 36);
    for (var i = 0; i < count; i++) {
      var h = document.createElement("span");
      var size = 12 + Math.random() * 30;
      h.className = "h c" + (i % 4) + (size < 20 ? " far" : "");
      h.textContent = "\u2665";
      h.style.setProperty("--x", (Math.random() * 100).toFixed(1) + "%");
      h.style.setProperty("--s", size.toFixed(0) + "px");
      h.style.setProperty("--d", (9 + Math.random() * 10).toFixed(1) + "s");
      h.style.setProperty("--delay", "-" + (Math.random() * 18).toFixed(1) + "s");
      h.style.setProperty("--sway", (Math.random() * 80 - 40).toFixed(0) + "px");
      box.appendChild(h);
    }
  });
})();

// ---- Show / hide password ----
(function () {
  var eye = document.getElementById("pw-eye");
  var pw = document.getElementById("password");
  if (!eye || !pw) return;
  eye.addEventListener("click", function () {
    var show = pw.type === "password";
    pw.type = show ? "text" : "password";
    eye.textContent = show ? "hide" : "show";
    eye.setAttribute("aria-label", show ? "Hide password" : "Show password");
  });
})();

// ---- Reveal chapters on scroll ----
(function () {
  var items = document.querySelectorAll(".reveal");
  if (!items.length) return;
  if (!("IntersectionObserver" in window)) {
    items.forEach(function (el) { el.classList.add("in"); });
    return;
  }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
    });
  }, { threshold: 0.15, rootMargin: "0px 0px -40px 0px" });
  items.forEach(function (el) { io.observe(el); });
})();

// ---- Song toggle ----
(function () {
  var btn = document.getElementById("song-btn");
  var audio = document.getElementById("song");
  if (!btn || !audio) return;
  btn.addEventListener("click", function () {
    if (audio.paused) {
      audio.volume = 0.5;
      var p = audio.play();
      if (p && p.catch) p.catch(function () {});
      btn.classList.add("playing");
      btn.setAttribute("aria-pressed", "true");
    } else {
      audio.pause();
      btn.classList.remove("playing");
      btn.setAttribute("aria-pressed", "false");
    }
  });
})();

// ---- Date code boxes (DD / MM) ----
(function () {
  var form = document.getElementById("vault");
  if (!form) return;
  var boxes = [].slice.call(form.querySelectorAll(".code-box"));
  var hidden = document.getElementById("password");
  var card = document.querySelector(".gate-card");
  if (!boxes.length || !hidden) return;

  function sync() {
    hidden.value = boxes.map(function (b) { return b.value; }).join("");
  }

  boxes.forEach(function (box, i) {
    box.addEventListener("input", function () {
      box.value = box.value.replace(/\D/g, "").slice(-1);
      sync();
      if (box.value && boxes[i + 1]) boxes[i + 1].focus();
    });

    box.addEventListener("keydown", function (e) {
      if (e.key === "Backspace" && !box.value && boxes[i - 1]) {
        e.preventDefault();
        boxes[i - 1].value = "";
        boxes[i - 1].focus();
        sync();
      } else if (e.key === "ArrowLeft" && boxes[i - 1]) {
        boxes[i - 1].focus();
      } else if (e.key === "ArrowRight" && boxes[i + 1]) {
        boxes[i + 1].focus();
      }
    });

    box.addEventListener("focus", function () { box.select(); });

    // pasting "28/12" or "2812" fills all boxes
    box.addEventListener("paste", function (e) {
      e.preventDefault();
      var digits = ((e.clipboardData || window.clipboardData).getData("text") || "")
        .replace(/\D/g, "").slice(0, boxes.length);
      digits.split("").forEach(function (d, j) { boxes[j].value = d; });
      sync();
      boxes[Math.min(digits.length, boxes.length - 1)].focus();
    });
  });

  form.addEventListener("submit", function (e) {
    sync();
    if (hidden.value.length < boxes.length) {
      e.preventDefault();
      var empty = boxes.filter(function (b) { return !b.value; })[0];
      if (empty) empty.focus();
      if (card) {
        card.classList.remove("shake");
        void card.offsetWidth;          // restart the shake animation
        card.classList.add("shake");
      }
    }
  });
})();

// ---- Heart tree (wish page) ----
(function () {
  "use strict";

  var tree = document.getElementById("tree");
  var canopy = document.getElementById("canopy");
  if (!tree || !canopy || tree.dataset.initialized === "true") return;
  tree.dataset.initialized = "true";

  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var HEART = "\u2665";
  var COLORS = [
    "#ff4081", "#ff1744", "#ff80ab", "#ff9800", "#ffc107", "#e91e63",
    "#ff5722", "#f48fb1", "#ffcc80", "#ec407a", "#d946ef", "#ffb300"
  ];
  function rand(a, b) { return a + Math.random() * (b - a); }
  function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }

  /* ---- the heart outline (classic parametric heart) ---- */
  function outlinePoint(t) {
    return {
      x: 16 * Math.pow(Math.sin(t), 3),
      y: 13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)
    };
  }
  var poly = [], i, ymin = 99, ymax = -99;
  for (i = 0; i < 240; i++) {
    var q = outlinePoint((i / 240) * Math.PI * 2);
    poly.push(q);
    if (q.y < ymin) ymin = q.y;
    if (q.y > ymax) ymax = q.y;
  }
  var H = ymax - ymin;                       // about 29 units tall, 32 wide
  canopy.style.aspectRatio = (32 / H).toFixed(3);

  // point-in-polygon (ray casting) so interior hearts never leave the shape
  function inside(x, y) {
    var c = false;
    for (var a = 0, b = poly.length - 1; a < poly.length; b = a++) {
      var pa = poly[a], pb = poly[b];
      if ((pa.y > y) !== (pb.y > y) &&
          x < ((pb.x - pa.x) * (y - pa.y)) / (pb.y - pa.y) + pa.x) c = !c;
    }
    return c;
  }
  // heart units -> percentages of the canopy box
  function toPct(x, y) {
    return { x: 50 + (x / 16) * 47, y: 3 + ((ymax - y) / H) * 94 };
  }
  function interiorPoint() {
    for (var n = 0; n < 400; n++) {
      var x = rand(-16, 16), y = rand(ymin, ymax);
      if (inside(x, y)) return toPct(x, y);
    }
    return toPct(0, 0);
  }
  function edgePoint() {
    var o = outlinePoint(rand(0, Math.PI * 2));
    return toPct(o.x * rand(0.97, 1.0), o.y * rand(0.97, 1.0));
  }

  /* ---- canopy: crisp outline + dense fill, blooming bottom to top ---- */
  function buildCanopy() {
    canopy.replaceChildren();
    var mobile = window.innerWidth < 600;
    var total = mobile ? 380 : 560;
    var edge = mobile ? 110 : 160;                           // hearts that trace the outline
    var k = Math.max(0.7, tree.offsetWidth / 440);           // scale sizes with tree width
    var frag = document.createDocumentFragment();

    for (var n = 0; n < total; n++) {
      var onEdge = n < edge;
      var p = onEdge ? edgePoint() : interiorPoint();
      var s = document.createElement("span");
      s.className = "lv";
      s.textContent = HEART;
      s.style.setProperty("--x", p.x.toFixed(1) + "%");
      s.style.setProperty("--y", p.y.toFixed(1) + "%");
      var size = (onEdge ? rand(13, 20) : rand(11, 22)) * k;
      s.style.setProperty("--s", size.toFixed(1) + "px");
      s.style.setProperty("--c", pick(COLORS));
      s.style.setProperty("--r", rand(-30, 30).toFixed(0) + "deg");
      var delay = reduced ? 0 : 1.8 + ((100 - p.y) / 100) * 2.2 + rand(0, 0.5);
      s.style.setProperty("--delay", delay.toFixed(2) + "s");
      frag.appendChild(s);
    }
    canopy.appendChild(frag);
  }

  /* ---- hearts that drift down from the canopy to the ground ---- */
  var alive = 0;
  function dropHeart() {
    if (!tree.isConnected || document.hidden || alive > 40) return;

    var p = interiorPoint();
    var h = document.createElement("span");
    h.className = "fall";
    h.textContent = HEART;

    var px = canopy.offsetLeft + (p.x / 100) * canopy.offsetWidth;
    var py = canopy.offsetTop + (p.y / 100) * canopy.offsetHeight;
    h.style.left = px + "px";
    h.style.top = py + "px";

    var t = rand(4.5, 7);
    h.style.setProperty("--s", (rand(13, 22) * Math.max(0.7, tree.offsetWidth / 440)).toFixed(0) + "px");
    h.style.setProperty("--c", pick(COLORS));
    h.style.setProperty("--t", t.toFixed(1) + "s");
    h.style.setProperty("--dx", rand(-60, 60).toFixed(0) + "px");
    h.style.setProperty("--fall", Math.max(60, tree.offsetHeight - py - 10).toFixed(0) + "px");
    h.style.setProperty("--spin", rand(-200, 200).toFixed(0) + "deg");

    var done = false;
    function cleanup() { if (done) return; done = true; h.remove(); alive--; }
    h.addEventListener("animationend", cleanup, { once: true });
    window.setTimeout(cleanup, t * 1000 + 500);

    tree.appendChild(h);
    alive++;
  }

  buildCanopy();
  if (reduced) return;

  window.setTimeout(function () {
    var timer = window.setInterval(function () {
      if (!tree.isConnected) { window.clearInterval(timer); return; }
      dropHeart();
    }, 600);
  }, 5000);
})();

// ---- Gallery lightbox ----
(function () {
  var box = document.getElementById("lightbox");
  var grid = document.querySelector(".moments-grid, .gallery-grid");
  if (!box || !grid) return;
  var img = box.querySelector("img");
  var cap = box.querySelector("p");
  var close = box.querySelector(".lb-close");

  function open(src, alt, text) {
    img.src = src; img.alt = alt || "";
    cap.textContent = text || "";
    box.hidden = false;
    document.body.style.overflow = "hidden";
    close.focus();
  }
  function shut() {
    box.hidden = true; img.removeAttribute("src");
    document.body.style.overflow = "";
  }

  grid.addEventListener("click", function (e) {
    var frame = e.target.closest(".moment, .frame");
    if (!frame) return;
    var pic = frame.querySelector("img");
    if (!pic) return;                       // placeholder frame
    var fc = frame.querySelector("figcaption");
    open(pic.currentSrc || pic.src, pic.alt, fc ? fc.textContent : "");
  });
  box.addEventListener("click", function (e) { if (e.target !== img) shut(); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !box.hidden) shut(); });
})();


// ---- String Confession (optimised: sprite atlas, lazy start, adaptive quality) ----
(function () {
  "use strict";
  var sec = document.getElementById("confession");
  if (!sec) return;
  var canvas = sec.querySelector("canvas");
  var ctx = canvas && canvas.getContext("2d");
  if (!ctx) return;

  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var TEXT = ((sec.dataset.text || "I Love You My Sweetheart").replace(/\s+/g, " ").trim()) + " ";
  var COLORS = ["#c2185b", "#d81b60", "#e91e63", "#ad1457", "#ec407a", "#b71c3c"];

  // quality levels: the script drops to a lighter level by itself if the device is slow
  var MULT = [1, 0.6, 0.38];
  var DPR_CAP = [2, 1.5, 1];
  var level = 0;

  var W = 0, H = 0, dpr = 1, seg = 12, fsz = 12, lastW = 0;
  var strands = [], mouse = { x: -999, y: -999, on: false };
  var atlas = null, cw = 0, chh = 0, charIndex = {};
  var built = false, visible = false, raf = 0, lastTs = 0, t = 0;
  var frames = 0, costAvg = 0, dtAvg = 0, minDt = 14;

  /* ---------- glyph atlas: every letter x colour drawn once ---------- */
  function buildAtlas() {
    var chars = [], k;
    charIndex = {};
    for (k = 0; k < TEXT.length; k++) {
      var c = TEXT.charAt(k);
      if (c !== " " && charIndex[c] === undefined) { charIndex[c] = chars.length; chars.push(c); }
    }
    cw = Math.ceil(fsz * 1.15 * dpr) + 2;
    chh = Math.ceil(fsz * 1.4 * dpr) + 2;
    atlas = document.createElement("canvas");
    atlas.width = cw * Math.max(1, chars.length);
    atlas.height = chh * COLORS.length;
    var a = atlas.getContext("2d");
    a.font = "600 " + (fsz * dpr) + "px Jost, system-ui, sans-serif";
    a.textAlign = "center";
    a.textBaseline = "middle";
    for (var r = 0; r < COLORS.length; r++) {
      a.fillStyle = COLORS[r];
      for (var q = 0; q < chars.length; q++) a.fillText(chars[q], q * cw + cw / 2, r * chh + chh / 2);
    }
  }

  /* ---------- build the strands for the current size ---------- */
  function build() {
    var rect = canvas.getBoundingClientRect();
    W = rect.width; H = rect.height;
    if (!W || !H) return;
    lastW = W;

    var mobile = W < 600;
    minDt = mobile ? 30 : 14;                               // ~30fps on phones, ~60fps on desktop
    dpr = Math.min(window.devicePixelRatio || 1, DPR_CAP[level]);
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);

    // keep the total number of letters under a cap, then spread them out evenly
    var cap = (mobile ? 520 : 1000) * MULT[level];
    var gap = mobile ? 16 : 15;
    seg = mobile ? 12 : 12.5;
    fsz = mobile ? 11 : 12;
    var span = W * 0.86;
    var est = (span / gap) * ((H - 34) / seg) * 0.9;
    if (est > cap) {
      var f = Math.sqrt(est / cap);
      gap *= f; seg *= f;
      fsz *= Math.min(1 + (f - 1) * 0.6, 1.4);
    }

    buildAtlas();

    var n = Math.max(8, Math.floor(span / gap));
    var step = span / (n - 1);
    var left = W * 0.07;
    var maxLen = Math.floor((H - 34) / seg);

    strands = [];
    for (var i = 0; i < n; i++) {
      var len = Math.max(8, maxLen - Math.round(3 + 3 * Math.sin(i * 0.42) + 2 * Math.sin(i * 0.17 + 1)));
      var x = left + i * step, pts = [], idx = [];
      for (var j = 0; j < len; j++) {
        pts.push({ x: x, y: 16 + j * seg, ox: x, oy: 16 + j * seg });
        var ch = TEXT.charAt((i * 3 + j) % TEXT.length);
        idx.push(ch === " " ? -1 : charIndex[ch]);
      }
      strands.push({ pts: pts, idx: idx, ax: x, ay: 16, row: i % COLORS.length });
    }

    frames = 0; costAvg = 0; dtAvg = 0;
    if (reduced) { for (var s = 0; s < 140; s++) simulate(true); draw(); }
    else draw();
  }

  /* ---------- physics ---------- */
  function simulate(calm) {
    t += 0.016;
    var R = Math.max(60, seg * 5.5), R2 = R * R;
    for (var s = 0; s < strands.length; s++) {
      var S = strands[s], P = S.pts, len = P.length, j, p;

      for (j = 1; j < len; j++) {
        p = P[j];
        var vx = (p.x - p.ox) * 0.985, vy = (p.y - p.oy) * 0.985;
        p.ox = p.x; p.oy = p.y;
        var k = j / len;
        var wind = calm ? 0 :
          (Math.sin(t * 1.1 + p.x * 0.012 + j * 0.08) * 0.22 + Math.sin(t * 0.5 + p.x * 0.004) * 0.12) * k;
        p.x += vx + wind;
        p.y += vy + 0.32;

        if (mouse.on) {
          var dx = p.x - mouse.x, dy = p.y - mouse.y, d2 = dx * dx + dy * dy;
          if (d2 < R2 && d2 > 0.01) {
            var d = Math.sqrt(d2), fo = (1 - d / R) * 3.2;
            p.x += (dx / d) * fo;
            p.y += (dy / d) * fo * 0.4;
          }
        }
      }

      for (var it = 0; it < 3; it++) {
        P[0].x = S.ax; P[0].y = S.ay;
        for (j = 1; j < len; j++) {
          var a = P[j - 1], b = P[j];
          var ddx = b.x - a.x, ddy = b.y - a.y;
          var dist = Math.sqrt(ddx * ddx + ddy * ddy) || 0.0001;
          var diff = (dist - seg) / dist;
          if (j === 1) { b.x -= ddx * diff; b.y -= ddy * diff; }
          else {
            a.x += ddx * diff * 0.5; a.y += ddy * diff * 0.5;
            b.x -= ddx * diff * 0.5; b.y -= ddy * diff * 0.5;
          }
        }
      }
    }
  }

  /* ---------- drawing: one drawImage per letter (no fillText) ---------- */
  function draw() {
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);
    if (!strands.length) return;

    var x0 = strands[0].ax - 10, x1 = strands[strands.length - 1].ax + 10;
    ctx.strokeStyle = "#c9a15a"; ctx.lineWidth = 3; ctx.lineCap = "round";
    ctx.beginPath(); ctx.moveTo(x0, 8); ctx.lineTo(x1, 8); ctx.stroke();

    var dw = cw / dpr, dh = chh / dpr, hw = dw / 2, hh = dh / 2;
    for (var s = 0; s < strands.length; s++) {
      var S = strands[s], P = S.pts, I = S.idx, row = S.row * chh;
      for (var j = 0; j < P.length; j++) {
        var q = I[j];
        if (q < 0) continue;
        ctx.drawImage(atlas, q * cw, row, cw, chh, P[j].x - hw, P[j].y - hh, dw, dh);
      }
    }
  }

  /* ---------- loop with frame cap + automatic quality drop ---------- */
  function frame(ts) {
    raf = 0;
    if (!visible || document.hidden) return;
    raf = requestAnimationFrame(frame);

    var dt = ts - lastTs;
    if (dt < minDt) return;
    lastTs = ts;

    var t0 = performance.now();
    var steps = Math.min(3, Math.max(1, Math.round(dt / 16.7)));
    for (var i = 0; i < steps; i++) simulate(false);
    draw();

    costAvg = costAvg * 0.9 + (performance.now() - t0) * 0.1;
    dtAvg = dtAvg * 0.9 + Math.min(dt, 120) * 0.1;
    frames++;
    if (frames > 60 && level < 2 && (costAvg > 8 || dtAvg > minDt * 1.8)) {
      level++;
      build();                                              // lighter version
    }
  }
  function start() {
    if (raf || reduced || !built) return;
    lastTs = performance.now();
    raf = requestAnimationFrame(frame);
  }

  /* ---------- pointer (mouse + touch) ---------- */
  function setPointer(e) {
    var r = canvas.getBoundingClientRect();
    mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top; mouse.on = true;
  }
  if (!reduced) {
    canvas.addEventListener("pointermove", setPointer, { passive: true });
    canvas.addEventListener("pointerdown", setPointer, { passive: true });
    canvas.addEventListener("pointerleave", function () { mouse.on = false; });
    canvas.addEventListener("pointercancel", function () { mouse.on = false; });
    canvas.addEventListener("pointerup", function (e) { if (e.pointerType !== "mouse") mouse.on = false; });
  }

  /* ---------- lazy: nothing runs until the section is near the screen ---------- */
  function onVisible(v) {
    visible = v;
    if (v) {
      if (!built) { built = true; build(); }
      start();
    }
  }
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(function (entries) {
      onVisible(entries[0].isIntersecting);
    }, { rootMargin: "150px 0px", threshold: 0 }).observe(sec);
  } else { onVisible(true); }

  document.addEventListener("visibilitychange", function () { if (!document.hidden && visible) start(); });

  // rebuild only when the WIDTH really changes (phone address bars change the height only)
  var rt;
  function onResize() {
    if (!built) return;
    clearTimeout(rt);
    rt = setTimeout(function () {
      if (Math.abs(canvas.getBoundingClientRect().width - lastW) > 1) build();
    }, 150);
  }
  if ("ResizeObserver" in window) new ResizeObserver(onResize).observe(canvas);
  else window.addEventListener("resize", onResize);

  // once the web font is ready, redraw the letters with it
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(function () { if (built) { buildAtlas(); if (reduced) draw(); } });
  }
})();


// ---- Moments background: glittering particle love-heart (light canvas, lazy, adaptive) ----
(function () {
  "use strict";
  var sec = document.getElementById("moments");
  if (!sec) return;
  var canvas = sec.querySelector(".moments-bg");
  var ctx = canvas && canvas.getContext("2d");
  if (!ctx) return;

  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var COLORS = ["#ff4d79", "#ff80ab", "#ffc1d4", "#ff1744", "#ffffff", "#ff6f91"];
  var MULT = [1, 0.6, 0.35];          // quality levels (auto-drops on slow devices)
  var DPR_CAP = [1.5, 1.25, 1];
  var level = 0;

  var W = 0, H = 0, dpr = 1, u = 10, cx = 0, cy = 0, lastW = 0;
  var ring = [], M = 900, P = [], D = [], sprites = [], glow = null;
  var built = false, visible = false, raf = 0, lastTs = 0, time = 0, grow = 0;
  var minDt = 14, frames = 0, costAvg = 0, dtAvg = 0;

  function rand(a, b) { return a + Math.random() * (b - a); }

  /* ---- classic heart curve, resampled to evenly spaced points ---- */
  function outline(t) {
    return {
      x: 16 * Math.pow(Math.sin(t), 3),
      y: 13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)
    };
  }
  function buildRing() {
    var N = 1600, raw = [], cum = [0], i;
    for (i = 0; i <= N; i++) {
      raw.push(outline((i / N) * Math.PI * 2));
      if (i) cum.push(cum[i - 1] + Math.hypot(raw[i].x - raw[i - 1].x, raw[i].y - raw[i - 1].y));
    }
    var total = cum[N], j = 0;
    ring = [];
    for (var k = 0; k < M; k++) {
      var target = (k / M) * total;
      while (j < N - 1 && cum[j + 1] < target) j++;
      var f = (target - cum[j]) / ((cum[j + 1] - cum[j]) || 1);
      var x = raw[j].x + (raw[j + 1].x - raw[j].x) * f;
      var y = raw[j].y + (raw[j + 1].y - raw[j].y) * f;
      var nx = x, ny = y + 2.5, nl = Math.hypot(nx, ny) || 1;       // outward direction
      ring.push({ x: x, y: y, nx: nx / nl, ny: ny / nl });
    }
  }

  /* ---- soft glow sprites (drawn once) ---- */
  function makeSprite(color) {
    var s = document.createElement("canvas");
    s.width = s.height = 32;
    var g = s.getContext("2d");
    var gr = g.createRadialGradient(16, 16, 0, 16, 16, 16);
    gr.addColorStop(0, color);
    gr.addColorStop(0.25, color);
    gr.addColorStop(1, "rgba(0,0,0,0)");
    g.fillStyle = gr;
    g.fillRect(0, 0, 32, 32);
    return s;
  }

  /* ---- particles ---- */
  function buildParticles() {
    var mobile = window.innerWidth < 600;
    var count = Math.round((mobile ? 380 : 700) * MULT[level]);
    var dust = Math.round((mobile ? 40 : 80) * MULT[level]);
    var i;
    P = [];
    for (i = 0; i < count; i++) {
      var off = (Math.random() + Math.random() + Math.random() - 1.5) * 1.1;
      if (Math.random() < 0.12) off = Math.abs(off) * 3 + 0.4;        // a few sparks float outside
      P.push({
        idx: Math.floor(Math.random() * M),
        d: 0,
        off: off,
        size: 0.8 + Math.pow(Math.random(), 2) * 2.4,
        c: Math.random() < 0.55 ? 0 : Math.floor(Math.random() * COLORS.length),
        ph: Math.random() * 6.283,
        spd: 1 + Math.random() * 2.5,
        amp: 0.12 + Math.random() * 0.3,
        base: 0.35 + Math.random() * 0.55
      });
      P[i].d = Math.abs(P[i].idx / M - 0.5) * 2;                      // 0 at bottom tip, 1 at top notch
    }
    D = [];
    for (i = 0; i < dust; i++) {
      D.push({
        x: Math.random(), y: Math.random(),
        vx: rand(-6, 6), vy: -rand(4, 16),
        size: rand(0.8, 2.2), c: Math.random() < 0.6 ? 1 : 4,
        ph: Math.random() * 6.283, spd: rand(0.8, 2.2), base: rand(0.25, 0.7)
      });
    }
  }

  /* ---- layout (cheap; particles are size-independent) ---- */
  function layout() {
    var r = sec.getBoundingClientRect();
    W = r.width; H = r.height;
    if (!W || !H) return;
    lastW = W;
    dpr = Math.min(window.devicePixelRatio || 1, DPR_CAP[level]);
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    u = Math.min((W * 0.95) / 32, (H * 0.88) / 29);                   // heart fills the section
    cx = W / 2; cy = H * 0.5;
    minDt = W < 600 ? 30 : 14;
  }

  function init() {
    buildRing();
    sprites = COLORS.map(makeSprite);
    glow = makeSprite("#ff5a8a");
    buildParticles();
    layout();
    frames = 0; costAvg = 0; dtAvg = 0;
    if (reduced) { grow = 1.5; draw(0); }
  }

  /* ---- drawing ---- */
  function draw(dt) {
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);
    ctx.globalCompositeOperation = "lighter";

    var h1 = (time * 0.07) % 1, h2 = (h1 + 0.5) % 1, i, p, r, a, s;

    // heart outline particles
    for (i = 0; i < P.length; i++) {
      p = P[i];
      var g = (grow - p.d) * 8;
      if (g <= 0) continue;
      if (g > 1) g = 1;
      r = ring[p.idx];
      var ip = p.idx / M;
      var d1 = Math.abs(ip - h1); if (d1 > 0.5) d1 = 1 - d1;
      var d2 = Math.abs(ip - h2); if (d2 > 0.5) d2 = 1 - d2;
      var dd = Math.min(d1, d2);
      var boost = Math.exp(-(dd * dd) / 0.0018);                      // bright "comet" travelling round the heart
      a = p.base * (0.65 + 0.35 * Math.sin(time * p.spd * 2 + p.ph)) + boost * 0.9;
      if (a > 1) a = 1;
      var sw = time * 0.6 * p.spd + p.ph;
      var x = cx + (r.x + r.nx * p.off + Math.sin(sw) * p.amp) * u;
      var y = cy - (r.y + 2.5 + r.ny * p.off + Math.cos(sw) * p.amp) * u;
      s = p.size * 3.4 * (1 + boost * 0.9);
      ctx.globalAlpha = a * g;
      ctx.drawImage(sprites[p.c], x - s / 2, y - s / 2, s, s);
    }

    // floating dust all over the section
    for (i = 0; i < D.length; i++) {
      p = D[i];
      if (dt) {
        p.x += (p.vx * dt) / W; p.y += (p.vy * dt) / H;
        if (p.y < -0.02) { p.y = 1.02; p.x = Math.random(); }
        if (p.x < -0.02) p.x = 1.02; else if (p.x > 1.02) p.x = -0.02;
      }
      a = p.base * (0.5 + 0.5 * Math.sin(time * p.spd + p.ph));
      s = p.size * 3.2;
      ctx.globalAlpha = a;
      ctx.drawImage(sprites[p.c], p.x * W - s / 2, p.y * H - s / 2, s, s);
    }

    // glass heart in the middle, gently beating
    var pulse = 1 + 0.09 * Math.pow(Math.max(0, Math.sin(time * 4)), 6);
    var gs = u * 7 * pulse;
    ctx.globalAlpha = 0.45 * Math.min(1, grow);
    ctx.drawImage(glow, cx - gs / 2, cy - gs / 2, gs, gs);

    ctx.globalCompositeOperation = "source-over";
    ctx.globalAlpha = Math.min(1, grow);
    var k = u * 0.17 * pulse;
    ctx.beginPath();
    for (i = 0; i <= M; i += 10) {
      r = ring[i % M];
      var hx = cx + r.x * k, hy = cy - (r.y + 2.5) * k;
      if (i === 0) ctx.moveTo(hx, hy); else ctx.lineTo(hx, hy);
    }
    ctx.closePath();
    var gr = ctx.createRadialGradient(cx - k * 4, cy - k * 6, 0, cx, cy, k * 18);
    gr.addColorStop(0, "rgba(255,170,195,0.75)");
    gr.addColorStop(1, "rgba(190,40,95,0.45)");
    ctx.fillStyle = gr;
    ctx.fill();
    ctx.lineWidth = 1.5;
    ctx.strokeStyle = "rgba(255,205,220,0.65)";
    ctx.stroke();
    ctx.globalAlpha = 1;
  }

  /* ---- loop: frame cap + automatic quality drop ---- */
  function frame(ts) {
    raf = 0;
    if (!visible || document.hidden) return;
    raf = requestAnimationFrame(frame);

    var dt = ts - lastTs;
    if (dt < minDt) return;
    lastTs = ts;
    var sec_dt = Math.min(dt, 80) / 1000;

    var t0 = performance.now();
    time += sec_dt;
    if (grow < 1.5) grow += sec_dt / 2.6;                             // heart traces itself in
    draw(sec_dt);

    costAvg = costAvg * 0.9 + (performance.now() - t0) * 0.1;
    dtAvg = dtAvg * 0.9 + Math.min(dt, 120) * 0.1;
    frames++;
    if (frames > 60 && level < 2 && (costAvg > 7 || dtAvg > minDt * 1.8)) {
      level++;
      buildParticles();
      layout();
      frames = 0; costAvg = 0; dtAvg = 0;
    }
  }
  function start() {
    if (raf || reduced || !built) return;
    lastTs = performance.now();
    raf = requestAnimationFrame(frame);
  }

  /* ---- lazy: nothing runs until the section is near the screen ---- */
  function onVisible(v) {
    visible = v;
    if (v) {
      if (!built) { built = true; init(); }
      start();
    }
  }
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(function (entries) {
      onVisible(entries[0].isIntersecting);
    }, { rootMargin: "120px 0px", threshold: 0 }).observe(sec);
  } else { onVisible(true); }

  document.addEventListener("visibilitychange", function () { if (!document.hidden && visible) start(); });

  // section height changes as photos load: only re-measure, never rebuild particles
  var rt;
  function onResize() {
    if (!built) return;
    clearTimeout(rt);
    rt = setTimeout(function () { layout(); if (reduced) draw(0); }, 120);
  }
  if ("ResizeObserver" in window) new ResizeObserver(onResize).observe(sec);
  else window.addEventListener("resize", onResize);
})();


// ---- Bloom: a flower whose petals are written in "I love you" (lazy, light, adaptive) ----
(function () {
  "use strict";
  var sec = document.getElementById("bloom");
  if (!sec) return;
  var canvas = sec.querySelector("canvas");
  var ctx = canvas && canvas.getContext("2d");
  if (!ctx) return;
  var pills = [].slice.call(sec.querySelectorAll(".bloom-stages span"));
  var quote = sec.querySelector(".bloom-quote");
  var spot = sec.querySelector("#bloom-spot");
  var spotText = spot && spot.querySelector(".bloom-spot-text");
  var spotLang = spot && spot.querySelector(".bloom-spot-lang");
  var subEl = sec.querySelector(".bloom-sub");
  var langsList = sec.querySelector("#bloom-langs");
  var langsBtn = sec.querySelector("#bloom-langs-toggle");
  var spotIdx = -2;
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // [language, code, "I love you"]
  var LANGS = [
    ["English", "en", "I love you"], ["Gujarati", "gu", "હું તને પ્રેમ કરું છું"], ["Hindi", "hi", "मैं तुमसे प्यार करता हूँ"],
    ["Spanish", "es", "Te quiero"], ["French", "fr", "Je t’aime"], ["Italian", "it", "Ti amo"],
    ["German", "de", "Ich liebe dich"], ["Japanese", "ja", "愛してる"], ["Korean", "ko", "사랑해"],
    ["Chinese", "zh", "我爱你"], ["Arabic", "ar", "أحبك"], ["Portuguese", "pt", "Eu te amo"],
    ["Russian", "ru", "Я тебя люблю"], ["Turkish", "tr", "Seni seviyorum"], ["Bengali", "bn", "আমি তোমাকে ভালোবাসি"],
    ["Marathi", "mr", "मी तुझ्यावर प्रेम करतो"], ["Punjabi", "pa", "ਮੈਂ ਤੈਨੂੰ ਪਿਆਰ ਕਰਦਾ ਹਾਂ"], ["Tamil", "ta", "நான் உன்னை காதலிக்கிறேன்"],
    ["Telugu", "te", "నేను నిన్ను ప్రేమిస్తున్నాను"], ["Kannada", "kn", "ನಾನು ನಿನ್ನನ್ನು ಪ್ರೀತಿಸುತ್ತೇನೆ"], ["Malayalam", "ml", "ഞാൻ നിന്നെ സ്നേഹിക്കുന്നു"],
    ["Urdu", "ur", "مجھے تم سے محبت ہے"], ["Nepali", "ne", "म तिमीलाई माया गर्छु"], ["Sinhala", "si", "මම ඔබට ආදරෙයි"],
    ["Persian", "fa", "دوستت دارم"], ["Hebrew", "he", "אני אוהב אותך"], ["Greek", "el", "Σ’ αγαπώ"],
    ["Dutch", "nl", "Ik hou van je"], ["Swedish", "sv", "Jag älskar dig"], ["Norwegian", "no", "Jeg elsker deg"],
    ["Danish", "da", "Jeg elsker dig"], ["Finnish", "fi", "Minä rakastan sinua"], ["Icelandic", "is", "Ég elska þig"],
    ["Polish", "pl", "Kocham cię"], ["Czech", "cs", "Miluji tě"], ["Slovak", "sk", "Ľúbim ťa"],
    ["Hungarian", "hu", "Szeretlek"], ["Romanian", "ro", "Te iubesc"], ["Bulgarian", "bg", "Обичам те"],
    ["Serbian", "sr", "Волим те"], ["Croatian", "hr", "Volim te"], ["Slovenian", "sl", "Ljubim te"],
    ["Macedonian", "mk", "Те сакам"], ["Albanian", "sq", "Të dua"], ["Ukrainian", "uk", "Я тебе кохаю"],
    ["Lithuanian", "lt", "Aš tave myliu"], ["Latvian", "lv", "Es tevi mīlu"], ["Estonian", "et", "Ma armastan sind"],
    ["Thai", "th", "ฉันรักเธอ"], ["Vietnamese", "vi", "Anh yêu em"], ["Indonesian", "id", "Aku cinta kamu"],
    ["Malay", "ms", "Saya cintakan awak"], ["Filipino", "fil", "Mahal kita"], ["Khmer", "km", "ខ្ញុំស្រលាញ់អ្នក"],
    ["Burmese", "my", "ချစ်တယ်"], ["Georgian", "ka", "მიყვარხარ"], ["Armenian", "hy", "Ես քեզ սիրում եմ"],
    ["Mongolian", "mn", "Би чамд хайртай"], ["Kazakh", "kk", "Мен сені сүйемін"], ["Uzbek", "uz", "Men seni sevaman"],
    ["Azerbaijani", "az", "Səni sevirəm"], ["Swahili", "sw", "Nakupenda"], ["Zulu", "zu", "Ngiyakuthanda"],
    ["Afrikaans", "af", "Ek is lief vir jou"], ["Hausa", "ha", "Ina son ka"], ["Yoruba", "yo", "Mo nifẹ rẹ"],
    ["Igbo", "ig", "Ahụrụ m gị n’anya"], ["Shona", "sn", "Ndinokuda"], ["Somali", "so", "Waan ku jecelahay"],
    ["Amharic", "am", "እወድሃለሁ"], ["Malagasy", "mg", "Tiako ianao"], ["Irish", "ga", "Tá grá agam duit"],
    ["Welsh", "cy", "Rwy’n dy garu di"], ["Scottish Gaelic", "gd", "Tha gaol agam ort"], ["Catalan", "ca", "T’estimo"],
    ["Basque", "eu", "Maite zaitut"], ["Maltese", "mt", "Inħobbok"], ["Luxembourgish", "lb", "Ech hunn dech gär"],
    ["Latin", "la", "Te amo"], ["Esperanto", "eo", "Mi amas vin"], ["Hawaiian", "haw", "Aloha au iā ʻoe"],
    ["Māori", "mi", "Aroha ahau ki a koe"], ["Samoan", "sm", "Ou te alofa ia te oe"], ["Fijian", "fj", "Au domoni iko"],
    ["Haitian Creole", "ht", "Mwen renmen ou"], ["Quechua", "qu", "Munakuyki"], ["Guarani", "gn", "Rohayhu"]
  ];
  var LOVE = LANGS.map(function (l) { return l[2]; });
  var FONT = '"Jost", "Noto Sans", "Segoe UI", system-ui, sans-serif';
  var PAL = {
    p1: { lo: "rgba(105,14,55,0.95)", hi: "rgba(255,120,170,0.95)", edge: "rgba(255,190,215,0.5)", vein: "rgba(60,0,30,0.3)",
          txt: ["#ffd1e0", "#ffb3cf", "#ff8fb8", "#ffe3ec", "#ff6fa5"] },
    p2: { lo: "rgba(80,10,45,0.95)", hi: "rgba(228,70,125,0.95)", edge: "rgba(255,170,200,0.45)", vein: "rgba(50,0,25,0.3)",
          txt: ["#ffb3cf", "#ff80ab", "#ff5c93", "#ffc9db"] },
    leaf: { lo: "rgba(10,52,44,0.95)", hi: "rgba(47,174,128,0.95)", edge: "rgba(150,255,215,0.4)", vein: "rgba(210,255,235,0.4)",
            txt: ["#8ff0c8", "#5fd6a8", "#b6ffe0"] }
  };
  var RINGS = [
    { n: 9, phi: 56, L: 1.00, off: 0.00, spr: [3, 4, 0] },
    { n: 8, phi: 45, L: 0.93, off: 0.30, spr: [0, 1, 2] },
    { n: 7, phi: 34, L: 0.86, off: 0.10, spr: [1, 2, 3] },
    { n: 6, phi: 22, L: 0.76, off: 0.45, spr: [2, 0, 1] },
    { n: 5, phi: 10, L: 0.62, off: 0.20, spr: [0, 1, 2] }
  ];
  var DPR_CAP = [2, 1.5, 1], level = 0;
  var E = 0.2, cosE = Math.cos(E), sinE = Math.sin(E), DEG = Math.PI / 180;

  var W = 0, H = 0, dpr = 1, ph = 200, pw = 128, cx = 0, floorY = 0, stemLen = 0, lastW = 0;
  var petalTex = [], leafTex = null, glowTex = null;
  var petals = [], items = [], words = [];
  var built = false, visible = false, raf = 0, lastTs = 0, time = 0, minDt = 16;
  var frames = 0, costAvg = 0, dtAvg = 0, stage = -1;

  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function easeOut(t) { return 1 - Math.pow(1 - t, 3); }
  function easeIO(t) { return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }
  function rng(seed) {
    var s = seed >>> 0;
    return function () { s += 0x6D2B79F5; var t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  }

  /* ---- shapes ---- */
  function shapePath(g, shape, w, h) {
    g.beginPath();
    if (shape === "leaf") {
      g.moveTo(w * 0.5, h);
      g.bezierCurveTo(w * 0.02, h * 0.72, w * 0.0, h * 0.25, w * 0.5, 0);
      g.bezierCurveTo(w * 1.0, h * 0.25, w * 0.98, h * 0.72, w * 0.5, h);
    } else {
      g.moveTo(w * 0.5, h);
      g.bezierCurveTo(w * 0.30, h * 0.86, w * 0.0, h * 0.66, w * 0.03, h * 0.34);
      g.bezierCurveTo(w * 0.05, h * 0.10, w * 0.30, 0, w * 0.5, h * 0.02);
      g.bezierCurveTo(w * 0.70, 0, w * 0.95, h * 0.10, w * 0.97, h * 0.34);
      g.bezierCurveTo(w * 1.0, h * 0.66, w * 0.70, h * 0.86, w * 0.5, h);
    }
    g.closePath();
  }

  /* ---- a petal / leaf texture filled with tiny multilingual "I love you" lines (made once) ---- */
  function makeTexture(w, h, shape, pal, seed) {
    var c = document.createElement("canvas");
    c.width = Math.ceil(w * dpr); c.height = Math.ceil(h * dpr);
    var g = c.getContext("2d");
    g.scale(dpr, dpr);
    var rnd = rng(seed);

    shapePath(g, shape, w, h);
    g.save();
    g.clip();
    var grad = g.createLinearGradient(0, h, 0, 0);
    grad.addColorStop(0, pal.lo); grad.addColorStop(1, pal.hi);
    g.fillStyle = grad; g.fillRect(0, 0, w, h);

    var fpx = shape === "leaf" ? 7 : 9.5, lh = fpx * 1.3;
    g.font = "600 " + fpx + "px " + FONT;
    g.textBaseline = "alphabetic";
    g.translate(w / 2, h / 2); g.rotate((rnd() - 0.5) * 0.5); g.translate(-w / 2, -h / 2);
    for (var y = -h * 0.35; y < h * 1.35; y += lh) {
      var x = -w * 0.45 - rnd() * 60;
      while (x < w * 1.45) {
        var s = LOVE[Math.floor(rnd() * LOVE.length)] + "   ";
        g.fillStyle = pal.txt[Math.floor(rnd() * pal.txt.length)];
        g.globalAlpha = 0.5 + rnd() * 0.5;
        g.fillText(s, x, y);
        x += g.measureText(s).width;
      }
    }
    g.globalAlpha = 1;
    g.setTransform(dpr, 0, 0, dpr, 0, 0);

    var hl = g.createRadialGradient(w * 0.5, h * 0.35, 0, w * 0.5, h * 0.35, h * 0.7);
    hl.addColorStop(0, "rgba(255,255,255,0.20)"); hl.addColorStop(1, "rgba(255,255,255,0)");
    g.fillStyle = hl; g.fillRect(0, 0, w, h);

    g.strokeStyle = pal.vein; g.lineWidth = 1;
    g.beginPath(); g.moveTo(w * 0.5, h); g.quadraticCurveTo(w * 0.5 + (rnd() - 0.5) * 8, h * 0.5, w * 0.5, h * 0.12); g.stroke();
    g.restore();

    shapePath(g, shape, w, h);
    g.strokeStyle = pal.edge; g.lineWidth = 1; g.stroke();
    return c;
  }

  function makeGlow() {
    var s = document.createElement("canvas");
    s.width = s.height = 64;
    var g = s.getContext("2d");
    var gr = g.createRadialGradient(32, 32, 0, 32, 32, 32);
    gr.addColorStop(0, "rgba(255,90,150,0.9)");
    gr.addColorStop(0.4, "rgba(255,60,130,0.35)");
    gr.addColorStop(1, "rgba(255,60,130,0)");
    g.fillStyle = gr; g.fillRect(0, 0, 64, 64);
    return s;
  }

  /* ---- sizes + textures (rebuilt only when the width changes) ---- */
  function layout() {
    W = canvas.clientWidth; H = canvas.clientHeight;   // clientWidth is not affected by the pop-up animation
    if (!W || !H) return false;
    lastW = W;
    dpr = Math.min(window.devicePixelRatio || 1, DPR_CAP[level]);
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    minDt = W < 600 ? 30 : 16;

    ph = Math.min(H * 0.50, W * 0.42);
    pw = ph * 0.64;
    cx = W / 2; floorY = H * 0.96; stemLen = H * 0.34;

    petalTex = [
      makeTexture(pw, ph, "petal", PAL.p1, 11), makeTexture(pw, ph, "petal", PAL.p1, 23),
      makeTexture(pw, ph, "petal", PAL.p1, 37), makeTexture(pw, ph, "petal", PAL.p2, 41),
      makeTexture(pw, ph, "petal", PAL.p2, 53)
    ];
    leafTex = makeTexture(ph * 0.34, ph * 0.60, "leaf", PAL.leaf, 71);
    glowTex = glowTex || makeGlow();
    return true;
  }

  function buildModel() {
    var rnd = rng(7), r, i;
    petals = []; items = [];
    for (r = 0; r < RINGS.length; r++) {
      var R = RINGS[r];
      for (i = 0; i < R.n; i++) {
        petals.push({
          r: r,
          a: (i / R.n) * Math.PI * 2 + (R.off * Math.PI * 2) / R.n + (rnd() - 0.5) * 0.25,
          phi: (R.phi + (rnd() - 0.5) * 10) * DEG,
          closed: (9 - r * 1.8) * DEG,
          L: R.L * (1 + (rnd() - 0.5) * 0.12),
          spr: R.spr[i % 3]
        });
        items.push({ th: 0, L: 0, Wd: 0, key: 0, al: 1, spr: 0 });
      }
    }
    var mobile = window.innerWidth < 600, n = Math.round((mobile ? 14 : 26) * (level ? 0.6 : 1));
    words = [];
    for (i = 0; i < n; i++) {
      words.push({ x: Math.random(), y: Math.random(), s: 8 + Math.random() * 6, spd: 6 + Math.random() * 14,
                   ph: Math.random() * 6.283, t: LOVE[Math.floor(Math.random() * LOVE.length)] });
    }
  }

  function setSpot(i) {
    spotIdx = i;
    if (!spot) return;
    if (i < 0) { spot.classList.remove("on"); return; }
    var l = LANGS[i];
    spotText.textContent = l[2];
    spotText.setAttribute("lang", l[1]);
    spotLang.textContent = l[0];
    spot.classList.add("on");
    spot.classList.remove("swap");
    void spot.offsetWidth;                                    // restart the fade-in
    spot.classList.add("swap");
  }

  var listBuilt = false;
  function buildList() {
    if (listBuilt || !langsList) return;
    listBuilt = true;
    var frag = document.createDocumentFragment();
    LANGS.forEach(function (l) {
      var li = document.createElement("li");
      var a = document.createElement("span"); a.className = "l"; a.textContent = l[0];
      var b = document.createElement("span"); b.className = "t"; b.textContent = l[2]; b.setAttribute("lang", l[1]);
      li.appendChild(a); li.appendChild(b); frag.appendChild(li);
    });
    langsList.appendChild(frag);
    if (langsBtn) langsBtn.textContent = "see all " + LANGS.length + " languages";
  }
  if (subEl) subEl.textContent = "in " + LANGS.length + " languages";

  function setStage(s) {
    if (s === stage) return;
    stage = s;
    pills.forEach(function (p, i) {
      p.classList.toggle("on", i === s);
      p.classList.toggle("done", i < s);
    });
    if (quote) quote.classList.toggle("show", s >= 3);
  }

  /* ---- one frame ---- */
  function draw(dt) {
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);

    var stemP = easeOut(clamp(time / 2.4, 0, 1));
    var leafP = easeOut(clamp((time - 1.4) / 1.8, 0, 1));
    var b = easeIO(clamp((time - 3.0) / 3.6, 0, 1));
    var grow = 0.5 + 0.5 * easeOut(clamp(((time - 3.0) / 3.6) * 1.4, 0, 1));
    var rot = time * 0.12;
    var bx = cx + Math.sin(time * 0.7) * ph * 0.015 * b;
    var by = floorY - stemLen * stemP;
    var i, p, it;

    setStage(time < 2.2 ? 0 : time < 3.2 ? 1 : time < 6.2 ? 2 : 3);

    // language spotlight: one language at a time, large and readable
    var si = time < 2.8 ? -1 : Math.floor((time - 2.8) / 2.4) % LANGS.length;
    if (si !== spotIdx) setSpot(si);

    // drifting "I love you" words in the background
    ctx.font = "500 10px " + FONT;
    ctx.fillStyle = "#ffb3cf";
    for (i = 0; i < words.length; i++) {
      p = words[i];
      if (dt) { p.y -= (p.spd * dt) / H; if (p.y < -0.05) { p.y = 1.05; p.x = Math.random(); } }
      ctx.globalAlpha = (0.12 + 0.2 * (0.5 + 0.5 * Math.sin(time * 0.8 + p.ph))) * Math.min(1, time / 2);
      ctx.font = "500 " + p.s.toFixed(0) + "px " + FONT;
      ctx.fillText(p.t, p.x * W, p.y * H);
    }

    // glows: ground + halo behind the bloom
    ctx.globalCompositeOperation = "lighter";
    ctx.globalAlpha = 0.5 * stemP;
    ctx.drawImage(glowTex, cx - ph * 1.3, floorY - ph * 0.14, ph * 2.6, ph * 0.28);
    ctx.globalAlpha = 0.28 * b;
    ctx.drawImage(glowTex, bx - ph * 1.6, by - ph * 1.5, ph * 3.2, ph * 3.0);
    ctx.globalCompositeOperation = "source-over";
    ctx.globalAlpha = 1;

    // stem
    var qx = (cx + bx) / 2 - ph * 0.06, qy = (floorY + by) / 2;
    var sg = ctx.createLinearGradient(cx, floorY, bx, by);
    sg.addColorStop(0, "#0e4f3f"); sg.addColorStop(1, "#33b88a");
    ctx.lineCap = "round";
    ctx.strokeStyle = sg; ctx.lineWidth = Math.max(4, ph * 0.065);
    ctx.beginPath(); ctx.moveTo(cx, floorY); ctx.quadraticCurveTo(qx, qy, bx, by); ctx.stroke();
    ctx.strokeStyle = "rgba(190,255,230,0.25)"; ctx.lineWidth = Math.max(1, ph * 0.012);
    ctx.beginPath(); ctx.moveTo(cx - 1, floorY); ctx.quadraticCurveTo(qx - 1, qy, bx - 1, by); ctx.stroke();

    // leaves
    if (leafP > 0.001) {
      var lw = ph * 0.34 * leafP, lh = ph * 0.60 * leafP;
      for (i = 0; i < 2; i++) {
        var u = i ? 0.5 : 0.28, mu = 1 - u;
        var lx = mu * mu * cx + 2 * mu * u * qx + u * u * bx;
        var ly = mu * mu * floorY + 2 * mu * u * qy + u * u * by;
        var ang = (i ? 1 : -1) * (64 * DEG) + Math.sin(time * 0.9 + i * 2) * 0.05;
        var c1 = Math.cos(ang), s1 = Math.sin(ang);
        ctx.setTransform(dpr * c1, dpr * s1, -dpr * s1, dpr * c1, dpr * lx, dpr * ly);
        ctx.drawImage(leafTex, -lw / 2, -lh, lw, lh);
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    // petals: project every petal, sort back-to-front, draw
    for (i = 0; i < petals.length; i++) {
      p = petals[i]; it = items[i];
      var open = easeIO(clamp((b - p.r * 0.09) / 0.62, 0, 1));
      var phi = p.closed + (p.phi - p.closed) * open;
      var a = p.a + rot, sa = Math.sin(a), ca = Math.cos(a), sp = Math.sin(phi), cp = Math.cos(phi);
      var xx = sp * sa, zz = sp * ca, su = cp * cosE - zz * sinE;
      var len = Math.sqrt(xx * xx + su * su);
      it.th = Math.atan2(xx, su);
      it.L = ph * p.L * grow * len;
      it.Wd = pw * p.L * grow * (0.45 + 0.55 * Math.abs(ca)) * (0.62 + 0.38 * open);
      it.key = sp < 0.25 ? (4 - p.r) : (zz < 0 ? p.r : 10 + (4 - p.r)) + zz * 0.01;
      it.al = 0.62 + 0.38 * (0.5 + 0.5 * ca);
      it.spr = p.spr;
    }
    items.sort(function (m, n) { return m.key - n.key; });
    for (i = 0; i < items.length; i++) {
      it = items[i];
      var cs = Math.cos(it.th), sn = Math.sin(it.th);
      ctx.setTransform(dpr * cs, dpr * sn, -dpr * sn, dpr * cs, dpr * bx, dpr * by);
      ctx.globalAlpha = it.al;
      ctx.drawImage(petalTex[it.spr], -it.Wd / 2, -it.L, it.Wd, it.L);
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.globalAlpha = 1;

    // warm glow at the heart of the flower
    if (b > 0.05) {
      ctx.globalCompositeOperation = "lighter";
      ctx.globalAlpha = 0.35 * b;
      ctx.drawImage(glowTex, bx - ph * 0.4, by - ph * 0.5, ph * 0.8, ph * 0.8);
      ctx.globalCompositeOperation = "source-over";
      ctx.globalAlpha = 1;
    }
  }

  function init() {
    if (!layout()) { built = false; return; }
    buildModel();
    frames = 0; costAvg = 0; dtAvg = 0;
    if (reduced) { time = 99; draw(0); }
  }

  function frame(ts) {
    raf = 0;
    if (!visible || document.hidden) return;
    raf = requestAnimationFrame(frame);
    var dt = ts - lastTs;
    if (dt < minDt) return;
    lastTs = ts;
    var sdt = Math.min(dt, 80) / 1000;

    var t0 = performance.now();
    time += sdt;
    draw(sdt);

    costAvg = costAvg * 0.9 + (performance.now() - t0) * 0.1;
    dtAvg = dtAvg * 0.9 + Math.min(dt, 120) * 0.1;
    frames++;
    if (frames > 60 && level < 2 && (costAvg > 8 || dtAvg > minDt * 1.8)) {
      level++; layout(); buildModel();                              // lighter version
      frames = 0; costAvg = 0; dtAvg = 0;
    }
  }
  function start() {
    if (raf || reduced || !built) return;
    lastTs = performance.now();
    raf = requestAnimationFrame(frame);
  }

  /* ---- pop-up: nothing runs until the person opens it, and it stops when closed ---- */
  var openBtn = document.getElementById("bloom-open");
  var closeEls = [].slice.call(sec.querySelectorAll("[data-bloom-close]"));
  var replayBtn = sec.querySelector("[data-bloom-replay]");
  var closeBtn = sec.querySelector(".bloom-close");
  var lastFocus = null;

  function replay() {
    time = 0; stage = -1; spotIdx = -2;
    frames = 0; costAvg = 0; dtAvg = 0;
    if (reduced) { time = 99; draw(0); return; }
    start();
  }
  function openModal() {
    lastFocus = document.activeElement;
    sec.hidden = false;
    document.body.style.overflow = "hidden";
    visible = true;
    if (!built || Math.abs(canvas.clientWidth - lastW) > 1) { built = true; init(); }   // textures only when needed
    buildList();
    replay();
    if (closeBtn) closeBtn.focus();
  }
  function closeModal() {
    visible = false;
    sec.hidden = true;
    document.body.style.overflow = "";
    if (raf) { cancelAnimationFrame(raf); raf = 0; }
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  if (openBtn) openBtn.addEventListener("click", openModal);
  closeEls.forEach(function (el) { el.addEventListener("click", closeModal); });
  if (replayBtn) replayBtn.addEventListener("click", replay);
  if (langsBtn && langsList) {
    langsBtn.addEventListener("click", function () {
      var open = langsList.hidden;                              // currently closed -> open it
      langsList.hidden = !open;
      langsBtn.setAttribute("aria-expanded", open ? "true" : "false");
      langsBtn.textContent = open ? "hide languages" : "see all " + LANGS.length + " languages";
      if (open) langsList.scrollIntoView({ behavior: "smooth", block: "nearest" });
    });
  }
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !sec.hidden) closeModal(); });
  document.addEventListener("visibilitychange", function () { if (!document.hidden && visible) start(); });

  var rt;
  function onResize() {
    if (!built || !visible) return;
    clearTimeout(rt);
    rt = setTimeout(function () {
      if (Math.abs(canvas.clientWidth - lastW) > 1) { layout(); if (reduced) draw(0); }
    }, 150);
  }
  if ("ResizeObserver" in window) new ResizeObserver(onResize).observe(canvas);
  else window.addEventListener("resize", onResize);
})();