/* H30269 CSI Dividend Low Volatility Mobile-First Renderer (h30269_panel_v1 · Single-Writer Decoupled UI) */
(function () {
  if (window.__H30269_PANEL_RENDERER_LOADED__) return;
  window.__H30269_PANEL_RENDERER_LOADED__ = true;

  const CSS_TEXT = `
  #sec_h30269 { max-width:1340px; margin:0 auto; padding:14px 12px 36px; font-family:-apple-system,BlinkMacSystemFont,"Segoe UI","PingFang SC","Microsoft YaHei",sans-serif; color:#0f172a; }
  #sec_h30269 .dl-cmd { background:linear-gradient(135deg,#2a0a0a 0%,#7f1d1d 48%,#92400e 100%); color:#f8fafc; border-radius:14px; padding:16px 18px; box-shadow:0 10px 26px rgba(15,23,42,0.24); margin-bottom:14px; border:1px solid rgba(251,191,36,0.34); }
  #sec_h30269 .dl-cmd-top { display:flex; justify-content:space-between; align-items:flex-start; flex-wrap:wrap; gap:8px; margin-bottom:10px; }
  #sec_h30269 .dl-title { font-size:19px; font-weight:800; display:flex; align-items:center; flex-wrap:wrap; gap:7px; letter-spacing:0.2px; }
  #sec_h30269 .dl-badge { font-size:11px; font-weight:700; padding:3px 9px; border-radius:999px; background:rgba(251,191,36,0.20); color:#fde68a; border:1px solid rgba(251,191,36,0.45); }
  #sec_h30269 .dl-badge.prov { background:rgba(245,158,11,0.30); color:#fef3c7; border-color:#fbbf24; }
  #sec_h30269 .dl-badge.ok { background:rgba(34,197,94,0.22); color:#bbf7d0; border-color:rgba(74,222,128,0.48); }
  #sec_h30269 .dl-badge.warn { background:rgba(245,158,11,0.28); color:#fde68a; border-color:rgba(251,191,36,0.58); }
  #sec_h30269 .dl-badge.danger { background:rgba(239,68,68,0.30); color:#fecaca; border-color:rgba(248,113,113,0.62); }
  #sec_h30269 .dl-sub { font-size:12px; color:#fed7aa; margin-top:3px; line-height:1.5; }
  #sec_h30269 .dl-cmd-row { display:grid; grid-template-columns:1.12fr 1.88fr; gap:10px; margin-top:10px; }
  #sec_h30269 .dl-cmd-box { background:rgba(15,23,42,0.52); border:1px solid rgba(251,191,36,0.22); border-radius:11px; padding:12px 14px; }
  #sec_h30269 .dl-cmd-lbl { font-size:11px; color:#cbd5e1; margin-bottom:4px; display:flex; justify-content:space-between; align-items:center; gap:6px; }
  #sec_h30269 .dl-temp-line { display:flex; align-items:baseline; flex-wrap:wrap; gap:10px; }
  #sec_h30269 .dl-temp-big { font-size:31px; font-weight:900; line-height:1.1; font-variant-numeric:tabular-nums; }
  #sec_h30269 .dl-tier-txt { font-size:16px; font-weight:800; }
  #sec_h30269 .dl-gauge-wrap { position:relative; height:9px; border-radius:999px; margin-top:9px; background:linear-gradient(90deg,#16a34a 0%,#16a34a 18%,#0284c7 18%,#0284c7 32%,#64748b 32%,#64748b 58%,#d97706 58%,#d97706 78%,#dc2626 78%,#dc2626 100%); box-shadow:inset 0 1px 2px rgba(0,0,0,0.4); }
  #sec_h30269 .dl-gauge-pin { position:absolute; top:-4px; width:4px; height:17px; border-radius:2px; background:#ffffff; border:1px solid #0f172a; transform:translateX(-50%); box-shadow:0 0 6px rgba(255,255,255,0.9); }
  #sec_h30269 .dl-gauge-ticks { display:flex; justify-content:space-between; font-size:10px; color:#94a3b8; margin-top:4px; font-variant-numeric:tabular-nums; }
  #sec_h30269 .dl-cmd-val { font-size:17px; font-weight:800; color:#ffffff; line-height:1.45; }
  #sec_h30269 .dl-cmd-foot { font-size:12px; color:#e2e8f0; margin-top:5px; line-height:1.55; }

  #sec_h30269 .dl-kpi-grid { display:grid; grid-template-columns:repeat(4,minmax(0,1fr)); gap:10px; margin-bottom:14px; }
  #sec_h30269 .dl-kpi { background:#ffffff; border:1px solid #e2e8f0; border-radius:12px; padding:11px 13px; box-shadow:0 2px 8px rgba(15,23,42,0.04); display:flex; flex-direction:column; justify-content:space-between; }
  #sec_h30269 .dl-kpi-top { display:flex; justify-content:space-between; align-items:center; gap:4px; margin-bottom:4px; }
  #sec_h30269 .dl-kpi-name { font-size:11.5px; font-weight:700; color:#475569; }
  #sec_h30269 .dl-kpi-wt { font-size:10.5px; font-weight:700; padding:1px 6px; border-radius:999px; background:#fef2f2; color:#991b1b; }
  #sec_h30269 .dl-kpi-val { font-size:21px; font-weight:800; color:#0f172a; font-variant-numeric:tabular-nums; line-height:1.25; }
  #sec_h30269 .dl-kpi-sub { font-size:11px; color:#475569; margin-top:4px; line-height:1.45; }
  #sec_h30269 .dl-bar-bg { width:100%; height:6px; border-radius:999px; background:#e2e8f0; overflow:hidden; margin-top:6px; }
  #sec_h30269 .dl-bar-fg { height:100%; border-radius:999px; }

  #sec_h30269 .dl-card { background:#ffffff; border:1px solid #e2e8f0; border-radius:12px; padding:13px 15px; margin-bottom:14px; box-shadow:0 2px 10px rgba(15,23,42,0.04); }
  #sec_h30269 .dl-radar { border-left:4.5px solid #16a34a; }
  #sec_h30269 .dl-radar.yellow { border-left-color:#d97706; background:linear-gradient(180deg,#fffbeb 0%,#ffffff 34%); }
  #sec_h30269 .dl-radar.red { border-left-color:#dc2626; background:linear-gradient(180deg,#fef2f2 0%,#ffffff 34%); }
  #sec_h30269 .dl-card-hdr { display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:10px; }
  #sec_h30269 .dl-card-title { font-size:14.5px; font-weight:800; color:#0f172a; display:flex; align-items:center; gap:7px; flex-wrap:wrap; }
  #sec_h30269 .dl-radar-grid { display:grid; grid-template-columns:repeat(4,minmax(0,1fr)); gap:9px; margin-bottom:10px; }
  #sec_h30269 .dl-rm { background:#f8fafc; border:1px solid #e2e8f0; border-radius:9px; padding:8px 10px; }
  #sec_h30269 .dl-rm .k { font-size:11px; color:#64748b; }
  #sec_h30269 .dl-rm .v { font-size:16px; font-weight:800; color:#0f172a; margin-top:2px; font-variant-numeric:tabular-nums; }
  #sec_h30269 .dl-rm .s { font-size:10.5px; color:#475569; margin-top:2px; }

  #sec_h30269 details.dl-fold { border:1px solid #fed7aa; background:#fff7ed; border-radius:9px; padding:8px 11px; }
  #sec_h30269 details.dl-fold summary { cursor:pointer; font-size:12.5px; font-weight:700; color:#9a3412; list-style:none; display:flex; justify-content:space-between; align-items:center; }
  #sec_h30269 details.dl-fold summary::-webkit-details-marker { display:none; }
  #sec_h30269 details.dl-fold[open] summary { margin-bottom:8px; padding-bottom:6px; border-bottom:1px dashed #fdba74; }

  #sec_h30269 .dl-tc { border-left:4.5px solid #0284c7; }
  #sec_h30269 .dl-tc-grid { display:grid; grid-template-columns:repeat(4,minmax(0,1fr)); gap:8px; }
  #sec_h30269 .dl-tag { display:inline-flex; align-items:center; gap:4px; padding:3px 10px; border-radius:999px; font-size:12px; font-weight:700; }
  #sec_h30269 .dl-tag.green { background:#dcfce7; color:#166534; border:1px solid #86efac; }
  #sec_h30269 .dl-tag.yellow { background:#fef3c7; color:#92400e; border:1px solid #fcd34d; }
  #sec_h30269 .dl-tag.red { background:#fee2e2; color:#991b1b; border:1px solid #fca5a5; }
  #sec_h30269 .dl-tag.blue { background:#dbeafe; color:#1e40af; border:1px solid #93c5fd; }

  #sec_h30269 .dl-btn-grp { display:inline-flex; flex-wrap:wrap; gap:5px; }
  #sec_h30269 .dl-btn { border:1px solid #cbd5e1; background:#f8fafc; color:#334155; border-radius:7px; padding:4px 10px; font-size:12px; font-weight:700; cursor:pointer; }
  #sec_h30269 .dl-btn.active { background:#991b1b; color:#ffffff; border-color:#991b1b; }
  #sec_h30269 .dl-readout { font-size:11.5px; color:#334155; background:#f8fafc; border:1px solid #e2e8f0; border-radius:7px; padding:6px 10px; margin-bottom:8px; font-variant-numeric:tabular-nums; line-height:1.5; }
  #sec_h30269 canvas.dl-cv { width:100%; display:block; touch-action:pan-y; }

  #sec_h30269 .dl-tbl-wrap { overflow-x:auto; -webkit-overflow-scrolling:touch; }
  #sec_h30269 table.dl-tbl { width:100%; border-collapse:collapse; font-size:12px; white-space:nowrap; font-variant-numeric:tabular-nums; }
  #sec_h30269 table.dl-tbl th { background:#f8fafc; color:#334155; font-weight:700; text-align:right; padding:7px 8px; border-bottom:2px solid #cbd5e1; cursor:pointer; user-select:none; }
  #sec_h30269 table.dl-tbl th.l, #sec_h30269 table.dl-tbl td.l { text-align:left; }
  #sec_h30269 table.dl-tbl td { text-align:right; padding:6px 8px; border-bottom:1px solid #f1f5f9; }
  #sec_h30269 table.dl-tbl tr:hover { background:#fef2f2; }
  #sec_h30269 .dl-pos { color:#dc2626; font-weight:700; }
  #sec_h30269 .dl-neg { color:#16a34a; font-weight:700; }
  #sec_h30269 .dl-pill { display:inline-block; font-size:10.5px; font-weight:700; padding:1px 6px; border-radius:999px; }
  #sec_h30269 .dl-pill.bank { background:#dbeafe; color:#1e40af; }
  #sec_h30269 .dl-pill.pseudo { background:#fef3c7; color:#92400e; }
  #sec_h30269 .dl-search { border:1px solid #cbd5e1; border-radius:7px; padding:4px 9px; font-size:12px; width:150px; }
  #sec_h30269 .dl-foot { font-size:11px; color:#64748b; line-height:1.6; margin-top:6px; }

  @media (max-width: 900px) {
    #sec_h30269 .dl-cmd-row { grid-template-columns:1fr; }
    #sec_h30269 .dl-kpi-grid { grid-template-columns:1fr 1fr; gap:8px; }
    #sec_h30269 .dl-radar-grid, #sec_h30269 .dl-tc-grid { grid-template-columns:1fr 1fr; gap:7px; }
  }
  @media (max-width: 560px) {
    #sec_h30269 { padding:10px 8px 28px; }
    #sec_h30269 .dl-cmd { padding:13px 12px; }
    #sec_h30269 .dl-title { font-size:16.5px; }
    #sec_h30269 .dl-temp-big { font-size:27px; }
    #sec_h30269 .dl-kpi-val { font-size:18px; }
  }
  `;

  function injectStyle() {
    if (document.getElementById("h30269_panel_style")) return;
    const st = document.createElement("style");
    st.id = "h30269_panel_style";
    st.textContent = CSS_TEXT;
    document.head.appendChild(st);
  }

  const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, m => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]));
  const fmt = (v, d = 2, suf = "") => (v == null || isNaN(v)) ? "-" : Number(v).toFixed(d) + suf;
  const fmtS = (v, d = 2, suf = "") => (v == null || isNaN(v)) ? "-" : ((Number(v) >= 0 ? "+" : "") + Number(v).toFixed(d) + suf);

  function tierColor(tier) {
    return { 1: "#4ade80", 2: "#38bdf8", 3: "#e2e8f0", 4: "#fbbf24", 5: "#f87171" }[tier] || "#e2e8f0";
  }
  function barColor(score) {
    if (score < 18) return "#16a34a";
    if (score < 32) return "#0284c7";
    if (score < 58) return "#64748b";
    if (score < 78) return "#d97706";
    return "#dc2626";
  }

  let rangeMode = "5Y";
  let subMode = "dy";
  let btPeriod = "full";
  let tblMode = "top15";
  let tblSearch = "";
  let sortKey = "rk";
  let sortAsc = true;
  let hoverIdx = null;
  let mainGeom = null;
  let subGeom = null;

  function getRangeStart(H) {
    const N = (H.d || []).length;
    if (rangeMode === "1Y") return Math.max(0, N - 252);
    if (rangeMode === "3Y") return Math.max(0, N - 756);
    if (rangeMode === "5Y") return Math.max(0, N - 1260);
    return 0;
  }

  function drawLineCanvas(cv, labels, seriesList, opts) {
    if (!cv || !labels || !labels.length) return null;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = cv.getBoundingClientRect();
    const W = Math.max(290, Math.floor(rect.width || 640));
    const Hh = opts.height || 230;
    cv.style.height = Hh + "px";
    cv.width = W * dpr;
    cv.height = Hh * dpr;
    const ctx = cv.getContext("2d");
    ctx.scale(dpr, dpr);
    ctx.clearRect(0, 0, W, Hh);

    const padL = 48, padR = opts.dualAxis ? 42 : 16, padT = 14, padB = 26;
    const plotW = W - padL - padR;
    const plotH = Hh - padT - padB;
    const i0 = opts.i0 || 0;
    const N = labels.length;
    const len = N - i0;
    if (len <= 1) return null;

    const calcRange = (arr, fixedMin, fixedMax) => {
      let mn = fixedMin != null ? fixedMin : Infinity;
      let mx = fixedMax != null ? fixedMax : -Infinity;
      if (fixedMin == null || fixedMax == null) {
        for (let i = i0; i < N; i++) {
          const v = arr[i];
          if (v != null && isFinite(v)) {
            if (fixedMin == null && v < mn) mn = v;
            if (fixedMax == null && v > mx) mx = v;
          }
        }
      }
      if (!isFinite(mn) || !isFinite(mx)) return [0, 1];
      if (mx === mn) { mn -= 1; mx += 1; }
      const sp = mx - mn;
      return [fixedMin != null ? mn : mn - sp * 0.08, fixedMax != null ? mx : mx + sp * 0.08];
    };

    const leftSeries = seriesList.filter(s => !s.right);
    const rightSeries = seriesList.filter(s => s.right);
    const mergedLeft = [];
    leftSeries.forEach(s => { for (let i = i0; i < N; i++) if (s.data[i] != null) mergedLeft.push(s.data[i]); });
    let lMin = Infinity, lMax = -Infinity;
    mergedLeft.forEach(v => { if (v < lMin) lMin = v; if (v > lMax) lMax = v; });
    if (!isFinite(lMin)) { lMin = 0; lMax = 1; }
    if (lMax === lMin) { lMin -= 1; lMax += 1; }
    const lSpan = lMax - lMin;
    lMin -= lSpan * 0.08; lMax += lSpan * 0.08;

    let rMin = 0, rMax = 100;
    if (rightSeries.length) {
      const rr = calcRange(rightSeries[0].data, opts.rMin, opts.rMax);
      rMin = rr[0]; rMax = rr[1];
    }

    const xOf = idx => padL + ((idx - i0) / (len - 1)) * plotW;
    const yL = v => padT + plotH - ((v - lMin) / (lMax - lMin)) * plotH;
    const yR = v => padT + plotH - ((v - rMin) / (rMax - rMin)) * plotH;

    // Grid
    ctx.strokeStyle = "#e2e8f0";
    ctx.lineWidth = 1;
    ctx.fillStyle = "#64748b";
    ctx.font = "10.5px sans-serif";
    for (let g = 0; g <= 4; g++) {
      const v = lMin + (lMax - lMin) * (g / 4);
      const y = yL(v);
      ctx.beginPath(); ctx.moveTo(padL, y); ctx.lineTo(W - padR, y); ctx.stroke();
      ctx.textAlign = "right";
      ctx.fillText(v.toFixed(opts.lDec != null ? opts.lDec : 1) + (opts.lSuf || ""), padL - 5, y + 3.5);
      if (opts.dualAxis) {
        const vr = rMin + (rMax - rMin) * (g / 4);
        ctx.textAlign = "left";
        ctx.fillText(vr.toFixed(opts.rDec != null ? opts.rDec : 0) + (opts.rSuf || ""), W - padR + 5, y + 3.5);
      }
    }

    // Ref lines
    if (opts.refLines) {
      opts.refLines.forEach(rf => {
        const y = rf.right ? yR(rf.y) : yL(rf.y);
        if (y < padT || y > padT + plotH) return;
        ctx.save();
        ctx.setLineDash([4, 4]);
        ctx.strokeStyle = rf.color || "#94a3b8";
        ctx.lineWidth = 1;
        ctx.beginPath(); ctx.moveTo(padL, y); ctx.lineTo(W - padR, y); ctx.stroke();
        ctx.restore();
      });
    }

    // Series
    seriesList.forEach(s => {
      const yFn = s.right ? yR : yL;
      ctx.save();
      ctx.strokeStyle = s.color;
      ctx.lineWidth = s.width || 1.9;
      if (s.dash) ctx.setLineDash(s.dash);
      ctx.beginPath();
      let started = false;
      for (let i = i0; i < N; i++) {
        const v = s.data[i];
        if (v == null || !isFinite(v)) { started = false; continue; }
        const x = xOf(i), y = yFn(v);
        if (!started) { ctx.moveTo(x, y); started = true; } else { ctx.lineTo(x, y); }
      }
      ctx.stroke();
      ctx.restore();
    });

    // X ticks
    ctx.fillStyle = "#64748b";
    ctx.font = "10px sans-serif";
    const tickN = Math.min(5, len);
    for (let k = 0; k < tickN; k++) {
      const idx = i0 + Math.round((k / Math.max(1, tickN - 1)) * (len - 1));
      const x = xOf(idx);
      ctx.textAlign = k === 0 ? "left" : (k === tickN - 1 ? "right" : "center");
      ctx.fillText(String(labels[idx] || "").slice(0, 7), x, Hh - 7);
    }

    // Hover crosshair
    if (hoverIdx != null && hoverIdx >= i0 && hoverIdx < N) {
      const hx = xOf(hoverIdx);
      ctx.save();
      ctx.strokeStyle = "rgba(153,27,27,0.55)";
      ctx.setLineDash([3, 3]);
      ctx.beginPath(); ctx.moveTo(hx, padT); ctx.lineTo(hx, padT + plotH); ctx.stroke();
      ctx.restore();
    }

    return { padL, plotW, i0, N };
  }

  function updateNavbarSub(data) {
    const subEl = document.getElementById("h30269_nav_sub");
    if (!subEl || !data || !data.latest) return;
    const L = data.latest;
    const icon = L.radar_level === "RED" ? "🔴" : (L.radar_level === "YELLOW" ? "🟡" : "🟢");
    subEl.textContent = `${fmt(L.val_score, 1)}° · ${L.tier_short} ${fmt(L.rec_mult, 1)}x · ${icon}`;
  }

  function updateReadouts(H, idx) {
    const rMain = document.getElementById("dl_main_readout");
    const rSub = document.getElementById("dl_sub_readout");
    if (!H || !H.d || !H.d.length) return;
    const k = Math.max(0, Math.min(H.d.length - 1, idx));
    if (rMain) {
      rMain.innerHTML =
        `<b>${esc(H.d[k])}</b> ｜ 全收益 H20269: <b>${fmt(H.h2[k], 2)}</b> ｜ 价格 H30269: <b>${fmt(H.h3[k], 2)}</b> ｜ ` +
        `估值温度: <b style="color:#991b1b;">${fmt(H.sc[k], 1)}°</b>（${H.ft[k]}档）｜ 252日回撤: <b>${fmt(H.dd[k], 2, "%")}</b>`;
    }
    if (rSub) {
      if (subMode === "dy") {
        rSub.innerHTML =
          `<b>${esc(H.d[k])}</b> ｜ 股息率 DY: <b style="color:#dc2626;">${fmt(H.dy[k], 2, "%")}</b> ｜ ` +
          `保护性利差: <b style="color:#0284c7;">${fmtS(H.sp[k], 2, "%")}</b> ｜ 真实利差: <b>${fmtS(H.sr[k], 2, "%")}</b> ｜ 10Y国债: ${fmt(H.y10[k], 2, "%")}`;
      } else if (subMode === "pepb") {
        rSub.innerHTML =
          `<b>${esc(H.d[k])}</b> ｜ 扣非PE: <b style="color:#7c3aed;">${fmt(H.pe[k], 2, "x")}</b> ｜ ` +
          `5Y常态PE: <b>${fmt(H.pn[k], 2, "x")}</b> ｜ 精校PB: <b style="color:#0f766e;">${fmt(H.pb[k], 3, "x")}</b> ｜ 原始PB: ${fmt(H.pbr[k], 3, "x")}`;
      } else {
        rSub.innerHTML =
          `<b>${esc(H.d[k])}</b> ｜ 银行权重: <b style="color:#1d4ed8;">${fmt(H.bk[k], 1, "%")}</b> ｜ ` +
          `扣非派息率: <b style="color:#d97706;">${fmt(H.po[k], 1, "%")}</b> ｜ 伪高息权重: <b style="color:#dc2626;">${fmt(H.ps[k], 1, "%")}</b> ｜ 非金融FCF覆盖: ${fmt(H.fcf[k], 2, "x")}`;
      }
    }
  }

  function drawAllCharts(data) {
    const H = data.history;
    const i0 = getRangeStart(H);
    const cvMain = document.getElementById("dl_main_cv");
    const cvSub = document.getElementById("dl_sub_cv");
    mainGeom = drawLineCanvas(cvMain, H.d, [
      { data: H.h2, color: "#0f172a", width: 2.0 },
      { data: H.sc, color: "#dc2626", width: 1.7, right: true },
    ], {
      i0, height: 235, dualAxis: true, lDec: 0, rMin: 0, rMax: 100, rDec: 0, rSuf: "°",
      refLines: [
        { y: 18, right: true, color: "#16a34a" },
        { y: 32, right: true, color: "#0284c7" },
        { y: 58, right: true, color: "#d97706" },
        { y: 78, right: true, color: "#dc2626" },
      ],
    });

    if (subMode === "dy") {
      subGeom = drawLineCanvas(cvSub, H.d, [
        { data: H.dy, color: "#dc2626", width: 1.9 },
        { data: H.sp, color: "#0284c7", width: 1.8 },
        { data: H.y10, color: "#64748b", width: 1.3, dash: [4, 3] },
      ], { i0, height: 195, lDec: 1, lSuf: "%", refLines: [{ y: 5.5, color: "#16a34a" }, { y: 3.5, color: "#dc2626" }] });
    } else if (subMode === "pepb") {
      subGeom = drawLineCanvas(cvSub, H.d, [
        { data: H.pe, color: "#7c3aed", width: 1.9 },
        { data: H.pn, color: "#94a3b8", width: 1.4, dash: [4, 3] },
        { data: H.pb, color: "#0f766e", width: 1.8, right: true },
      ], { i0, height: 195, dualAxis: true, lDec: 1, lSuf: "x", rDec: 2, rSuf: "x" });
    } else {
      subGeom = drawLineCanvas(cvSub, H.d, [
        { data: H.bk, color: "#1d4ed8", width: 1.8 },
        { data: H.po, color: "#d97706", width: 1.7 },
        { data: H.ps, color: "#dc2626", width: 1.6 },
      ], { i0, height: 195, lDec: 0, lSuf: "%", refLines: [{ y: 18, color: "#d97706" }, { y: 25, color: "#dc2626" }] });
    }

    const curIdx = (hoverIdx != null && hoverIdx >= i0 && hoverIdx < H.d.length) ? hoverIdx : (H.d.length - 1);
    updateReadouts(H, curIdx);
  }

  function renderConstituentRows(data) {
    const tbody = document.getElementById("dl_const_tbody");
    if (!tbody) return;
    let rows = (data.constituents || []).slice();
    if (tblMode === "bank") rows = rows.filter(r => r.is_bank === 1);
    else if (tblMode === "pseudo") rows = rows.filter(r => r.is_pseudo === 1);
    if (tblSearch.trim()) {
      const q = tblSearch.trim().toLowerCase();
      rows = rows.filter(r => String(r.code).toLowerCase().includes(q) || String(r.name).toLowerCase().includes(q) || String(r.ind).toLowerCase().includes(q));
    }
    rows.sort((a, b) => {
      const va = a[sortKey], vb = b[sortKey];
      if (typeof va === "string" || typeof vb === "string") return sortAsc ? String(va || "").localeCompare(String(vb || "")) : String(vb || "").localeCompare(String(va || ""));
      const na = (va == null || isNaN(va)) ? -1e18 : Number(va);
      const nb = (vb == null || isNaN(vb)) ? -1e18 : Number(vb);
      return sortAsc ? (na - nb) : (nb - na);
    });
    if (tblMode === "top15" && !tblSearch.trim()) rows = rows.slice(0, 15);
    tbody.innerHTML = rows.map(r => `
      <tr>
        <td class="l">${r.rk}</td>
        <td class="l"><b>${esc(r.code)}</b></td>
        <td class="l">${esc(r.name)} ${r.is_bank ? '<span class="dl-pill bank">银行</span>' : ''} ${r.is_pseudo ? '<span class="dl-pill pseudo">超额派息</span>' : ''}</td>
        <td class="l">${esc(r.ind)}</td>
        <td><b>${fmt(r.w_pct, 2, "%")}</b></td>
        <td>${fmt(r.mv_yi, 1)}</td>
        <td class="dl-pos">${fmt(r.dy_pct, 2, "%")}</td>
        <td>${fmt(r.pe_dedt, 2, "x")}</td>
        <td>${fmt(r.pb_adj, 2, "x")}</td>
        <td class="${r.is_pseudo ? 'dl-pos' : ''}">${fmt(r.payout_pct, 1, "%")}</td>
        <td>${fmt(r.oth_eqt_yi, 1)}</td>
      </tr>
    `).join("") || '<tr><td colspan="11" style="text-align:center;color:#64748b;padding:14px;">无匹配成分股</td></tr>';
  }

  function renderBacktestTable(data) {
    const tbody = document.getElementById("dl_bt_tbody");
    const subEl = document.getElementById("dl_bt_sub");
    if (!tbody || !data.backtest) return;
    const bt = data.backtest[btPeriod] || data.backtest.full;
    if (subEl) subEl.textContent = `区间：${bt.start} ~ ${bt.end}（共 ${bt.months} 期月定投 · H20269 全收益扣 0.20%/年运作费 + 0.10% 双边摩擦 + 2.00% 货基蓄水池 · 严格 T+1）`;
    const baseX = (bt.rows[1] && bt.rows[1].xirr != null) ? bt.rows[1].xirr : 0;
    tbody.innerHTML = (bt.rows || []).map((r, idx) => {
      const diffBps = idx === 1 ? "基准" : ((r.xirr != null) ? (((r.xirr - baseX) * 100 >= 0 ? "+" : "") + Math.round((r.xirr - baseX) * 100) + " bps") : "-");
      return `
        <tr>
          <td class="l"><b>${esc(r.name)}</b></td>
          <td>${fmt(r.inv, 1)}</td>
          <td><b>${fmt(r.end, 2)}</b></td>
          <td>${fmt(r.cash, 2)}</td>
          <td>${fmt(r.mult, 2, "x")}</td>
          <td class="dl-pos">${fmt(r.xirr, 2, "%")}</td>
          <td class="dl-neg">${fmt(r.mdd, 2, "%")}</td>
          <td><b>${fmt(r.calmar, 2)}</b></td>
          <td>${diffBps}</td>
        </tr>
      `;
    }).join("");
  }

  function renderAll(rootId) {
    const root = document.getElementById(rootId);
    const data = window.H30269_PANEL_DATA;
    if (!root || !data) return;
    injectStyle();
    updateNavbarSub(data);

    const M = data.meta;
    const L = data.latest;
    const psList = data.pseudo_div_stocks || [];
    const radarCls = L.radar_level === "RED" ? "red" : (L.radar_level === "YELLOW" ? "yellow" : "");
    const radarBadge = L.radar_level === "RED"
      ? '<span class="dl-tag red">🔴 红灯降档警戒</span>'
      : (L.radar_level === "YELLOW" ? '<span class="dl-tag yellow">🟡 黄灯提示（不锁倍数）</span>' : '<span class="dl-tag green">🟢 排雷防线全绿</span>');
    const trendTagCls = L.trend_state === 1 ? "green" : (L.trend_state === 2 ? "blue" : (L.trend_state === 3 ? "yellow" : "red"));
    const pinLeft = Math.max(0, Math.min(100, Number(L.val_score || 0)));

    const psTableHtml = psList.length ? `
      <details class="dl-fold" ${L.radar_level !== "GREEN" ? "" : ""}>
        <summary>
          <span>🔍 点击展开：伪高息 / 超额派息成分股明细（共 <b>${psList.length}</b> 只 · 合计权重 <b>${fmt(L.pseudo_div_weight, 2, "%")}</b>）</span>
          <span style="font-size:11px;opacity:0.85;">展开 / 收起 ▾</span>
        </summary>
        <div class="dl-tbl-wrap">
          <table class="dl-tbl">
            <thead><tr>
              <th class="l">代码</th><th class="l">名称</th><th class="l">行业</th>
              <th>权重</th><th>股息率</th><th>扣非TTM(亿)</th><th>分红TTM(亿)</th><th>扣非派息率</th><th class="l">触发原因</th>
            </tr></thead>
            <tbody>
              ${psList.map(s => `
                <tr>
                  <td class="l"><b>${esc(s.code)}</b></td>
                  <td class="l">${esc(s.name)}</td>
                  <td class="l">${esc(s.ind)}</td>
                  <td>${fmt(s.w_pct, 2, "%")}</td>
                  <td>${fmt(s.dy_pct, 2, "%")}</td>
                  <td>${fmt(s.dedt_yi, 2)}</td>
                  <td>${fmt(s.div_yi, 2)}</td>
                  <td class="dl-pos">${fmt(s.payout_pct, 1, "%")}</td>
                  <td class="l">${esc(s.reason)}</td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      </details>
    ` : '<div style="font-size:12px;color:#166534;">✅ 当前 50 只成分股中无扣非亏损或超额派息（>100%）个股。</div>';

    root.innerHTML = `
      <div class="dl-cmd">
        <div class="dl-cmd-top">
          <div>
            <div class="dl-title">
              <span>🛡️ 中证红利低波（H30269 / 全收益 H20269）</span>
              <span class="dl-badge">锚定 563020 · 0.20%费率</span>
              ${M.is_provisional ? `<span class="dl-badge prov">⚡ ${esc(M.provisional_label)}</span>` : '<span class="dl-badge ok">✅ 官方权重锚</span>'}
            </div>
            <div class="dl-sub">
              数据日：<b>${esc(M.data_date)}</b> ｜ H30269 收盘 <b>${fmt(L.close_h30269, 2)}</b> (${fmtS(L.pct_h30269, 2, "%")}) ｜
              全收益 H20269 <b>${fmt(L.close_h20269, 2)}</b> (${fmtS(L.pct_h20269, 2, "%")}) ｜ 成分股 ${M.constituent_cnt} 只 · 全历史跟踪误差中位 ${fmt(M.ret_diff_bps_med, 2)} bps
            </div>
          </div>
          <div style="font-size:11px;color:#fed7aa;text-align:right;">
            锁版模型 ${esc(M.version)} ｜ 同步于 ${esc(M.updated_at)}
          </div>
        </div>

        <div class="dl-cmd-row">
          <div class="dl-cmd-box">
            <div class="dl-cmd-lbl"><span>综合估值温度（0°极廉 → 100°极贵）</span><span>基档 ${L.base_tier}档</span></div>
            <div class="dl-temp-line">
              <span class="dl-temp-big" style="color:${tierColor(L.final_tier)};">${fmt(L.val_score, 1)}°</span>
              <span class="dl-tier-txt" style="color:${tierColor(L.final_tier)};">${esc(L.tier_name)}</span>
            </div>
            <div class="dl-gauge-wrap"><div class="dl-gauge-pin" style="left:${pinLeft}%;"></div></div>
            <div class="dl-gauge-ticks"><span>0°</span><span>18°</span><span>32°</span><span>58°</span><span>78°</span><span>100°</span></div>
          </div>

          <div class="dl-cmd-box">
            <div class="dl-cmd-lbl"><span>操作指令 · E大三道硬闸门 & 两级排雷</span><span>单写方独立托管</span></div>
            <div class="dl-cmd-val">建议投入倍数：<span style="color:#fde047;font-size:21px;">${fmt(L.rec_mult, 1)}x</span>（月定投基准倍率）</div>
            <div class="dl-cmd-foot">
              闸门状态：<b>${esc(L.gate_tags)}</b> ｜ 排雷灯态：<b>${L.radar_level === "RED" ? "🔴红灯" : (L.radar_level === "YELLOW" ? "🟡黄灯" : "🟢绿灯")}</b>（${esc(L.radar_reasons)}）<br/>
              锚定标的：${esc(M.etf_anchor)} ｜ 5 档边界：&lt;18(2.5x) / 18-32(1.5x) / 32-58(1.0x) / 58-78(0.5x) / ≥78(0.0x)
            </div>
          </div>
        </div>
      </div>

      <div class="dl-kpi-grid">
        <div class="dl-kpi">
          <div class="dl-kpi-top"><span class="dl-kpi-name">① 加权 TTM 股息率</span><span class="dl-kpi-wt">权重 40%</span></div>
          <div class="dl-kpi-val">${fmt(L.dy_w, 2, "%")}</div>
          <div class="dl-kpi-sub">支柱温度 <b>${fmt(L.s_dy, 1)}°</b> ｜ 全历史分位 ${fmt(L.pct_dy, 1, "%")}<br/>锚点：6.5%→0° / 5.25%→35° / 2.5%→100°</div>
          <div class="dl-bar-bg"><div class="dl-bar-fg" style="width:${Math.min(100, L.s_dy || 0)}%;background:${barColor(L.s_dy)};"></div></div>
        </div>
        <div class="dl-kpi">
          <div class="dl-kpi-top"><span class="dl-kpi-name">② 保护性股债利差</span><span class="dl-kpi-wt">权重 25%</span></div>
          <div class="dl-kpi-val">${fmtS(L.spread_prot, 2, "%")}</div>
          <div class="dl-kpi-sub">支柱温度 <b>${fmt(L.s_spread, 1)}°</b> ｜ 真实利差 <b>${fmtS(L.spread_real, 2, "%")}</b><br/>10Y国债 ${fmt(L.yield_10y_pct, 2, "%")}（保护底 2.00%）</div>
          <div class="dl-bar-bg"><div class="dl-bar-fg" style="width:${Math.min(100, L.s_spread || 0)}%;background:${barColor(L.s_spread)};"></div></div>
        </div>
        <div class="dl-kpi">
          <div class="dl-kpi-top"><span class="dl-kpi-name">③ 加权扣非 PE</span><span class="dl-kpi-wt">权重 25%</span></div>
          <div class="dl-kpi-val">${fmt(L.pe_dedt_w, 2, "x")}</div>
          <div class="dl-kpi-sub">支柱温度 <b>${fmt(L.s_pe, 1)}°</b> ｜ 5Y常态PE <b>${fmt(L.pe_norm_5y, 2, "x")}</b><br/>含亏中位 ${fmt(L.pe_dedt_med, 2, "x")} ｜ 隐含ROE ${fmt(L.roe_dedt, 2, "%")}</div>
          <div class="dl-bar-bg"><div class="dl-bar-fg" style="width:${Math.min(100, L.s_pe || 0)}%;background:${barColor(L.s_pe)};"></div></div>
        </div>
        <div class="dl-kpi">
          <div class="dl-kpi-top"><span class="dl-kpi-name">④ 双向精校 PB</span><span class="dl-kpi-wt">权重 10%</span></div>
          <div class="dl-kpi-val">${fmt(L.pb_adj, 3, "x")}</div>
          <div class="dl-kpi-sub">滚动5Y分位 <b>${fmt(L.s_pb5y, 1)}°</b> ｜ 原始PB ${fmt(L.pb_raw, 3, "x")}<br/>扣优先股/永续债后 PB 上修 <b>+${fmt(L.pb_oth_lift_pct, 2, "%")}</b></div>
          <div class="dl-bar-bg"><div class="dl-bar-fg" style="width:${Math.min(100, L.s_pb5y || 0)}%;background:${barColor(L.s_pb5y)};"></div></div>
        </div>
      </div>

      <div class="dl-card dl-radar ${radarCls}">
        <div class="dl-card-hdr">
          <div class="dl-card-title"><span>🚨 红利排雷雷达（两级防呆监控）</span>${radarBadge}</div>
          <span style="font-size:11.5px;color:#64748b;">黄灯：伪高息≥18% 或 FCF&lt;0.65 ｜ 红灯：伪高息≥25% 或 (FCF&lt;0.55 且 ROE降≥1.5pp)</span>
        </div>
        <div class="dl-radar-grid">
          <div class="dl-rm"><div class="k">银行股权重</div><div class="v">${fmt(L.bank_weight, 2, "%")}</div><div class="s">优先股/永续债已逐股剔除</div></div>
          <div class="dl-rm"><div class="k">加权扣非派息率</div><div class="v">${fmt(L.payout_dedt, 2, "%")}</div><div class="s">DY × 扣非PE 整体派息压力</div></div>
          <div class="dl-rm"><div class="k">非金融 FCF 覆盖率</div><div class="v">${fmt(L.nonfin_fcf_cov, 2, "x")}</div><div class="s">安全线 ≥ 0.65x（剔除金融）</div></div>
          <div class="dl-rm"><div class="k">120日隐含 ROE 变化</div><div class="v">${fmtS(L.roe_chg_120d, 2, "pp")}</div><div class="s">当前 ROE ${fmt(L.roe_dedt, 2, "%")}（5Y中位 ${fmt(L.roe_5y_med, 2, "%")}）</div></div>
        </div>
        ${psTableHtml}
      </div>

      <div class="dl-card dl-tc">
        <div class="dl-card-hdr">
          <div class="dl-card-title"><span>🧭 全收益 H20269 趋势罗盘（与估值档位解耦）</span><span class="dl-tag ${trendTagCls}">${esc(L.trend_label)}</span></div>
          <span style="font-size:11.5px;color:#64748b;">趋势信号仅作节奏参考，绝不篡改估值倍数</span>
        </div>
        <div class="dl-tc-grid">
          <div class="dl-rm"><div class="k">相对 MA20 偏离</div><div class="v ${L.ma20_dev_pct >= 0 ? 'dl-pos' : 'dl-neg'}">${fmtS(L.ma20_dev_pct, 2, "%")}</div><div class="s">短期情绪动量</div></div>
          <div class="dl-rm"><div class="k">相对 MA60 偏离</div><div class="v ${L.ma60_dev_pct >= 0 ? 'dl-pos' : 'dl-neg'}">${fmtS(L.ma60_dev_pct, 2, "%")}</div><div class="s">季线中期趋势</div></div>
          <div class="dl-rm"><div class="k">相对 MA200 偏离</div><div class="v ${L.ma200_dev_pct >= 0 ? 'dl-pos' : 'dl-neg'}">${fmtS(L.ma200_dev_pct, 2, "%")}</div><div class="s">年线牛熊分界</div></div>
          <div class="dl-rm"><div class="k">252日最高点回撤</div><div class="v">${fmt(L.dd_252d_pct, 2, "%")}</div><div class="s">基于全收益 H20269</div></div>
        </div>
      </div>

      <div class="dl-card">
        <div class="dl-card-hdr">
          <div class="dl-card-title">📈 历史走势交互图（全收益 H20269 × 估值温度 & 四维子图）</div>
          <div class="dl-btn-grp">
            ${["1Y", "3Y", "5Y", "ALL"].map(rg => `<button type="button" class="dl-btn ${rangeMode === rg ? 'active' : ''}" data-dlrg="${rg}">${rg === "ALL" ? "全历史" : "近" + rg}</button>`).join("")}
          </div>
        </div>
        <div class="dl-readout" id="dl_main_readout"></div>
        <canvas class="dl-cv" id="dl_main_cv"></canvas>
        <div class="dl-card-hdr" style="margin-top:12px;">
          <div class="dl-btn-grp">
            <button type="button" class="dl-btn ${subMode === 'dy' ? 'active' : ''}" data-dlsub="dy">股息率 & 保护利差</button>
            <button type="button" class="dl-btn ${subMode === 'pepb' ? 'active' : ''}" data-dlsub="pepb">扣非PE & 精校PB</button>
            <button type="button" class="dl-btn ${subMode === 'risk' ? 'active' : ''}" data-dlsub="risk">银行权重 & 排雷派息</button>
          </div>
          <span style="font-size:11px;color:#64748b;">支持鼠标悬停 / 手机左右滑动读数</span>
        </div>
        <div class="dl-readout" id="dl_sub_readout"></div>
        <canvas class="dl-cv" id="dl_sub_cv"></canvas>
      </div>

      <div class="dl-card">
        <div class="dl-card-hdr">
          <div class="dl-card-title">💰 易方达 563020 口径费后净年化对比（严格无前视 T+1）</div>
          <div class="dl-btn-grp">
            <button type="button" class="dl-btn ${btPeriod === 'full' ? 'active' : ''}" data-dlbt="full">全周期 (2014–2026)</button>
            <button type="button" class="dl-btn ${btPeriod === 'recent' ? 'active' : ''}" data-dlbt="recent">近代低利率 (2020–2026)</button>
          </div>
        </div>
        <div style="font-size:11.5px;color:#475569;margin-bottom:8px;" id="dl_bt_sub"></div>
        <div class="dl-tbl-wrap">
          <table class="dl-tbl">
            <thead><tr>
              <th class="l">策略方案</th><th>累计投入</th><th>期末总资产</th><th>其中现金</th><th>盈利倍数</th><th>费后年化</th><th>最大回撤</th><th>卡玛比率</th><th>超额定投</th>
            </tr></thead>
            <tbody id="dl_bt_tbody"></tbody>
          </table>
        </div>
      </div>

      <div class="dl-card">
        <div class="dl-card-hdr">
          <div class="dl-card-title">📋 最新 50 只成分股穿透表（${esc(M.data_date)}）</div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;">
            <div class="dl-btn-grp">
              <button type="button" class="dl-btn ${tblMode === 'top15' ? 'active' : ''}" data-dltbl="top15">前15大</button>
              <button type="button" class="dl-btn ${tblMode === 'all' ? 'active' : ''}" data-dltbl="all">全部50只</button>
              <button type="button" class="dl-btn ${tblMode === 'bank' ? 'active' : ''}" data-dltbl="bank">仅银行</button>
              <button type="button" class="dl-btn ${tblMode === 'pseudo' ? 'active' : ''}" data-dltbl="pseudo">仅超额派息</button>
            </div>
            <input type="text" class="dl-search" id="dl_const_search" placeholder="搜索代码/名称/行业" value="${esc(tblSearch)}" />
          </div>
        </div>
        <div class="dl-tbl-wrap">
          <table class="dl-tbl">
            <thead><tr>
              <th class="l" data-dlk="rk">#</th><th class="l" data-dlk="code">代码</th><th class="l" data-dlk="name">名称</th><th class="l" data-dlk="ind">行业</th>
              <th data-dlk="w_pct">权重</th><th data-dlk="mv_yi">总市值(亿)</th><th data-dlk="dy_pct">股息率</th>
              <th data-dlk="pe_dedt">扣非PE</th><th data-dlk="pb_adj">精校PB</th><th data-dlk="payout_pct">扣非派息%</th><th data-dlk="oth_eqt_yi">优先永续(亿)</th>
            </tr></thead>
            <tbody id="dl_const_tbody"></tbody>
          </table>
        </div>
        <div class="dl-foot">
          数据来源与审计口径：指数日线/分红/市值取自 Tushare，PIT 原始财报与调样日名单取自米筐中转；PB 已逐股扣减银行优先股/永续债与期后已除息现金分红并加回期后定增/转股，12 月官方月末权重发布后自动无缝替换过渡权重。
        </div>
      </div>
    `;

    // Wire interactions
    root.querySelectorAll(".dl-btn[data-dlrg]").forEach(btn => {
      btn.addEventListener("click", () => {
        rangeMode = btn.getAttribute("data-dlrg") || "5Y";
        root.querySelectorAll(".dl-btn[data-dlrg]").forEach(b => b.classList.toggle("active", b === btn));
        hoverIdx = null;
        drawAllCharts(data);
      });
    });
    root.querySelectorAll(".dl-btn[data-dlsub]").forEach(btn => {
      btn.addEventListener("click", () => {
        subMode = btn.getAttribute("data-dlsub") || "dy";
        root.querySelectorAll(".dl-btn[data-dlsub]").forEach(b => b.classList.toggle("active", b === btn));
        drawAllCharts(data);
      });
    });
    root.querySelectorAll(".dl-btn[data-dlbt]").forEach(btn => {
      btn.addEventListener("click", () => {
        btPeriod = btn.getAttribute("data-dlbt") || "full";
        root.querySelectorAll(".dl-btn[data-dlbt]").forEach(b => b.classList.toggle("active", b === btn));
        renderBacktestTable(data);
      });
    });
    root.querySelectorAll(".dl-btn[data-dltbl]").forEach(btn => {
      btn.addEventListener("click", () => {
        tblMode = btn.getAttribute("data-dltbl") || "top15";
        root.querySelectorAll(".dl-btn[data-dltbl]").forEach(b => b.classList.toggle("active", b === btn));
        renderConstituentRows(data);
      });
    });
    const srch = document.getElementById("dl_const_search");
    if (srch) {
      srch.addEventListener("input", e => { tblSearch = e.target.value || ""; renderConstituentRows(data); });
    }
    root.querySelectorAll("table.dl-tbl th[data-dlk]").forEach(th => {
      th.addEventListener("click", () => {
        const k = th.getAttribute("data-dlk");
        if (sortKey === k) sortAsc = !sortAsc;
        else { sortKey = k; sortAsc = (k === "rk" || k === "code" || k === "name"); }
        renderConstituentRows(data);
      });
    });

    const wireScrub = (cvEl, getG) => {
      if (!cvEl) return;
      const onX = cx => {
        const g = getG();
        if (!g) return;
        const rect = cvEl.getBoundingClientRect();
        const rel = Math.max(0, Math.min(g.plotW, cx - rect.left - g.padL));
        const len = g.N - g.i0;
        hoverIdx = Math.max(g.i0, Math.min(g.N - 1, g.i0 + Math.round((rel / Math.max(1, g.plotW)) * Math.max(0, len - 1))));
        drawAllCharts(data);
      };
      cvEl.addEventListener("mousemove", e => onX(e.clientX));
      cvEl.addEventListener("mouseleave", () => { hoverIdx = null; drawAllCharts(data); });
      cvEl.addEventListener("touchstart", e => { if (e.touches[0]) onX(e.touches[0].clientX); }, { passive: true });
      cvEl.addEventListener("touchmove", e => { if (e.touches[0]) onX(e.touches[0].clientX); }, { passive: true });
    };
    const cvMain = document.getElementById("dl_main_cv");
    const cvSub = document.getElementById("dl_sub_cv");
    wireScrub(cvMain, () => mainGeom);
    wireScrub(cvSub, () => subGeom);

    if (cvMain && window.ResizeObserver) {
      let lastW = 0;
      new ResizeObserver(es => {
        const w = es[0] ? Math.floor(es[0].contentRect.width) : 0;
        if (w > 40 && Math.abs(w - lastW) > 2) { lastW = w; drawAllCharts(data); }
      }).observe(cvMain);
    }

    renderBacktestTable(data);
    renderConstituentRows(data);
    requestAnimationFrame(() => drawAllCharts(data));
  }

  window.renderH30269Panel = function () {
    renderAll("sec_h30269");
  };

  window.addEventListener("resize", () => {
    const pane = document.getElementById("sec_h30269");
    if (pane && pane.classList.contains("active") && window.H30269_PANEL_DATA) {
      renderAll("sec_h30269");
    }
  });

  if (window.H30269_PANEL_DATA) {
    renderAll("sec_h30269");
  }
})();
