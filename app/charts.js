/* charts.js — canvas charts, drawn with the 2D context, no library.
   Exposes window.Draw with two functions: bars and ring. */
(function () {
  "use strict";

  function fitCanvas(canvas) {
    var dpr = window.devicePixelRatio || 1;
    var w = canvas.width, h = canvas.height;
    if (canvas.style.width === "") {
      canvas.style.width = w + "px";
      canvas.style.height = h + "px";
    }
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    var ctx = canvas.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return { ctx: ctx, w: w, h: h };
  }

  function bars(canvas, rows) {
    var c = fitCanvas(canvas), ctx = c.ctx;
    var padL = 8, padB = 26, padT = 24, top = c.h - padB;
    var max = 0;
    rows.forEach(function (r) { if (r.value > max) max = r.value; });
    if (max <= 0) max = 1;
    var slot = (c.w - padL * 2) / rows.length;
    ctx.clearRect(0, 0, c.w, c.h);
    ctx.strokeStyle = "#e2e8f0";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(padL, top + 0.5);
    ctx.lineTo(c.w - padL, top + 0.5);
    ctx.stroke();
    ctx.font = "bold 12px system-ui, sans-serif";
    ctx.textAlign = "center";
    rows.forEach(function (r, i) {
      var bh = (r.value / max) * (top - padT);
      var x = padL + i * slot + slot * 0.2;
      var y = top - bh;
      ctx.fillStyle = r.color || "#0f766e";
      ctx.beginPath();
      if (ctx.roundRect) { ctx.roundRect(x, y, slot * 0.6, bh, 4); ctx.fill(); }
      else { ctx.fillRect(x, y, slot * 0.6, bh); }
      ctx.fillStyle = "#0f172a";
      ctx.fillText(r.display, x + slot * 0.3, y - 6);
      ctx.fillStyle = "#64748b";
      ctx.font = "11px system-ui, sans-serif";
      ctx.fillText(r.label, x + slot * 0.3, c.h - 8);
      ctx.font = "bold 12px system-ui, sans-serif";
    });
  }

  function ring(canvas, slices) {
    var c = fitCanvas(canvas), ctx = c.ctx;
    var total = 0;
    slices.forEach(function (s) { total += s.value; });
    ctx.clearRect(0, 0, c.w, c.h);
    if (total <= 0) {
      ctx.fillStyle = "#64748b";
      ctx.font = "13px system-ui, sans-serif";
      ctx.textAlign = "center";
      ctx.fillText("No spending yet this month.", c.w / 2, c.h / 2);
      return;
    }
    var cx = c.w / 2, cy = c.h / 2, r = Math.min(cx, cy) - 10, inner = r * 0.6;
    var a0 = -Math.PI / 2;
    slices.forEach(function (s) {
      var a1 = a0 + (s.value / total) * Math.PI * 2;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.arc(cx, cy, r, a0, a1);
      ctx.closePath();
      ctx.fillStyle = s.color;
      ctx.fill();
      a0 = a1;
    });
    ctx.beginPath();
    ctx.arc(cx, cy, inner, 0, Math.PI * 2);
    ctx.fillStyle = "#ffffff";
    ctx.fill();
    ctx.fillStyle = "#0f172a";
    ctx.font = "bold 20px system-ui, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("£" + Math.round(total).toLocaleString("en-GB"), cx, cy - 2);
    ctx.fillStyle = "#64748b";
    ctx.font = "11px system-ui, sans-serif";
    ctx.fillText("spent in Nov", cx, cy + 16);
  }

  function meter(pct, color) {
    var p = Math.max(0, Math.min(100, pct));
    return '<div class="meter" role="progressbar" aria-valuenow="' + Math.round(p) +
      '" aria-valuemin="0" aria-valuemax="100"><span class="meter-fill" style="width:' +
      p.toFixed(1) + '%;background:' + color + '"></span></div>';
  }

  window.Draw = { bars: bars, ring: ring, meter: meter };
})();
