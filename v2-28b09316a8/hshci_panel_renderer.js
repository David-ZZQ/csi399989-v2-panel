/* HSHCI Hang Seng Healthcare Standalone Mobile-First Renderer (hshci_panel_v1 · Single-Writer Decoupled UI) */
(function () {
  if (window.__HSHCI_PANEL_RENDERER_LOADED__) return;
  window.__HSHCI_PANEL_RENDERER_LOADED__ = true;

  const CSS_TEXT = `
  #sec_hshci { max-width:1340px; margin:0 auto; padding:14px 12px 36px; font-family:-apple-system,BlinkMacSystemFont,"Segoe UI","PingFang SC","Microsoft YaHei",sans-serif; color:#0f172a; }
  #sec_hshci .hc-cmd { background:linear-gradient(135deg,#06282e 0%,#0b4a52 52%,#0f766e 100%); color:#f8fafc; border-radius:14px; padding:16px 18px; box-shadow:0 10px 26px rgba(15,23,42,0.24); margin-bottom:14px; border:1px solid rgba(45,212,191,0.34); }
  #sec_hshci .hc-cmd-top { display:flex; justify-content:space-between; align-items:flex-start; flex-wrap:wrap; gap:10px; margin-bottom:10px; }
  #sec_hshci .hc-title { font-size:19px; font-weight:800; display:flex; align-items:center; flex-wrap:wrap; gap:8px; letter-spacing:0.2px; }
  #sec_hshci .hc-badge { font-size:11px; font-weight:700; padding:3px 9px; border-radius:999px; background:rgba(45,212,191,0.20); color:#99f6e4; border:1px solid rgba(94,234,212,0.40); }
  #sec_hshci .hc-badge.ok { background:rgba(34,197,94,0.22); color:#bbf7d0; border-color:rgba(74,222,128,0.48); }
  #sec_hshci .hc-badge.blue { background:rgba(56,189,248,0.22); color:#bae6fd; border-color:rgba(125,211,252,0.45); }
  #sec_hshci .hc-badge.warn { background:rgba(245,158,11,0.26); color:#fde68a; border-color:rgba(251,191,36,0.52); }
  #sec_hshci .hc-badge.danger { background:rgba(239,68,68,0.28); color:#fecaca; border-color:rgba(248,113,113,0.55); }
  #sec_hshci .hc-sub { font-size:12px; color:#cbd5e1; margin-top:4px; line-height:1.58; }
  #sec_hshci .hc-cmd-row { display:grid; grid-template-columns:1.15fr 1.85fr; gap:10px; margin-top:10px; }
  #sec_hshci .hc-cmd-box { background:rgba(15,23,42,0.50); border:1px solid rgba(148,163,184,0.24); border-radius:11px; padding:12px 14px; }
  #sec_hshci .hc-cmd-lbl { font-size:11px; color:#94a3b8; margin-bottom:4px; display:flex; justify-content:space-between; align-items:center; gap:6px; }
  #sec_hshci .hc-temp-line { display:flex; align-items:baseline; flex-wrap:wrap; gap:10px; }
  #sec_hshci .hc-temp-big { font-size:30px; font-weight:900; line-height:1.1; font-variant-numeric:tabular-nums; }
  #sec_hshci .hc-tier-txt { font-size:16px; font-weight:800; }
  #sec_hshci .hc-cmd-val { font-size:15.5px; font-weight:800; color:#ffffff; line-height:1.45; }
  #sec_hshci .hc-cmd-foot { font-size:12px; color:#cbd5e1; margin-top:5px; line-height:1.5; }
  #sec_hshci .hc-alert-bar { margin-top:10px; background:rgba(239,68,68,0.24); border:1px solid rgba(248,113,113,0.68); color:#fee2e2; border-radius:9px; padding:8px 12px; font-size:12px; line-height:1.5; }
  #sec_hshci .hc-stale-bar { background:linear-gradient(90deg,#991b1b 0%,#dc2626 100%); color:#ffffff; border:1px solid #fca5a5; border-radius:11px; padding:10px 14px; margin-bottom:12px; font-size:12.5px; font-weight:700; line-height:1.5; box-shadow:0 4px 14px rgba(220,38,38,0.25); }

  #sec_hshci .hc-kpi-grid { display:grid; grid-template-columns:repeat(4,minmax(0,1fr)); gap:10px; margin-bottom:12px; }
  #sec_hshci .hc-mon-grid { display:grid; grid-template-columns:repeat(4,minmax(0,1fr)); gap:10px; margin-bottom:14px; }
  #sec_hshci .hc-kpi { background:#ffffff; border:1px solid #e2e8f0; border-radius:12px; padding:11px 12px; box-shadow:0 2px 8px rgba(15,23,42,0.04); display:flex; flex-direction:column; justify-content:space-between; }
  #sec_hshci .hc-kpi.tint-rd { background:linear-gradient(180deg,#f0fdfa 0%,#ffffff 100%); border-color:#99f6e4; }
  #sec_hshci .hc-kpi.tint-warn { background:linear-gradient(180deg,#fff7ed 0%,#ffffff 100%); border-color:#fed7aa; }
  #sec_hshci .hc-kpi.tint-warn.high { background:linear-gradient(180deg,#fef2f2 0%,#ffffff 100%); border-color:#fecaca; }
  #sec_hshci .hc-kpi.tint-etf { background:linear-gradient(180deg,#eff6ff 0%,#ffffff 100%); border-color:#bfdbfe; }
  #sec_hshci .hc-kpi-top { display:flex; justify-content:space-between; align-items:flex-start; gap:6px; margin-bottom:4px; }
  #sec_hshci .hc-kpi-name { font-size:11.5px; font-weight:700; color:#475569; min-width:0; line-height:1.3; }
  #sec_hshci .hc-kpi-wt { font-size:10.5px; font-weight:700; padding:1px 6px; border-radius:999px; background:#f1f5f9; color:#334155; white-space:nowrap; flex-shrink:0; line-height:1.35; }
  #sec_hshci .hc-kpi-val { font-size:20px; font-weight:800; color:#0f172a; font-variant-numeric:tabular-nums; line-height:1.25; }
  #sec_hshci .hc-kpi-sub { font-size:11px; color:#475569; margin-top:4px; line-height:1.45; }
  #sec_hshci .hc-bar-bg { width:100%; height:6px; border-radius:999px; background:#e2e8f0; overflow:hidden; margin-top:6px; }
  #sec_hshci .hc-bar-fg { height:100%; border-radius:999px; }

  #sec_hshci .hc-tc-strip { background:#ffffff; border:1px solid #cbd5e1; border-left:4.5px solid #0f766e; border-radius:12px; padding:12px 15px; margin-bottom:14px; box-shadow:0 2px 10px rgba(15,23,42,0.04); }
  #sec_hshci .hc-tc-top { display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:8px; margin-bottom:9px; }
  #sec_hshci .hc-tc-badges { display:flex; flex-wrap:wrap; align-items:center; gap:7px; }
  #sec_hshci .hc-tag { display:inline-flex; align-items:center; gap:4px; padding:3px 10px; border-radius:999px; font-size:12px; font-weight:700; }
  #sec_hshci .hc-st-0 { background:#f1f5f9; color:#475569; border:1px solid #cbd5e1; }
  #sec_hshci .hc-st-1 { background:#dcfce7; color:#166534; border:1px solid #86efac; }
  #sec_hshci .hc-st-2 { background:#dbeafe; color:#1e40af; border:1px solid #93c5fd; }
  #sec_hshci .hc-st-3 { background:#fef3c7; color:#92400e; border:1px solid #fcd34d; }
  #sec_hshci .hc-st-4 { background:#fee2e2; color:#991b1b; border:1px solid #fca5a5; }
  #sec_hshci .hc-tc-rhythm { font-size:12px; color:#1e293b; font-weight:600; background:#f8fafc; padding:4px 10px; border-radius:7px; border:1px solid #e2e8f0; line-height:1.45; }
  #sec_hshci .hc-tc-metrics { display:grid; grid-template-columns:repeat(4,minmax(0,1fr)); gap:9px; }
  #sec_hshci .hc-m { background:#f8fafc; border:1px solid #e2e8f0; border-radius:9px; padding:8px 11px; }
  #sec_hshci .hc-m .k { font-size:11px; color:#64748b; }
  #sec_hshci .hc-m .v { font-size:15px; font-weight:800; color:#0f172a; margin-top:2px; font-variant-numeric:tabular-nums; }
  #sec_hshci .hc-m .s { font-size:11px; color:#475569; margin-top:2px; }

  #sec_hshci .hc-card { background:#ffffff; border-radius:12px; border:1px solid #e2e8f0; box-shadow:0 2px 10px rgba(15,23,42,0.05); padding:13px 15px; margin-bottom:14px; }
  #sec_hshci .hc-card-h { font-size:14.5px; font-weight:800; color:#0f172a; margin-bottom:9px; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; }
  #sec_hshci .hc-pill { font-size:11px; font-weight:700; padding:2px 8px; border-radius:999px; background:#e0f2fe; color:#0369a1; }
  #sec_hshci .hc-pill.green { background:#dcfce7; color:#15803d; }
  #sec_hshci .hc-pill.amber { background:#fef3c7; color:#b45309; }
  #sec_hshci .hc-pill.red { background:#fee2e2; color:#b91c1c; }
  #sec_hshci .hc-pill.teal { background:#ccfbf1; color:#0f766e; }

  #sec_hshci .hc-controls { display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:8px; margin-bottom:8px; }
  #sec_hshci .hc-btn-grp { display:flex; flex-wrap:wrap; align-items:center; gap:5px; }
  #sec_hshci .hc-btn { border:1px solid #cbd5e1; background:#ffffff; color:#334155; padding:4px 10px; border-radius:999px; font-size:11.5px; font-weight:600; cursor:pointer; transition:all 0.12s ease; }
  #sec_hshci .hc-btn.active { background:#0f766e; color:#ffffff; border-color:#0f766e; }
  #sec_hshci .hc-btn.rng.active { background:#0f172a; color:#ffffff; border-color:#0f172a; }
  #sec_hshci .hc-btn.sub.active { background:#1d4ed8; color:#ffffff; border-color:#1d4ed8; }
  #sec_hshci .hc-seg { display:inline-flex; align-items:center; gap:2px; background:#f1f5f9; border:1px solid #cbd5e1; border-radius:999px; padding:2px; }
  #sec_hshci .hc-btn.temp { border:none; background:transparent; color:#475569; padding:3px 9px; font-size:11px; }
  #sec_hshci .hc-btn.temp.active { background:#ea580c; color:#ffffff; box-shadow:0 1px 3px rgba(234,88,12,0.30); }
  #sec_hshci .hc-readout { font-size:11.5px; color:#334155; background:#f8fafc; border:1px solid #e2e8f0; border-radius:8px; padding:7px 10px; margin-bottom:7px; font-variant-numeric:tabular-nums; line-height:1.55; }
  #sec_hshci .hc-legend { display:flex; flex-wrap:wrap; gap:10px; font-size:11.5px; color:#475569; margin-bottom:6px; }
  #sec_hshci .hc-legend i { display:inline-block; width:9px; height:9px; border-radius:50%; margin-right:3px; vertical-align:middle; }
  #sec_hshci .hc-cv-wrap { position:relative; width:100%; height:262px; }
  #sec_hshci .hc-cv-wrap.sub { height:216px; }
  #sec_hshci canvas { width:100%; height:100%; display:block; touch-action:pan-y; }

  #sec_hshci .hc-nodes-grid { display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); gap:8px; }
  #sec_hshci .hc-node { background:#f8fafc; border:1px solid #e2e8f0; border-radius:9px; padding:9px 11px; font-size:11.5px; }
  #sec_hshci .hc-node.now { background:#f0fdfa; border-color:#5eead4; }
  #sec_hshci .hc-node-lbl { font-weight:800; color:#0f172a; margin-bottom:2px; }
  #sec_hshci .hc-node-dt { font-size:10.5px; color:#64748b; }
  #sec_hshci .hc-node-temp { font-size:16px; font-weight:900; margin:3px 0; font-variant-numeric:tabular-nums; }
  #sec_hshci .hc-node-meta { font-size:10.8px; color:#475569; line-height:1.48; }

  #sec_hshci .hc-toolbar { display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:9px; }
  #sec_hshci .hc-search { border:1px solid #cbd5e1; border-radius:8px; padding:5px 10px; font-size:12px; min-width:185px; outline:none; }
  #sec_hshci .hc-search:focus { border-color:#0f766e; }
  #sec_hshci .hc-tbl-wrap { overflow-x:auto; -webkit-overflow-scrolling:touch; }
  #sec_hshci table.hc-tbl { width:100%; border-collapse:collapse; font-size:12px; white-space:nowrap; font-variant-numeric:tabular-nums; }
  #sec_hshci table.hc-tbl th { background:#f8fafc; color:#334155; font-weight:700; text-align:right; padding:7px 8px; border-bottom:2px solid #cbd5e1; cursor:pointer; user-select:none; }
  #sec_hshci table.hc-tbl th.l, #sec_hshci table.hc-tbl td.l { text-align:left; }
  #sec_hshci table.hc-tbl td { text-align:right; padding:6px 8px; border-bottom:1px solid #f1f5f9; }
  #sec_hshci table.hc-tbl tr:hover { background:#f0fdfa; }
  #sec_hshci table.hc-tbl tr.hc-loss-row { background:#fef2f2; }
  #sec_hshci table.hc-tbl tr.hc-loss-row:hover { background:#fee2e2; }
  #sec_hshci .hc-up { color:#dc2626; font-weight:700; }
  #sec_hshci .hc-dn { color:#16a34a; font-weight:700; }
  #sec_hshci .hc-loss-tag { display:inline-block; margin-left:4px; padding:0 5px; border-radius:4px; font-size:10px; font-weight:700; background:#fee2e2; color:#b91c1c; border:1px solid #fca5a5; }
  #sec_hshci .hc-rd-tag { display:inline-block; margin-left:4px; padding:0 5px; border-radius:4px; font-size:10px; font-weight:700; background:#ccfbf1; color:#0f766e; border:1px solid #5eead4; }
  #sec_hshci .hc-foot { font-size:12px; color:#475569; line-height:1.65; background:#f8fafc; border:1px solid #e2e8f0; border-radius:11px; padding:11px 14px; }

  @media (max-width: 960px) {
    #sec_hshci .hc-kpi-grid, #sec_hshci .hc-mon-grid { grid-template-columns:repeat(2,minmax(0,1fr)); }
    #sec_hshci .hc-nodes-grid { grid-template-columns:repeat(2,minmax(0,1fr)); }
  }
  @media (max-width: 780px) {
    #sec_hshci .hc-cmd-row { grid-template-columns:1fr; }
    #sec_hshci .hc-tc-metrics { grid-template-columns:repeat(2,minmax(0,1fr)); }
  }
  @media (max-width: 560px) {
    #sec_hshci { padding:10px 8px 28px; }
    #sec_hshci .hc-title { font-size:16px; }
    #sec_hshci .hc-temp-big { font-size:26px; }
    #sec_hshci .hc-kpi { padding:9px 10px; }
    #sec_hshci .hc-kpi-name { font-size:10.8px; }
    #sec_hshci .hc-kpi-wt { font-size:9.8px; padding:1px 5px; }
    #sec_hshci .hc-kpi-val { font-size:18px; }
    #sec_hshci .hc-cv-wrap { height:232px; }
    #sec_hshci .hc-cv-wrap.sub { height:196px; }
    #sec_hshci .hc-search { width:100%; min-width:0; }
  }
  `;

  function ensureCss() {
    if (document.getElementById("hshci_panel_css")) return;
    const st = document.createElement("style");
    st.id = "hshci_panel_css";
    st.textContent = CSS_TEXT;
    document.head.appendChild(st);
  }

  const ST_INFO = {
    0: { txt: "\u26AA 均线预热期", short: "\u26AA预热", cls: "hc-st-0", border: "#94a3b8" },
    1: { txt: "\uD83D\uDFE2 右侧多头趋势", short: "\uD83D\uDFE2右侧多头", cls: "hc-st-1", border: "#15803d" },
    2: { txt: "\uD83D\uDD35 底部右侧修复", short: "\uD83D\uDD35右侧修复", cls: "hc-st-2", border: "#1d4ed8" },
    3: { txt: "\uD83D\uDFE1 高位震荡转弱", short: "\uD83D\uDFE1震荡转弱", cls: "hc-st-3", border: "#d97706" },
    4: { txt: "\uD83D\uDD34 左侧空头寻底", short: "\uD83D\uDD34左侧寻底", cls: "hc-st-4", border: "#dc2626" },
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
  let activeTempMode = "full"; // full=全历史标尺, exp=实盘无未来函数(扩展窗口)
  let showMaOnMain = true;
  let activeSubMode = "ps_pb"; // ps_pb | pe_rd | erp_us10y | etf_flow
  let activeTableMode = "top15"; // top15 | all | loss | rd
  let tableSearchQ = "";
  let sortKey = "rk";
  let sortAsc = true;
  let hoverIdx = null;
  let mainGeom = null;
  let subGeom = null;

  function getTempSeries(H) {
    if (activeTempMode === "exp" && H && Array.isArray(H.temp_expanding) && H.temp_expanding.length) {
      return H.temp_expanding;
    }
    return (H && H.temp) || [];
  }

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
    const tArr = getTempSeries(H);
    const tVal = tArr[idx];
    const tCol = tempColor(tVal);
    const tLbl = activeTempMode === "exp" ? "无未来扩窗温度" : "综合温度(全史)";
    const srcTxt = H.wsrc[idx] === "p" ? "513060 PCF" : "PCF沿用重算";
    const rdCoreArr = (H.rd_rate_core && H.rd_rate_core.length) ? H.rd_rate_core : H.rd_rate;

    const mainRd = document.getElementById("hc_main_rd");
    if (mainRd) {
      mainRd.innerHTML =
        `\uD83D\uDCC5 <b>${esc(D[idx])}</b> <span style="color:#64748b">(${srcTxt})</span> ` +
        `\uFF5C 点位: <b>${fmt(H.px[idx], 2)}</b> (<span style="color:${chgCls};font-weight:700">${fmtSign(chgVal, 2)}%</span>) ` +
        `\uFF5C ${tLbl}: <b style="color:${tCol}">${fmt(tVal, 1)}&deg;</b> ` +
        `\uFF5C <span class="hc-tag ${stInfo.cls}" style="padding:1px 7px;font-size:11px;">${stInfo.short}</span> ` +
        `\uFF5C MA60: ${fmt(H.ma60[idx], 1)} / MA200: ${fmt(H.ma200[idx], 1)}`;
    }

    const subRd = document.getElementById("hc_sub_rd");
    if (subRd) {
      if (activeSubMode === "ps_pb") {
        subRd.innerHTML =
          `\uD83D\uDCC5 <b>${esc(D[idx])}</b> \uFF5C PS-TTM(截尾): <b style="color:#0f766e">${fmt(H.ps[idx], 2)}x</b> ` +
          `\uFF5C PB-LF(全样本): <b style="color:#7c3aed">${fmt(H.pb[idx], 2)}x</b> ` +
          `\uFF5C ${tLbl}: <b style="color:${tCol}">${fmt(tVal, 1)}&deg;</b>`;
      } else if (activeSubMode === "pe_rd") {
        subRd.innerHTML =
          `\uD83D\uDCC5 <b>${esc(D[idx])}</b> \uFF5C PE-ex-RD: <b style="color:#0f766e">${fmt(H.pe_ex_rd[idx], 1)}x</b> (EP ${fmt(H.ep_ex_rd[idx], 2)}%) ` +
          `\uFF5C 剔负PE: <b style="color:#1d4ed8">${fmt(H.pe_pos[idx], 1)}x</b> ` +
          `\uFF5C 核心研发率: <b style="color:#0284c7">${fmt(rdCoreArr[idx], 1)}%</b>(全口径 ${fmt(H.rd_rate[idx], 1)}%) ` +
          `\uFF5C 亏损权重: <b style="color:#dc2626">${fmt(H.loss_w[idx], 1)}%</b>`;
      } else if (activeSubMode === "erp_us10y") {
        subRd.innerHTML =
          `\uD83D\uDCC5 <b>${esc(D[idx])}</b> \uFF5C 离岸ERP(研发还原): <b style="color:#059669">${fmtSign(H.erp[idx], 2)}%</b> ` +
          `\uFF5C EP_ex_RD: <b>${fmt(H.ep_ex_rd[idx], 2)}%</b> ` +
          `\uFF5C 10Y美债收益率: <b style="color:#dc2626">${fmt(H.us10y[idx], 2)}%</b>`;
      } else {
        subRd.innerHTML =
          `\uD83D\uDCC5 <b>${esc(D[idx])}</b> \uFF5C 513060场内份额: <b style="color:#1d4ed8">${fmt(H.etf_sh[idx], 2)}亿份</b> ` +
          `\uFF5C 场内溢折价率: <b style="color:${(H.etf_prem[idx] || 0) >= 0 ? "#dc2626" : "#16a34a"}">${fmtSign(H.etf_prem[idx], 2)}%</b>`;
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
    const cv = document.getElementById("hc_main_cv");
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

    // 温度曲线轻面积填充（支持全历史标尺 / 实盘无未来函数双视角）
    const tempSeries = getTempSeries(H);
    ctx.save();
    ctx.beginPath();
    let fx = null, lx = null;
    for (let i = i0; i < N; i++) {
      const v = tempSeries[i];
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
    strokeLine(ctx, tempSeries, i0, N, xOf, yTemp, "#ea580c", 1.8, null);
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
      if (tempSeries[hoverIdx] != null) {
        ctx.fillStyle = "#ea580c"; ctx.beginPath(); ctx.arc(hx, yTemp(tempSeries[hoverIdx]), 3.8, 0, Math.PI * 2); ctx.fill();
      }
      ctx.restore();
    }

    mainGeom = { i0, N, padL, plotW };
    updateReadouts(H, curIdx);
  }

  function updateSubLegend() {
    const leg = document.getElementById("hc_sub_legend");
    if (!leg) return;
    if (activeSubMode === "ps_pb") {
      leg.innerHTML =
        `<span><i style="background:#0f766e"></i>PS-TTM 全样本(左轴)</span>` +
        `<span><i style="background:#7c3aed"></i>PB-LF 全样本(右轴)</span>`;
    } else if (activeSubMode === "pe_rd") {
      leg.innerHTML =
        `<span><i style="background:#0f766e"></i>PE-ex-RD 研发还原(左轴,封顶100x)</span>` +
        `<span><i style="background:#1d4ed8"></i>剔负PE(左轴虚线,封顶100x)</span>` +
        `<span><i style="background:#0284c7"></i>核心研发费用率%(剔分销,右轴)</span>` +
        `<span><i style="background:#dc2626"></i>亏损股权重%(右轴面积)</span>`;
    } else if (activeSubMode === "erp_us10y") {
      leg.innerHTML =
        `<span><i style="background:#059669"></i>离岸ERP = EP_ex_RD - US10Y(左轴)</span>` +
        `<span><i style="background:#0f766e"></i>EP_ex_RD 研发还原盈利率%(左轴虚线)</span>` +
        `<span><i style="background:#dc2626"></i>10Y美债收益率%(右轴)</span>`;
    } else {
      leg.innerHTML =
        `<span><i style="background:#1d4ed8"></i>513060 场内份额/亿份(左轴)</span>` +
        `<span><i style="background:#dc2626"></i>513060 场内溢折价率%(右轴,0%虚线参考)</span>`;
    }
  }

  function drawSubChart(H) {
    const cv = document.getElementById("hc_sub_cv");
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

    const padL = 48, padR = 44, padT = 12, padB = 22;
    const plotW = W - padL - padR;
    const plotH = Hh - padT - padB;
    const xOf = idx => padL + ((idx - i0) / Math.max(1, len - 1)) * plotW;

    const minMax = (arr, capMax) => {
      let mn = Infinity, mx = -Infinity;
      for (let i = i0; i < N; i++) {
        let v = (arr || [])[i];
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
      lMin = Math.max(0, lMin * 0.92);
      lMax = lMax * 1.06;
      rMin = Math.max(0, rMin * 0.92);
      rMax = rMax * 1.06;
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
      strokeLine(ctx, H.pb, i0, N, xOf, yR, "#7c3aed", 1.7, null);
      strokeLine(ctx, H.ps, i0, N, xOf, yL, "#0f766e", 2.0, null);
    } else if (activeSubMode === "pe_rd") {
      const peRdClip = (H.pe_ex_rd || []).map(v => (v == null || !isFinite(v) || v <= 0) ? null : Math.min(100, v));
      const pePosClip = (H.pe_pos || []).map(v => (v == null || !isFinite(v) || v <= 0) ? null : Math.min(100, v));
      let [p1Min, p1Max] = minMax(peRdClip);
      let [p2Min, p2Max] = minMax(pePosClip);
      const lMin = Math.max(0, Math.min(p1Min, p2Min, 8) * 0.9);
      const lMax = Math.min(105, Math.max(p1Max, p2Max, 35) * 1.06);
      const rdPlotArr = (H.rd_rate_core && H.rd_rate_core.length) ? H.rd_rate_core : H.rd_rate;
      let [, lwMax] = minMax(H.loss_w);
      let [, rdMax] = minMax(rdPlotArr);
      const rMin = 0, rMax = Math.max(25, Math.ceil(Math.max(lwMax, rdMax) / 10) * 10 + 5);
      const yL = v => padT + (1 - (v - lMin) / (lMax - lMin)) * plotH;
      const yR = v => padT + (1 - (v - rMin) / (rMax - rMin)) * plotH;

      ctx.strokeStyle = "#e2e8f0"; ctx.lineWidth = 1; ctx.font = "10px sans-serif";
      for (let g = 0; g <= 4; g++) {
        const y = padT + plotH * (g / 4);
        ctx.beginPath(); ctx.moveTo(padL, y); ctx.lineTo(W - padR, y); ctx.stroke();
        const lv = lMax - (lMax - lMin) * (g / 4);
        const rv = rMax - (rMax - rMin) * (g / 4);
        ctx.fillStyle = "#0f766e"; ctx.textAlign = "right"; ctx.fillText(lv.toFixed(0) + "x", padL - 4, y + 3.5);
        ctx.fillStyle = "#dc2626"; ctx.textAlign = "left"; ctx.fillText(rv.toFixed(0) + "%", W - padR + 4, y + 3.5);
      }
      // 亏损权重面积
      ctx.save();
      ctx.beginPath();
      let fx = null, lx = null;
      for (let i = i0; i < N; i++) {
        const v = (H.loss_w || [])[i];
        if (v == null || !isFinite(v)) continue;
        const x = xOf(i), y = yR(v);
        if (fx === null) { fx = x; ctx.moveTo(x, padT + plotH); ctx.lineTo(x, y); }
        else { ctx.lineTo(x, y); }
        lx = x;
      }
      if (fx !== null && lx !== null) {
        ctx.lineTo(lx, padT + plotH); ctx.closePath();
        ctx.fillStyle = "rgba(220,38,38,0.11)"; ctx.fill();
      }
      ctx.restore();
      strokeLine(ctx, H.loss_w, i0, N, xOf, yR, "#dc2626", 1.25, null);
      strokeLine(ctx, rdPlotArr, i0, N, xOf, yR, "#0284c7", 1.5, null);
      strokeLine(ctx, pePosClip, i0, N, xOf, yL, "#1d4ed8", 1.35, [4, 3]);
      strokeLine(ctx, peRdClip, i0, N, xOf, yL, "#0f766e", 2.0, null);
    } else if (activeSubMode === "erp_us10y") {
      let [e1Min, e1Max] = minMax(H.erp);
      let [e2Min, e2Max] = minMax(H.ep_ex_rd);
      const lMin = Math.min(e1Min, e2Min, -1.0) - 0.5;
      const lMax = Math.max(e1Max, e2Max, 5.0) + 0.5;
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
      strokeLine(ctx, H.ep_ex_rd, i0, N, xOf, yL, "#0f766e", 1.35, [4, 3]);
      strokeLine(ctx, H.us10y, i0, N, xOf, yR, "#dc2626", 1.6, null);
      strokeLine(ctx, H.erp, i0, N, xOf, yL, "#059669", 2.0, null);
    } else {
      // etf_flow：513060 场内份额(左轴) + 溢折价率%(右轴)
      let [sMin, sMax] = minMax(H.etf_sh);
      let [pMin, pMax] = minMax(H.etf_prem);
      sMin = Math.max(0, sMin * 0.92);
      sMax = sMax * 1.06;
      const pAbs = Math.max(2.0, Math.abs(pMin), Math.abs(pMax)) * 1.15;
      pMin = -pAbs; pMax = pAbs;
      const yL = v => padT + (1 - (v - sMin) / (sMax - sMin)) * plotH;
      const yR = v => padT + (1 - (v - pMin) / (pMax - pMin)) * plotH;

      ctx.strokeStyle = "#e2e8f0"; ctx.lineWidth = 1; ctx.font = "10px sans-serif";
      for (let g = 0; g <= 4; g++) {
        const y = padT + plotH * (g / 4);
        ctx.beginPath(); ctx.moveTo(padL, y); ctx.lineTo(W - padR, y); ctx.stroke();
        const lv = sMax - (sMax - sMin) * (g / 4);
        const rv = pMax - (pMax - pMin) * (g / 4);
        ctx.fillStyle = "#1d4ed8"; ctx.textAlign = "right"; ctx.fillText(lv.toFixed(0) + "亿", padL - 4, y + 3.5);
        ctx.fillStyle = "#dc2626"; ctx.textAlign = "left"; ctx.fillText((rv > 0 ? "+" : "") + rv.toFixed(1) + "%", W - padR + 4, y + 3.5);
      }
      const y0 = yR(0);
      ctx.save(); ctx.strokeStyle = "rgba(15,23,42,0.35)"; ctx.setLineDash([4, 3]);
      ctx.beginPath(); ctx.moveTo(padL, y0); ctx.lineTo(W - padR, y0); ctx.stroke(); ctx.restore();

      // 份额轻面积
      ctx.save();
      ctx.beginPath();
      let fx = null, lx = null;
      for (let i = i0; i < N; i++) {
        const v = (H.etf_sh || [])[i];
        if (v == null || !isFinite(v)) continue;
        const x = xOf(i), y = yL(v);
        if (fx === null) { fx = x; ctx.moveTo(x, padT + plotH); ctx.lineTo(x, y); }
        else { ctx.lineTo(x, y); }
        lx = x;
      }
      if (fx !== null && lx !== null) {
        ctx.lineTo(lx, padT + plotH); ctx.closePath();
        ctx.fillStyle = "rgba(29,78,216,0.10)"; ctx.fill();
      }
      ctx.restore();
      strokeLine(ctx, H.etf_sh, i0, N, xOf, yL, "#1d4ed8", 2.0, null);
      strokeLine(ctx, H.etf_prem, i0, N, xOf, yR, "#dc2626", 1.35, null);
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
    const tbody = document.getElementById("hc_const_tbody");
    const cntEl = document.getElementById("hc_const_count");
    if (!tbody) return;
    let rows = (data.constituents || data.top_constituents || []).slice();
    if (activeTableMode === "loss") {
      rows = rows.filter(r => r.loss === 1);
    } else if (activeTableMode === "rd") {
      rows = rows.filter(r => r.rd_d === 1 && Number(r.rd_r || 0) >= 10);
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
      tbody.innerHTML = '<tr><td colspan="14" style="text-align:center;color:#94a3b8;padding:16px;">无匹配成分股</td></tr>';
      return;
    }

    tbody.innerHTML = rows.map(r => {
      const isLoss = r.loss === 1;
      const lossBadge = isLoss ? '<span class="hc-loss-tag">亏损</span>' : "";
      const rdBadge = (r.rd_d === 1 && Number(r.rd_r || 0) >= 15) ? '<span class="hc-rd-tag">高研发</span>' : "";
      const npCls = (r.np != null && r.np < 0) ? "hc-dn" : "";
      const peRdTxt = r.pe_rd == null ? "-" : (r.pe_rd < 0 ? `<span style="color:#b91c1c">${fmt(r.pe_rd, 1)}x</span>` : `${fmt(r.pe_rd, 1)}x`);
      const rdTxt = r.rd_d === 1 ? fmt(r.rd, 1) : '<span style="color:#94a3b8">未披露</span>';
      const rdRateTxt = (r.rd_d === 1 && r.rd_r != null) ? `${fmt(r.rd_r, 1)}%` : "-";
      return `
        <tr class="${isLoss ? "hc-loss-row" : ""}">
          <td><b>#${esc(r.rk)}</b></td>
          <td class="l"><code>${esc(r.c)}</code></td>
          <td class="l"><b>${esc(r.n)}</b>${lossBadge}${rdBadge}</td>
          <td><b>${fmt(r.w, 2)}%</b></td>
          <td>${fmt(r.px, 2)}</td>
          <td>${fmt(r.mc, 1)}</td>
          <td>${fmt(r.rev, 1)}</td>
          <td class="${npCls}">${fmt(r.np, 1)}</td>
          <td>${rdTxt}</td>
          <td>${rdRateTxt}</td>
          <td>${peRdTxt}</td>
          <td>${r.ps == null ? "-" : fmt(r.ps, 2) + "x"}</td>
          <td>${r.pb == null ? "-" : fmt(r.pb, 2) + "x"}</td>
          <td class="l" style="color:#64748b">${esc(r.q || "-")} <span style="font-size:10.5px">(${esc(r.ad || "-")})</span></td>
        </tr>
      `;
    }).join("");
  }

  function renderAll(rootId) {
    ensureCss();
    const data = window.HSHCI_PANEL_DATA;
    const root = document.getElementById(rootId || "sec_hshci");
    if (!root || !data) return;

    const m = data.meta || {};
    const cmd = data.command || {};
    const mt = data.metrics || {};
    const tc = data.trend_compass || {};
    const H = data.history_series || {};
    const allConst = data.constituents || data.top_constituents || [];

    const navSub = document.getElementById("hshci_nav_sub");
    if (navSub) {
      const shortTier = String(cmd.tier_label || "").replace(/^\d档·/, "");
      navSub.textContent = `${fmt(cmd.temp_composite, 1)}\u00B0 ${shortTier} \uFF5C ${esc(m.data_date || "")}`;
    }

    const stInfo = ST_INFO[tc.state] || ST_INFO[0];
    const chgCls = (cmd.pct_chg != null && cmd.pct_chg >= 0) ? "#fca5a5" : "#86efac";
    const tColBright = tempBrightColor(cmd.temp_composite);
    const cbPass = m.circuit_status === "PASS";
    const cbAlertHtml = (m.circuit_alerts && m.circuit_alerts.length)
      ? `<div class="hc-alert-bar">\uD83D\uDEA8 <b>数据熔断告警：</b>${m.circuit_alerts.map(esc).join(" \uFF5C ")}</div>`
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
        staleBannerHtml = `<div class="hc-stale-bar" id="hc_stale_warn">\uD83D\uDEA8 数据未更新警示：最新交易日为 ${esc(m.data_date)}，距今已超过 ${diffDays} 个自然日（&gt;5天），请检查云端同步任务状态或确认是否处于港股连续长假！</div>`;
      }
    }
    const pcfFfillBadge = m.weight_source === "pcf_ffill"
      ? `<span class="hc-badge warn">PCF沿用 ${esc(m.pcf_snap_date || "")}</span>`
      : "";

    const lossW = Number(mt.loss_weight_pct || 0);
    const lossCardCls = lossW >= 15 ? "tint-warn high" : "tint-warn";
    const navSrcTag = mt.etf_nav_source === "fund_nav" ? "官方净值" : (mt.etf_nav_source === "iopv_est" ? "IOPV估算" : "-");
    const premVal = Number(mt.etf_premium_pct || 0);
    const premCol = premVal >= 1.5 ? "#dc2626" : (premVal <= -1.0 ? "#16a34a" : "#0f172a");
    const hiRdCnt = allConst.filter(r => r.rd_d === 1 && Number(r.rd_r || 0) >= 10).length;

    const kpiCardsHtml = `
      <div class="hc-kpi">
        <div>
          <div class="hc-kpi-top"><span class="hc-kpi-name">PS-TTM (全样本)</span><span class="hc-kpi-wt">权重 35%</span></div>
          <div class="hc-kpi-val">${fmt(mt.ps_ttm, 2)}x</div>
          <div class="hc-kpi-sub">维度温度 <b style="color:${tempColor(mt.temp_ps)}">${fmt(mt.temp_ps, 1)}&deg;</b><br>全样本营收覆盖 <b>${fmt(m.valid_w_ps_pct, 1)}%</b></div>
        </div>
        <div class="hc-bar-bg"><div class="hc-bar-fg" style="width:${Math.max(4, Math.min(100, Number(mt.temp_ps || 0)))}%;background:${tempColor(mt.temp_ps)}"></div></div>
      </div>
      <div class="hc-kpi">
        <div>
          <div class="hc-kpi-top"><span class="hc-kpi-name">PB-LF (全样本)</span><span class="hc-kpi-wt">权重 25%</span></div>
          <div class="hc-kpi-val">${fmt(mt.pb_lf, 2)}x</div>
          <div class="hc-kpi-sub">维度温度 <b style="color:${tempColor(mt.temp_pb)}">${fmt(mt.temp_pb, 1)}&deg;</b><br>全样本净资产覆盖 <b>${fmt(m.valid_w_pb_pct, 1)}%</b></div>
        </div>
        <div class="hc-bar-bg"><div class="hc-bar-fg" style="width:${Math.max(4, Math.min(100, Number(mt.temp_pb || 0)))}%;background:${tempColor(mt.temp_pb)}"></div></div>
      </div>
      <div class="hc-kpi">
        <div>
          <div class="hc-kpi-top"><span class="hc-kpi-name">PE-ex-RD (研发还原)</span><span class="hc-kpi-wt">权重 25%</span></div>
          <div class="hc-kpi-val">${fmt(mt.pe_ex_rd, 2)}x</div>
          <div class="hc-kpi-sub">研发还原盈利率 EP <b>${fmt(mt.ep_ex_rd_pct, 2)}%</b><br>维度温度 <b style="color:${tempColor(mt.temp_pe_ex_rd)}">${fmt(mt.temp_pe_ex_rd, 1)}&deg;</b>（100%-Pct）</div>
        </div>
        <div class="hc-bar-bg"><div class="hc-bar-fg" style="width:${Math.max(4, Math.min(100, Number(mt.temp_pe_ex_rd || 0)))}%;background:${tempColor(mt.temp_pe_ex_rd)}"></div></div>
      </div>
      <div class="hc-kpi">
        <div>
          <div class="hc-kpi-top"><span class="hc-kpi-name">离岸 ERP (研发还原)</span><span class="hc-kpi-wt">权重 15%</span></div>
          <div class="hc-kpi-val">${fmtSign(mt.erp_ex_rd_pct, 2)}%</div>
          <div class="hc-kpi-sub">维度温度 <b style="color:${tempColor(mt.temp_erp)}">${fmt(mt.temp_erp, 1)}&deg;</b>（反向分位）<br>EP_ex_RD - 10Y美债 <b>${fmt(mt.us10y_pct, 2)}%</b></div>
        </div>
        <div class="hc-bar-bg"><div class="hc-bar-fg" style="width:${Math.max(4, Math.min(100, Number(mt.temp_erp || 0)))}%;background:${tempColor(mt.temp_erp)}"></div></div>
      </div>
    `;

    const monitorCardsHtml = `
      <div class="hc-kpi">
        <div>
          <div class="hc-kpi-top"><span class="hc-kpi-name">剔负 PE (盈利盘对照)</span><span class="hc-kpi-wt">独立监控</span></div>
          <div class="hc-kpi-val">${fmt(mt.pe_ttm_pos, 2)}x</div>
          <div class="hc-kpi-sub">全史分位 <b>${fmt(mt.pe_pos_pct_full, 1)}%</b><br>全样本含负PE <b>${fmt(mt.pe_ttm_all, 2)}x</b></div>
        </div>
      </div>
      <div class="hc-kpi tint-rd">
        <div>
          <div class="hc-kpi-top"><span class="hc-kpi-name">\uD83E\uDDEC 核心研发费用率</span><span class="hc-kpi-wt" style="background:#ccfbf1;color:#0f766e;">创新药体检</span></div>
          <div class="hc-kpi-val" style="color:#0f766e">${fmt(mt.rd_to_rev_core_pct != null ? mt.rd_to_rev_core_pct : mt.rd_to_rev_pct, 2)}%</div>
          <div class="hc-kpi-sub">全口径(含分销) <b>${fmt(mt.rd_to_rev_pct, 2)}%</b><br>披露覆盖 <b>${esc(m.rd_disclosed_cnt || 0)}只</b>（权重 ${fmt(m.rd_disclosed_w_pct, 1)}%）</div>
        </div>
      </div>
      <div class="hc-kpi ${lossCardCls}">
        <div>
          <div class="hc-kpi-top"><span class="hc-kpi-name">\u26A0\uFE0F 亏损股权重占比</span><span class="hc-kpi-wt" style="background:#fee2e2;color:#b91c1c;">防失真体检</span></div>
          <div class="hc-kpi-val" style="color:${lossW >= 15 ? "#b91c1c" : "#b45309"}">${fmt(lossW, 2)}% <span style="font-size:12.5px;font-weight:700;color:#475569">(${esc(mt.loss_stock_count)}只)</span></div>
          <div class="hc-kpi-sub">Biotech 亏损权重穿透监测<br>港币汇率 HKD/CNY <b>${fmt(mt.fx_hkd_cny, 4)}</b></div>
        </div>
      </div>
      <div class="hc-kpi tint-etf">
        <div>
          <div class="hc-kpi-top"><span class="hc-kpi-name">\uD83D\uDCCA 513060 溢折价与份额</span><span class="hc-kpi-wt" style="background:#dbeafe;color:#1d4ed8;">场内监控</span></div>
          <div class="hc-kpi-val" style="color:${premCol}">${fmtSign(mt.etf_premium_pct, 2)}% <span style="font-size:12.5px;font-weight:700;color:#1d4ed8">${fmt(mt.etf_share_yi, 1)}亿份</span></div>
          <div class="hc-kpi-sub">场内 ${fmt(mt.etf_close, 3)} / 净值 ${fmt(mt.etf_nav, 4)} (${navSrcTag})<br>份额变动：5日 <b>${fmtSign(mt.etf_share_chg_5d_yi, 2)}亿</b> \uFF5C 20日 <b>${fmtSign(mt.etf_share_chg_20d_yi, 2)}亿</b></div>
        </div>
      </div>
    `;

    const nodesHtml = (mt.key_nodes || []).map((nd, idx) => {
      const isLast = idx === (mt.key_nodes || []).length - 1;
      const col = tempColor(nd.temp);
      return `
        <div class="hc-node ${isLast ? "now" : ""}">
          <div class="hc-node-lbl">${esc(nd.label)}</div>
          <div class="hc-node-dt">${esc(nd.d)} \uFF5C 点位 ${fmt(nd.px, 1)}</div>
          <div class="hc-node-temp" style="color:${col}">${fmt(nd.temp, 1)}&deg; <span style="font-size:11px;font-weight:700">${esc(nd.tier)}</span></div>
          <div class="hc-node-meta">PS ${fmt(nd.ps, 2)} / PB ${fmt(nd.pb, 2)} / PE-ex-RD ${fmt(nd.pe_ex_rd, 1)}<br>剔负PE ${fmt(nd.pe_pos, 1)} / 离岸ERP ${fmtSign(nd.erp, 2)}% / 核心研发 ${fmt(nd.rd_rate_core != null ? nd.rd_rate_core : nd.rd_rate, 1)}%</div>
        </div>
      `;
    }).join("");

    root.innerHTML = `
      ${staleBannerHtml}
      <!-- 1. 顶部决策指令卡 -->
      <div class="hc-cmd">
        <div class="hc-cmd-top">
          <div>
            <div class="hc-title">
              \uD83C\uDFE5 恒生医疗保健指数（HSHCI / 513060）独立估值指挥舱
              <span class="hc-badge ${tierBadgeCls(cmd.tier_num)}">${esc(cmd.tier_label || "-")}</span>
              <span class="hc-badge">${esc(m.constituent_cnt || allConst.length)}只成分股</span>
              <span class="hc-badge ${cbPass ? "ok" : "danger"}">${cbPass ? "熔断校验 PASS" : "熔断告警"}</span>
              ${pcfFfillBadge}
            </div>
            <div class="hc-sub">
              最新数据日：<b>${esc(m.data_date || "-")}</b> \uFF5C 推送时间：<b>${esc(m.pushed_at_bjt || m.generated_at_bjt || "-")}</b> BJT \uFF5C 全历史：<b>${esc(m.total_trading_days || "-")}</b> 港股交易日 \uFF5C 权重覆盖：PS ${fmt(m.valid_w_ps_pct, 1)}% / PB ${fmt(m.valid_w_pb_pct, 1)}% / EP_ex_RD ${fmt(m.valid_w_ep_pct, 1)}%<br>
              四维权重口径：${esc(m.model_spec || "PS(35%, Rev/MV<=3) + PB(25%) + PE-ex-RD(25%, 0.85税盾/EP截尾±25%) + 离岸ERP(15%, EP_ex_RD - US10Y)")}
            </div>
          </div>
        </div>
        <div class="hc-cmd-row">
          <div class="hc-cmd-box">
            <div class="hc-cmd-lbl">
              <span>综合估值温度（0&deg;–100&deg;）</span>
              <span style="color:#99f6e4;font-weight:700">${esc(cmd.short_action || "")}</span>
            </div>
            <div class="hc-temp-line">
              <span class="hc-temp-big" style="color:${tColBright}">${fmt(cmd.temp_composite, 1)}&deg;</span>
              <span class="hc-tier-txt" style="color:${tColBright}">${esc(cmd.tier_label || "-")}</span>
            </div>
            <div class="hc-cmd-foot">
              收盘点位：<b>${fmt(cmd.close, 2)}</b>（日涨跌 <b style="color:${chgCls}">${fmtSign(cmd.pct_chg, 2)}%</b>）\uFF5C 离岸无风险利率 US10Y：<b>${fmt(mt.us10y_pct, 2)}%</b>
            </div>
          </div>
          <div class="hc-cmd-box">
            <div class="hc-cmd-lbl"><span>定投 / 仓位执行指令与节奏提示</span></div>
            <div class="hc-cmd-val">${esc(cmd.action_advice || "-")}</div>
            <div class="hc-cmd-foot">\uD83E\uDDED <b>估值 × 趋势共振：</b>${esc(cmd.rhythm_tip || "-")}</div>
          </div>
        </div>
        ${cbAlertHtml}
      </div>

      <!-- 2. 四维核心估值卡（PS 35% + PB 25% + PE-ex-RD 25% + 离岸ERP 15%） -->
      <div class="hc-kpi-grid">${kpiCardsHtml}</div>

      <!-- 2.5 独立监控区（剔负PE、研发费用率、亏损股权重占比、513060溢折价率与份额变动） -->
      <div class="hc-mon-grid">${monitorCardsHtml}</div>

      <!-- 3. 趋势罗盘条 -->
      <div class="hc-tc-strip" style="border-left-color:${stInfo.border}">
        <div class="hc-tc-top">
          <div class="hc-tc-badges">
            <span style="font-size:13.5px;font-weight:800;color:#0f172a;">\uD83E\uDDED 模式 A · 恒生医疗保健独立趋势罗盘</span>
            <span class="hc-tag ${stInfo.cls}">${stInfo.txt}</span>
          </div>
          <div class="hc-tc-rhythm">${esc(tc.rhythm_tip || "")}</div>
        </div>
        <div class="hc-tc-metrics">
          <div class="hc-m">
            <div class="k">收盘点位 vs 均线通道</div>
            <div class="v">${fmt(cmd.close, 2)}</div>
            <div class="s">MA20: ${fmt(tc.ma20, 1)} \uFF5C MA60: <b>${fmt(tc.ma60, 1)}</b> \uFF5C MA200: <b>${fmt(tc.ma200, 1)}</b></div>
          </div>
          <div class="hc-m">
            <div class="k">MA200 牛熊乖离度</div>
            <div class="v" style="color:${(tc.bias200_pct || 0) >= 0 ? "#15803d" : "#1d4ed8"}">${fmtSign(tc.bias200_pct, 2)}%</div>
            <div class="s">近5年因果分位：<b>${fmt(tc.bias200_pct_5y, 1)}%</b></div>
          </div>
          <div class="hc-m">
            <div class="k">252日滚动回撤 &amp; 区间位置</div>
            <div class="v" style="color:#dc2626">${fmt(tc.dd252_pct, 2)}%</div>
            <div class="s">近1年高低点位置：<b>${fmt(tc.pos252_pct, 1)}%</b></div>
          </div>
          <div class="hc-m">
            <div class="k">20日年化实现波动率</div>
            <div class="v">${fmt(tc.vol20_pct, 1)}%</div>
            <div class="s">港股医药高弹性周期，严守分批纪律</div>
          </div>
        </div>
      </div>

      <!-- 4. 点位 vs 温度交互双轴主图 + 子图切换 -->
      <div class="hc-card">
        <div class="hc-card-h">
          <span>\uD83D\uDCC8 恒生医疗保健点位 vs 四维综合温度（双轴交互 · 悬停/手指滑动查任意历史日）</span>
          <div class="hc-btn-grp">
            <div class="hc-seg" role="group" aria-label="温度视角切换">
              <button type="button" class="hc-btn temp ${activeTempMode === "full" ? "active" : ""}" data-hctemp="full">全历史标尺</button>
              <button type="button" class="hc-btn temp ${activeTempMode === "exp" ? "active" : ""}" data-hctemp="exp">实盘无未来函数</button>
            </div>
            <button type="button" class="hc-btn ${showMaOnMain ? "active" : ""}" id="hc_toggle_ma">均线 MA60/200</button>
            <button type="button" class="hc-btn rng ${activeDaysLimit === 252 ? "active" : ""}" data-hcdays="252">1年</button>
            <button type="button" class="hc-btn rng ${activeDaysLimit === 756 ? "active" : ""}" data-hcdays="756">3年</button>
            <button type="button" class="hc-btn rng ${activeDaysLimit === 0 ? "active" : ""}" data-hcdays="0">全历史</button>
          </div>
        </div>
        <div class="hc-legend">
          <span><i style="background:#0f172a"></i>恒生医疗点位(左轴)</span>
          <span><i style="background:#ea580c"></i><span id="hc_temp_leg_txt">${activeTempMode === "exp" ? "无未来扩窗温度" : "综合温度(全史标尺)"} 0&deg;–100&deg;(右轴)</span></span>
          <span><i style="background:#0284c7"></i>MA60</span>
          <span><i style="background:#7c3aed"></i>MA200(虚线)</span>
          <span><i style="background:#22c55e"></i>0&deg;–20&deg;极度低估带</span>
          <span><i style="background:#ef4444"></i>80&deg;–100&deg;泡沫区</span>
        </div>
        <div class="hc-readout" id="hc_main_rd">加载历史估值序列...</div>
        <div class="hc-cv-wrap"><canvas id="hc_main_cv"></canvas></div>

        <div style="border-top:1px dashed #e2e8f0;margin:12px 0 10px;"></div>
        <div class="hc-controls">
          <div class="hc-btn-grp">
            <button type="button" class="hc-btn sub ${activeSubMode === "ps_pb" ? "active" : ""}" data-hcsub="ps_pb">PS &amp; PB 双轴</button>
            <button type="button" class="hc-btn sub ${activeSubMode === "pe_rd" ? "active" : ""}" data-hcsub="pe_rd">PE-ex-RD / 研发率 / 亏损权重</button>
            <button type="button" class="hc-btn sub ${activeSubMode === "erp_us10y" ? "active" : ""}" data-hcsub="erp_us10y">离岸 ERP vs 10Y美债</button>
            <button type="button" class="hc-btn sub ${activeSubMode === "etf_flow" ? "active" : ""}" data-hcsub="etf_flow">513060 份额与溢折价</button>
          </div>
          <span class="hc-pill teal">主图 / 子图游标同步联动</span>
        </div>
        <div class="hc-legend" id="hc_sub_legend"></div>
        <div class="hc-readout" id="hc_sub_rd">加载子图指标...</div>
        <div class="hc-cv-wrap sub"><canvas id="hc_sub_cv"></canvas></div>
      </div>

      <!-- 4.5 历史关键节点锚点对照 -->
      <div class="hc-card">
        <div class="hc-card-h">
          <span>\uD83C\uDFAF 恒生医疗保健关键历史节点温度对照（自 2021-03-31 起全周期检验）</span>
          <span class="hc-pill">2021大顶 / 2022大底 / 2024双底 / 最新截面</span>
        </div>
        <div class="hc-nodes-grid">${nodesHtml}</div>
      </div>

      <!-- 5. 前15大权重股估值与研发拆解表（可切全部/亏损/高研发） -->
      <div class="hc-card">
        <div class="hc-card-h">
          <span>\uD83D\uDCCB 最新交易日（${esc(m.data_date || "-")}）前 15 大权重股估值与研发拆解（统一港币 HKD）</span>
          <span class="hc-pill" id="hc_const_count">共 ${esc(allConst.length)} 只成分股</span>
        </div>
        <div class="hc-toolbar">
          <div class="hc-btn-grp">
            <button type="button" class="hc-btn ${activeTableMode === "top15" ? "active" : ""}" data-hctbl="top15">前 15 大权重股</button>
            <button type="button" class="hc-btn ${activeTableMode === "all" ? "active" : ""}" data-hctbl="all">全部 ${allConst.length} 只成分股</button>
            <button type="button" class="hc-btn ${activeTableMode === "loss" ? "active" : ""}" data-hctbl="loss">仅看亏损股 (${esc(mt.loss_stock_count || 0)}只)</button>
            <button type="button" class="hc-btn ${activeTableMode === "rd" ? "active" : ""}" data-hctbl="rd">高研发股&ge;10% (${hiRdCnt}只)</button>
          </div>
          <input class="hc-search" id="hc_const_search" type="text" placeholder="筛选代码 / 名称 / 财报期..." value="${esc(tableSearchQ)}" />
        </div>
        <div class="hc-tbl-wrap">
          <table class="hc-tbl">
            <thead><tr>
              <th data-hck="rk">排名</th>
              <th class="l" data-hck="c">代码</th>
              <th class="l" data-hck="n">名称</th>
              <th data-hck="w">权重%</th>
              <th data-hck="px">现价(HKD)</th>
              <th data-hck="mc">总市值(亿)</th>
              <th data-hck="rev">TTM营收(亿)</th>
              <th data-hck="np">TTM归母(亿)</th>
              <th data-hck="rd">TTM研发(亿)</th>
              <th data-hck="rd_r">研发率%</th>
              <th data-hck="pe_rd">PE-ex-RD</th>
              <th data-hck="ps">PS-TTM</th>
              <th data-hck="pb">PB-LF</th>
              <th class="l" data-hck="q">最新PIT财报(公告日)</th>
            </tr></thead>
            <tbody id="hc_const_tbody"></tbody>
          </table>
        </div>
      </div>

      <div class="hc-foot">
        <b>\uD83D\uDD0D 审计口径透明回执：</b>个股财报与市值统一港币 HKD 核算（上游已折算，零二次汇率误差）；成分股权重严格对齐 513060 恒生医疗 ETF PCF 实物申赎清单（休市沿用日自动按总股本变动除权校正拆合股）。四维综合温度采用 PS-TTM(35%，单股 Rev/MV&le;3.0 防分销股劫持) + PB-LF(25%，缺归母权益按历史比例系数兜底) + PE-ex-RD(25%，盈利股研发加回乘 0.85 税盾、单股 EP 截尾 &plusmn;25%) + 离岸ERP(15%，EP_ex_RD - 10Y美债)；趋势罗盘 MA60/MA200 引入 &plusmn;1.5% 滞回容差带防横跳；监控区主展示剔除医药分销后的核心创新/制造研发率（辅展示全口径对照）。
      </div>
    `;

    updateSubLegend();
    renderConstituentRows(data);

    // 绑定控件事件
    root.querySelectorAll(".hc-btn[data-hctemp]").forEach(btn => {
      btn.addEventListener("click", () => {
        activeTempMode = btn.getAttribute("data-hctemp") || "full";
        root.querySelectorAll(".hc-btn[data-hctemp]").forEach(b => b.classList.toggle("active", b === btn));
        const legTxt = document.getElementById("hc_temp_leg_txt");
        if (legTxt) {
          legTxt.innerHTML = (activeTempMode === "exp" ? "无未来扩窗温度" : "综合温度(全史标尺)") + " 0&deg;–100&deg;(右轴)";
        }
        drawMainChart(H);
        const curIdx = (hoverIdx !== null && hoverIdx >= getRangeStart(H) && hoverIdx < (H.d || []).length)
          ? hoverIdx : ((H.d || []).length - 1);
        updateReadouts(H, curIdx);
      });
    });

    const btnMa = document.getElementById("hc_toggle_ma");
    if (btnMa) {
      btnMa.addEventListener("click", () => {
        showMaOnMain = !showMaOnMain;
        btnMa.classList.toggle("active", showMaOnMain);
        drawMainChart(H);
      });
    }

    root.querySelectorAll(".hc-btn[data-hcdays]").forEach(btn => {
      btn.addEventListener("click", () => {
        activeDaysLimit = parseInt(btn.getAttribute("data-hcdays") || "0", 10) || 0;
        hoverIdx = null;
        root.querySelectorAll(".hc-btn[data-hcdays]").forEach(b => b.classList.toggle("active", b === btn));
        drawMainChart(H);
        drawSubChart(H);
      });
    });

    root.querySelectorAll(".hc-btn[data-hcsub]").forEach(btn => {
      btn.addEventListener("click", () => {
        activeSubMode = btn.getAttribute("data-hcsub") || "ps_pb";
        root.querySelectorAll(".hc-btn[data-hcsub]").forEach(b => b.classList.toggle("active", b === btn));
        updateSubLegend();
        drawSubChart(H);
        const curIdx = (hoverIdx !== null && hoverIdx >= getRangeStart(H) && hoverIdx < (H.d || []).length)
          ? hoverIdx : ((H.d || []).length - 1);
        updateReadouts(H, curIdx);
      });
    });

    root.querySelectorAll(".hc-btn[data-hctbl]").forEach(btn => {
      btn.addEventListener("click", () => {
        activeTableMode = btn.getAttribute("data-hctbl") || "top15";
        root.querySelectorAll(".hc-btn[data-hctbl]").forEach(b => b.classList.toggle("active", b === btn));
        renderConstituentRows(data);
      });
    });

    const searchInp = document.getElementById("hc_const_search");
    if (searchInp) {
      searchInp.addEventListener("input", e => {
        tableSearchQ = e.target.value || "";
        renderConstituentRows(data);
      });
    }

    root.querySelectorAll("table.hc-tbl th[data-hck]").forEach(th => {
      th.addEventListener("click", () => {
        const k = th.getAttribute("data-hck");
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

    const mainCv = document.getElementById("hc_main_cv");
    const subCv = document.getElementById("hc_sub_cv");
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

  window.renderHshciPanel = function () {
    renderAll("sec_hshci");
  };

  window.addEventListener("resize", () => {
    const pane = document.getElementById("sec_hshci");
    if (pane && pane.classList.contains("active") && window.HSHCI_PANEL_DATA) {
      renderAll("sec_hshci");
    }
  });

  if (window.HSHCI_PANEL_DATA) {
    renderAll("sec_hshci");
  }
})();
