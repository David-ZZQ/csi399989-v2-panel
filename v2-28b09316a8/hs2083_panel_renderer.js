/* HS2083 Hang Seng TECH Standalone Mobile-First Renderer (hs2083_panel_v2 · Single-Writer Decoupled UI) */
(function () {
  if (window.__HS2083_PANEL_RENDERER_LOADED__) return;
  window.__HS2083_PANEL_RENDERER_LOADED__ = true;

  const CSS_TEXT = `
  #sec_hstech { max-width:1340px; margin:0 auto; padding:14px 12px 36px; font-family:-apple-system,BlinkMacSystemFont,"Segoe UI","PingFang SC","Microsoft YaHei",sans-serif; color:#0f172a; }
  #sec_hstech .hs-cmd { background:linear-gradient(135deg,#082032 0%,#0f3d4c 52%,#115e59 100%); color:#f8fafc; border-radius:14px; padding:16px 18px; box-shadow:0 10px 26px rgba(15,23,42,0.24); margin-bottom:14px; border:1px solid rgba(45,212,191,0.30); }
  #sec_hstech .hs-cmd-top { display:flex; justify-content:space-between; align-items:flex-start; flex-wrap:wrap; gap:10px; margin-bottom:10px; }
  #sec_hstech .hs-title { font-size:19px; font-weight:800; display:flex; align-items:center; flex-wrap:wrap; gap:8px; letter-spacing:0.2px; }
  #sec_hstech .hs-badge { font-size:11px; font-weight:700; padding:3px 9px; border-radius:999px; background:rgba(45,212,191,0.20); color:#99f6e4; border:1px solid rgba(94,234,212,0.40); }
  #sec_hstech .hs-badge.ok { background:rgba(34,197,94,0.22); color:#bbf7d0; border-color:rgba(74,222,128,0.48); }
  #sec_hstech .hs-badge.blue { background:rgba(56,189,248,0.22); color:#bae6fd; border-color:rgba(125,211,252,0.45); }
  #sec_hstech .hs-badge.warn { background:rgba(245,158,11,0.26); color:#fde68a; border-color:rgba(251,191,36,0.52); }
  #sec_hstech .hs-badge.danger { background:rgba(239,68,68,0.28); color:#fecaca; border-color:rgba(248,113,113,0.55); }
  #sec_hstech .hs-sub { font-size:12px; color:#cbd5e1; margin-top:4px; line-height:1.55; }
  #sec_hstech .hs-cmd-row { display:grid; grid-template-columns:1.15fr 1.85fr; gap:10px; margin-top:10px; }
  #sec_hstech .hs-cmd-box { background:rgba(15,23,42,0.52); border:1px solid rgba(148,163,184,0.24); border-radius:11px; padding:12px 14px; }
  #sec_hstech .hs-cmd-lbl { font-size:11px; color:#94a3b8; margin-bottom:4px; display:flex; justify-content:space-between; align-items:center; gap:6px; }
  #sec_hstech .hs-temp-line { display:flex; align-items:baseline; flex-wrap:wrap; gap:10px; }
  #sec_hstech .hs-temp-big { font-size:30px; font-weight:900; line-height:1.1; font-variant-numeric:tabular-nums; }
  #sec_hstech .hs-tier-txt { font-size:16px; font-weight:800; }
  #sec_hstech .hs-cmd-val { font-size:16px; font-weight:800; color:#ffffff; line-height:1.45; }
  #sec_hstech .hs-cmd-foot { font-size:12px; color:#cbd5e1; margin-top:5px; line-height:1.5; }
  #sec_hstech .hs-alert-bar { margin-top:10px; background:rgba(239,68,68,0.24); border:1px solid rgba(248,113,113,0.68); color:#fee2e2; border-radius:9px; padding:8px 12px; font-size:12px; line-height:1.5; }
  #sec_hstech .hs-stale-bar { background:linear-gradient(90deg,#991b1b 0%,#dc2626 100%); color:#ffffff; border:1px solid #fca5a5; border-radius:11px; padding:10px 14px; margin-bottom:12px; font-size:12.5px; font-weight:700; line-height:1.5; box-shadow:0 4px 14px rgba(220,38,38,0.25); }

  #sec_hstech .hs-kpi-grid { display:grid; grid-template-columns:repeat(5,minmax(0,1fr)); gap:10px; margin-bottom:14px; }
  #sec_hstech .hs-kpi { background:#ffffff; border:1px solid #e2e8f0; border-radius:12px; padding:11px 12px; box-shadow:0 2px 8px rgba(15,23,42,0.04); display:flex; flex-direction:column; justify-content:space-between; }
  #sec_hstech .hs-kpi.loss-card { background:linear-gradient(180deg,#fff7ed 0%,#ffffff 100%); border-color:#fed7aa; }
  #sec_hstech .hs-kpi.loss-card.high { background:linear-gradient(180deg,#fef2f2 0%,#ffffff 100%); border-color:#fecaca; }
  #sec_hstech .hs-kpi-top { display:flex; justify-content:space-between; align-items:center; gap:4px; margin-bottom:4px; }
  #sec_hstech .hs-kpi-name { font-size:11.5px; font-weight:700; color:#475569; }
  #sec_hstech .hs-kpi-wt { font-size:10.5px; font-weight:700; padding:1px 6px; border-radius:999px; background:#f1f5f9; color:#334155; }
  #sec_hstech .hs-kpi-val { font-size:20px; font-weight:800; color:#0f172a; font-variant-numeric:tabular-nums; line-height:1.25; }
  #sec_hstech .hs-kpi-sub { font-size:11px; color:#475569; margin-top:4px; line-height:1.45; }
  #sec_hstech .hs-bar-bg { width:100%; height:6px; border-radius:999px; background:#e2e8f0; overflow:hidden; margin-top:6px; }
  #sec_hstech .hs-bar-fg { height:100%; border-radius:999px; }

  #sec_hstech .hs-tc-strip { background:#ffffff; border:1px solid #cbd5e1; border-left:4.5px solid #0f766e; border-radius:12px; padding:12px 15px; margin-bottom:14px; box-shadow:0 2px 10px rgba(15,23,42,0.04); }
  #sec_hstech .hs-tc-top { display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:8px; margin-bottom:9px; }
  #sec_hstech .hs-tc-badges { display:flex; flex-wrap:wrap; align-items:center; gap:7px; }
  #sec_hstech .hs-tag { display:inline-flex; align-items:center; gap:4px; padding:3px 10px; border-radius:999px; font-size:12px; font-weight:700; }
  #sec_hstech .hs-st-0 { background:#f1f5f9; color:#475569; border:1px solid #cbd5e1; }
  #sec_hstech .hs-st-1 { background:#dcfce7; color:#166534; border:1px solid #86efac; }
  #sec_hstech .hs-st-2 { background:#dbeafe; color:#1e40af; border:1px solid #93c5fd; }
  #sec_hstech .hs-st-3 { background:#fef3c7; color:#92400e; border:1px solid #fcd34d; }
  #sec_hstech .hs-st-4 { background:#fee2e2; color:#991b1b; border:1px solid #fca5a5; }
  #sec_hstech .hs-tc-rhythm { font-size:12px; color:#1e293b; font-weight:600; background:#f8fafc; padding:4px 10px; border-radius:7px; border:1px solid #e2e8f0; line-height:1.45; }
  #sec_hstech .hs-tc-metrics { display:grid; grid-template-columns:repeat(4,minmax(0,1fr)); gap:9px; }
  #sec_hstech .hs-m { background:#f8fafc; border:1px solid #e2e8f0; border-radius:9px; padding:8px 11px; }
  #sec_hstech .hs-m .k { font-size:11px; color:#64748b; }
  #sec_hstech .hs-m .v { font-size:15px; font-weight:800; color:#0f172a; margin-top:2px; font-variant-numeric:tabular-nums; }
  #sec_hstech .hs-m .s { font-size:11px; color:#475569; margin-top:2px; }

  #sec_hstech .hs-card { background:#ffffff; border-radius:12px; border:1px solid #e2e8f0; box-shadow:0 2px 10px rgba(15,23,42,0.05); padding:13px 15px; margin-bottom:14px; }
  #sec_hstech .hs-card-h { font-size:14.5px; font-weight:800; color:#0f172a; margin-bottom:9px; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; }
  #sec_hstech .hs-pill { font-size:11px; font-weight:700; padding:2px 8px; border-radius:999px; background:#e0f2fe; color:#0369a1; }
  #sec_hstech .hs-pill.green { background:#dcfce7; color:#15803d; }
  #sec_hstech .hs-pill.amber { background:#fef3c7; color:#b45309; }
  #sec_hstech .hs-pill.red { background:#fee2e2; color:#b91c1c; }
  #sec_hstech .hs-pill.teal { background:#ccfbf1; color:#0f766e; }

  #sec_hstech .hs-controls { display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:8px; margin-bottom:8px; }
  #sec_hstech .hs-btn-grp { display:flex; flex-wrap:wrap; align-items:center; gap:5px; }
  #sec_hstech .hs-btn { border:1px solid #cbd5e1; background:#ffffff; color:#334155; padding:4px 10px; border-radius:999px; font-size:11.5px; font-weight:600; cursor:pointer; transition:all 0.12s ease; }
  #sec_hstech .hs-btn.active { background:#0f766e; color:#ffffff; border-color:#0f766e; }
  #sec_hstech .hs-btn.rng.active { background:#0f172a; color:#ffffff; border-color:#0f172a; }
  #sec_hstech .hs-btn.sub.active { background:#1d4ed8; color:#ffffff; border-color:#1d4ed8; }
  #sec_hstech .hs-readout { font-size:11.5px; color:#334155; background:#f8fafc; border:1px solid #e2e8f0; border-radius:8px; padding:7px 10px; margin-bottom:7px; font-variant-numeric:tabular-nums; line-height:1.55; }
  #sec_hstech .hs-legend { display:flex; flex-wrap:wrap; gap:10px; font-size:11.5px; color:#475569; margin-bottom:6px; }
  #sec_hstech .hs-legend i { display:inline-block; width:9px; height:9px; border-radius:50%; margin-right:3px; vertical-align:middle; }
  #sec_hstech .hs-cv-wrap { position:relative; width:100%; height:262px; }
  #sec_hstech .hs-cv-wrap.sub { height:216px; }
  #sec_hstech canvas { width:100%; height:100%; display:block; touch-action:pan-y; }

  #sec_hstech .hs-nodes-grid { display:grid; grid-template-columns:repeat(5,minmax(0,1fr)); gap:8px; }
  #sec_hstech .hs-node { background:#f8fafc; border:1px solid #e2e8f0; border-radius:9px; padding:8px 10px; font-size:11.5px; }
  #sec_hstech .hs-node.now { background:#f0fdfa; border-color:#5eead4; }
  #sec_hstech .hs-node-lbl { font-weight:800; color:#0f172a; margin-bottom:2px; }
  #sec_hstech .hs-node-dt { font-size:10.5px; color:#64748b; }
  #sec_hstech .hs-node-temp { font-size:16px; font-weight:900; margin:3px 0; font-variant-numeric:tabular-nums; }
  #sec_hstech .hs-node-meta { font-size:10.8px; color:#475569; line-height:1.45; }

  #sec_hstech .hs-toolbar { display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:9px; }
  #sec_hstech .hs-search { border:1px solid #cbd5e1; border-radius:8px; padding:5px 10px; font-size:12px; min-width:185px; outline:none; }
  #sec_hstech .hs-search:focus { border-color:#0f766e; }
  #sec_hstech .hs-tbl-wrap { overflow-x:auto; -webkit-overflow-scrolling:touch; }
  #sec_hstech table.hs-tbl { width:100%; border-collapse:collapse; font-size:12px; white-space:nowrap; font-variant-numeric:tabular-nums; }
  #sec_hstech table.hs-tbl th { background:#f8fafc; color:#334155; font-weight:700; text-align:right; padding:7px 8px; border-bottom:2px solid #cbd5e1; cursor:pointer; user-select:none; }
  #sec_hstech table.hs-tbl th.l, #sec_hstech table.hs-tbl td.l { text-align:left; }
  #sec_hstech table.hs-tbl td { text-align:right; padding:6px 8px; border-bottom:1px solid #f1f5f9; }
  #sec_hstech table.hs-tbl tr:hover { background:#f0fdfa; }
  #sec_hstech table.hs-tbl tr.hs-loss-row { background:#fef2f2; }
  #sec_hstech table.hs-tbl tr.hs-loss-row:hover { background:#fee2e2; }
  #sec_hstech .hs-up { color:#dc2626; font-weight:700; }
  #sec_hstech .hs-dn { color:#16a34a; font-weight:700; }
  #sec_hstech .hs-loss-tag { display:inline-block; margin-left:4px; padding:0 5px; border-radius:4px; font-size:10px; font-weight:700; background:#fee2e2; color:#b91c1c; border:1px solid #fca5a5; }
  #sec_hstech .hs-foot { font-size:12px; color:#475569; line-height:1.65; background:#f8fafc; border:1px solid #e2e8f0; border-radius:11px; padding:11px 14px; }

  @media (max-width: 1024px) {
    #sec_hstech .hs-kpi-grid { grid-template-columns:repeat(3,minmax(0,1fr)); }
    #sec_hstech .hs-nodes-grid { grid-template-columns:repeat(3,minmax(0,1fr)); }
  }
  @media (max-width: 820px) {
    #sec_hstech .hs-cmd-row { grid-template-columns:1fr; }
    #sec_hstech .hs-tc-metrics { grid-template-columns:repeat(2,minmax(0,1fr)); }
  }
  @media (max-width: 600px) {
    #sec_hstech { padding:10px 8px 28px; }
    #sec_hstech .hs-title { font-size:16px; }
    #sec_hstech .hs-temp-big { font-size:26px; }
    #sec_hstech .hs-kpi-grid { grid-template-columns:repeat(2,minmax(0,1fr)); gap:8px; }
    #sec_hstech .hs-kpi.loss-card { grid-column:span 2; }
    #sec_hstech .hs-nodes-grid { grid-template-columns:repeat(2,minmax(0,1fr)); }
    #sec_hstech .hs-cv-wrap { height:236px; }
    #sec_hstech .hs-cv-wrap.sub { height:198px; }
    #sec_hstech .hs-search { width:100%; min-width:0; }
  }
  `;

  function ensureCss() {
    if (document.getElementById("hs2083_panel_css")) return;
    const st = document.createElement("style");
    st.id = "hs2083_panel_css";
    st.textContent = CSS_TEXT;
    document.head.appendChild(st);
  }

  const ST_INFO = {
    0: { txt: "\u26AA 均线预热期", short: "\u26AA预热", cls: "hs-st-0", border: "#94a3b8" },
    1: { txt: "\uD83D\uDFE2 右侧多头趋势", short: "\uD83D\uDFE2右侧多头", cls: "hs-st-1", border: "#15803d" },
    2: { txt: "\uD83D\uDD35 底部右侧修复", short: "\uD83D\uDD35右侧修复", cls: "hs-st-2", border: "#1d4ed8" },
    3: { txt: "\uD83D\uDFE1 高位震荡转弱", short: "\uD83D\uDFE1震荡转弱", cls: "hs-st-3", border: "#d97706" },
    4: { txt: "\uD83D\uDD34 左侧空头寻底", short: "\uD83D\uDD34左侧寻底", cls: "hs-st-4", border: "#dc2626" },
  };

  const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, m => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]));
  const fmt = (v, d = 2) => (v == null || isNaN(v)) ? "-" : Number(v).toFixed(d);
  const fmtSign = (v, d = 2) => (v == null || isNaN(v)) ? "-" : ((Number(v) > 0 ? "+" : "") + Number(v).toFixed(d));

  function tempColor(t) {
    const n = Number(t);
    if (!isFinite(n)) return "#64748b";
    if (n < 20) return "#16a34a";
    if (n < 35) return "#0284c7";
    if (n < 65) return "#2563eb";
    if (n < 80) return "#d97706";
    return "#dc2626";
  }

  function tempBrightColor(t) {
    const n = Number(t);
    if (!isFinite(n)) return "#e2e8f0";
    if (n < 20) return "#4ade80";
    if (n < 35) return "#38bdf8";
    if (n < 65) return "#93c5fd";
    if (n < 80) return "#fbbf24";
    return "#f87171";
  }

  function tierBadgeCls(tierNum) {
    if (tierNum === 1 || tierNum === 2) return "ok";
    if (tierNum === 3) return "blue";
    if (tierNum === 4) return "warn";
    if (tierNum === 5) return "danger";
    return "";
  }

  let activeDaysLimit = 0;     // 0=全历史, 756=3年, 252=1年
  let showMaOnMain = true;
  let activeSubMode = "ps_pb"; // ps_pb | pe_loss | erp_us10y | trend_dd
  let activeTableMode = "top15"; // top15 | all50 | loss
  let tableSearchQ = "";
  let sortKey = "rk";
  let sortAsc = true;
  let hoverIdx = null;
  let mainGeom = null;
  let subGeom = null;

  function getRangeStart(H) {
    const N = (H && H.d) ? H.d.length : 0;
    if (!N) return 0;
    return (activeDaysLimit > 0 && activeDaysLimit < N) ? (N - activeDaysLimit) : 0;
  }

  function updateReadouts(H, idx) {
    const D = (H && H.d) || [];
    if (!D.length || idx < 0 || idx >= D.length) return;
    const stInfo = ST_INFO[H.st[idx]] || ST_INFO[0];
    const chgVal = H.chg[idx];
    const chgCls = (chgVal != null && chgVal >= 0) ? "#dc2626" : "#16a34a";
    const tVal = H.temp[idx];
    const tCol = tempColor(tVal);
    const srcTxt = H.wsrc[idx] === "p" ? "513180 PCF" : (H.wsrc[idx] === "f" ? "PCF沿用重算" : "市值8%补齐");

    const mainRd = document.getElementById("hs_main_rd");
    if (mainRd) {
      mainRd.innerHTML =
        `\uD83D\uDCC5 <b>${esc(D[idx])}</b> <span style="color:#64748b">(${srcTxt})</span> ` +
        `\uFF5C 点位: <b>${fmt(H.px[idx], 2)}</b> (<span style="color:${chgCls};font-weight:700">${fmtSign(chgVal, 2)}%</span>) ` +
        `\uFF5C 综合温度: <b style="color:${tCol}">${fmt(tVal, 1)}&deg;</b> ` +
        `\uFF5C <span class="hs-tag ${stInfo.cls}" style="padding:1px 7px;font-size:11px;">${stInfo.short}</span> ` +
        `\uFF5C MA60: ${fmt(H.ma60[idx], 1)} / MA200: ${fmt(H.ma200[idx], 1)}`;
    }

    const subRd = document.getElementById("hs_sub_rd");
    if (subRd) {
      if (activeSubMode === "ps_pb") {
        subRd.innerHTML =
          `\uD83D\uDCC5 <b>${esc(D[idx])}</b> \uFF5C PS-TTM(全样本): <b style="color:#0f766e">${fmt(H.ps[idx], 2)}x</b> (锚 0.85~3.60) ` +
          `\uFF5C PB-LF(全样本): <b style="color:#7c3aed">${fmt(H.pb[idx], 2)}x</b> (锚 1.55~5.00) ` +
          `\uFF5C 综合温度: <b style="color:${tCol}">${fmt(tVal, 1)}&deg;</b>`;
      } else if (activeSubMode === "pe_loss") {
        subRd.innerHTML =
          `\uD83D\uDCC5 <b>${esc(D[idx])}</b> \uFF5C PE-TTM(剔负): <b style="color:#1d4ed8">${fmt(H.pe_pos[idx], 2)}x</b> (锚 12~38) ` +
          `\uFF5C PE-TTM(含负全样本): <b style="color:#d97706">${fmt(H.pe_all[idx], 2)}x</b> ` +
          `\uFF5C 亏损股权重占比: <b style="color:#dc2626">${fmt(H.loss_w[idx], 1)}%</b>`;
      } else if (activeSubMode === "erp_us10y") {
        subRd.innerHTML =
          `\uD83D\uDCC5 <b>${esc(D[idx])}</b> \uFF5C 离岸ERP(剔负): <b style="color:#059669">${fmtSign(H.erp_pos[idx], 2)}%</b> (锚 +4.0%~-0.5%) ` +
          `\uFF5C 全样本ERP(含负): <b style="color:#94a3b8">${fmtSign(H.erp_all[idx], 2)}%</b> ` +
          `\uFF5C 10Y美债收益率: <b style="color:#dc2626">${fmt(H.us10y[idx], 2)}%</b>`;
      } else {
        subRd.innerHTML =
          `\uD83D\uDCC5 <b>${esc(D[idx])}</b> \uFF5C <span class="hs-tag ${stInfo.cls}" style="padding:1px 7px;font-size:11px;">${stInfo.txt}</span> ` +
          `\uFF5C 收盘: <b>${fmt(H.px[idx], 2)}</b> (MA20: ${fmt(H.ma20[idx], 1)} / MA60: <b>${fmt(H.ma60[idx], 1)}</b> / MA200: <b>${fmt(H.ma200[idx], 1)}</b>) ` +
          `\uFF5C 252日回撤: <b style="color:#dc2626">${fmt(H.dd252[idx], 2)}%</b>`;
      }
    }
  }

  function strokeLine(ctx, arr, i0, N, xOf, yOf, color, width, dash) {
    ctx.save();
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    if (dash) ctx.setLineDash(dash);
    ctx.beginPath();
    let started = false;
    for (let i = i0; i < N; i++) {
      const v = arr[i];
      if (v == null || !isFinite(v)) { started = false; continue; }
      const x = xOf(i), y = yOf(v);
      if (!started) { ctx.moveTo(x, y); started = true; } else { ctx.lineTo(x, y); }
    }
    ctx.stroke();
    ctx.restore();
  }

  function drawMainChart(H) {
    const cv = document.getElementById("hs_main_cv");
    const D = (H && H.d) || [];
    if (!cv || !D.length) return;
    const rect = cv.getBoundingClientRect();
    if (rect.width < 40) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const W = Math.floor(rect.width);
    const Hh = Math.floor(rect.height || 262);
    cv.width = W * dpr;
    cv.height = Hh * dpr;
    const ctx = cv.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, Hh);

    const N = D.length;
    const i0 = getRangeStart(H);
    const len = N - i0;
    if (len < 3) return;

    const padL = 52, padR = 40, padT = 12, padB = 22;
    const plotW = W - padL - padR;
    const plotH = Hh - padT - padB;
    const xOf = idx => padL + ((idx - i0) / Math.max(1, len - 1)) * plotW;

    let pMin = Infinity, pMax = -Infinity;
    for (let i = i0; i < N; i++) {
      const cands = showMaOnMain ? [H.px[i], H.ma60[i], H.ma200[i]] : [H.px[i]];
      for (const v of cands) {
        if (v != null && isFinite(v)) {
          if (v < pMin) pMin = v;
          if (v > pMax) pMax = v;
        }
      }
    }
    if (!isFinite(pMin) || !isFinite(pMax)) return;
    const pSpan = (pMax - pMin) || 100;
    pMin = Math.max(0, pMin - pSpan * 0.06);
    pMax = pMax + pSpan * 0.06;

    const yPx = v => padT + (1 - (v - pMin) / (pMax - pMin)) * plotH;
    const yTemp = v => padT + (1 - Math.max(0, Math.min(100, v)) / 100.0) * plotH;

    // 温度档位背景带（80-100红，20-35浅蓝，0-20浅绿）
    ctx.fillStyle = "rgba(239,68,68,0.06)";
    ctx.fillRect(padL, yTemp(100), plotW, yTemp(80) - yTemp(100));
    ctx.fillStyle = "rgba(14,165,233,0.05)";
    ctx.fillRect(padL, yTemp(35), plotW, yTemp(20) - yTemp(35));
    ctx.fillStyle = "rgba(34,197,94,0.08)";
    ctx.fillRect(padL, yTemp(20), plotW, yTemp(0) - yTemp(20));

    // 网格与左右轴刻度
    ctx.strokeStyle = "#e2e8f0";
    ctx.lineWidth = 1;
    ctx.font = "10px sans-serif";
    for (let g = 0; g <= 5; g++) {
      const tv = g * 20;
      const y = yTemp(tv);
      ctx.beginPath(); ctx.moveTo(padL, y); ctx.lineTo(W - padR, y); ctx.stroke();
      ctx.fillStyle = "#ea580c";
      ctx.textAlign = "left";
      ctx.fillText(tv + "\u00B0", W - padR + 4, y + 3.5);
      const pv = pMin + (pMax - pMin) * (g / 5);
      ctx.fillStyle = "#334155";
      ctx.textAlign = "right";
      ctx.fillText(Math.round(pv).toString(), padL - 5, y + 3.5);
    }

    // 温度 35° 与 65° 虚线辅助参考
    for (const refT of [35, 65]) {
      const ry = yTemp(refT);
      ctx.save();
      ctx.strokeStyle = "rgba(148,163,184,0.5)";
      ctx.setLineDash([3, 3]);
      ctx.beginPath(); ctx.moveTo(padL, ry); ctx.lineTo(W - padR, ry); ctx.stroke();
      ctx.restore();
    }

    // 温度曲线轻面积填充
    ctx.save();
    ctx.beginPath();
    let fx = null, lx = null;
    for (let i = i0; i < N; i++) {
      const v = H.temp[i];
      if (v == null || !isFinite(v)) continue;
      const x = xOf(i), y = yTemp(v);
      if (fx === null) { fx = x; ctx.moveTo(x, padT + plotH); ctx.lineTo(x, y); }
      else { ctx.lineTo(x, y); }
      lx = x;
    }
    if (fx !== null && lx !== null) {
      ctx.lineTo(lx, padT + plotH);
      ctx.closePath();
      ctx.fillStyle = "rgba(234,88,12,0.08)";
      ctx.fill();
    }
    ctx.restore();

    if (showMaOnMain) {
      strokeLine(ctx, H.ma200, i0, N, xOf, yPx, "#7c3aed", 1.25, [4, 3]);
      strokeLine(ctx, H.ma60, i0, N, xOf, yPx, "#0284c7", 1.25, null);
    }
    strokeLine(ctx, H.temp, i0, N, xOf, yTemp, "#ea580c", 1.8, null);
    strokeLine(ctx, H.px, i0, N, xOf, yPx, "#0f172a", 2.0, null);

    // X轴日期
    ctx.fillStyle = "#64748b";
    ctx.textAlign = "left"; ctx.fillText(D[i0], padL, Hh - 5);
    ctx.textAlign = "center"; ctx.fillText(D[i0 + Math.floor(len / 2)], padL + plotW / 2, Hh - 5);
    ctx.textAlign = "right"; ctx.fillText(D[N - 1], W - padR, Hh - 5);

    const curIdx = (hoverIdx !== null && hoverIdx >= i0 && hoverIdx < N) ? hoverIdx : (N - 1);
    if (hoverIdx !== null && hoverIdx >= i0 && hoverIdx < N) {
      const hx = xOf(hoverIdx);
      ctx.save();
      ctx.strokeStyle = "rgba(15,23,42,0.55)";
      ctx.lineWidth = 1;
      ctx.setLineDash([3, 3]);
      ctx.beginPath(); ctx.moveTo(hx, padT); ctx.lineTo(hx, Hh - padB); ctx.stroke();
      if (H.px[hoverIdx] != null) {
        ctx.fillStyle = "#0f172a"; ctx.beginPath(); ctx.arc(hx, yPx(H.px[hoverIdx]), 3.8, 0, Math.PI * 2); ctx.fill();
      }
      if (H.temp[hoverIdx] != null) {
        ctx.fillStyle = "#ea580c"; ctx.beginPath(); ctx.arc(hx, yTemp(H.temp[hoverIdx]), 3.8, 0, Math.PI * 2); ctx.fill();
      }
      ctx.restore();
    }

    mainGeom = { i0, N, padL, plotW };
    updateReadouts(H, curIdx);
  }

  function updateSubLegend() {
    const leg = document.getElementById("hs_sub_legend");
    if (!leg) return;
    if (activeSubMode === "ps_pb") {
      leg.innerHTML =
        `<span><i style="background:#0f766e"></i>PS-TTM 全样本(左轴)</span>` +
        `<span><i style="background:#7c3aed"></i>PB-LF 全样本(右轴)</span>` +
        `<span><i style="background:#94a3b8"></i>虚线为 PS 0.85/3.60 锚参考</span>`;
    } else if (activeSubMode === "pe_loss") {
      leg.innerHTML =
        `<span><i style="background:#1d4ed8"></i>PE-TTM 剔负盈利盘(左轴)</span>` +
        `<span><i style="background:#d97706"></i>PE-TTM 含负全样本(左轴虚线,封顶100x)</span>` +
        `<span><i style="background:#dc2626"></i>亏损股权重占比%(右轴面积)</span>`;
    } else if (activeSubMode === "erp_us10y") {
      leg.innerHTML =
        `<span><i style="background:#059669"></i>离岸 ERP 剔负%(左轴)</span>` +
        `<span><i style="background:#94a3b8"></i>全样本 ERP 含负%(左轴虚线)</span>` +
        `<span><i style="background:#dc2626"></i>10Y美债收益率%(右轴)</span>`;
    } else {
      leg.innerHTML =
        `<span><i style="background:#0f172a"></i>收盘</span>` +
        `<span><i style="background:#0284c7"></i>MA20</span>` +
        `<span><i style="background:#d97706"></i>MA60</span>` +
        `<span><i style="background:#7c3aed"></i>MA200</span>` +
        `<span><i style="background:#dc2626"></i>252D回撤</span>` +
        `<span><i style="background:#15803d"></i>绿/蓝底带=右侧区间</span>`;
    }
  }

  function drawSubChart(H) {
    const cv = document.getElementById("hs_sub_cv");
    const D = (H && H.d) || [];
    if (!cv || !D.length) return;
    const rect = cv.getBoundingClientRect();
    if (rect.width < 40) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const W = Math.floor(rect.width);
    const Hh = Math.floor(rect.height || 216);
    cv.width = W * dpr;
    cv.height = Hh * dpr;
    const ctx = cv.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, Hh);

    const N = D.length;
    const i0 = getRangeStart(H);
    const len = N - i0;
    if (len < 3) return;

    const padL = 48, padR = 42, padT = 12, padB = 22;
    const plotW = W - padL - padR;
    const plotH = Hh - padT - padB;
    const xOf = idx => padL + ((idx - i0) / Math.max(1, len - 1)) * plotW;

    const minMax = (arr, capMax) => {
      let mn = Infinity, mx = -Infinity;
      for (let i = i0; i < N; i++) {
        let v = arr[i];
        if (v == null || !isFinite(v)) continue;
        if (capMax != null && v > capMax) v = capMax;
        if (v < mn) mn = v;
        if (v > mx) mx = v;
      }
      if (!isFinite(mn) || !isFinite(mx)) return [0, 1];
      if (mn === mx) { mn -= 1; mx += 1; }
      return [mn, mx];
    };

    if (activeSubMode === "ps_pb") {
      let [lMin, lMax] = minMax(H.ps);
      let [rMin, rMax] = minMax(H.pb);
      lMin = Math.max(0, Math.min(lMin, 0.75) * 0.95);
      lMax = Math.max(lMax, 1.5) * 1.06;
      rMin = Math.max(0, Math.min(rMin, 1.4) * 0.95);
      rMax = Math.max(rMax, 2.5) * 1.06;
      const yL = v => padT + (1 - (v - lMin) / (lMax - lMin)) * plotH;
      const yR = v => padT + (1 - (v - rMin) / (rMax - rMin)) * plotH;

      ctx.strokeStyle = "#e2e8f0"; ctx.lineWidth = 1; ctx.font = "10px sans-serif";
      for (let g = 0; g <= 4; g++) {
        const y = padT + plotH * (g / 4);
        ctx.beginPath(); ctx.moveTo(padL, y); ctx.lineTo(W - padR, y); ctx.stroke();
        const lv = lMax - (lMax - lMin) * (g / 4);
        const rv = rMax - (rMax - rMin) * (g / 4);
        ctx.fillStyle = "#0f766e"; ctx.textAlign = "right"; ctx.fillText(lv.toFixed(2) + "x", padL - 4, y + 3.5);
        ctx.fillStyle = "#7c3aed"; ctx.textAlign = "left"; ctx.fillText(rv.toFixed(2) + "x", W - padR + 4, y + 3.5);
      }
      for (const refPs of [0.85, 3.60]) {
        if (refPs >= lMin && refPs <= lMax) {
          const ry = yL(refPs);
          ctx.save(); ctx.strokeStyle = "rgba(15,118,110,0.45)"; ctx.setLineDash([4, 3]);
          ctx.beginPath(); ctx.moveTo(padL, ry); ctx.lineTo(W - padR, ry); ctx.stroke(); ctx.restore();
        }
      }
      strokeLine(ctx, H.pb, i0, N, xOf, yR, "#7c3aed", 1.7, null);
      strokeLine(ctx, H.ps, i0, N, xOf, yL, "#0f766e", 2.0, null);
    } else if (activeSubMode === "pe_loss") {
      const peAllClip = H.pe_all.map(v => (v == null || !isFinite(v)) ? null : Math.min(100, Math.max(0, v)));
      let [p1Min, p1Max] = minMax(H.pe_pos);
      let [, p2Max] = minMax(peAllClip);
      const lMin = Math.max(0, Math.min(p1Min, 10) * 0.9);
      const lMax = Math.min(105, Math.max(p1Max, p2Max, 35) * 1.06);
      let [, lwMax] = minMax(H.loss_w);
      const rMin = 0, rMax = Math.max(30, Math.ceil(lwMax / 10) * 10 + 5);
      const yL = v => padT + (1 - (v - lMin) / (lMax - lMin)) * plotH;
      const yR = v => padT + (1 - (v - rMin) / (rMax - rMin)) * plotH;

      ctx.strokeStyle = "#e2e8f0"; ctx.lineWidth = 1; ctx.font = "10px sans-serif";
      for (let g = 0; g <= 4; g++) {
        const y = padT + plotH * (g / 4);
        ctx.beginPath(); ctx.moveTo(padL, y); ctx.lineTo(W - padR, y); ctx.stroke();
        const lv = lMax - (lMax - lMin) * (g / 4);
        const rv = rMax - (rMax - rMin) * (g / 4);
        ctx.fillStyle = "#1d4ed8"; ctx.textAlign = "right"; ctx.fillText(lv.toFixed(0) + "x", padL - 4, y + 3.5);
        ctx.fillStyle = "#dc2626"; ctx.textAlign = "left"; ctx.fillText(rv.toFixed(0) + "%", W - padR + 4, y + 3.5);
      }
      // 亏损权重面积
      ctx.save();
      ctx.beginPath();
      let fx = null, lx = null;
      for (let i = i0; i < N; i++) {
        const v = H.loss_w[i];
        if (v == null || !isFinite(v)) continue;
        const x = xOf(i), y = yR(v);
        if (fx === null) { fx = x; ctx.moveTo(x, padT + plotH); ctx.lineTo(x, y); }
        else { ctx.lineTo(x, y); }
        lx = x;
      }
      if (fx !== null && lx !== null) {
        ctx.lineTo(lx, padT + plotH); ctx.closePath();
        ctx.fillStyle = "rgba(220,38,38,0.12)"; ctx.fill();
      }
      ctx.restore();
      strokeLine(ctx, H.loss_w, i0, N, xOf, yR, "#dc2626", 1.35, null);
      strokeLine(ctx, peAllClip, i0, N, xOf, yL, "#d97706", 1.4, [4, 3]);
      strokeLine(ctx, H.pe_pos, i0, N, xOf, yL, "#1d4ed8", 2.0, null);
    } else if (activeSubMode === "erp_us10y") {
      let [e1Min, e1Max] = minMax(H.erp_pos);
      let [e2Min, e2Max] = minMax(H.erp_all);
      const lMin = Math.min(e1Min, e2Min, -1.0) - 0.5;
      const lMax = Math.max(e1Max, e2Max, 4.2) + 0.5;
      let [uMin, uMax] = minMax(H.us10y);
      uMin = Math.max(0, Math.floor(uMin * 2) / 2 - 0.5);
      uMax = Math.ceil(uMax * 2) / 2 + 0.5;
      const yL = v => padT + (1 - (v - lMin) / (lMax - lMin)) * plotH;
      const yR = v => padT + (1 - (v - uMin) / (uMax - uMin)) * plotH;

      ctx.strokeStyle = "#e2e8f0"; ctx.lineWidth = 1; ctx.font = "10px sans-serif";
      for (let g = 0; g <= 4; g++) {
        const y = padT + plotH * (g / 4);
        ctx.beginPath(); ctx.moveTo(padL, y); ctx.lineTo(W - padR, y); ctx.stroke();
        const lv = lMax - (lMax - lMin) * (g / 4);
        const rv = uMax - (uMax - uMin) * (g / 4);
        ctx.fillStyle = "#059669"; ctx.textAlign = "right"; ctx.fillText(lv.toFixed(1) + "%", padL - 4, y + 3.5);
        ctx.fillStyle = "#dc2626"; ctx.textAlign = "left"; ctx.fillText(rv.toFixed(1) + "%", W - padR + 4, y + 3.5);
      }
      if (0 >= lMin && 0 <= lMax) {
        const y0 = yL(0);
        ctx.save(); ctx.strokeStyle = "rgba(15,23,42,0.35)"; ctx.setLineDash([4, 3]);
        ctx.beginPath(); ctx.moveTo(padL, y0); ctx.lineTo(W - padR, y0); ctx.stroke(); ctx.restore();
      }
      strokeLine(ctx, H.erp_all, i0, N, xOf, yL, "#94a3b8", 1.35, [4, 3]);
      strokeLine(ctx, H.us10y, i0, N, xOf, yR, "#dc2626", 1.6, null);
      strokeLine(ctx, H.erp_pos, i0, N, xOf, yL, "#059669", 2.0, null);
    } else {
      // trend_dd：均线通道 + 252D 回撤
      const topH = Math.floor(plotH * 0.66);
      const gapH = 8;
      const botY0 = padT + topH + gapH;
      const botH = plotH - topH - gapH;
      let pMin = Infinity, pMax = -Infinity, ddMin = -25;
      for (let i = i0; i < N; i++) {
        for (const arr of [H.px, H.ma20, H.ma60, H.ma200]) {
          const v = arr[i];
          if (v != null && isFinite(v)) { if (v < pMin) pMin = v; if (v > pMax) pMax = v; }
        }
        if (H.dd252[i] != null && H.dd252[i] < ddMin) ddMin = H.dd252[i];
      }
      const pSpan = (pMax - pMin) || 100;
      pMin = Math.max(0, pMin - pSpan * 0.05);
      pMax = pMax + pSpan * 0.05;
      ddMin = Math.min(-25, ddMin * 1.08);
      const yPx = v => padT + (1 - (v - pMin) / (pMax - pMin)) * topH;
      const yDd = v => botY0 + (1 - (v - ddMin) / (0 - ddMin)) * botH;

      for (let i = i0; i < N; i++) {
        const st = H.st[i];
        if (st === 1 || st === 2) {
          const x1 = xOf(i), x2 = (i + 1 < N) ? xOf(i + 1) : (padL + plotW);
          ctx.fillStyle = st === 1 ? "rgba(21,128,61,0.08)" : "rgba(29,78,216,0.07)";
          ctx.fillRect(x1, padT, Math.max(1, x2 - x1 + 0.4), topH);
        }
      }
      ctx.strokeStyle = "#e2e8f0"; ctx.lineWidth = 1; ctx.fillStyle = "#64748b"; ctx.font = "10px sans-serif"; ctx.textAlign = "right";
      for (let g = 0; g <= 3; g++) {
        const val = pMin + (pMax - pMin) * (g / 3);
        const y = yPx(val);
        ctx.beginPath(); ctx.moveTo(padL, y); ctx.lineTo(W - padR, y); ctx.stroke();
        ctx.fillText(Math.round(val).toString(), padL - 4, y + 3.5);
      }
      strokeLine(ctx, H.ma200, i0, N, xOf, yPx, "#7c3aed", 1.4, [4, 3]);
      strokeLine(ctx, H.ma60, i0, N, xOf, yPx, "#d97706", 1.4, null);
      strokeLine(ctx, H.ma20, i0, N, xOf, yPx, "#0284c7", 1.1, null);
      strokeLine(ctx, H.px, i0, N, xOf, yPx, "#0f172a", 1.8, null);

      ctx.strokeStyle = "#cbd5e1";
      ctx.beginPath(); ctx.moveTo(padL, botY0); ctx.lineTo(W - padR, botY0); ctx.stroke();
      for (const refDd of [-20, -40]) {
        if (refDd > ddMin) {
          const ry = yDd(refDd);
          ctx.save(); ctx.strokeStyle = "#e2e8f0"; ctx.setLineDash([3, 3]);
          ctx.beginPath(); ctx.moveTo(padL, ry); ctx.lineTo(W - padR, ry); ctx.stroke(); ctx.restore();
          ctx.fillText(refDd + "%", padL - 4, ry + 3.5);
        }
      }
      ctx.beginPath();
      let fx = null, lx = null;
      for (let i = i0; i < N; i++) {
        const v = H.dd252[i];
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
      strokeLine(ctx, H.dd252, i0, N, xOf, yDd, "#dc2626", 1.2, null);
    }

    ctx.fillStyle = "#64748b"; ctx.font = "10px sans-serif";
    ctx.textAlign = "left"; ctx.fillText(D[i0], padL, Hh - 5);
    ctx.textAlign = "center"; ctx.fillText(D[i0 + Math.floor(len / 2)], padL + plotW / 2, Hh - 5);
    ctx.textAlign = "right"; ctx.fillText(D[N - 1], W - padR, Hh - 5);

    if (hoverIdx !== null && hoverIdx >= i0 && hoverIdx < N) {
      const hx = xOf(hoverIdx);
      ctx.save();
      ctx.strokeStyle = "rgba(15,23,42,0.55)"; ctx.lineWidth = 1; ctx.setLineDash([3, 3]);
      ctx.beginPath(); ctx.moveTo(hx, padT); ctx.lineTo(hx, Hh - padB); ctx.stroke();
      ctx.restore();
    }

    subGeom = { i0, N, padL, plotW };
  }

  function renderConstituentRows(data) {
    const tbody = document.getElementById("hs_const_tbody");
    const cntEl = document.getElementById("hs_const_count");
    if (!tbody) return;
    let rows = (data.top_constituents || []).slice();
    if (activeTableMode === "loss") {
      rows = rows.filter(r => r.loss === 1);
    }
    const q = tableSearchQ.trim().toLowerCase();
    if (q) {
      rows = rows.filter(r =>
        String(r.c || "").toLowerCase().includes(q) ||
        String(r.n || "").toLowerCase().includes(q) ||
        String(r.q || "").toLowerCase().includes(q)
      );
    }

    rows.sort((a, b) => {
      const va = a[sortKey], vb = b[sortKey];
      if (va == null && vb == null) return 0;
      if (va == null) return 1;
      if (vb == null) return -1;
      if (typeof va === "string" || typeof vb === "string") {
        return sortAsc ? String(va).localeCompare(String(vb)) : String(vb).localeCompare(String(va));
      }
      return sortAsc ? (Number(va) - Number(vb)) : (Number(vb) - Number(va));
    });

    if (activeTableMode === "top15" && !q) {
      rows = rows.slice(0, 15);
    }

    const sumW = rows.reduce((acc, r) => acc + (Number(r.w) || 0), 0);
    if (cntEl) {
      cntEl.innerHTML = `当前显示 <b>${rows.length}</b> 只成分股（合计权重 <b>${sumW.toFixed(2)}%</b>）`;
    }

    if (!rows.length) {
      tbody.innerHTML = '<tr><td colspan="13" style="text-align:center;color:#94a3b8;padding:16px;">无匹配成分股</td></tr>';
      return;
    }

    tbody.innerHTML = rows.map(r => {
      const isLoss = r.loss === 1;
      const lossBadge = isLoss ? '<span class="hs-loss-tag">亏损</span>' : "";
      const npCls = (r.np != null && r.np < 0) ? "hs-dn" : "";
      const peTxt = r.pe == null ? "-" : (r.pe < 0 ? `<span style="color:#b91c1c">${fmt(r.pe, 1)}x</span>` : `${fmt(r.pe, 1)}x`);
      return `
        <tr class="${isLoss ? "hs-loss-row" : ""}">
          <td><b>#${esc(r.rk)}</b></td>
          <td class="l"><code>${esc(r.c)}</code></td>
          <td class="l"><b>${esc(r.n)}</b>${lossBadge}</td>
          <td><b>${fmt(r.w, 2)}%</b></td>
          <td>${fmt(r.px, 2)}</td>
          <td>${fmt(r.mc, 1)}</td>
          <td>${fmt(r.rev, 1)}</td>
          <td class="${npCls}">${fmt(r.np, 1)}</td>
          <td>${fmt(r.eq, 1)}</td>
          <td>${peTxt}</td>
          <td>${r.ps == null ? "-" : fmt(r.ps, 2) + "x"}</td>
          <td>${r.pb == null ? "-" : fmt(r.pb, 2) + "x"}</td>
          <td class="l" style="color:#64748b">${esc(r.q || "-")} <span style="font-size:10.5px">(${esc(r.ad || "-")})</span></td>
        </tr>
      `;
    }).join("");
  }

  function renderAll(rootId) {
    ensureCss();
    const data = window.HS2083_PANEL_DATA;
    const root = document.getElementById(rootId || "sec_hstech");
    if (!root || !data) return;

    const m = data.meta || {};
    const cmd = data.command || {};
    const mt = data.metrics || {};
    const tc = data.trend_compass || {};
    const H = data.history_series || {};

    const navSub = document.getElementById("hstech_nav_sub");
    if (navSub) {
      const shortTier = String(cmd.tier_label || "").replace(/^\d档·/, "");
      navSub.textContent = `${fmt(cmd.temp_composite, 1)}\u00B0 ${shortTier} \uFF5C ${esc(m.data_date || "")}`;
    }

    const stInfo = ST_INFO[tc.state] || ST_INFO[0];
    const chgCls = (cmd.pct_chg != null && cmd.pct_chg >= 0) ? "#fca5a5" : "#86efac";
    const tColBright = tempBrightColor(cmd.temp_composite);
    const cbPass = m.circuit_status === "PASS";
    const cbAlertHtml = (m.circuit_alerts && m.circuit_alerts.length)
      ? `<div class="hs-alert-bar">\uD83D\uDEA8 <b>数据熔断告警：</b>${m.circuit_alerts.map(esc).join(" \uFF5C ")}</div>`
      : "";

    // 前端自动校验数据新鲜度：若最新交易日距浏览器当前日期超过 5 个自然日，弹出红色数据未更新警示条
    let staleBannerHtml = "";
    if (m.data_date && /^\d{4}-\d{2}-\d{2}$/.test(String(m.data_date))) {
      const p = String(m.data_date).split("-").map(x => parseInt(x, 10));
      const dataUtc = Date.UTC(p[0], p[1] - 1, p[2]);
      const nowD = new Date();
      const todayUtc = Date.UTC(nowD.getFullYear(), nowD.getMonth(), nowD.getDate());
      const diffDays = Math.floor((todayUtc - dataUtc) / 86400000);
      if (diffDays > 5) {
        staleBannerHtml = `<div class="hs-stale-bar" id="hs_stale_warn">\uD83D\uDEA8 数据未更新警示：最新交易日为 ${esc(m.data_date)}，距今已超过 ${diffDays} 个自然日（&gt;5天），请检查云端同步任务状态或确认是否处于港股连续长假！</div>`;
      }
    }
    const pcfFfillBadge = m.weight_source === "pcf_ffill"
      ? `<span class="hs-badge warn">PCF沿用 ${esc(m.pcf_snap_date || "")}</span>`
      : "";

    const lossW = Number(mt.loss_weight_pct || 0);
    const lossCardCls = lossW >= 15 ? "loss-card high" : "loss-card";

    const kpiCardsHtml = `
      <div class="hs-kpi">
        <div>
          <div class="hs-kpi-top"><span class="hs-kpi-name">PS-TTM (全样本)</span><span class="hs-kpi-wt">权重 35%</span></div>
          <div class="hs-kpi-val">${fmt(mt.ps_ttm, 2)}x</div>
          <div class="hs-kpi-sub">全史分位 <b>${fmt(mt.ps_pct_full, 1)}%</b> \uFF5C 维温 <b style="color:${tempColor(mt.temp_ps)}">${fmt(mt.temp_ps, 1)}&deg;</b><br>绝对锚 [${fmt((mt.ps_anchor||[])[0], 2)}, ${fmt((mt.ps_anchor||[])[1], 2)}]</div>
        </div>
        <div class="hs-bar-bg"><div class="hs-bar-fg" style="width:${Math.max(4, Math.min(100, Number(mt.temp_ps||0)))}%;background:${tempColor(mt.temp_ps)}"></div></div>
      </div>
      <div class="hs-kpi">
        <div>
          <div class="hs-kpi-top"><span class="hs-kpi-name">PB-LF (全样本)</span><span class="hs-kpi-wt">权重 25%</span></div>
          <div class="hs-kpi-val">${fmt(mt.pb_lf, 2)}x</div>
          <div class="hs-kpi-sub">全史分位 <b>${fmt(mt.pb_pct_full, 1)}%</b> \uFF5C 维温 <b style="color:${tempColor(mt.temp_pb)}">${fmt(mt.temp_pb, 1)}&deg;</b><br>绝对锚 [${fmt((mt.pb_anchor||[])[0], 2)}, ${fmt((mt.pb_anchor||[])[1], 2)}]</div>
        </div>
        <div class="hs-bar-bg"><div class="hs-bar-fg" style="width:${Math.max(4, Math.min(100, Number(mt.temp_pb||0)))}%;background:${tempColor(mt.temp_pb)}"></div></div>
      </div>
      <div class="hs-kpi">
        <div>
          <div class="hs-kpi-top"><span class="hs-kpi-name">PE-TTM (剔负盈利盘)</span><span class="hs-kpi-wt">权重 25%</span></div>
          <div class="hs-kpi-val">${fmt(mt.pe_ttm_pos, 2)}x</div>
          <div class="hs-kpi-sub">全史分位 <b>${fmt(mt.pe_pos_pct_full, 1)}%</b> \uFF5C 维温 <b style="color:${tempColor(mt.temp_pe_pos)}">${fmt(mt.temp_pe_pos, 1)}&deg;</b><br>绝对锚 [${fmt((mt.pe_pos_anchor||[])[0], 1)}, ${fmt((mt.pe_pos_anchor||[])[1], 1)}]</div>
        </div>
        <div class="hs-bar-bg"><div class="hs-bar-fg" style="width:${Math.max(4, Math.min(100, Number(mt.temp_pe_pos||0)))}%;background:${tempColor(mt.temp_pe_pos)}"></div></div>
      </div>
      <div class="hs-kpi">
        <div>
          <div class="hs-kpi-top"><span class="hs-kpi-name">离岸 ERP (剔负)</span><span class="hs-kpi-wt">权重 15%</span></div>
          <div class="hs-kpi-val">${fmtSign(mt.erp_pos_pct, 2)}%</div>
          <div class="hs-kpi-sub">反向分位 <b>${fmt(mt.erp_pos_pct_full, 1)}%</b> \uFF5C 维温 <b style="color:${tempColor(mt.temp_erp_pos)}">${fmt(mt.temp_erp_pos, 1)}&deg;</b><br>10Y美债 <b>${fmt(mt.us10y_pct, 2)}%</b> \uFF5C 锚 [+4.0%, -0.5%]</div>
        </div>
        <div class="hs-bar-bg"><div class="hs-bar-fg" style="width:${Math.max(4, Math.min(100, Number(mt.temp_erp_pos||0)))}%;background:${tempColor(mt.temp_erp_pos)}"></div></div>
      </div>
      <div class="hs-kpi ${lossCardCls}">
        <div>
          <div class="hs-kpi-top"><span class="hs-kpi-name">\u26A0\uFE0F 亏损股权重监控</span><span class="hs-kpi-wt" style="background:#fee2e2;color:#b91c1c;">防失真体检</span></div>
          <div class="hs-kpi-val" style="color:${lossW >= 15 ? "#b91c1c" : "#b45309"}">${fmt(lossW, 2)}% <span style="font-size:12.5px;font-weight:700;color:#475569">(${esc(mt.loss_stock_count)}只)</span></div>
          <div class="hs-kpi-sub">全样本含负PE <b>${fmt(mt.pe_ttm_all, 2)}x</b> \uFF5C 含负ERP <b>${fmtSign(mt.erp_all_pct, 2)}%</b><br>ROE(盈利/全) ${fmt(mt.roe_pos_pct, 1)}% / ${fmt(mt.roe_ttm_pct, 1)}% \uFF5C HKD/CNY ${fmt(mt.fx_hkd_cny, 4)}</div>
        </div>
        <div class="hs-bar-bg"><div class="hs-bar-fg" style="width:${Math.max(4, Math.min(100, lossW * 2.5))}%;background:${lossW >= 15 ? "#dc2626" : "#d97706"}"></div></div>
      </div>
    `;

    const nodesHtml = (mt.key_nodes || []).map((nd, idx) => {
      const isLast = idx === (mt.key_nodes || []).length - 1;
      const col = tempColor(nd.temp);
      return `
        <div class="hs-node ${isLast ? "now" : ""}">
          <div class="hs-node-lbl">${esc(nd.label)}</div>
          <div class="hs-node-dt">${esc(nd.d)} \uFF5C 点位 ${fmt(nd.px, 1)}</div>
          <div class="hs-node-temp" style="color:${col}">${fmt(nd.temp, 1)}&deg; <span style="font-size:11px;font-weight:700">${esc(nd.tier)}</span></div>
          <div class="hs-node-meta">PS ${fmt(nd.ps, 2)} / PB ${fmt(nd.pb, 2)}<br>PE+ ${fmt(nd.pe_pos, 1)} / 含负 ${fmt(nd.pe_all, 1)} / ERP+ ${fmtSign(nd.erp_pos, 2)}%</div>
        </div>
      `;
    }).join("");

    root.innerHTML = `
      ${staleBannerHtml}
      <!-- 1. 顶部决策指令卡 -->
      <div class="hs-cmd">
        <div class="hs-cmd-top">
          <div>
            <div class="hs-title">
              \u26A1 恒生科技指数（HSTECH / HS2083）独立估值指挥舱
              <span class="hs-badge ${tierBadgeCls(cmd.tier_num)}">${esc(cmd.tier_label || "-")}</span>
              <span class="hs-badge">${esc(m.constituent_cnt || 50)}只成分股</span>
              <span class="hs-badge ${cbPass ? "ok" : "danger"}">${cbPass ? "熔断校验 PASS" : "熔断告警"}</span>
              ${pcfFfillBadge}
            </div>
            <div class="hs-sub">
              最新数据日：<b>${esc(m.data_date || "-")}</b> \uFF5C 推送时间：<b>${esc(m.pushed_at_bjt || "-")}</b> BJT \uFF5C 全历史：<b>${esc(m.total_trading_days || "-")}</b> 港股交易日 \uFF5C 财报覆盖：PE ${fmt(m.valid_w_pe_pct, 1)}% / PS ${fmt(m.valid_w_ps_pct, 1)}% / PB ${fmt(m.valid_w_pb_pct, 1)}%<br>
              防失真口径：${esc(m.model_spec || "")}
            </div>
          </div>
        </div>
        <div class="hs-cmd-row">
          <div class="hs-cmd-box">
            <div class="hs-cmd-lbl">
              <span>校准后综合温度（0&deg;–100&deg;）</span>
              <span style="color:#99f6e4;font-weight:700">${esc(cmd.short_action || "")}</span>
            </div>
            <div class="hs-temp-line">
              <span class="hs-temp-big" style="color:${tColBright}">${fmt(cmd.temp_composite, 1)}&deg;</span>
              <span class="hs-tier-txt" style="color:${tColBright}">${esc(cmd.tier_label || "-")}</span>
            </div>
            <div class="hs-cmd-foot">
              收盘点位：<b>${fmt(cmd.close, 2)}</b>（日涨跌 <b style="color:${chgCls}">${fmtSign(cmd.pct_chg, 2)}%</b>）\uFF5C 离岸无风险利率 US10Y：<b>${fmt(mt.us10y_pct, 2)}%</b>
            </div>
          </div>
          <div class="hs-cmd-box">
            <div class="hs-cmd-lbl"><span>定投 / 仓位执行指令与节奏提示</span></div>
            <div class="hs-cmd-val">${esc(cmd.action_advice || "-")}</div>
            <div class="hs-cmd-foot">\uD83E\uDDED <b>估值 × 趋势共振：</b>${esc(cmd.rhythm_tip || "-")}</div>
          </div>
        </div>
        ${cbAlertHtml}
      </div>

      <!-- 2. 五宫格核心指标（含亏损股权重监控） -->
      <div class="hs-kpi-grid">${kpiCardsHtml}</div>

      <!-- 3. 趋势罗盘条 -->
      <div class="hs-tc-strip" style="border-left-color:${stInfo.border}">
        <div class="hs-tc-top">
          <div class="hs-tc-badges">
            <span style="font-size:13.5px;font-weight:800;color:#0f172a;">\uD83E\uDDED 模式 A · 恒生科技独立趋势罗盘</span>
            <span class="hs-tag ${stInfo.cls}">${stInfo.txt}</span>
          </div>
          <div class="hs-tc-rhythm">${esc(tc.rhythm_tip || "")}</div>
        </div>
        <div class="hs-tc-metrics">
          <div class="hs-m">
            <div class="k">收盘点位 vs 均线通道</div>
            <div class="v">${fmt(cmd.close, 2)}</div>
            <div class="s">MA20: ${fmt(tc.ma20, 1)} \uFF5C MA60: <b>${fmt(tc.ma60, 1)}</b> \uFF5C MA200: <b>${fmt(tc.ma200, 1)}</b></div>
          </div>
          <div class="hs-m">
            <div class="k">MA200 牛熊乖离度</div>
            <div class="v" style="color:${(tc.bias200_pct || 0) >= 0 ? "#15803d" : "#1d4ed8"}">${fmtSign(tc.bias200_pct, 2)}%</div>
            <div class="s">近5年因果分位：<b>${fmt(tc.bias200_pct_5y, 1)}%</b></div>
          </div>
          <div class="hs-m">
            <div class="k">252日滚动回撤 &amp; 区间位置</div>
            <div class="v" style="color:#dc2626">${fmt(tc.dd252_pct, 2)}%</div>
            <div class="s">近1年高低点位置：<b>${fmt(tc.pos252_pct, 1)}%</b></div>
          </div>
          <div class="hs-m">
            <div class="k">20日年化实现波动率</div>
            <div class="v">${fmt(tc.vol20_pct, 1)}%</div>
            <div class="s">港股离岸高弹性品种，严守分批纪律</div>
          </div>
        </div>
      </div>

      <!-- 4. 点位 vs 温度交互双轴主图 + 子图切换 -->
      <div class="hs-card">
        <div class="hs-card-h">
          <span>\uD83D\uDCC8 恒生科技点位 vs 校准综合温度（双轴交互 · 悬停/手指滑动查任意历史日）</span>
          <div class="hs-btn-grp">
            <button type="button" class="hs-btn ${showMaOnMain ? "active" : ""}" id="hs_toggle_ma">均线 MA60/200</button>
            <button type="button" class="hs-btn rng ${activeDaysLimit === 252 ? "active" : ""}" data-hsdays="252">1年</button>
            <button type="button" class="hs-btn rng ${activeDaysLimit === 756 ? "active" : ""}" data-hsdays="756">3年</button>
            <button type="button" class="hs-btn rng ${activeDaysLimit === 0 ? "active" : ""}" data-hsdays="0">全历史</button>
          </div>
        </div>
        <div class="hs-legend">
          <span><i style="background:#0f172a"></i>恒生科技点位(左轴)</span>
          <span><i style="background:#ea580c"></i>综合温度 0&deg;–100&deg;(右轴)</span>
          <span><i style="background:#0284c7"></i>MA60</span>
          <span><i style="background:#7c3aed"></i>MA200(虚线)</span>
          <span><i style="background:#22c55e"></i>0&deg;–20&deg;极度低估带</span>
          <span><i style="background:#ef4444"></i>80&deg;–100&deg;泡沫区</span>
        </div>
        <div class="hs-readout" id="hs_main_rd">加载历史估值序列...</div>
        <div class="hs-cv-wrap"><canvas id="hs_main_cv"></canvas></div>

        <div style="border-top:1px dashed #e2e8f0;margin:12px 0 10px;"></div>
        <div class="hs-controls">
          <div class="hs-btn-grp">
            <button type="button" class="hs-btn sub ${activeSubMode === "ps_pb" ? "active" : ""}" data-hssub="ps_pb">PS &amp; PB 双轴</button>
            <button type="button" class="hs-btn sub ${activeSubMode === "pe_loss" ? "active" : ""}" data-hssub="pe_loss">PE(剔负/含负) &amp; 亏损权重</button>
            <button type="button" class="hs-btn sub ${activeSubMode === "erp_us10y" ? "active" : ""}" data-hssub="erp_us10y">离岸 ERP vs 10Y美债</button>
            <button type="button" class="hs-btn sub ${activeSubMode === "trend_dd" ? "active" : ""}" data-hssub="trend_dd">均线通道 &amp; 252D回撤</button>
          </div>
          <span class="hs-pill teal">主图 / 子图游标同步联动</span>
        </div>
        <div class="hs-legend" id="hs_sub_legend"></div>
        <div class="hs-readout" id="hs_sub_rd">加载子图指标...</div>
        <div class="hs-cv-wrap sub"><canvas id="hs_sub_cv"></canvas></div>
      </div>

      <!-- 4.5 历史关键节点锚点对照 -->
      <div class="hs-card">
        <div class="hs-card-h">
          <span>\uD83C\uDFAF 校准后 5 个历史关键节点温度对照（自 2020-07-27 发布日起全周期检验）</span>
          <span class="hs-pill">防漂移锚定：大顶 95&deg; / 大底 1.7&deg;</span>
        </div>
        <div class="hs-nodes-grid">${nodesHtml}</div>
      </div>

      <!-- 5. 前15 / 全50成分股拆解表 -->
      <div class="hs-card">
        <div class="hs-card-h">
          <span>\uD83D\uDCCB 最新交易日（${esc(m.data_date || "-")}）成分股估值与财报拆解（统一港币 HKD）</span>
          <span class="hs-pill" id="hs_const_count">共 ${esc((data.top_constituents || []).length)} 只成分股</span>
        </div>
        <div class="hs-toolbar">
          <div class="hs-btn-grp">
            <button type="button" class="hs-btn ${activeTableMode === "top15" ? "active" : ""}" data-hstbl="top15">前 15 大权重股</button>
            <button type="button" class="hs-btn ${activeTableMode === "all50" ? "active" : ""}" data-hstbl="all50">全部 ${(data.top_constituents || []).length} 只成分股</button>
            <button type="button" class="hs-btn ${activeTableMode === "loss" ? "active" : ""}" data-hstbl="loss">仅看亏损股 (${esc(mt.loss_stock_count || 0)}只)</button>
          </div>
          <input class="hs-search" id="hs_const_search" type="text" placeholder="筛选代码 / 名称 / 财报期..." value="${esc(tableSearchQ)}" />
        </div>
        <div class="hs-tbl-wrap">
          <table class="hs-tbl">
            <thead><tr>
              <th data-hsk="rk">排名</th>
              <th class="l" data-hsk="c">代码</th>
              <th class="l" data-hsk="n">名称</th>
              <th data-hsk="w">权重%</th>
              <th data-hsk="px">现价(HKD)</th>
              <th data-hsk="mc">总市值(亿)</th>
              <th data-hsk="rev">TTM营收(亿)</th>
              <th data-hsk="np">TTM归母(亿)</th>
              <th data-hsk="eq">净资产(亿)</th>
              <th data-hsk="pe">PE-TTM</th>
              <th data-hsk="ps">PS-TTM</th>
              <th data-hsk="pb">PB-LF</th>
              <th class="l" data-hsk="q">最新PIT财报(公告日)</th>
            </tr></thead>
            <tbody id="hs_const_tbody"></tbody>
          </table>
        </div>
      </div>

      <div class="hs-foot">
        <b>\uD83D\uDD0D 审计口径透明回执：</b>个股财报与市值统一港币 HKD 核算（上游已折算，零二次汇率误差）；成分股权重自 2021-05-25 起严格对齐 513180 ETF PCF 实物申赎清单（兼容 50 股扩容），2020-07-27~2021-05-24 采用首日名单 + 当日总市值 8% 上限 Iterative Capping 补齐。综合温度严格采用 50% 全历史分位 + 50% 绝对估值锚，并单列亏损股权重与含负 PE/ERP 供穿透核验。
      </div>
    `;

    updateSubLegend();
    renderConstituentRows(data);

    // 绑定控件事件
    const btnMa = document.getElementById("hs_toggle_ma");
    if (btnMa) {
      btnMa.addEventListener("click", () => {
        showMaOnMain = !showMaOnMain;
        btnMa.classList.toggle("active", showMaOnMain);
        drawMainChart(H);
      });
    }

    root.querySelectorAll(".hs-btn[data-hsdays]").forEach(btn => {
      btn.addEventListener("click", () => {
        activeDaysLimit = parseInt(btn.getAttribute("data-hsdays") || "0", 10) || 0;
        hoverIdx = null;
        root.querySelectorAll(".hs-btn[data-hsdays]").forEach(b => b.classList.toggle("active", b === btn));
        drawMainChart(H);
        drawSubChart(H);
      });
    });

    root.querySelectorAll(".hs-btn[data-hssub]").forEach(btn => {
      btn.addEventListener("click", () => {
        activeSubMode = btn.getAttribute("data-hssub") || "ps_pb";
        root.querySelectorAll(".hs-btn[data-hssub]").forEach(b => b.classList.toggle("active", b === btn));
        updateSubLegend();
        drawSubChart(H);
        const curIdx = (hoverIdx !== null && hoverIdx >= getRangeStart(H) && hoverIdx < (H.d || []).length)
          ? hoverIdx : ((H.d || []).length - 1);
        updateReadouts(H, curIdx);
      });
    });

    root.querySelectorAll(".hs-btn[data-hstbl]").forEach(btn => {
      btn.addEventListener("click", () => {
        activeTableMode = btn.getAttribute("data-hstbl") || "top15";
        root.querySelectorAll(".hs-btn[data-hstbl]").forEach(b => b.classList.toggle("active", b === btn));
        renderConstituentRows(data);
      });
    });

    const searchInp = document.getElementById("hs_const_search");
    if (searchInp) {
      searchInp.addEventListener("input", e => {
        tableSearchQ = e.target.value || "";
        renderConstituentRows(data);
      });
    }

    root.querySelectorAll("table.hs-tbl th[data-hsk]").forEach(th => {
      th.addEventListener("click", () => {
        const k = th.getAttribute("data-hsk");
        if (sortKey === k) {
          sortAsc = !sortAsc;
        } else {
          sortKey = k;
          sortAsc = (k === "rk" || k === "c" || k === "n");
        }
        renderConstituentRows(data);
      });
    });

    // 主图与子图交互联动（鼠标+手机触摸）
    const wireCanvasScrub = (cvEl, getGeom) => {
      if (!cvEl) return;
      const onScrub = clientX => {
        const g = getGeom();
        if (!g) return;
        const rect = cvEl.getBoundingClientRect();
        const relX = Math.max(0, Math.min(g.plotW, clientX - rect.left - g.padL));
        const len = g.N - g.i0;
        const idx = g.i0 + Math.round((relX / Math.max(1, g.plotW)) * Math.max(0, len - 1));
        hoverIdx = Math.max(g.i0, Math.min(g.N - 1, idx));
        drawMainChart(H);
        drawSubChart(H);
      };
      cvEl.addEventListener("mousemove", e => onScrub(e.clientX));
      cvEl.addEventListener("mouseleave", () => { hoverIdx = null; drawMainChart(H); drawSubChart(H); });
      cvEl.addEventListener("touchstart", e => { if (e.touches[0]) onScrub(e.touches[0].clientX); }, { passive: true });
      cvEl.addEventListener("touchmove", e => { if (e.touches[0]) onScrub(e.touches[0].clientX); }, { passive: true });
    };

    const mainCv = document.getElementById("hs_main_cv");
    const subCv = document.getElementById("hs_sub_cv");
    wireCanvasScrub(mainCv, () => mainGeom);
    wireCanvasScrub(subCv, () => subGeom);

    if (mainCv && window.ResizeObserver) {
      let lastW = 0;
      new ResizeObserver(entries => {
        const w = entries[0] ? Math.floor(entries[0].contentRect.width) : 0;
        if (w > 40 && Math.abs(w - lastW) > 2) {
          lastW = w;
          drawMainChart(H);
          drawSubChart(H);
        }
      }).observe(mainCv);
    }

    requestAnimationFrame(() => {
      drawMainChart(H);
      drawSubChart(H);
    });
  }

  window.renderHs2083Panel = function () {
    renderAll("sec_hstech");
  };
  window.renderHstechPanel = window.renderHs2083Panel;

  window.addEventListener("resize", () => {
    const pane = document.getElementById("sec_hstech");
    if (pane && pane.classList.contains("active") && window.HS2083_PANEL_DATA) {
      renderAll("sec_hstech");
    }
  });

  if (window.HS2083_PANEL_DATA) {
    renderAll("sec_hstech");
  }
})();
