/* CSI All Share Free Cash Flow (932365.CSI) Mobile-First Renderer (fcf932365_panel_v1 · Single-Writer Decoupled UI) */
(function () {
  if (window.__FCF932365_PANEL_RENDERER_LOADED__) return;
  window.__FCF932365_PANEL_RENDERER_LOADED__ = true;

  const CSS_TEXT = `
  #sec_fcf932365 { max-width:1340px; margin:0 auto; padding:14px 12px 36px; font-family:-apple-system,BlinkMacSystemFont,"Segoe UI","PingFang SC","Microsoft YaHei",sans-serif; color:#0f172a; }
  #sec_fcf932365 .fc-cmd { background:linear-gradient(135deg,#042f2e 0%,#0f766e 52%,#115e59 100%); color:#f8fafc; border-radius:14px; padding:16px 18px; box-shadow:0 10px 26px rgba(15,23,42,0.24); margin-bottom:14px; border:1px solid rgba(94,234,212,0.34); }
  #sec_fcf932365 .fc-cmd-top { display:flex; justify-content:space-between; align-items:flex-start; flex-wrap:wrap; gap:8px; margin-bottom:10px; }
  #sec_fcf932365 .fc-title { font-size:19px; font-weight:800; display:flex; align-items:center; flex-wrap:wrap; gap:7px; letter-spacing:0.2px; }
  #sec_fcf932365 .fc-badge { font-size:11px; font-weight:700; padding:3px 9px; border-radius:999px; background:rgba(94,234,212,0.18); color:#ccfbf1; border:1px solid rgba(94,234,212,0.45); }
  #sec_fcf932365 .fc-badge.ok { background:rgba(34,197,94,0.22); color:#bbf7d0; border-color:rgba(74,222,128,0.48); }
  #sec_fcf932365 .fc-badge.warn { background:rgba(245,158,11,0.34); color:#fef3c7; border-color:#fbbf24; }
  #sec_fcf932365 .fc-sub { font-size:12px; color:#ccfbf1; margin-top:3px; line-height:1.5; }
  #sec_fcf932365 .fc-cmd-row { display:grid; grid-template-columns:1.15fr 1.85fr; gap:10px; margin-top:10px; }
  #sec_fcf932365 .fc-cmd-box { background:rgba(15,23,42,0.52); border:1px solid rgba(94,234,212,0.22); border-radius:11px; padding:12px 14px; }
  #sec_fcf932365 .fc-cmd-lbl { font-size:11px; color:#cbd5e1; margin-bottom:4px; display:flex; justify-content:space-between; align-items:center; gap:6px; flex-wrap:wrap; }
  #sec_fcf932365 .fc-temp-line { display:flex; align-items:baseline; flex-wrap:wrap; gap:10px; }
  #sec_fcf932365 .fc-temp-big { font-size:31px; font-weight:900; line-height:1.1; font-variant-numeric:tabular-nums; }
  #sec_fcf932365 .fc-tier-txt { font-size:16px; font-weight:800; }
  #sec_fcf932365 .fc-gauge-wrap { position:relative; height:9px; border-radius:999px; margin-top:9px; box-shadow:inset 0 1px 2px rgba(0,0,0,0.4); }
  #sec_fcf932365 .fc-gauge-pin { position:absolute; top:-4px; width:4px; height:17px; border-radius:2px; background:#ffffff; border:1px solid #0f172a; transform:translateX(-50%); box-shadow:0 0 6px rgba(255,255,255,0.9); }
  #sec_fcf932365 .fc-gauge-ticks { display:flex; justify-content:space-between; font-size:10px; color:#94a3b8; margin-top:4px; font-variant-numeric:tabular-nums; }
  #sec_fcf932365 .fc-cmd-val { font-size:17px; font-weight:800; color:#ffffff; line-height:1.45; }
  #sec_fcf932365 .fc-cmd-foot { font-size:12px; color:#e2e8f0; margin-top:5px; line-height:1.55; }

  #sec_fcf932365 .fc-kpi-grid { display:grid; grid-template-columns:repeat(4,minmax(0,1fr)); gap:10px; margin-bottom:14px; }
  #sec_fcf932365 .fc-kpi { background:#ffffff; border:1px solid #e2e8f0; border-radius:12px; padding:11px 13px; box-shadow:0 2px 8px rgba(15,23,42,0.04); display:flex; flex-direction:column; justify-content:space-between; }
  #sec_fcf932365 .fc-kpi-top { display:flex; justify-content:space-between; align-items:center; gap:4px; margin-bottom:4px; }
  #sec_fcf932365 .fc-kpi-name { font-size:11.5px; font-weight:700; color:#475569; }
  #sec_fcf932365 .fc-kpi-wt { font-size:10.5px; font-weight:700; padding:1px 6px; border-radius:999px; background:#f0fdfa; color:#0f766e; }
  #sec_fcf932365 .fc-kpi-val { font-size:21px; font-weight:800; color:#0f172a; font-variant-numeric:tabular-nums; line-height:1.25; }
  #sec_fcf932365 .fc-kpi-sub { font-size:11px; color:#475569; margin-top:4px; line-height:1.45; }
  #sec_fcf932365 .fc-bar-bg { width:100%; height:6px; border-radius:999px; background:#e2e8f0; overflow:hidden; margin-top:6px; }
  #sec_fcf932365 .fc-bar-fg { height:100%; border-radius:999px; }

  #sec_fcf932365 .fc-card { background:#ffffff; border:1px solid #e2e8f0; border-radius:12px; padding:13px 15px; margin-bottom:14px; box-shadow:0 2px 10px rgba(15,23,42,0.04); }
  #sec_fcf932365 .fc-trap { border-left:4.5px solid #16a34a; }
  #sec_fcf932365 .fc-trap.warn { border-left-color:#d97706; background:linear-gradient(180deg,#fffbeb 0%,#ffffff 40%); }
  #sec_fcf932365 .fc-tc { border-left:4.5px solid #0f766e; }
  #sec_fcf932365 .fc-card-hdr { display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:10px; }
  #sec_fcf932365 .fc-card-title { font-size:14.5px; font-weight:800; color:#0f172a; display:flex; align-items:center; gap:7px; flex-wrap:wrap; }
  #sec_fcf932365 .fc-grid4 { display:grid; grid-template-columns:repeat(4,minmax(0,1fr)); gap:9px; margin-bottom:10px; }
  #sec_fcf932365 .fc-rm { background:#f8fafc; border:1px solid #e2e8f0; border-radius:9px; padding:8px 10px; }
  #sec_fcf932365 .fc-rm .k { font-size:11px; color:#64748b; }
  #sec_fcf932365 .fc-rm .v { font-size:16px; font-weight:800; color:#0f172a; margin-top:2px; font-variant-numeric:tabular-nums; }
  #sec_fcf932365 .fc-rm .s { font-size:10.5px; color:#475569; margin-top:2px; }

  #sec_fcf932365 .fc-ind-chips { display:flex; flex-wrap:wrap; gap:6px; margin-top:6px; }
  #sec_fcf932365 .fc-chip { font-size:11px; font-weight:700; padding:3px 9px; border-radius:999px; background:#f1f5f9; color:#334155; border:1px solid #cbd5e1; }
  #sec_fcf932365 .fc-chip.cyc { background:#fef3c7; color:#92400e; border-color:#fcd34d; }

  #sec_fcf932365 .fc-tag { display:inline-flex; align-items:center; gap:4px; padding:3px 10px; border-radius:999px; font-size:12px; font-weight:700; }
  #sec_fcf932365 .fc-tag.green { background:#dcfce7; color:#166534; border:1px solid #86efac; }
  #sec_fcf932365 .fc-tag.yellow { background:#fef3c7; color:#92400e; border:1px solid #fcd34d; }
  #sec_fcf932365 .fc-tag.red { background:#fee2e2; color:#991b1b; border:1px solid #fca5a5; }
  #sec_fcf932365 .fc-tag.blue { background:#dbeafe; color:#1e40af; border:1px solid #93c5fd; }

  #sec_fcf932365 .fc-btn-grp { display:inline-flex; flex-wrap:wrap; gap:5px; }
  #sec_fcf932365 .fc-btn { border:1px solid #cbd5e1; background:#f8fafc; color:#334155; border-radius:7px; padding:4px 10px; font-size:12px; font-weight:700; cursor:pointer; }
  #sec_fcf932365 .fc-btn.active { background:#0f766e; color:#ffffff; border-color:#0f766e; }
  #sec_fcf932365 .fc-readout { font-size:11.5px; color:#334155; background:#f8fafc; border:1px solid #e2e8f0; border-radius:7px; padding:6px 10px; margin-bottom:8px; font-variant-numeric:tabular-nums; line-height:1.5; }
  #sec_fcf932365 canvas.fc-cv { width:100%; display:block; touch-action:pan-y; }

  #sec_fcf932365 .fc-tbl-wrap { overflow-x:auto; -webkit-overflow-scrolling:touch; }
  #sec_fcf932365 table.fc-tbl { width:100%; border-collapse:collapse; font-size:12px; white-space:nowrap; font-variant-numeric:tabular-nums; }
  #sec_fcf932365 table.fc-tbl th { background:#f8fafc; color:#334155; font-weight:700; text-align:right; padding:7px 8px; border-bottom:2px solid #cbd5e1; cursor:pointer; user-select:none; }
  #sec_fcf932365 table.fc-tbl th.l, #sec_fcf932365 table.fc-tbl td.l { text-align:left; }
  #sec_fcf932365 table.fc-tbl td { text-align:right; padding:6px 8px; border-bottom:1px solid #f1f5f9; }
  #sec_fcf932365 table.fc-tbl tr:hover { background:#f0fdfa; }
  #sec_fcf932365 .fc-pos { color:#dc2626; font-weight:700; }
  #sec_fcf932365 .fc-neg { color:#16a34a; font-weight:700; }
  #sec_fcf932365 .fc-pill { display:inline-block; font-size:10.5px; font-weight:700; padding:1px 6px; border-radius:999px; background:#fef3c7; color:#92400e; }
  #sec_fcf932365 .fc-search { border:1px solid #cbd5e1; border-radius:7px; padding:4px 9px; font-size:12px; width:155px; }
  #sec_fcf932365 .fc-foot { font-size:11px; color:#64748b; line-height:1.6; margin-top:6px; }

  @media (max-width: 900px) {
    #sec_fcf932365 .fc-cmd-row { grid-template-columns:1fr; }
    #sec_fcf932365 .fc-kpi-grid { grid-template-columns:1fr 1fr; gap:8px; }
    #sec_fcf932365 .fc-grid4 { grid-template-columns:1fr 1fr; gap:7px; }
  }
  @media (max-width: 560px) {
    #sec_fcf932365 { padding:10px 8px 28px; }
    #sec_fcf932365 .fc-cmd { padding:13px 12px; }
    #sec_fcf932365 .fc-title { font-size:16.5px; }
    #sec_fcf932365 .fc-temp-big { font-size:27px; }
    #sec_fcf932365 .fc-kpi-val { font-size:18px; }
  }
  `;

  function injectStyle() {
    if (document.getElementById("fcf932365_panel_style")) return;
    const st = document.createElement("style");
    st.id = "fcf932365_panel_style";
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
  let subMode = "fcf";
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

    const leftSeries = seriesList.filter(s => !s.right);
    const rightSeries = seriesList.filter(s => s.right);
    let lMin = Infinity, lMax = -Infinity;
    leftSeries.forEach(s => {
      for (let i = i0; i < N; i++) {
        const v = s.data[i];
        if (v != null && isFinite(v)) {
          if (v < lMin) lMin = v;
          if (v > lMax) lMax = v;
        }
      }
    });
    if (!isFinite(lMin)) { lMin = 0; lMax = 1; }
    if (lMax === lMin) { lMin -= 1; lMax += 1; }
    const lSpan = lMax - lMin;
    lMin -= lSpan * 0.08; lMax += lSpan * 0.08;

    let rMin = opts.rMin != null ? opts.rMin : Infinity;
    let rMax = opts.rMax != null ? opts.rMax : -Infinity;
    if (rightSeries.length && (opts.rMin == null || opts.rMax == null)) {
      rightSeries.forEach(s => {
        for (let i = i0; i < N; i++) {
          const v = s.data[i];
          if (v != null && isFinite(v)) {
            if (opts.rMin == null && v < rMin) rMin = v;
            if (opts.rMax == null && v > rMax) rMax = v;
          }
        }
      });
      if (!isFinite(rMin)) { rMin = 0; rMax = 100; }
      if (rMax === rMin) { rMin -= 1; rMax += 1; }
      const rSpan = rMax - rMin;
      if (opts.rMin == null) rMin -= rSpan * 0.08;
      if (opts.rMax == null) rMax += rSpan * 0.08;
    }

    const xOf = idx => padL + ((idx - i0) / (len - 1)) * plotW;
    const yL = v => padT + plotH - ((v - lMin) / (lMax - lMin)) * plotH;
    const yR = v => padT + plotH - ((v - rMin) / (rMax - rMin)) * plotH;

    // Optional shaded warning bands (cyclical trap warning)
    if (opts.shadeMask) {
      ctx.fillStyle = "rgba(245, 158, 11, 0.12)";
      let runStart = null;
      for (let i = i0; i < N; i++) {
        const on = opts.shadeMask[i] === 1;
        if (on && runStart === null) runStart = i;
        if ((!on || i === N - 1) && runStart !== null) {
          const x1 = xOf(runStart);
          const x2 = xOf(on ? i : i - 1);
          ctx.fillRect(x1, padT, Math.max(1.5, x2 - x1), plotH);
          runStart = null;
        }
      }
    }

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
      ctx.strokeStyle = "rgba(15,118,110,0.6)";
      ctx.setLineDash([3, 3]);
      ctx.beginPath(); ctx.moveTo(hx, padT); ctx.lineTo(hx, padT + plotH); ctx.stroke();
      ctx.restore();
    }

    return { padL, plotW, i0, N };
  }

  function updateNavbarSub(data) {
    const subEl = document.getElementById("fcf932365_nav_sub");
    if (!subEl || !data || !data.latest) return;
    const L = data.latest;
    const wTag = L.cyclical_trap_warn ? "⚠️" : "💧";
    subEl.textContent = `${fmt(L.val_score, 1)}° · ${L.tier_short} · FCF/EV ${fmt(L.fcf_yield_ev, 1, "%")} ${wTag}`;
  }

  function updateReadouts(H, idx, M) {
    const rMain = document.getElementById("fc_main_readout");
    const rSub = document.getElementById("fc_sub_readout");
    if (!H || !H.d || !H.d.length) return;
    const k = Math.max(0, Math.min(H.d.length - 1, idx));
    const trkTxt = H.trk[k] === 1 ? "官方实盘轨" : "历史PIT重构轨";
    const warnTxt = H.cw[k] === 1 ? ' ｜ <b style="color:#d97706;">⚠️周期景气高位钝化</b>' : "";
    const cycTh = (M && M.cyc_weight_th != null) ? M.cyc_weight_th : 52;
    const devTh = (M && M.fcf_dev_th != null) ? M.fcf_dev_th : 45;
    if (rMain) {
      rMain.innerHTML =
        `<b>${esc(H.d[k])}</b> (${trkTxt}) ｜ 全收益: <b>${fmt(H.tr[k], 2)}</b> ｜ 价格: <b>${fmt(H.px[k], 2)}</b> ｜ ` +
        `综合温度: <b style="color:#0f766e;">${fmt(H.sc[k], 1)}°</b>（3Y平滑参考 ${fmt(H.sc3[k], 1)}° · ${H.ft[k]}档）${warnTxt}`;
    }
    if (rSub) {
      if (subMode === "fcf") {
        rSub.innerHTML =
          `<b>${esc(H.d[k])}</b> ｜ FCF/EV: <b style="color:#0f766e;">${fmt(H.fev[k], 2, "%")}</b> ｜ ` +
          `3Y平滑 FCF/EV: <b style="color:#0284c7;">${fmt(H.fev3[k], 2, "%")}</b> ｜ FCF-ERP: <b style="color:#dc2626;">${fmtS(H.erp[k], 2, "%")}</b> ｜ 10Y国债: ${fmt(H.y10[k], 2, "%")}`;
      } else if (subMode === "cyc") {
        rSub.innerHTML =
          `<b>${esc(H.d[k])}</b> ｜ 广义周期总权重: <b style="color:#d97706;">${fmt(H.cyc[k], 1, "%")}</b> (警戒线 ${fmt(cycTh, 1, "%")}) ｜ ` +
          `3Y平滑偏离度: <b style="color:#dc2626;">${fmtS(H.dev[k], 1, "%")}</b> (警戒线 +${fmt(devTh, 1, "%")}) ｜ 股权FCF率: ${fmt(H.fmv[k], 2, "%")}`;
      } else {
        rSub.innerHTML =
          `<b>${esc(H.d[k])}</b> ｜ 自算PE: <b style="color:#7c3aed;">${fmt(H.pe[k], 2, "x")}</b> ｜ ` +
          `自算PB: <b style="color:#0f766e;">${fmt(H.pb[k], 2, "x")}</b> ｜ 自算股息率: <b style="color:#dc2626;">${fmt(H.dy[k], 2, "%")}</b> ｜ FCF覆盖: ${fmt(H.cov[k], 2, "x")}`;
      }
    }
  }

  function drawAllCharts(data) {
    const H = data.history;
    const M = data.meta || {};
    const L = data.latest || {};
    const i0 = getRangeStart(H);
    const cvMain = document.getElementById("fc_main_cv");
    const cvSub = document.getElementById("fc_sub_cv");
    const cycTh = M.cyc_weight_th != null ? Number(M.cyc_weight_th) : 52;
    const devTh = M.fcf_dev_th != null ? Number(M.fcf_dev_th) : 45;
    mainGeom = drawLineCanvas(cvMain, H.d, [
      { data: H.tr, color: "#0f172a", width: 2.0 },
      { data: H.sc, color: "#0f766e", width: 1.8, right: true },
      { data: H.sc3, color: "#94a3b8", width: 1.3, dash: [4, 3], right: true },
    ], {
      i0, height: 235, dualAxis: true, lDec: 0, rMin: 0, rMax: 100, rDec: 0, rSuf: "°",
      shadeMask: H.cw,
      refLines: [
        { y: 18, right: true, color: "#16a34a" },
        { y: 32, right: true, color: "#0284c7" },
        { y: 58, right: true, color: "#d97706" },
        { y: 78, right: true, color: "#dc2626" },
      ],
    });

    if (subMode === "fcf") {
      subGeom = drawLineCanvas(cvSub, H.d, [
        { data: H.fev, color: "#0f766e", width: 1.9 },
        { data: H.fev3, color: "#0284c7", width: 1.7, dash: [4, 3] },
        { data: H.erp, color: "#dc2626", width: 1.7 },
      ], { i0, height: 195, lDec: 1, lSuf: "%", refLines: [{ y: Number(L.fcf_ev_hist_med || 9.8), color: "#0f766e" }, { y: Number(L.fcf_erp_hist_med || 7.2), color: "#dc2626" }] });
    } else if (subMode === "cyc") {
      subGeom = drawLineCanvas(cvSub, H.d, [
        { data: H.cyc, color: "#d97706", width: 1.9 },
        { data: H.dev, color: "#dc2626", width: 1.7, right: true },
      ], {
        i0, height: 195, dualAxis: true, lDec: 0, lSuf: "%", rDec: 0, rSuf: "%",
        shadeMask: H.cw,
        refLines: [{ y: cycTh, color: "#d97706" }, { y: devTh, right: true, color: "#dc2626" }],
      });
    } else {
      subGeom = drawLineCanvas(cvSub, H.d, [
        { data: H.pe, color: "#7c3aed", width: 1.9 },
        { data: H.dy, color: "#dc2626", width: 1.8, right: true },
        { data: H.pb, color: "#0f766e", width: 1.5, dash: [4, 3], right: true },
      ], { i0, height: 195, dualAxis: true, lDec: 1, lSuf: "x", rDec: 1, rSuf: "" });
    }

    const curIdx = (hoverIdx != null && hoverIdx >= i0 && hoverIdx < H.d.length) ? hoverIdx : (H.d.length - 1);
    updateReadouts(H, curIdx, M);
  }

  function renderConstituentRows(data) {
    const tbody = document.getElementById("fc_const_tbody");
    if (!tbody) return;
    let rows = (data.constituents || []).slice();
    if (tblMode === "cyc") rows = rows.filter(r => r.cyc === 1);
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
        <td class="l">${esc(r.name)} ${r.cyc ? '<span class="fc-pill">周期</span>' : ''}</td>
        <td class="l">${esc(r.ind)}${r.ind === '交通运输' && r.ind2 ? ' · ' + esc(r.ind2) : ''}</td>
        <td><b>${fmt(r.w_pct, 2, "%")}</b></td>
        <td>${fmt(r.mv_yi, 1)}</td>
        <td>${fmt(r.ev_yi, 1)}</td>
        <td>${fmt(r.fcf_yi, 1)}</td>
        <td class="fc-pos">${fmt(r.fev_pct, 2, "%")}</td>
        <td>${fmt(r.fev3_pct, 2, "%")}</td>
        <td>${fmt(r.pe, 2, "x")}</td>
        <td>${fmt(r.pb, 2, "x")}</td>
        <td>${fmt(r.dy_pct, 2, "%")}</td>
      </tr>
    `).join("") || '<tr><td colspan="13" style="text-align:center;color:#64748b;padding:14px;">无匹配成分股</td></tr>';
  }

  function renderAll(rootId) {
    const root = document.getElementById(rootId);
    const data = window.FCF932365_PANEL_DATA;
    if (!root || !data) return;
    injectStyle();
    updateNavbarSub(data);

    const M = data.meta;
    const L = data.latest;
    const cuts = L.active_cuts || [18, 32, 58, 78];
    const gaugeBg = `linear-gradient(90deg,#16a34a 0%,#16a34a ${cuts[0]}%,#0284c7 ${cuts[0]}%,#0284c7 ${cuts[1]}%,#64748b ${cuts[1]}%,#64748b ${cuts[2]}%,#d97706 ${cuts[2]}%,#d97706 ${cuts[3]}%,#dc2626 ${cuts[3]}%,#dc2626 100%)`;
    const pinLeft = Math.max(0, Math.min(100, Number(L.val_score || 0)));
    const trendTagCls = L.trend_state === 1 ? "green" : (L.trend_state === 2 ? "blue" : (L.trend_state === 3 ? "yellow" : "red"));
    const warnOn = Number(L.cyclical_trap_warn) === 1;

    const indChipsHtml = (data.top_industries || []).map(it =>
      `<span class="fc-chip ${it.is_cyc ? 'cyc' : ''}">${esc(it.name)} ${fmt(it.w_pct, 1, "%")}</span>`
    ).join("");

    const keyNodesHtml = (data.key_nodes || []).map(n => `
      <tr>
        <td class="l"><b>${esc(n.label)}</b></td>
        <td class="l">${esc(n.date)}</td>
        <td>${fmt(n.px, 2)}</td>
        <td class="fc-pos">${fmt(n.fev, 2, "%")}</td>
        <td>${fmt(n.fev3, 2, "%")}</td>
        <td>${fmtS(n.erp, 2, "%")}</td>
        <td><b>${fmt(n.score, 1)}°</b></td>
        <td>${n.tier}档</td>
        <td class="l">${n.warn ? '<span class="fc-pill">⚠️周期景气高位钝化</span>' : '<span style="color:#16a34a;">正常</span>'}</td>
      </tr>
    `).join("");

    root.innerHTML = `
      <div class="fc-cmd">
        <div class="fc-cmd-top">
          <div>
            <div class="fc-title">
              <span>💧 中证全指自由现金流（932365.CSI）</span>
              <span class="fc-badge ok">全原始三表自算 · PIT双轨</span>
              ${warnOn ? '<span class="fc-badge warn">⚠️周期景气高位钝化 · 低估阈值收紧</span>' : '<span class="fc-badge ok">✅ 周期结构正常</span>'}
            </div>
            <div class="fc-sub">
              数据日：<b>${esc(M.data_date)}</b> ｜ 932365 收盘 <b>${fmt(L.close_price, 2)}</b> (${fmtS(L.pct_price, 2, "%")}) ｜
              全收益 <b>${fmt(L.close_tr, 2)}</b> (${fmtS(L.pct_tr, 2, "%")}) ｜ 成分股 ${M.constituent_cnt} 只（有效覆盖 ${fmt(M.weight_coverage_pct, 1, "%")}）
            </div>
          </div>
          <div style="font-size:11px;color:#ccfbf1;text-align:right;">
            模型 ${esc(M.version)} ｜ 历史 ${M.total_trading_days} 日（重构 ${M.recon_days} + 官方 ${M.official_days}）｜ 同步于 ${esc(M.updated_at)}
          </div>
        </div>

        <div class="fc-cmd-row">
          <div class="fc-cmd-box">
            <div class="fc-cmd-lbl">
              <span>综合估值温度（60%绝对分 + 40%历史分位）</span>
              <span>3Y平滑参考 <b>${fmt(L.val_score_3y, 1)}°</b></span>
            </div>
            <div class="fc-temp-line">
              <span class="fc-temp-big" style="color:${tierColor(L.final_tier)};">${fmt(L.val_score, 1)}°</span>
              <span class="fc-tier-txt" style="color:${tierColor(L.final_tier)};">${esc(L.tier_name)}</span>
            </div>
            <div class="fc-gauge-wrap" style="background:${gaugeBg};"><div class="fc-gauge-pin" style="left:${pinLeft}%;"></div></div>
            <div class="fc-gauge-ticks"><span>0°</span><span>${cuts[0]}°</span><span>${cuts[1]}°</span><span>${cuts[2]}°</span><span>${cuts[3]}°</span><span>100°</span></div>
          </div>

          <div class="fc-cmd-box">
            <div class="fc-cmd-lbl"><span>估值状态与防周期陷阱指令</span><span>单写方独立托管</span></div>
            <div class="fc-cmd-val">
              建议定投倍率：<span style="color:#fde047;font-size:21px;">${fmt(L.rec_mult, 1)}x</span>
              ${warnOn && L.final_tier > L.base_tier ? `<span style="font-size:12.5px;color:#fde68a;margin-left:8px;">(由常规 ${L.base_tier}档 收紧护航至 ${L.final_tier}档)</span>` : ""}
            </div>
            <div class="fc-cmd-foot">
              防周期预警：<b>${esc(L.cyclical_warn_label)}</b><br/>
              当前激活五档边界：&lt;${cuts[0]}°(2.5x) / ${cuts[0]}-${cuts[1]}°(1.5x) / ${cuts[1]}-${cuts[2]}°(1.0x) / ${cuts[2]}-${cuts[3]}°(0.5x) / ≥${cuts[3]}°(0.0x) ｜ 权重锚点：${esc(M.anchor_date)}
            </div>
          </div>
        </div>
      </div>

      <div class="fc-kpi-grid">
        <div class="fc-kpi">
          <div class="fc-kpi-top"><span class="fc-kpi-name">① 整体自由现金流率 FCF/EV</span><span class="fc-kpi-wt">绝对分 30%</span></div>
          <div class="fc-kpi-val">${fmt(L.fcf_yield_ev, 2, "%")}</div>
          <div class="fc-kpi-sub">3Y平滑 <b>${fmt(L.fcf_yield_ev_3y, 2, "%")}</b> ｜ 股权 FCF/MV <b>${fmt(L.fcf_yield_mv, 2, "%")}</b><br/>绝对温度 <b>${fmt(L.s_fcf_abs, 1)}°</b> ｜ 全史中位 ${fmt(L.fcf_ev_hist_med, 2, "%")}</div>
          <div class="fc-bar-bg"><div class="fc-bar-fg" style="width:${Math.min(100, L.s_fcf_abs || 0)}%;background:${barColor(L.s_fcf_abs)};"></div></div>
        </div>
        <div class="fc-kpi">
          <div class="fc-kpi-top"><span class="fc-kpi-name">② 自由现金流风险溢价 FCF-ERP</span><span class="fc-kpi-wt">绝对分 30%</span></div>
          <div class="fc-kpi-val">${fmtS(L.fcf_erp, 2, "%")}</div>
          <div class="fc-kpi-sub">10Y国债收益率 <b>${fmt(L.cn10y_yield, 2, "%")}</b> ｜ 全史中位 ${fmtS(L.fcf_erp_hist_med, 2, "%")}<br/>绝对温度 <b>${fmt(L.s_erp_abs, 1)}°</b>（绝对估值综合 ${fmt(L.abs_score, 1)}°）</div>
          <div class="fc-bar-bg"><div class="fc-bar-fg" style="width:${Math.min(100, L.s_erp_abs || 0)}%;background:${barColor(L.s_erp_abs)};"></div></div>
        </div>
        <div class="fc-kpi">
          <div class="fc-kpi-top"><span class="fc-kpi-name">③ 历史分位（双口径无前视）</span><span class="fc-kpi-wt">历史分 40%</span></div>
          <div class="fc-kpi-val">${fmt(L.hist_score, 1)}°</div>
          <div class="fc-kpi-sub">全历史(含重构)温度分位 <b>${fmt(L.pct_all_val_temp, 1, "%")}</b><br/>近5年滚动温度分位 <b>${fmt(L.pct_5y_val_temp, 1, "%")}</b>（越低越便宜）</div>
          <div class="fc-bar-bg"><div class="fc-bar-fg" style="width:${Math.min(100, L.hist_score || 0)}%;background:${barColor(L.hist_score)};"></div></div>
        </div>
        <div class="fc-kpi">
          <div class="fc-kpi-top"><span class="fc-kpi-name">④ 3Y平滑偏离 & 股息率</span><span class="fc-kpi-wt">质量/防呆</span></div>
          <div class="fc-kpi-val">${fmtS(L.fcf_smooth_dev_pct, 1, "%")} <span style="font-size:13px;font-weight:700;color:#0f766e;">｜ DY ${fmt(L.dy_ttm, 2, "%")}</span></div>
          <div class="fc-kpi-sub">FCF股息覆盖 <b>${fmt(L.fcf_div_cover, 2, "x")}</b><br/>整体法自算 PE <b>${fmt(L.pe_ttm, 2, "x")}</b> ｜ PB <b>${fmt(L.pb, 2, "x")}</b></div>
          <div class="fc-bar-bg"><div class="fc-bar-fg" style="width:${Math.min(100, Math.max(5, Number(L.top3_cyclical_weight || 0)))}%;background:${warnOn ? '#d97706' : '#0f766e'};"></div></div>
        </div>
      </div>

      <div class="fc-card fc-trap ${warnOn ? 'warn' : ''}">
        <div class="fc-card-hdr">
          <div class="fc-card-title">
            <span>🛡️ 防周期陷阱雷达（广义周期池 · P75重校准）</span>
            ${warnOn ? '<span class="fc-tag yellow">⚠️周期景气高位钝化（已收紧低估线至 12°/24°）</span>' : '<span class="fc-tag green">🟢 周期结构安全（常规低估线 18°/32°）</span>'}
          </div>
          <span style="font-size:11.5px;color:#64748b;">触发条件：广义周期总权重 &gt; ${fmt(M.cyc_weight_th, 1, "%")} 且 FCF/EV 相对3Y平滑偏离 &gt; +${fmt(M.fcf_dev_th, 1, "%")}</span>
        </div>
        <div class="fc-grid4">
          <div class="fc-rm"><div class="k">广义周期总权重(含航运港口)</div><div class="v" style="color:${L.top3_cyclical_weight > (M.cyc_weight_th || 52) ? '#d97706' : '#0f172a'};">${fmt(L.top3_cyclical_weight, 2, "%")}</div><div class="s">${esc(L.top3_cyclical_detail)}</div></div>
          <div class="fc-rm"><div class="k">3Y平滑偏离度</div><div class="v" style="color:${L.fcf_smooth_dev_pct > (M.fcf_dev_th || 45) ? '#dc2626' : '#0f172a'};">${fmtS(L.fcf_smooth_dev_pct, 2, "%")}</div><div class="s">警戒线 +${fmt(M.fcf_dev_th, 1, "%")}（当前 ${fmt(L.fcf_yield_ev, 2, "%")} vs ${fmt(L.fcf_yield_ev_3y, 2, "%")}）</div></div>
          <div class="fc-rm"><div class="k">FCF 股息覆盖倍数</div><div class="v">${fmt(L.fcf_div_cover, 2, "x")}</div><div class="s">股权FCF率 ${fmt(L.fcf_yield_mv, 2, "%")} / 股息率 ${fmt(L.dy_ttm, 2, "%")}</div></div>
          <div class="fc-rm"><div class="k">历史触发频率</div><div class="v">${M.warn_hist_days} 日</div><div class="s">占全历史 ${fmt(M.warn_hist_pct, 1, "%")}（黄底区已标于主图）</div></div>
        </div>
        <div style="font-size:11.5px;color:#475569;margin-top:4px;">当前前十大行业分布（黄色为广义周期池：有色/石化/煤炭/化工/钢铁/建材+航运港口，已剥离公路铁路等防御交运）：</div>
        <div class="fc-ind-chips">${indChipsHtml}</div>
      </div>

      <div class="fc-card fc-tc">
        <div class="fc-card-hdr">
          <div class="fc-card-title"><span>🧭 全收益趋势罗盘（932365CNY010 · 与估值解耦）</span><span class="fc-tag ${trendTagCls}">${esc(L.trend_label)}</span></div>
          <span style="font-size:11.5px;color:#64748b;">趋势仅作节奏参考，绝不篡改估值温度</span>
        </div>
        <div class="fc-grid4">
          <div class="fc-rm"><div class="k">相对 MA20 偏离</div><div class="v ${L.ma20_dev_pct >= 0 ? 'fc-pos' : 'fc-neg'}">${fmtS(L.ma20_dev_pct, 2, "%")}</div><div class="s">短期情绪动量</div></div>
          <div class="fc-rm"><div class="k">相对 MA60 偏离</div><div class="v ${L.ma60_dev_pct >= 0 ? 'fc-pos' : 'fc-neg'}">${fmtS(L.ma60_dev_pct, 2, "%")}</div><div class="s">季线中期趋势</div></div>
          <div class="fc-rm"><div class="k">相对 MA200 偏离</div><div class="v ${L.ma200_dev_pct >= 0 ? 'fc-pos' : 'fc-neg'}">${fmtS(L.ma200_dev_pct, 2, "%")}</div><div class="s">年线牛熊分界</div></div>
          <div class="fc-rm"><div class="k">252日最高点回撤</div><div class="v">${fmt(L.dd_252d_pct, 2, "%")}</div><div class="s">基于 932365 全收益指数</div></div>
        </div>
      </div>

      <div class="fc-card">
        <div class="fc-card-hdr">
          <div class="fc-card-title">📈 历史走势交互图（全收益 × 综合温度 & 周期钝化监控）</div>
          <div class="fc-btn-grp">
            ${["1Y", "3Y", "5Y", "ALL"].map(rg => `<button type="button" class="fc-btn ${rangeMode === rg ? 'active' : ''}" data-fcrg="${rg}">${rg === "ALL" ? "全历史(2014~)" : "近" + rg}</button>`).join("")}
          </div>
        </div>
        <div class="fc-readout" id="fc_main_readout"></div>
        <canvas class="fc-cv" id="fc_main_cv"></canvas>
        <div class="fc-card-hdr" style="margin-top:12px;">
          <div class="fc-btn-grp">
            <button type="button" class="fc-btn ${subMode === 'fcf' ? 'active' : ''}" data-fcsub="fcf">FCF/EV vs 3Y平滑 & ERP</button>
            <button type="button" class="fc-btn ${subMode === 'cyc' ? 'active' : ''}" data-fcsub="cyc">周期权重 & 3Y偏离度</button>
            <button type="button" class="fc-btn ${subMode === 'aux' ? 'active' : ''}" data-fcsub="aux">自算 PE / PB & 股息率</button>
          </div>
          <span style="font-size:11px;color:#64748b;">支持鼠标悬停 / 手机左右滑动读数（黄底带=周期钝化预警期）</span>
        </div>
        <div class="fc-readout" id="fc_sub_readout"></div>
        <canvas class="fc-cv" id="fc_sub_cv"></canvas>
      </div>

      <div class="fc-card">
        <div class="fc-card-hdr">
          <div class="fc-card-title">🎯 历史关键高低点温度核验表（含 2014–2024 PIT 重构期）</div>
          <span style="font-size:11.5px;color:#64748b;">2024-12-11 起切换官方实盘权重轨</span>
        </div>
        <div class="fc-tbl-wrap">
          <table class="fc-tbl">
            <thead><tr>
              <th class="l">历史节点</th><th class="l">日期</th><th>932365点位</th><th>FCF/EV</th><th>3Y平滑</th><th>FCF-ERP</th><th>综合温度</th><th>档位</th><th class="l">周期钝化标记</th>
            </tr></thead>
            <tbody>${keyNodesHtml}</tbody>
          </table>
        </div>
      </div>

      <div class="fc-card">
        <div class="fc-card-hdr">
          <div class="fc-card-title">📋 最新 ${M.constituent_cnt} 只成分股穿透表（${esc(M.data_date)}）</div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;">
            <div class="fc-btn-grp">
              <button type="button" class="fc-btn ${tblMode === 'top15' ? 'active' : ''}" data-fctbl="top15">前15大</button>
              <button type="button" class="fc-btn ${tblMode === 'all' ? 'active' : ''}" data-fctbl="all">全部100只</button>
              <button type="button" class="fc-btn ${tblMode === 'cyc' ? 'active' : ''}" data-fctbl="cyc">仅周期行业</button>
            </div>
            <input type="text" class="fc-search" id="fc_const_search" placeholder="搜索代码/名称/行业" value="${esc(tblSearch)}" />
          </div>
        </div>
        <div class="fc-tbl-wrap">
          <table class="fc-tbl">
            <thead><tr>
              <th class="l" data-fck="rk">#</th><th class="l" data-fck="code">代码</th><th class="l" data-fck="name">名称</th><th class="l" data-fck="ind">中信一级</th>
              <th data-fck="w_pct">权重</th><th data-fck="mv_yi">总市值(亿)</th><th data-fck="ev_yi">EV(亿)</th><th data-fck="fcf_yi">FCF_TTM(亿)</th>
              <th data-fck="fev_pct">FCF/EV</th><th data-fck="fev3_pct">3Y_FCF/EV</th><th data-fck="pe">自算PE</th><th data-fck="pb">自算PB</th><th data-fck="dy_pct">股息率</th>
            </tr></thead>
            <tbody id="fc_const_tbody"></tbody>
          </table>
        </div>
        <div class="fc-foot">
          数据与计算口径（v2.1）：全部估值比率由原始合并三表（融合 report_type=4 调整合并报表消除并购重述跨口径 TTM 虚增，严格公告日 PIT 对齐）、日频总市值（万元×10000 转元）与纯送转折算每股实施分红（免疫 A+H/CDR 股本漏算，含±25天跨年除权防双计/防漏计保护）自行调和合成；2014-01-01~2024-12-10 按中证 932365 编制方案严格 PIT 复刻（过去一年成交额前80%可投资性筛选、剔金融地产/ST/行业缺失、连续5年OCF&gt;0、盈利质量前80%、FCF/EV前100、单股10%上限），2024-12-11 起采用官方权重锚并按价格指数规则（仅对送转拆股复权、现金分红不复权）逐日动态漂移；防周期陷阱采用广义周期池（含航运港口，剥离防御交运）与历史 P75 重校准阈值。
        </div>
      </div>
    `;

    root.querySelectorAll(".fc-btn[data-fcrg]").forEach(btn => {
      btn.addEventListener("click", () => {
        rangeMode = btn.getAttribute("data-fcrg") || "5Y";
        root.querySelectorAll(".fc-btn[data-fcrg]").forEach(b => b.classList.toggle("active", b === btn));
        hoverIdx = null;
        drawAllCharts(data);
      });
    });
    root.querySelectorAll(".fc-btn[data-fcsub]").forEach(btn => {
      btn.addEventListener("click", () => {
        subMode = btn.getAttribute("data-fcsub") || "fcf";
        root.querySelectorAll(".fc-btn[data-fcsub]").forEach(b => b.classList.toggle("active", b === btn));
        drawAllCharts(data);
      });
    });
    root.querySelectorAll(".fc-btn[data-fctbl]").forEach(btn => {
      btn.addEventListener("click", () => {
        tblMode = btn.getAttribute("data-fctbl") || "top15";
        root.querySelectorAll(".fc-btn[data-fctbl]").forEach(b => b.classList.toggle("active", b === btn));
        renderConstituentRows(data);
      });
    });
    const srch = document.getElementById("fc_const_search");
    if (srch) {
      srch.addEventListener("input", e => { tblSearch = e.target.value || ""; renderConstituentRows(data); });
    }
    root.querySelectorAll("table.fc-tbl th[data-fck]").forEach(th => {
      th.addEventListener("click", () => {
        const k = th.getAttribute("data-fck");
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
    const cvMain = document.getElementById("fc_main_cv");
    const cvSub = document.getElementById("fc_sub_cv");
    wireScrub(cvMain, () => mainGeom);
    wireScrub(cvSub, () => subGeom);

    if (cvMain && window.ResizeObserver) {
      let lastW = 0;
      new ResizeObserver(es => {
        const w = es[0] ? Math.floor(es[0].contentRect.width) : 0;
        if (w > 40 && Math.abs(w - lastW) > 2) { lastW = w; drawAllCharts(data); }
      }).observe(cvMain);
    }

    renderConstituentRows(data);
    requestAnimationFrame(() => drawAllCharts(data));
  }

  window.renderFcf932365Panel = function () {
    renderAll("sec_fcf932365");
  };

  window.addEventListener("resize", () => {
    const pane = document.getElementById("sec_fcf932365");
    if (pane && pane.classList.contains("active") && window.FCF932365_PANEL_DATA) {
      renderAll("sec_fcf932365");
    }
  });

  if (window.FCF932365_PANEL_DATA) {
    renderAll("sec_fcf932365");
  }
})();
