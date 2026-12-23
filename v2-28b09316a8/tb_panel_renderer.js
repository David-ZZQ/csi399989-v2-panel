/* TopBottom R50 V1 Standalone Mobile-First Renderer (tb_panel_v1 · Single-Writer Decoupled UI) */
(function () {
  if (window.__TB_PANEL_RENDERER_LOADED__) return;
  window.__TB_PANEL_RENDERER_LOADED__ = true;

  const CSS_TEXT = `
  #sec_tb { max-width:1340px; margin:0 auto; padding:14px 12px 36px; font-family:-apple-system,BlinkMacSystemFont,"Segoe UI","PingFang SC","Microsoft YaHei",sans-serif; color:#0f172a; }
  #sec_tb .tb-cmd { background:linear-gradient(135deg,#0f172a 0%,#1e1b4b 52%,#0c4a6e 100%); color:#f8fafc; border-radius:14px; padding:16px 18px; box-shadow:0 10px 26px rgba(15,23,42,0.24); margin-bottom:14px; border:1px solid rgba(125,211,252,0.28); }
  #sec_tb .tb-cmd-top { display:flex; justify-content:space-between; align-items:flex-start; flex-wrap:wrap; gap:10px; margin-bottom:10px; }
  #sec_tb .tb-title { font-size:19px; font-weight:800; display:flex; align-items:center; flex-wrap:wrap; gap:8px; letter-spacing:0.2px; }
  #sec_tb .tb-badge { font-size:11px; font-weight:700; padding:3px 9px; border-radius:999px; background:rgba(56,189,248,0.22); color:#7dd3fc; border:1px solid rgba(125,211,252,0.38); }
  #sec_tb .tb-badge.ok { background:rgba(34,197,94,0.22); color:#bbf7d0; border-color:rgba(74,222,128,0.45); }
  #sec_tb .tb-badge.warn { background:rgba(245,158,11,0.26); color:#fde68a; border-color:rgba(251,191,36,0.5); }
  #sec_tb .tb-badge.danger { background:rgba(239,68,68,0.28); color:#fecaca; border-color:rgba(248,113,113,0.55); }
  #sec_tb .tb-badge.v1 { background:rgba(168,85,247,0.26); color:#e9d5ff; border-color:rgba(192,132,252,0.5); }
  #sec_tb .tb-sub { font-size:12px; color:#cbd5e1; margin-top:4px; line-height:1.5; }
  #sec_tb .tb-cap-row { display:grid; grid-template-columns:1.35fr 1.65fr; gap:10px; margin-top:10px; }
  #sec_tb .tb-cap-box { background:rgba(15,23,42,0.55); border:1px solid rgba(148,163,184,0.24); border-radius:11px; padding:11px 13px; }
  #sec_tb .tb-cap-lbl { font-size:11px; color:#94a3b8; margin-bottom:3px; }
  #sec_tb .tb-cap-val { font-size:18px; font-weight:800; color:#ffffff; }
  #sec_tb .tb-cap-foot { font-size:11.5px; color:#cbd5e1; margin-top:4px; line-height:1.45; }
  #sec_tb .tb-warn-bar { margin-top:10px; background:rgba(245,158,11,0.18); border:1px solid rgba(251,191,36,0.55); color:#fef3c7; border-radius:9px; padding:8px 12px; font-size:12px; line-height:1.5; }
  #sec_tb .tb-warn-bar.danger { background:rgba(239,68,68,0.22); border-color:rgba(248,113,113,0.65); color:#fee2e2; }
  #sec_tb .tb-card { background:#ffffff; border-radius:12px; border:1px solid #e2e8f0; box-shadow:0 2px 10px rgba(15,23,42,0.05); padding:13px 15px; margin-bottom:14px; }
  #sec_tb .tb-card-h { font-size:14.5px; font-weight:800; color:#0f172a; margin-bottom:9px; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; }
  #sec_tb .tb-pill { font-size:11px; font-weight:700; padding:2px 8px; border-radius:999px; background:#e0f2fe; color:#0369a1; }
  #sec_tb .tb-pill.green { background:#dcfce7; color:#15803d; }
  #sec_tb .tb-pill.amber { background:#fef3c7; color:#b45309; }
  #sec_tb .tb-pill.red { background:#fee2e2; color:#b91c1c; }
  #sec_tb .tb-pill.purple { background:#f3e8ff; color:#6b21a8; }
  #sec_tb .tb-tc-metrics { display:grid; grid-template-columns:repeat(4,minmax(0,1fr)); gap:9px; margin-bottom:10px; }
  #sec_tb .tb-m { background:#f8fafc; border:1px solid #e2e8f0; border-radius:9px; padding:8px 11px; }
  #sec_tb .tb-m .k { font-size:11px; color:#64748b; }
  #sec_tb .tb-m .v { font-size:15px; font-weight:800; color:#0f172a; margin-top:2px; }
  #sec_tb .tb-m .s { font-size:11px; color:#475569; margin-top:2px; }
  #sec_tb .tb-controls { display:flex; flex-wrap:wrap; align-items:center; gap:6px; margin-bottom:8px; }
  #sec_tb .tb-btn { border:1px solid #cbd5e1; background:#ffffff; color:#334155; padding:3px 10px; border-radius:999px; font-size:11.5px; font-weight:600; cursor:pointer; }
  #sec_tb .tb-btn.active { background:#1d4ed8; color:#ffffff; border-color:#1d4ed8; }
  #sec_tb .tb-btn.rng.active { background:#0f172a; color:#ffffff; border-color:#0f172a; }
  #sec_tb .tb-readout { font-size:11.5px; color:#334155; background:#f8fafc; border:1px solid #e2e8f0; border-radius:7px; padding:6px 10px; margin-bottom:7px; font-variant-numeric:tabular-nums; line-height:1.5; }
  #sec_tb .tb-cv-wrap { position:relative; width:100%; height:242px; }
  #sec_tb .tb-cv-wrap.sm { height:205px; }
  #sec_tb canvas { width:100%; height:100%; display:block; }
  #sec_tb .tb-legend { display:flex; flex-wrap:wrap; gap:10px; font-size:11.5px; color:#475569; margin-bottom:5px; }
  #sec_tb .tb-legend i { display:inline-block; width:9px; height:9px; border-radius:50%; margin-right:3px; vertical-align:middle; }
  #sec_tb .tb-radar-grid { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:10px; }
  #sec_tb .tb-dim { background:#f8fafc; border:1px solid #e2e8f0; border-radius:10px; padding:11px 13px; }
  #sec_tb .tb-dim-top { display:flex; justify-content:space-between; align-items:center; margin-bottom:6px; gap:6px; }
  #sec_tb .tb-dim-name { font-size:13px; font-weight:800; color:#0f172a; }
  #sec_tb .tb-dim-score { font-size:17px; font-weight:800; font-variant-numeric:tabular-nums; }
  #sec_tb .tb-bar-bg { width:100%; height:7px; border-radius:999px; background:#e2e8f0; overflow:hidden; margin-bottom:6px; }
  #sec_tb .tb-bar-fg { height:100%; border-radius:999px; }
  #sec_tb .tb-dim-hl { font-size:12px; color:#475569; line-height:1.45; }
  #sec_tb .tb-anchor-grid { display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); gap:10px; margin-bottom:12px; }
  #sec_tb .tb-ac { background:#f8fafc; border:1px solid #e2e8f0; border-radius:10px; padding:10px 12px; }
  #sec_tb .tb-ac .al { font-size:11.5px; color:#64748b; }
  #sec_tb .tb-ac .av { font-size:16px; font-weight:800; color:#0f172a; margin-top:2px; }
  #sec_tb .tb-ac .as { font-size:11px; color:#475569; margin-top:3px; line-height:1.45; }
  #sec_tb .tb-receipt { background:#fffbeb; border:1px solid #fcd34d; color:#78350f; border-radius:9px; padding:8px 12px; font-size:12px; margin-bottom:10px; line-height:1.5; }
  #sec_tb .tb-receipt.pass { background:#f0fdf4; border-color:#86efac; color:#166534; }
  #sec_tb .tb-receipt.locked { background:#fef2f2; border-color:#fca5a5; color:#991b1b; }
  #sec_tb .tb-tbl-wrap { overflow-x:auto; -webkit-overflow-scrolling:touch; }
  #sec_tb table.tb-tbl { width:100%; border-collapse:collapse; font-size:12px; white-space:nowrap; }
  #sec_tb table.tb-tbl th { background:#f8fafc; color:#334155; font-weight:700; text-align:right; padding:7px 8px; border-bottom:2px solid #cbd5e1; }
  #sec_tb table.tb-tbl th.l, #sec_tb table.tb-tbl td.l { text-align:left; }
  #sec_tb table.tb-tbl td { text-align:right; padding:7px 8px; border-bottom:1px solid #f1f5f9; }
  #sec_tb .tb-up { color:#dc2626; font-weight:700; }
  #sec_tb .tb-dn { color:#16a34a; font-weight:700; }
  #sec_tb .tb-tag { display:inline-flex; align-items:center; gap:3px; padding:2px 8px; border-radius:999px; font-size:11.5px; font-weight:700; }
  #sec_tb .tb-st-0 { background:#f1f5f9; color:#475569; border:1px solid #cbd5e1; }
  #sec_tb .tb-st-1 { background:#dcfce7; color:#166534; border:1px solid #86efac; }
  #sec_tb .tb-st-2 { background:#dbeafe; color:#1e40af; border:1px solid #93c5fd; }
  #sec_tb .tb-st-3 { background:#fef3c7; color:#92400e; border:1px solid #fcd34d; }
  #sec_tb .tb-st-4 { background:#fee2e2; color:#991b1b; border:1px solid #fca5a5; }
  #sec_tb .tb-foot { font-size:12px; color:#475569; line-height:1.65; background:#f8fafc; border:1px solid #e2e8f0; border-radius:11px; padding:12px 14px; }
  @media (max-width: 900px) {
    #sec_tb .tb-cap-row { grid-template-columns:1fr; }
    #sec_tb .tb-tc-metrics { grid-template-columns:repeat(2,minmax(0,1fr)); }
    #sec_tb .tb-anchor-grid { grid-template-columns:repeat(2,minmax(0,1fr)); }
  }
  @media (max-width: 600px) {
    #sec_tb { padding:10px 8px 28px; }
    #sec_tb .tb-title { font-size:16px; }
    #sec_tb .tb-radar-grid { grid-template-columns:1fr; }
    #sec_tb .tb-anchor-grid { grid-template-columns:1fr; }
  }
  `;

  function ensureCss() {
    if (document.getElementById("tb_panel_css")) return;
    const st = document.createElement("style");
    st.id = "tb_panel_css";
    st.textContent = CSS_TEXT;
    document.head.appendChild(st);
  }

  const ST_INFO = {
    0: { txt: "\u26AA 均线预热期", short: "\u26AA预热", cls: "tb-st-0", border: "#94a3b8" },
    1: { txt: "\uD83D\uDFE2 右侧多头趋势", short: "\uD83D\uDFE2右侧多头", cls: "tb-st-1", border: "#15803d" },
    2: { txt: "\uD83D\uDD35 底部右侧修复", short: "\uD83D\uDD35右侧修复", cls: "tb-st-2", border: "#1d4ed8" },
    3: { txt: "\uD83D\uDFE1 高位震荡转弱", short: "\uD83D\uDFE1震荡转弱", cls: "tb-st-3", border: "#d97706" },
    4: { txt: "\uD83D\uDD34 左侧空头寻底", short: "\uD83D\uDD34左侧寻底", cls: "tb-st-4", border: "#dc2626" },
  };

  const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, m => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]));
  const fmt = (v, d = 2) => (v == null || isNaN(v)) ? "-" : Number(v).toFixed(d);
  const fmtSign = (v, d = 2) => (v == null || isNaN(v)) ? "-" : ((Number(v) > 0 ? "+" : "") + Number(v).toFixed(d));

  let activeSeriesKey = "CSI_000985";
  let activeDaysLimit = 0;
  let hoverIdx = null;
  let tcGeom = null;
  let histHoverIdx = null;
  let histGeom = null;

  function scoreColor(sc) {
    const n = Number(sc || 0);
    if (n >= 70) return "#15803d";
    if (n >= 50) return "#1d4ed8";
    if (n >= 32) return "#d97706";
    return "#dc2626";
  }

  function updateTrendReadout(tc, idx) {
    const rd = document.getElementById("tb_tc_rd");
    const S = tc && tc.series && tc.series[activeSeriesKey];
    const D = (S && S.dates) || (tc && tc.dates) || [];
    if (!rd || !S || !D.length || idx < 0 || idx >= D.length) return;
    const info = ST_INFO[S.st[idx]] || ST_INFO[0];
    const posArr = S.pos252 || S.p252 || [];
    const rsPart = (S.rs60 && S.rs60[idx] != null) ? ` ｜ 等权/全指 60D超额: <b>${fmtSign(S.rs60[idx], 2)}%</b>` : "";
    rd.innerHTML =
      `\uD83D\uDCC5 <b>${esc(D[idx])}</b> ｜ <span class="tb-tag ${info.cls}">${info.txt}</span> ` +
      `｜ 点位: <b>${fmt(S.px[idx], 2)}</b> (MA20: ${fmt(S.ma20[idx], 1)} / MA60: <b>${fmt(S.ma60[idx], 1)}</b> / MA200: <b>${fmt(S.ma200[idx], 1)}</b>) ` +
      `｜ MA200乖离: <b>${fmtSign(S.b200[idx], 2)}%</b> (5Y分位 ${fmt(S.bp5y[idx], 1)}%) ` +
      `｜ 252日回撤: <b style="color:#dc2626">${fmt(S.dd252[idx], 2)}%</b> (区间位置 ${fmt(posArr[idx], 1)}%) ` +
      `｜ 20D波动: <b>${fmt(S.vol20[idx], 1)}%</b>${rsPart}`;
  }

  function drawTrendCanvas(tc) {
    const cv = document.getElementById("tb_tc_cv");
    const S = tc && tc.series && tc.series[activeSeriesKey];
    const D = (S && S.dates) || (tc && tc.dates) || [];
    if (!cv || !S || !D.length) return;
    const rect = cv.getBoundingClientRect();
    if (rect.width < 40) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const W = Math.floor(rect.width);
    const H = Math.floor(rect.height || 242);
    cv.width = W * dpr;
    cv.height = H * dpr;
    const ctx = cv.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);

    const N = D.length;
    let i0 = (activeDaysLimit && activeDaysLimit > 0 && activeDaysLimit < N) ? (N - activeDaysLimit) : 0;
    while (i0 < N - 5 && S.px[i0] == null) i0++;
    const len = N - i0;
    if (len < 5) return;

    const padL = 50, padR = 12, padT = 10, padB = 20;
    const topH = Math.floor((H - padT - padB) * 0.68);
    const gapH = 10;
    const botY0 = padT + topH + gapH;
    const botH = H - padB - botY0;
    const plotW = W - padL - padR;

    let pMin = Infinity, pMax = -Infinity, ddMin = -25;
    for (let i = i0; i < N; i++) {
      for (const arr of [S.px, S.ma20, S.ma60, S.ma200]) {
        const v = arr[i];
        if (v != null && v < pMin) pMin = v;
        if (v != null && v > pMax) pMax = v;
      }
      if (S.dd252[i] != null && S.dd252[i] < ddMin) ddMin = S.dd252[i];
    }
    if (!isFinite(pMin) || !isFinite(pMax)) return;
    const pSpan = (pMax - pMin) || 1;
    pMin -= pSpan * 0.04;
    pMax += pSpan * 0.05;
    ddMin = Math.min(-25, ddMin * 1.08);

    const xOf = idx => padL + ((idx - i0) / Math.max(1, len - 1)) * plotW;
    const yPx = v => padT + (1 - (v - pMin) / (pMax - pMin)) * topH;
    const yDd = v => botY0 + (1 - (v - ddMin) / (0 - ddMin)) * botH;

    for (let i = i0; i < N; i++) {
      const st = S.st[i];
      if (st === 1 || st === 2) {
        const x1 = xOf(i), x2 = (i + 1 < N) ? xOf(i + 1) : (padL + plotW);
        ctx.fillStyle = st === 1 ? "rgba(21,128,61,0.075)" : "rgba(29,78,216,0.065)";
        ctx.fillRect(x1, padT, Math.max(1, x2 - x1 + 0.4), topH);
      }
    }

    ctx.strokeStyle = "#e2e8f0";
    ctx.lineWidth = 1;
    ctx.fillStyle = "#64748b";
    ctx.font = "10.5px sans-serif";
    ctx.textAlign = "right";
    for (let g = 0; g <= 3; g++) {
      const val = pMin + (pMax - pMin) * (g / 3);
      const y = yPx(val);
      ctx.beginPath(); ctx.moveTo(padL, y); ctx.lineTo(W - padR, y); ctx.stroke();
      ctx.fillText(val >= 1000 ? Math.round(val).toString() : val.toFixed(1), padL - 5, y + 3.5);
    }

    function strokeArr(arr, color, width, dash) {
      ctx.save();
      ctx.strokeStyle = color;
      ctx.lineWidth = width;
      if (dash) ctx.setLineDash(dash);
      ctx.beginPath();
      let started = false;
      for (let i = i0; i < N; i++) {
        const v = arr[i];
        if (v == null) { started = false; continue; }
        const x = xOf(i), y = yPx(v);
        if (!started) { ctx.moveTo(x, y); started = true; } else { ctx.lineTo(x, y); }
      }
      ctx.stroke();
      ctx.restore();
    }
    strokeArr(S.ma200, "#7c3aed", 1.5, [4, 3]);
    strokeArr(S.ma60, "#d97706", 1.5, null);
    strokeArr(S.ma20, "#0284c7", 1.1, null);
    strokeArr(S.px, "#0f172a", 1.8, null);

    ctx.strokeStyle = "#cbd5e1";
    ctx.beginPath(); ctx.moveTo(padL, botY0); ctx.lineTo(W - padR, botY0); ctx.stroke();
    for (const refDd of [-20, -40]) {
      if (refDd > ddMin) {
        const ry = yDd(refDd);
        ctx.save(); ctx.strokeStyle = "#e2e8f0"; ctx.setLineDash([3, 3]);
        ctx.beginPath(); ctx.moveTo(padL, ry); ctx.lineTo(W - padR, ry); ctx.stroke();
        ctx.restore();
        ctx.fillText(refDd + "%", padL - 5, ry + 3.5);
      }
    }
    ctx.beginPath();
    let fx = null, lx = null;
    for (let i = i0; i < N; i++) {
      const v = S.dd252[i];
      if (v == null) continue;
      const x = xOf(i), y = yDd(v);
      if (fx === null) { fx = x; ctx.moveTo(x, botY0); ctx.lineTo(x, y); }
      else { ctx.lineTo(x, y); }
      lx = x;
    }
    if (fx !== null && lx !== null) {
      ctx.lineTo(lx, botY0); ctx.closePath();
      ctx.fillStyle = "rgba(220,38,38,0.14)"; ctx.fill();
    }
    ctx.save(); ctx.strokeStyle = "#dc2626"; ctx.lineWidth = 1.2; ctx.beginPath();
    let dds = false;
    for (let i = i0; i < N; i++) {
      const v = S.dd252[i];
      if (v == null) { dds = false; continue; }
      const x = xOf(i), y = yDd(v);
      if (!dds) { ctx.moveTo(x, y); dds = true; } else { ctx.lineTo(x, y); }
    }
    ctx.stroke(); ctx.restore();

    ctx.fillStyle = "#64748b";
    ctx.textAlign = "left"; ctx.fillText(D[i0], padL, H - 4);
    ctx.textAlign = "center"; ctx.fillText(D[i0 + Math.floor(len / 2)], padL + plotW / 2, H - 4);
    ctx.textAlign = "right"; ctx.fillText(D[N - 1], W - padR, H - 4);

    if (hoverIdx !== null && hoverIdx >= i0 && hoverIdx < N) {
      const hx = xOf(hoverIdx);
      ctx.save();
      ctx.strokeStyle = "rgba(15,23,42,0.55)"; ctx.lineWidth = 1; ctx.setLineDash([3, 3]);
      ctx.beginPath(); ctx.moveTo(hx, padT); ctx.lineTo(hx, H - padB); ctx.stroke();
      if (S.px[hoverIdx] != null) {
        ctx.fillStyle = "#0f172a"; ctx.beginPath(); ctx.arc(hx, yPx(S.px[hoverIdx]), 3.5, 0, Math.PI * 2); ctx.fill();
      }
      if (S.dd252[hoverIdx] != null) {
        ctx.fillStyle = "#dc2626"; ctx.beginPath(); ctx.arc(hx, yDd(S.dd252[hoverIdx]), 3, 0, Math.PI * 2); ctx.fill();
      }
      ctx.restore();
    }

    tcGeom = { i0, N, padL, plotW };
    updateTrendReadout(tc, (hoverIdx !== null && hoverIdx >= i0 && hoverIdx < N) ? hoverIdx : (N - 1));
  }

  function updateHistReadout(hs, D, idx) {
    const rd = document.getElementById("tb_hist_rd");
    if (!rd || !hs || !D || idx < 0 || idx >= D.length) return;
    const pb = hs.pb_median && hs.pb_median[idx];
    const erp = hs.erp_protective && hs.erp_protective[idx];
    const loss = (hs.loss_ratio || hs.loss_ratio_pct || [])[idx];
    const p03 = (hs.p03_breadth || hs.p03_breadth_pct || [])[idx];
    const cap = hs.equity_cap_pct && hs.equity_cap_pct[idx];
    const capTxt = cap == null ? "V1待定" : `${fmt(cap, 0)}%`;
    rd.innerHTML =
      `\uD83D\uDCC5 <b>${esc(D[idx])}</b> ｜ PB中位: <b style="color:#1d4ed8">${fmt(pb, 2)}x</b> ` +
      `｜ 保护性ERP: <b>${fmtSign(erp, 2)}%</b> ｜ 亏损股占比: <b style="color:#dc2626">${fmt(loss, 1)}%</b> ` +
      `｜ 60日线广度P03: <b style="color:#059669">${fmt(p03, 1)}%</b> ｜ 建议总仓上限: <b style="color:#7c3aed">${capTxt}</b>`;
  }

  function drawHistoryDualChart(hs, sharedDates) {
    const cv = document.getElementById("tb_hist_cv");
    const D = (hs && hs.dates) || sharedDates || [];
    if (!cv || !hs || !D.length) return;
    const rect = cv.getBoundingClientRect();
    if (rect.width < 40) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const W = Math.floor(rect.width), H = Math.floor(rect.height || 205);
    cv.width = W * dpr; cv.height = H * dpr;
    const ctx = cv.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);

    const N = D.length;
    const padL = 44, padR = 40, padT = 12, padB = 22;
    const pw = W - padL - padR, ph = H - padT - padB;
    const xOf = i => padL + (N > 1 ? (i / (N - 1)) * pw : pw / 2);

    const pbArr = hs.pb_median || [];
    const lossArr = hs.loss_ratio || hs.loss_ratio_pct || [];
    const p03Arr = hs.p03_breadth || hs.p03_breadth_pct || [];
    const capArr = hs.equity_cap_pct || [];
    const hasCapSeries = capArr.some(v => v != null && isFinite(v));

    let pbMin = Infinity, pbMax = -Infinity;
    for (let i = 0; i < N; i++) {
      const v = pbArr[i];
      if (v != null && isFinite(v)) { if (v < pbMin) pbMin = v; if (v > pbMax) pbMax = v; }
    }
    if (!isFinite(pbMin)) return;
    const span = (pbMax - pbMin) || 0.5;
    pbMin = Math.max(0.5, pbMin - span * 0.08);
    pbMax = pbMax + span * 0.08;
    const yPb = v => padT + (1 - (v - pbMin) / (pbMax - pbMin)) * ph;
    const yPct = v => padT + (1 - Math.max(0, Math.min(100, v)) / 100.0) * ph;

    ctx.strokeStyle = "#e2e8f0"; ctx.lineWidth = 1; ctx.font = "10px sans-serif";
    for (let g = 0; g <= 4; g++) {
      const y = padT + ph * (g / 4);
      ctx.beginPath(); ctx.moveTo(padL, y); ctx.lineTo(W - padR, y); ctx.stroke();
      const pbv = pbMax - (pbMax - pbMin) * (g / 4);
      ctx.fillStyle = "#1d4ed8"; ctx.textAlign = "right"; ctx.fillText(pbv.toFixed(2) + "x", padL - 4, y + 3);
      const pctv = 100 - g * 25;
      ctx.fillStyle = "#64748b"; ctx.textAlign = "left"; ctx.fillText(pctv + "%", W - padR + 4, y + 3);
    }

    function drawLine(arr, yFn, color, width, dash) {
      ctx.save(); ctx.strokeStyle = color; ctx.lineWidth = width;
      if (dash) ctx.setLineDash(dash);
      ctx.beginPath();
      let st = false;
      for (let i = 0; i < N; i++) {
        const v = arr[i];
        if (v == null || !isFinite(v)) { st = false; continue; }
        const x = xOf(i), y = yFn(v);
        if (!st) { ctx.moveTo(x, y); st = true; } else { ctx.lineTo(x, y); }
      }
      ctx.stroke(); ctx.restore();
    }
    if (hasCapSeries) {
      ctx.save();
      ctx.beginPath();
      let cFirst = null, cLast = null;
      for (let i = 0; i < N; i++) {
        const v = capArr[i];
        if (v == null || !isFinite(v)) continue;
        const x = xOf(i), y = yPct(v);
        if (cFirst === null) { cFirst = x; ctx.moveTo(x, padT + ph); ctx.lineTo(x, y); }
        else { ctx.lineTo(x, y); }
        cLast = x;
      }
      if (cFirst !== null && cLast !== null) {
        ctx.lineTo(cLast, padT + ph);
        ctx.closePath();
        ctx.fillStyle = "rgba(124,58,237,0.085)";
        ctx.fill();
      }
      ctx.restore();
      drawLine(capArr, yPct, "rgba(124,58,237,0.88)", 1.55, null);
    }
    drawLine(p03Arr, yPct, "rgba(16,185,129,0.75)", 1.35, null);
    drawLine(lossArr, yPct, "#dc2626", 1.5, [4, 3]);
    drawLine(pbArr, yPb, "#1d4ed8", 2.0, null);

    ctx.fillStyle = "#64748b";
    ctx.textAlign = "left"; ctx.fillText(D[0], padL, H - 5);
    ctx.textAlign = "center"; ctx.fillText(D[Math.floor(N / 2)], padL + pw / 2, H - 5);
    ctx.textAlign = "right"; ctx.fillText(D[N - 1], W - padR, H - 5);

    if (histHoverIdx !== null && histHoverIdx >= 0 && histHoverIdx < N) {
      const hx = xOf(histHoverIdx);
      ctx.save();
      ctx.strokeStyle = "rgba(15,23,42,0.55)"; ctx.lineWidth = 1; ctx.setLineDash([3, 3]);
      ctx.beginPath(); ctx.moveTo(hx, padT); ctx.lineTo(hx, H - padB); ctx.stroke();
      if (pbArr[histHoverIdx] != null) {
        ctx.fillStyle = "#1d4ed8"; ctx.beginPath(); ctx.arc(hx, yPb(pbArr[histHoverIdx]), 3.5, 0, Math.PI * 2); ctx.fill();
      }
      if (lossArr[histHoverIdx] != null) {
        ctx.fillStyle = "#dc2626"; ctx.beginPath(); ctx.arc(hx, yPct(lossArr[histHoverIdx]), 3, 0, Math.PI * 2); ctx.fill();
      }
      if (hasCapSeries && capArr[histHoverIdx] != null) {
        ctx.fillStyle = "#7c3aed"; ctx.beginPath(); ctx.arc(hx, yPct(capArr[histHoverIdx]), 3.3, 0, Math.PI * 2); ctx.fill();
      }
      ctx.restore();
    }

    histGeom = { N, padL, pw };
    updateHistReadout(hs, D, (histHoverIdx !== null && histHoverIdx >= 0 && histHoverIdx < N) ? histHoverIdx : (N - 1));
  }

  function renderMetricsForSeries(S, sharedDates) {
    const box = document.getElementById("tb_tc_metrics");
    const D = (S && S.dates) || sharedDates || [];
    if (!box || !S || !D.length) return;
    const i = D.length - 1;
    const posArr = S.pos252 || S.p252 || [];
    const hasRs = S.rs60 && S.rs60[i] != null;
    const fourthK = hasRs ? "等权/全指 60D超额 & 波动" : "20日年化实现波动率";
    const fourthV = hasRs ? `${fmtSign(S.rs60[i], 2)}%` : `${fmt(S.vol20[i], 1)}%`;
    const fourthS = hasRs ? `等权20D波动 ${fmt(S.vol20[i], 1)}% ｜ 最新日 ${esc(D[i])}` : `最新日 ${esc(D[i])}`;
    box.innerHTML = `
      <div class="tb-m">
        <div class="k">${esc(S.label)} vs 均线</div>
        <div class="v">${fmt(S.px[i], 2)}</div>
        <div class="s">MA60: <b>${fmt(S.ma60[i], 1)}</b> ｜ MA200: <b>${fmt(S.ma200[i], 1)}</b></div>
      </div>
      <div class="tb-m">
        <div class="k">MA200 牛熊乖离度</div>
        <div class="v" style="color:${(S.b200[i] || 0) >= 0 ? "#15803d" : "#1d4ed8"}">${fmtSign(S.b200[i], 2)}%</div>
        <div class="s">近5年因果分位: <b>${fmt(S.bp5y[i], 1)}%</b></div>
      </div>
      <div class="tb-m">
        <div class="k">252日滚动回撤 &amp; 区间位置</div>
        <div class="v" style="color:#dc2626">${fmt(S.dd252[i], 2)}%</div>
        <div class="s">近1年高低点位置: <b>${fmt(posArr[i], 1)}%</b></div>
      </div>
      <div class="tb-m">
        <div class="k">${fourthK}</div>
        <div class="v">${fourthV}</div>
        <div class="s">${fourthS}</div>
      </div>
    `;
  }

  function renderAll(rootId) {
    ensureCss();
    const data = window.TB_PANEL_DATA;
    const root = document.getElementById(rootId || "sec_tb");
    if (!root || !data) return;

    const m = data.meta || {};
    const ig = data.integrity || {};
    const cmd = data.command || {};
    const fd = data.four_dimensions || {};
    const sa = data.sanity_anchors || {};
    const vc = sa.valuation_core || {};
    const erp = sa.protective_erp || {};
    const vd = sa.pb_below_1_envelope || {};
    const lm = sa.leverage_macro || {};
    const bs = data.breadth_signals || {};
    const tc = data.trend_compass || {};

    const navSub = document.getElementById("tb_nav_sub");
    if (navSub && cmd.nav_short_tag) {
      navSub.textContent = `${m.data_date || ""} ｜ ${cmd.nav_short_tag}`;
    }

    if (!tc.series || !tc.series[activeSeriesKey]) {
      activeSeriesKey = tc.default_key || "CSI_000985";
    }

    const isV1 = m.engine_stage !== "V2_R50_LIVE" || cmd.equity_cap_pct == null;
    const stageBadgeTxt = isV1 ? "V1 观测版 (不硬编仓位)" : (m.version_label || "R50-DD20 V2.0 实战版");
    const stageBadgeCls = isV1 ? "v1" : "ok";
    const igCls = ig.status === "OK" ? "ok" : (ig.status === "PARTIAL_REF" ? "warn" : "danger");
    const igTxt = ig.status === "OK" ? "数据全齐 OK" : (ig.status === "PARTIAL_REF" ? "399317双源暂代" : "数据降级告警");

    const warnHtml = (ig.warnings && ig.warnings.length)
      ? `<div class="tb-warn-bar ${ig.status === "DEGRADED" ? "danger" : ""}">\u26A0\uFE0F <b>数据完整性提示：</b>${ig.warnings.map(esc).join(" ｜ ")}</div>`
      : "";

    const coolTxt = cmd.cooldown_days != null ? ` / 冷却${esc(cmd.cooldown_days)}D` : "";
    const capBoxHtml = isV1
      ? `<div class="tb-cap-val" style="color:#e9d5ff;">待 R50-DD20 回测定稿启用</div>
         <div class="tb-cap-foot">V1 观测期严格诚实边界：<code>equity_cap_pct = null</code>，仅输出全市场状态灯与常识锚体检，不硬编未经样本外回测的仓位上限。</div>`
      : `<div class="tb-cap-val" style="color:#4ade80;">建议权益总仓位上限：${esc(cmd.equity_cap_pct)}%</div>
         <div class="tb-cap-foot">回撤护栏：${esc(cmd.cppi_floor_status)} ｜ 调仓死区：&plusmn;${fmt(cmd.rebalance_deadband_pct, 1)}%${coolTxt} ｜ 左侧限仓锁：${cmd.left_cap_active ? "已激活" : "未触发"}<br>${esc(cmd.defensive_buffer_hint || "")}</div>`;

    const seriesKeys = Object.keys(tc.series || {});
    const benchBtnsHtml = seriesKeys.map(k => {
      const s = tc.series[k];
      const shortLbl = s.code === "000985" ? "中证全指 000985"
        : s.code === "932535" ? "全指等权 932535"
        : s.code === "399317" ? "国证A指 399317"
        : s.code === "EW_ALL" ? "全A等权"
        : "沪深等权";
      return `<button type="button" class="tb-btn ${k === activeSeriesKey ? "active" : ""}" data-tbskey="${esc(k)}">${esc(shortLbl)}</button>`;
    }).join("");

    const dimList = [
      { key: "valuation_odds", title: "\u2696\uFE0F 估值赔率", d: fd.valuation_odds || {} },
      { key: "depth_trend", title: "\uD83D\uDCC9 深度与趋势", d: fd.depth_trend || {} },
      { key: "breadth_structure", title: "\uD83D\uDCCA 市场广度结构", d: fd.breadth_structure || {} },
      { key: "leverage_volatility", title: "\uD83D\uDEE1\uFE0F 杠杆与波动安全度", d: fd.leverage_volatility || {} },
    ];
    const dimsHtml = dimList.map(item => {
      const sc = Number(item.d.score || 0);
      const col = scoreColor(sc);
      return `
        <div class="tb-dim">
          <div class="tb-dim-top">
            <span class="tb-dim-name">${item.title} <span class="tb-pill" style="background:${col}18;color:${col};">${esc(item.d.level || "-")}</span></span>
            <span class="tb-dim-score" style="color:${col};">${fmt(sc, 1)}</span>
          </div>
          <div class="tb-bar-bg"><div class="tb-bar-fg" style="width:${Math.max(4, Math.min(100, sc))}%;background:${col};"></div></div>
          <div class="tb-dim-hl">${esc(item.d.headline || "-")}</div>
        </div>
      `;
    }).join("");

    const receiptCls = sa.overall_pass === "PASS" ? "pass" : (sa.overall_pass === "LOCKED" ? "locked" : "");
    const lockObj = sa.abs_val_lock || {};
    const p04Val = bs.p04_nh_nl_252d != null ? bs.p04_nh_nl_252d : bs.p04_nh_nl_252d_pct;

    const benchRowsHtml = (data.benchmarks || []).map(b => {
      const stInfo = ST_INFO[b.trend_state] || ST_INFO[0];
      const chgCls = (b.chg_1d_pct || 0) >= 0 ? "tb-up" : "tb-dn";
      const refStar = b.is_ref_only ? '<span style="color:#d97706;font-weight:800;" title="双源公开参考价">*</span>' : "";
      return `
        <tr>
          <td class="l"><b>${esc(b.code)}</b></td>
          <td class="l">${esc(b.name)}</td>
          <td class="l"><span class="tb-pill">${esc(b.style)}</span></td>
          <td><b>${fmt(b.close, 2)}</b>${refStar}</td>
          <td class="${chgCls}">${fmtSign(b.chg_1d_pct, 2)}%</td>
          <td style="color:#dc2626;font-weight:700;">${fmt(b.dd_252d_pct, 2)}%</td>
          <td style="color:${(b.ma200_bias_pct || 0) >= 0 ? "#15803d" : "#1d4ed8"};font-weight:700;">${fmtSign(b.ma200_bias_pct, 2)}%</td>
          <td>${fmt(b.vol_20d_pct, 1)}%</td>
          <td class="l"><span class="tb-tag ${stInfo.cls}">${stInfo.short}</span></td>
        </tr>
      `;
    }).join("");

    root.innerHTML = `
      <!-- Card 1: Command Banner -->
      <div class="tb-cmd">
        <div class="tb-cmd-top">
          <div>
            <div class="tb-title">
              \uD83C\uDF10 全市场顶底温度计指挥舱
              <span class="tb-badge ${stageBadgeCls}">${esc(stageBadgeTxt)}</span>
              <span class="tb-badge ${igCls}">${esc(igTxt)}</span>
            </div>
            <div class="tb-sub">
              数据收盘日：<b>${esc(m.data_date || "-")}</b> ｜ 面板推送时间：<b>${esc(m.pushed_at_bjt || "-")}</b> BJT ｜ 连续历史：<b>${esc(m.total_trading_days || "-")}</b> 交易日 ｜ 账本指纹：<code>${esc(m.ledger_hash_prefix || "-")}</code>
            </div>
          </div>
        </div>
        <div class="tb-cap-row">
          <div class="tb-cap-box">
            <div class="tb-cap-lbl">全市场状态裁定 (${esc(cmd.regime_code || "-")})</div>
            <div class="tb-cap-val">${esc(cmd.regime_icon || "")} ${esc(cmd.regime_label || "-")}</div>
            <div class="tb-cap-foot">${esc(cmd.action_summary || "")}</div>
          </div>
          <div class="tb-cap-box">
            <div class="tb-cap-lbl">${isV1 ? "上游总仓位上限槽位 (R50-DD20 接驳口)" : "上游总仓位上限指挥令 (R50-DD20 V2.0 实战版)"}</div>
            ${capBoxHtml}
          </div>
        </div>
        ${warnHtml}
      </div>

      <!-- Card 2: Mode A Trend Compass Canvas -->
      <div class="tb-card">
        <div class="tb-card-h">
          <span>\uD83E\uDDED 模式 A · 五大基准独立趋势罗盘（零未来函数 · 均线通道 + 252日回撤）</span>
          <div style="display:flex;gap:5px;flex-wrap:wrap;">
            <button type="button" class="tb-btn rng ${activeDaysLimit === 252 ? "active" : ""}" data-tbdays="252">1年</button>
            <button type="button" class="tb-btn rng ${activeDaysLimit === 756 ? "active" : ""}" data-tbdays="756">3年</button>
            <button type="button" class="tb-btn rng ${activeDaysLimit === 0 ? "active" : ""}" data-tbdays="0">5年/全量</button>
          </div>
        </div>
        <div class="tb-controls">${benchBtnsHtml}</div>
        <div class="tb-tc-metrics" id="tb_tc_metrics"></div>
        <div class="tb-legend">
          <span><i style="background:#0f172a"></i>收盘</span>
          <span><i style="background:#0284c7"></i>MA20</span>
          <span><i style="background:#d97706"></i>MA60</span>
          <span><i style="background:#7c3aed"></i>MA200</span>
          <span><i style="background:#dc2626"></i>252D回撤</span>
          <span><i style="background:#15803d"></i>绿/蓝底带=右侧区间</span>
        </div>
        <div class="tb-readout" id="tb_tc_rd">加载趋势罗盘序列...</div>
        <div class="tb-cv-wrap"><canvas id="tb_tc_cv"></canvas></div>
      </div>

      <!-- Card 3: Four-Dimension Observation Radar -->
      <div class="tb-card">
        <div class="tb-card-h">
          <span>\uD83C\uDFAF 四维正交打分雷达（${isV1 ? "V1 零未来函数透明观测分" : "V2 严格价值锚 · 零未来函数"}）</span>
          <span class="tb-pill purple">${fd.composite_score != null ? `四维综合 ${fmt(fd.composite_score, 1)} 分 ｜ ` : ""}估值 · 趋势 · 广度 · 杠杆波动</span>
        </div>
        <div class="tb-radar-grid">${dimsHtml}</div>
      </div>

      <!-- Card 4: Sanity Anchors Anti-Distortion Health Check + Scrubbable History Canvas -->
      <div class="tb-card">
        <div class="tb-card-h">
          <span>\uD83D\uDEE1\uFE0F 常识锚防失真体检 &amp; 历史估值温度走势（可手指滑动查任意历史日）</span>
          <span class="tb-pill ${sa.overall_pass === "PASS" ? "green" : (sa.overall_pass === "LOCKED" ? "red" : "amber")}">${esc(sa.overall_pass || "CAUTION")}</span>
        </div>
        <div class="tb-receipt ${receiptCls}"><b>体检回执：</b>${esc(sa.receipt_text || "-")}</div>
        <div class="tb-anchor-grid">
          <div class="tb-ac">
            <div class="al">绝对估值双锁 (min 分位 vs 常识锚)</div>
            <div class="av">${fmt(lockObj.effective_score, 1)} 分 ${lockObj.lock_triggered ? '<span class="tb-pill amber">锁生效</span>' : '<span class="tb-pill green">未封顶</span>'}</div>
            <div class="as">历史分位分 ${fmt(lockObj.rolling_pct_score, 1)} ｜ 绝对PB常识锚 ${fmt(lockObj.absolute_anchor_score, 1)}</div>
          </div>
          <div class="tb-ac">
            <div class="al">全市场 PB 中位 &amp; 5Y常态PE</div>
            <div class="av">${fmt(vc.pb_median, 2)}x <span style="font-size:12px;color:#475569;">(全史 ${fmt(vc.pb_median_pct_all, 1)}%)</span></div>
            <div class="as">5Y常态PE: <b>${fmt(vc.pe_5y_roe_smoothed, 1)}x</b> (含亏截面5Y ROE ${fmt(vc.roe_5y_clipped_pct, 2)}%)</div>
          </div>
          <div class="tb-ac">
            <div class="al">亏损股占比 (VD_LOSS) &amp; PE剪刀差</div>
            <div class="av" style="color:${(vc.loss_stock_ratio_pct || 0) >= 20 ? "#dc2626" : "#0f172a"};">${fmt(vc.loss_stock_ratio_pct, 2)}% <span style="font-size:12px;color:#475569;">(${esc(vc.loss_stock_count)}家)</span></div>
            <div class="as">正PE中位 ${fmt(vc.pe_ttm_pos_median, 1)}x vs 含亏中位 <b>${fmt(vc.pe_ttm_all_harmonic, 1)}x</b> (剪刀差 <b>${fmt(vc.pe_scissor_ratio, 2)}x</b>)</div>
          </div>
          <div class="tb-ac">
            <div class="al">保护性 ERP (无风险锁底 2.00%)</div>
            <div class="av">${fmtSign(erp.erp_protective_pct, 2)}% <span style="font-size:12px;color:#475569;">(5Y Z=${fmtSign(erp.erp_5y_zscore, 2)}&sigma;)</span></div>
            <div class="as">10Y国债实测 ${fmt(erp.rf_10y_actual_pct, 2)}% &rarr; 生效 ${fmt(erp.rf_effective_pct, 2)}% ${erp.low_rate_guard_active ? "(护栏激活)" : ""}</div>
          </div>
          <div class="tb-ac">
            <div class="al">破净率包络 (VD05_OBS)</div>
            <div class="av">${fmt(vd.vd05_lower_pct, 2)}% ~ ${fmt(vd.vd05_upper_pct, 2)}%</div>
            <div class="as">实测破净下界 ~ 含PB缺失上界 (缺失 ${esc(vd.missing_count)} 家)</div>
          </div>
          <div class="tb-ac">
            <div class="al">两融杠杆 / 换手 / 波动 / 社融</div>
            <div class="av">${fmt(lm.margin_balance_trillion, 2)} 万亿 <span style="font-size:12px;color:#475569;">(L02 ${fmt(lm.margin_to_float_mv_pct, 2)}%)</span></div>
            <div class="as">20D换手 ${fmt(lm.turnover_20d_pct, 2)}% ｜ 20D波动 ${fmt(lm.vol_20d_ann_pct, 1)}% ｜ M01(${esc(lm.credit_impulse_month || "-")})=${fmtSign(lm.credit_impulse_m01, 2)}</div>
          </div>
        </div>
        <div class="tb-legend">
          <span><i style="background:#1d4ed8"></i>全市场 PB 中位(左轴)</span>
          <span><i style="background:#dc2626"></i>亏损股占比 VD_LOSS%(右轴虚线)</span>
          <span><i style="background:#10b981"></i>站上60日线广度 P03%(右轴)</span>
          ${!isV1 ? '<span><i style="background:#7c3aed"></i>建议总仓上限%(右轴紫带)</span>' : ""}
        </div>
        <div class="tb-readout" id="tb_hist_rd">滑动查看任意历史交易日估值与广度...</div>
        <div class="tb-cv-wrap sm"><canvas id="tb_hist_cv"></canvas></div>
      </div>

      <!-- Card 5: 5-Benchmark Style Tear Table -->
      <div class="tb-card">
        <div class="tb-card-h">
          <span>\uD83D\uDCCA 五大基准风格撕裂对照（大盘市值加权 vs 中小微等权）</span>
          <span class="tb-pill">399317 带 * 表示当日双源参考价</span>
        </div>
        <div class="tb-tbl-wrap">
          <table class="tb-tbl">
            <thead><tr>
              <th class="l">代码</th><th class="l">基准名称</th><th class="l">风格</th>
              <th>收盘点位</th><th>日涨跌</th><th>252D回撤</th><th>MA200乖离</th><th>20D波动</th><th class="l">模式A趋势</th>
            </tr></thead>
            <tbody>${benchRowsHtml}</tbody>
          </table>
        </div>
      </div>

      <!-- Card 6: Audit Transparency & Downstream Synergy Footer -->
      <div class="tb-foot">
        <div><b>\uD83D\uDD0D 审计透明回执：</b>当日有效样本 <b>${esc(ig.valid_stock_count)}</b> 家 ｜ 国证399317口径：<b>${esc(ig.cni_399317_source)}</b> ｜ 沪深两融最新闭合日：<b>${esc(ig.margin_date || "-")}</b> (T-1闭合=${String(Boolean(ig.margin_t1_reconciled))}) ｜ P03(60日广度)=<b>${fmt(bs.p03_ma60_breadth_pct, 1)}%</b> / P04(252D净广度)=<b>${fmtSign(p04Val, 1)}%</b> ｜ P05顶部背离=<b>${esc(bs.p05_top_divergence || "未触发")}</b> ｜ ${esc(bs.m03_note || "")}</div>
        <div style="margin-top:4px;"><b>\uD83E\uDD1D 上下游协同架构：</b>本板块作为<b>上游总控</b>（${isV1 ? "V2 启用后输出全市场权益总仓位上限" : `当前建议全市场权益总仓位上限 <b>${esc(cmd.equity_cap_pct)}%</b>`}），下方 4 大细分板块（🏥中证医疗 / 🍷消费红利 / 🚀创业板 / 💎可转债轮动）作为<b>下游承接</b>负责选标的与轮动执行。${esc(cmd.defensive_buffer_hint || "")}</div>
      </div>
    `;

    renderMetricsForSeries(tc.series[activeSeriesKey], tc.dates);
    root.querySelectorAll(".tb-btn[data-tbskey]").forEach(btn => {
      btn.addEventListener("click", () => {
        activeSeriesKey = btn.getAttribute("data-tbskey") || "CSI_000985";
        hoverIdx = null;
        root.querySelectorAll(".tb-btn[data-tbskey]").forEach(b => b.classList.toggle("active", b === btn));
        renderMetricsForSeries(tc.series[activeSeriesKey], tc.dates);
        drawTrendCanvas(tc);
      });
    });
    root.querySelectorAll(".tb-btn[data-tbdays]").forEach(btn => {
      btn.addEventListener("click", () => {
        activeDaysLimit = parseInt(btn.getAttribute("data-tbdays") || "0", 10) || 0;
        hoverIdx = null;
        root.querySelectorAll(".tb-btn[data-tbdays]").forEach(b => b.classList.toggle("active", b === btn));
        drawTrendCanvas(tc);
      });
    });

    const cv = document.getElementById("tb_tc_cv");
    if (cv) {
      const onScrub = clientX => {
        if (!tcGeom) return;
        const rect = cv.getBoundingClientRect();
        const relX = Math.max(0, Math.min(tcGeom.plotW, clientX - rect.left - tcGeom.padL));
        const len = tcGeom.N - tcGeom.i0;
        const idx = tcGeom.i0 + Math.round((relX / Math.max(1, tcGeom.plotW)) * Math.max(0, len - 1));
        hoverIdx = Math.max(tcGeom.i0, Math.min(tcGeom.N - 1, idx));
        drawTrendCanvas(tc);
      };
      cv.addEventListener("mousemove", e => onScrub(e.clientX));
      cv.addEventListener("mouseleave", () => { hoverIdx = null; drawTrendCanvas(tc); });
      cv.addEventListener("touchstart", e => { if (e.touches[0]) onScrub(e.touches[0].clientX); }, { passive: true });
      cv.addEventListener("touchmove", e => { if (e.touches[0]) onScrub(e.touches[0].clientX); }, { passive: true });
      if (window.ResizeObserver) {
        let lastW = 0;
        new ResizeObserver(entries => {
          const w = entries[0] ? Math.floor(entries[0].contentRect.width) : 0;
          if (w > 40 && Math.abs(w - lastW) > 2) {
            lastW = w;
            drawTrendCanvas(tc);
            drawHistoryDualChart(data.history_series, tc.dates);
          }
        }).observe(cv);
      }
    }

    const hcv = document.getElementById("tb_hist_cv");
    if (hcv) {
      const onHistScrub = clientX => {
        if (!histGeom) return;
        const rect = hcv.getBoundingClientRect();
        const relX = Math.max(0, Math.min(histGeom.pw, clientX - rect.left - histGeom.padL));
        const idx = Math.round((relX / Math.max(1, histGeom.pw)) * Math.max(0, histGeom.N - 1));
        histHoverIdx = Math.max(0, Math.min(histGeom.N - 1, idx));
        drawHistoryDualChart(data.history_series, tc.dates);
      };
      hcv.addEventListener("mousemove", e => onHistScrub(e.clientX));
      hcv.addEventListener("mouseleave", () => { histHoverIdx = null; drawHistoryDualChart(data.history_series, tc.dates); });
      hcv.addEventListener("touchstart", e => { if (e.touches[0]) onHistScrub(e.touches[0].clientX); }, { passive: true });
      hcv.addEventListener("touchmove", e => { if (e.touches[0]) onHistScrub(e.touches[0].clientX); }, { passive: true });
    }

    requestAnimationFrame(() => {
      drawTrendCanvas(tc);
      drawHistoryDualChart(data.history_series, tc.dates);
    });
  }

  window.renderTbPanel = function () {
    renderAll("sec_tb");
  };
  window.renderR50TopBottom = window.renderTbPanel;

  window.addEventListener("resize", () => {
    const pane = document.getElementById("sec_tb");
    if (pane && pane.classList.contains("active") && window.TB_PANEL_DATA) {
      renderAll("sec_tb");
    }
  });

  if (window.TB_PANEL_DATA) {
    renderAll("sec_tb");
  }
})();
