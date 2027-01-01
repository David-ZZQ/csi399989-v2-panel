/* HSI Hang Seng Index Standalone Mobile-First Renderer (hsi_panel_v1 · Single-Writer Decoupled UI) */
(function () {
  if (window.__HSI_PANEL_RENDERER_LOADED__) return;
  window.__HSI_PANEL_RENDERER_LOADED__ = true;

  const CSS_TEXT = `
  #sec_hsi { max-width:1340px; margin:0 auto; padding:14px 12px 36px; font-family:-apple-system,BlinkMacSystemFont,"Segoe UI","PingFang SC","Microsoft YaHei",sans-serif; color:#0f172a; }
  #sec_hsi .hsi-cmd { background:linear-gradient(135deg,#0b1936 0%,#172e63 52%,#1e40af 100%); color:#f8fafc; border-radius:14px; padding:16px 18px; box-shadow:0 10px 26px rgba(15,23,42,0.26); margin-bottom:14px; border:1px solid rgba(251,191,36,0.36); }
  #sec_hsi .hsi-cmd-top { display:flex; justify-content:space-between; align-items:flex-start; flex-wrap:wrap; gap:10px; margin-bottom:10px; }
  #sec_hsi .hsi-title { font-size:19px; font-weight:800; display:flex; align-items:center; flex-wrap:wrap; gap:8px; letter-spacing:0.2px; }
  #sec_hsi .hsi-badge { font-size:11px; font-weight:700; padding:3px 9px; border-radius:999px; background:rgba(147,197,253,0.20); color:#dbeafe; border:1px solid rgba(147,197,253,0.42); }
  #sec_hsi .hsi-badge.ok { background:rgba(34,197,94,0.22); color:#bbf7d0; border-color:rgba(74,222,128,0.48); }
  #sec_hsi .hsi-badge.blue { background:rgba(56,189,248,0.22); color:#bae6fd; border-color:rgba(125,211,252,0.45); }
  #sec_hsi .hsi-badge.warn { background:rgba(245,158,11,0.28); color:#fde68a; border-color:rgba(251,191,36,0.56); }
  #sec_hsi .hsi-badge.danger { background:rgba(239,68,68,0.28); color:#fecaca; border-color:rgba(248,113,113,0.55); }
  #sec_hsi .hsi-badge.lock-bot { background:rgba(16,185,129,0.28); color:#a7f3d0; border:1px solid #34d399; }
  #sec_hsi .hsi-badge.lock-top { background:rgba(245,158,11,0.32); color:#fef08a; border:1px solid #f59e0b; }
  #sec_hsi .hsi-badge.lock-none { background:rgba(148,163,184,0.18); color:#cbd5e1; border:1px solid rgba(148,163,184,0.36); }
  #sec_hsi .hsi-sub { font-size:12px; color:#cbd5e1; margin-top:4px; line-height:1.58; }
  #sec_hsi .hsi-cmd-row { display:grid; grid-template-columns:1.18fr 1.82fr; gap:10px; margin-top:10px; }
  #sec_hsi .hsi-cmd-box { background:rgba(15,23,42,0.50); border:1px solid rgba(148,163,184,0.26); border-radius:11px; padding:12px 14px; }
  #sec_hsi .hsi-cmd-lbl { font-size:11px; color:#94a3b8; margin-bottom:4px; display:flex; justify-content:space-between; align-items:center; gap:6px; flex-wrap:wrap; }
  #sec_hsi .hsi-temp-line { display:flex; align-items:baseline; flex-wrap:wrap; gap:10px; }
  #sec_hsi .hsi-temp-big { font-size:30px; font-weight:900; line-height:1.1; font-variant-numeric:tabular-nums; }
  #sec_hsi .hsi-tier-txt { font-size:16px; font-weight:800; }
  #sec_hsi .hsi-cmd-val { font-size:15px; font-weight:800; color:#ffffff; line-height:1.48; }
  #sec_hsi .hsi-cmd-foot { font-size:12px; color:#cbd5e1; margin-top:5px; line-height:1.52; }
  #sec_hsi .hsi-alert-bar { margin-top:10px; background:rgba(239,68,68,0.24); border:1px solid rgba(248,113,113,0.68); color:#fee2e2; border-radius:9px; padding:8px 12px; font-size:12px; line-height:1.5; }
  #sec_hsi .hsi-stale-bar { background:linear-gradient(90deg,#991b1b 0%,#dc2626 100%); color:#ffffff; border:1px solid #fca5a5; border-radius:11px; padding:10px 14px; margin-bottom:12px; font-size:12.5px; font-weight:700; line-height:1.5; box-shadow:0 4px 14px rgba(220,38,38,0.25); }

  #sec_hsi .hsi-kpi-grid { display:grid; grid-template-columns:repeat(4,minmax(0,1fr)); gap:10px; margin-bottom:12px; }
  #sec_hsi .hsi-mon-grid { display:grid; grid-template-columns:repeat(4,minmax(0,1fr)); gap:10px; margin-bottom:14px; }
  #sec_hsi .hsi-kpi { background:#ffffff; border:1px solid #e2e8f0; border-radius:12px; padding:11px 12px; box-shadow:0 2px 8px rgba(15,23,42,0.04); display:flex; flex-direction:column; justify-content:space-between; }
  #sec_hsi .hsi-kpi.tint-blue { background:linear-gradient(180deg,#eff6ff 0%,#ffffff 100%); border-color:#bfdbfe; }
  #sec_hsi .hsi-kpi.tint-gold { background:linear-gradient(180deg,#fffbeb 0%,#ffffff 100%); border-color:#fde68a; }
  #sec_hsi .hsi-kpi.tint-green { background:linear-gradient(180deg,#ecfdf5 0%,#ffffff 100%); border-color:#a7f3d0; }
  #sec_hsi .hsi-kpi.tint-warn { background:linear-gradient(180deg,#fff7ed 0%,#ffffff 100%); border-color:#fed7aa; }
  #sec_hsi .hsi-kpi.tint-warn.high { background:linear-gradient(180deg,#fef2f2 0%,#ffffff 100%); border-color:#fecaca; }
  #sec_hsi .hsi-kpi-top { display:flex; justify-content:space-between; align-items:flex-start; gap:6px; margin-bottom:4px; }
  #sec_hsi .hsi-kpi-name { font-size:11.5px; font-weight:700; color:#475569; min-width:0; line-height:1.3; }
  #sec_hsi .hsi-kpi-wt { font-size:10.5px; font-weight:700; padding:1px 6px; border-radius:999px; background:#f1f5f9; color:#334155; white-space:nowrap; flex-shrink:0; line-height:1.35; }
  #sec_hsi .hsi-kpi-val { font-size:20px; font-weight:800; color:#0f172a; font-variant-numeric:tabular-nums; line-height:1.25; }
  #sec_hsi .hsi-kpi-sub { font-size:11px; color:#475569; margin-top:4px; line-height:1.48; }
  #sec_hsi .hsi-bar-bg { width:100%; height:6px; border-radius:999px; background:#e2e8f0; overflow:hidden; margin-top:6px; }
  #sec_hsi .hsi-bar-fg { height:100%; border-radius:999px; }

  #sec_hsi .hsi-tc-strip { background:#ffffff; border:1px solid #cbd5e1; border-left:4.5px solid #1e40af; border-radius:12px; padding:12px 15px; margin-bottom:14px; box-shadow:0 2px 10px rgba(15,23,42,0.04); }
  #sec_hsi .hsi-tc-top { display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:8px; margin-bottom:9px; }
  #sec_hsi .hsi-tc-badges { display:flex; flex-wrap:wrap; align-items:center; gap:7px; }
  #sec_hsi .hsi-tag { display:inline-flex; align-items:center; gap:4px; padding:3px 10px; border-radius:999px; font-size:12px; font-weight:700; }
  #sec_hsi .hsi-st-0 { background:#fee2e2; color:#991b1b; border:1px solid #fca5a5; }
  #sec_hsi .hsi-st-1 { background:#fef3c7; color:#92400e; border:1px solid #fcd34d; }
  #sec_hsi .hsi-st-2 { background:#f1f5f9; color:#475569; border:1px solid #cbd5e1; }
  #sec_hsi .hsi-st-3 { background:#dbeafe; color:#1e40af; border:1px solid #93c5fd; }
  #sec_hsi .hsi-st-4 { background:#dcfce7; color:#166534; border:1px solid #86efac; }
  #sec_hsi .hsi-tc-rhythm { font-size:12px; color:#1e293b; font-weight:600; background:#f8fafc; padding:4px 10px; border-radius:7px; border:1px solid #e2e8f0; line-height:1.45; }
  #sec_hsi .hsi-tc-metrics { display:grid; grid-template-columns:repeat(4,minmax(0,1fr)); gap:9px; }
  #sec_hsi .hsi-m { background:#f8fafc; border:1px solid #e2e8f0; border-radius:9px; padding:8px 11px; }
  #sec_hsi .hsi-m .k { font-size:11px; color:#64748b; }
  #sec_hsi .hsi-m .v { font-size:15px; font-weight:800; color:#0f172a; margin-top:2px; font-variant-numeric:tabular-nums; }
  #sec_hsi .hsi-m .s { font-size:11px; color:#475569; margin-top:2px; }

  #sec_hsi .hsi-card { background:#ffffff; border-radius:12px; border:1px solid #e2e8f0; box-shadow:0 2px 10px rgba(15,23,42,0.05); padding:13px 15px; margin-bottom:14px; }
  #sec_hsi .hsi-card-h { font-size:14.5px; font-weight:800; color:#0f172a; margin-bottom:9px; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; }
  #sec_hsi .hsi-pill { font-size:11px; font-weight:700; padding:2px 8px; border-radius:999px; background:#dbeafe; color:#1d4ed8; }
  #sec_hsi .hsi-pill.gold { background:#fef3c7; color:#b45309; }
  #sec_hsi .hsi-pill.green { background:#dcfce7; color:#15803d; }

  #sec_hsi .hsi-controls { display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:8px; margin-bottom:8px; }
  #sec_hsi .hsi-btn-grp { display:flex; flex-wrap:wrap; align-items:center; gap:5px; }
  #sec_hsi .hsi-btn { border:1px solid #cbd5e1; background:#ffffff; color:#334155; padding:4px 10px; border-radius:999px; font-size:11.5px; font-weight:600; cursor:pointer; transition:all 0.12s ease; }
  #sec_hsi .hsi-btn.active { background:#1e40af; color:#ffffff; border-color:#1e40af; }
  #sec_hsi .hsi-btn.rng.active { background:#0f172a; color:#ffffff; border-color:#0f172a; }
  #sec_hsi .hsi-btn.sub.active { background:#0f766e; color:#ffffff; border-color:#0f766e; }
  #sec_hsi .hsi-seg { display:inline-flex; align-items:center; gap:2px; background:#f1f5f9; border:1px solid #cbd5e1; border-radius:999px; padding:2px; }
  #sec_hsi .hsi-btn.temp { border:none; background:transparent; color:#475569; padding:3px 9px; font-size:11px; }
  #sec_hsi .hsi-btn.temp.active { background:#ea580c; color:#ffffff; box-shadow:0 1px 3px rgba(234,88,12,0.30); }
  #sec_hsi .hsi-readout { font-size:11.5px; color:#334155; background:#f8fafc; border:1px solid #e2e8f0; border-radius:8px; padding:7px 10px; margin-bottom:7px; font-variant-numeric:tabular-nums; line-height:1.55; }
  #sec_hsi .hsi-legend { display:flex; flex-wrap:wrap; gap:10px; font-size:11.5px; color:#475569; margin-bottom:6px; }
  #sec_hsi .hsi-legend i { display:inline-block; width:9px; height:9px; border-radius:50%; margin-right:3px; vertical-align:middle; }
  #sec_hsi .hsi-cv-wrap { position:relative; width:100%; height:268px; }
  #sec_hsi .hsi-cv-wrap.sub { height:220px; }
  #sec_hsi canvas { width:100%; height:100%; display:block; touch-action:pan-y; }

  #sec_hsi .hsi-nodes-grid { display:grid; grid-template-columns:repeat(4,minmax(0,1fr)); gap:8px; }
  #sec_hsi .hsi-node { background:#f8fafc; border:1px solid #e2e8f0; border-radius:9px; padding:9px 11px; font-size:11.5px; }
  #sec_hsi .hsi-node.now { background:#eff6ff; border-color:#93c5fd; }
  #sec_hsi .hsi-node-lbl { font-weight:800; color:#0f172a; margin-bottom:2px; display:flex; justify-content:space-between; align-items:center; gap:4px; flex-wrap:wrap; }
  #sec_hsi .hsi-node-dt { font-size:10.5px; color:#64748b; }
  #sec_hsi .hsi-node-temp { font-size:16px; font-weight:900; margin:3px 0; font-variant-numeric:tabular-nums; }
  #sec_hsi .hsi-node-meta { font-size:10.8px; color:#475569; line-height:1.5; }
  #sec_hsi .hsi-lock-chip { display:inline-block; padding:0 5px; border-radius:4px; font-size:9.8px; font-weight:700; }
  #sec_hsi .hsi-lock-chip.bot { background:#dcfce7; color:#15803d; border:1px solid #86efac; }
  #sec_hsi .hsi-lock-chip.top { background:#fef3c7; color:#b45309; border:1px solid #fcd34d; }

  #sec_hsi .hsi-toolbar { display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:9px; }
  #sec_hsi .hsi-search { border:1px solid #cbd5e1; border-radius:8px; padding:5px 10px; font-size:12px; min-width:190px; outline:none; }
  #sec_hsi .hsi-search:focus { border-color:#1e40af; }
  #sec_hsi .hsi-tbl-wrap { overflow-x:auto; -webkit-overflow-scrolling:touch; }
  #sec_hsi table.hsi-tbl { width:100%; border-collapse:collapse; font-size:12px; white-space:nowrap; font-variant-numeric:tabular-nums; }
  #sec_hsi table.hsi-tbl th { background:#f8fafc; color:#334155; font-weight:700; text-align:right; padding:7px 8px; border-bottom:2px solid #cbd5e1; cursor:pointer; user-select:none; }
  #sec_hsi table.hsi-tbl th.l, #sec_hsi table.hsi-tbl td.l { text-align:left; }
  #sec_hsi table.hsi-tbl td { text-align:right; padding:6px 8px; border-bottom:1px solid #f1f5f9; }
  #sec_hsi table.hsi-tbl tr:hover { background:#eff6ff; }
  #sec_hsi table.hsi-tbl tr.hsi-loss-row { background:#fef2f2; }
  #sec_hsi table.hsi-tbl tr.hsi-loss-row:hover { background:#fee2e2; }
  #sec_hsi .hsi-dn { color:#16a34a; font-weight:700; }
  #sec_hsi .hsi-up { color:#dc2626; font-weight:700; }
  #sec_hsi .hsi-loss-tag { display:inline-block; margin-left:4px; padding:0 5px; border-radius:4px; font-size:10px; font-weight:700; background:#fee2e2; color:#b91c1c; border:1px solid #fca5a5; }
  #sec_hsi .hsi-dy-tag { display:inline-block; margin-left:4px; padding:0 5px; border-radius:4px; font-size:10px; font-weight:700; background:#dcfce7; color:#15803d; border:1px solid #86efac; }
  #sec_hsi .hsi-foot { font-size:12px; color:#475569; line-height:1.68; background:#f8fafc; border:1px solid #e2e8f0; border-radius:11px; padding:11px 14px; }

  @media (max-width: 1080px) {
    #sec_hsi .hsi-nodes-grid { grid-template-columns:repeat(2,minmax(0,1fr)); }
  }
  @media (max-width: 960px) {
    #sec_hsi .hsi-kpi-grid, #sec_hsi .hsi-mon-grid { grid-template-columns:repeat(2,minmax(0,1fr)); }
  }
  @media (max-width: 780px) {
    #sec_hsi .hsi-cmd-row { grid-template-columns:1fr; }
    #sec_hsi .hsi-tc-metrics { grid-template-columns:repeat(2,minmax(0,1fr)); }
  }
  @media (max-width: 560px) {
    #sec_hsi { padding:10px 8px 28px; }
    #sec_hsi .hsi-title { font-size:16px; }
    #sec_hsi .hsi-temp-big { font-size:26px; }
    #sec_hsi .hsi-kpi { padding:9px 10px; }
    #sec_hsi .hsi-kpi-name { font-size:10.8px; }
    #sec_hsi .hsi-kpi-wt { font-size:9.8px; padding:1px 5px; }
    #sec_hsi .hsi-kpi-val { font-size:18px; }
    #sec_hsi .hsi-nodes-grid { grid-template-columns:1fr; }
    #sec_hsi .hsi-cv-wrap { height:234px; }
    #sec_hsi .hsi-cv-wrap.sub { height:198px; }
    #sec_hsi .hsi-search { width:100%; min-width:0; }
  }
  `;

  function ensureCss() {
    if (document.getElementById("hsi_panel_css")) return;
    const st = document.createElement("style");
    st.id = "hsi_panel_css";
    st.textContent = CSS_TEXT;
    document.head.appendChild(st);
  }

  // 严格对齐 daily_valuation_master.trend_state 的 0..4 语义（0最弱空头 -> 4最强多头）
  const ST_INFO = {
    0: { txt: "\uD83D\uDD34 左侧空头排列", short: "\uD83D\uDD34空头排列", cls: "hsi-st-0", border: "#dc2626" },
    1: { txt: "\uD83D\uDFE1 弱势磨底寻底", short: "\uD83D\uDFE1弱势磨底", cls: "hsi-st-1", border: "#d97706" },
    2: { txt: "\u26AA 中性均线震荡", short: "\u26AA中性震荡", cls: "hsi-st-2", border: "#64748b" },
    3: { txt: "\uD83D\uDD35 右侧震荡偏强", short: "\uD83D\uDD35右侧偏强", cls: "hsi-st-3", border: "#1d4ed8" },
    4: { txt: "\uD83D\uDFE2 右侧多头排列", short: "\uD83D\uDFE2右侧多头", cls: "hsi-st-4", border: "#15803d" },
  };

  const LOCK_TEXT = {
    0: "未触发双锁",
    1: "BOTTOM_VALUE_ANCHOR(底锁)",
    2: "TOP_ANTI_EARLY_SELL(顶锁)",
  };

  const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, m => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]));
  const fmt = (v, d = 2) => (v == null || isNaN(v)) ? "-" : Number(v).toFixed(d);
  const fmtSign = (v, d = 2) => (v == null || isNaN(v)) ? "-" : ((Number(v) > 0 ? "+" : "") + Number(v).toFixed(d));

  function tempColor(t) {
    const n = Number(t);
    if (!isFinite(n)) return "#64748b";
    if (n <= 20) return "#16a34a";
    if (n <= 40) return "#0284c7";
    if (n <= 60) return "#2563eb";
    if (n <= 80) return "#d97706";
    return "#dc2626";
  }

  function tempBrightColor(t) {
    const n = Number(t);
    if (!isFinite(n)) return "#e2e8f0";
    if (n <= 20) return "#4ade80";
    if (n <= 40) return "#38bdf8";
    if (n <= 60) return "#93c5fd";
    if (n <= 80) return "#fbbf24";
    return "#f87171";
  }

  function tierBadgeCls(tierNum) {
    if (tierNum === 1 || tierNum === 2) return "ok";
    if (tierNum === 3) return "blue";
    if (tierNum === 4) return "warn";
    if (tierNum === 5) return "danger";
    return "";
  }

  function lockBadgeHtml(lockFlag) {
    if (lockFlag === "BOTTOM_VALUE_ANCHOR") {
      return '<span class="hsi-badge lock-bot">\uD83D\uDD12 BOTTOM_VALUE_ANCHOR · 底部价值锚</span>';
    }
    if (lockFlag === "TOP_ANTI_EARLY_SELL") {
      return '<span class="hsi-badge lock-top">\uD83D\uDEE1\uFE0F TOP_ANTI_EARLY_SELL · 顶部防卖飞锁</span>';
    }
    return '<span class="hsi-badge lock-none">双保险锁：未触发</span>';
  }

  let activeDaysLimit = 0;       // 0=全历史, 2520=10年, 1260=5年, 756=3年, 252=1年
  let activeTempMode = "comp";   // comp=双锁合成温度, raw=原始5Y温度
  let showMaOnMain = true;
  let activeSubMode = "pe_pb";   // pe_pb | dy_roe | erp_dual | loss_w
  let activeTableMode = "top15"; // top15 | all | high_dy | loss
  let tableSearchQ = "";
  let sortKey = "rk";
  let sortAsc = true;
  let hoverIdx = null;
  let mainGeom = null;
  let subGeom = null;

  function getTempSeries(H) {
    if (activeTempMode === "raw" && H && Array.isArray(H.temp_raw) && H.temp_raw.length) {
      return H.temp_raw;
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
    const stInfo = ST_INFO[H.st[idx]] || ST_INFO[2];
    const chgVal = H.chg[idx];
    const chgCls = (chgVal != null && chgVal >= 0) ? "#dc2626" : "#16a34a";
    const tArr = getTempSeries(H);
    const tVal = tArr[idx];
    const tCol = tempColor(tVal);
    const tLbl = activeTempMode === "raw" ? "原始5Y温度" : "综合温度(双锁)";
    const lkCode = (H.lock && H.lock[idx]) || 0;
    const lkBadge = lkCode === 1
      ? ' <span class="hsi-lock-chip bot">BOTTOM_VALUE_ANCHOR</span>'
      : (lkCode === 2 ? ' <span class="hsi-lock-chip top">TOP_ANTI_EARLY_SELL</span>' : "");

    const mainRd = document.getElementById("hsi_main_rd");
    if (mainRd) {
      mainRd.innerHTML =
        `\uD83D\uDCC5 <b>${esc(D[idx])}</b> ` +
        `\uFF5C 恒指: <b>${fmt(H.px[idx], 2)}</b> (<span style="color:${chgCls};font-weight:700">${fmtSign(chgVal, 2)}%</span>) ` +
        `\uFF5C ${tLbl}: <b style="color:${tCol}">${fmt(tVal, 1)}&deg;</b>${lkBadge} ` +
        `\uFF5C <span class="hsi-tag ${stInfo.cls}" style="padding:1px 7px;font-size:11px;">${stInfo.short}</span> ` +
        `\uFF5C MA60: ${fmt(H.ma60[idx], 1)} / MA200: ${fmt(H.ma200[idx], 1)}`;
    }

    const subRd = document.getElementById("hsi_sub_rd");
    if (subRd) {
      if (activeSubMode === "pe_pb") {
        subRd.innerHTML =
          `\uD83D\uDCC5 <b>${esc(D[idx])}</b> \uFF5C PE_TTM(全样本): <b style="color:#1e40af">${fmt(H.pe[idx], 2)}x</b> (剔负 ${fmt(H.pe_pos[idx], 2)}x) ` +
          `\uFF5C 精校PB: <b style="color:#7c3aed">${fmt(H.pb[idx], 2)}x</b> (原始PB ${fmt(H.pb_raw[idx], 2)}x)`;
      } else if (activeSubMode === "dy_roe") {
        subRd.innerHTML =
          `\uD83D\uDCC5 <b>${esc(D[idx])}</b> \uFF5C 股息率 DY: <b style="color:#059669">${fmt(H.dy[idx], 2)}%</b> ` +
          `\uFF5C 股息中债利差: <b style="color:#0284c7">${fmtSign(H.dy_sp[idx], 2)}%</b> ` +
          `\uFF5C 隐含 ROE: <b style="color:#b45309">${fmt(H.roe[idx], 2)}%</b>`;
      } else if (activeSubMode === "erp_dual") {
        subRd.innerHTML =
          `\uD83D\uDCC5 <b>${esc(D[idx])}</b> \uFF5C 美债ERP: <b style="color:#059669">${fmtSign(H.erp_us[idx], 2)}%</b> (US10Y ${fmt(H.us10y[idx], 2)}%) ` +
          `\uFF5C 中债ERP: <b style="color:#1d4ed8">${fmtSign(H.erp_cn[idx], 2)}%</b> (CN10Y ${fmt(H.cn10y[idx], 2)}%)`;
      } else {
        subRd.innerHTML =
          `\uD83D\uDCC5 <b>${esc(D[idx])}</b> \uFF5C 亏损股权重占比: <b style="color:#dc2626">${fmt(H.loss_w[idx], 2)}%</b> ` +
          `\uFF5C PE_TTM(全样本): <b>${fmt(H.pe[idx], 2)}x</b> vs 剔负PE: <b>${fmt(H.pe_pos[idx], 2)}x</b>`;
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
    const cv = document.getElementById("hsi_main_cv");
    const D = (H && H.d) || [];
    if (!cv || !D.length) return;
    const rect = cv.getBoundingClientRect();
    if (rect.width < 40) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const W = Math.floor(rect.width);
    const Hh = Math.floor(rect.height || 268);
    cv.width = W * dpr;
    cv.height = Hh * dpr;
    const ctx = cv.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, Hh);

    const N = D.length;
    const i0 = getRangeStart(H);
    const len = N - i0;
    if (len < 3) return;

    const padL = 54, padR = 40, padT = 12, padB = 22;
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
    const pSpan = (pMax - pMin) || 500;
    pMin = Math.max(0, pMin - pSpan * 0.06);
    pMax = pMax + pSpan * 0.06;

    const yPx = v => padT + (1 - (v - pMin) / (pMax - pMin)) * plotH;
    const yTemp = v => padT + (1 - Math.max(0, Math.min(100, v)) / 100.0) * plotH;

    // 温度档位背景带（80-100红，20-40浅蓝，0-20浅绿）
    ctx.fillStyle = "rgba(239,68,68,0.06)";
    ctx.fillRect(padL, yTemp(100), plotW, yTemp(80) - yTemp(100));
    ctx.fillStyle = "rgba(14,165,233,0.05)";
    ctx.fillRect(padL, yTemp(40), plotW, yTemp(20) - yTemp(40));
    ctx.fillStyle = "rgba(34,197,94,0.08)";
    ctx.fillRect(padL, yTemp(20), plotW, yTemp(0) - yTemp(20));

    // 双保险锁触发竖条淡色标记
    if (Array.isArray(H.lock)) {
      const barW = Math.max(1.2, plotW / Math.max(1, len));
      for (let i = i0; i < N; i++) {
        const lk = H.lock[i];
        if (lk === 1) {
          ctx.fillStyle = "rgba(16,185,129,0.22)";
          ctx.fillRect(xOf(i) - barW * 0.5, padT + plotH - 6, barW, 6);
        } else if (lk === 2) {
          ctx.fillStyle = "rgba(245,158,11,0.34)";
          ctx.fillRect(xOf(i) - barW * 0.5, padT, barW, 6);
        }
      }
    }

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

    // 温度曲线轻面积填充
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
      strokeLine(ctx, H.ma200, i0, N, xOf, yPx, "#7c3aed", 1.2, [4, 3]);
      strokeLine(ctx, H.ma60, i0, N, xOf, yPx, "#0284c7", 1.2, null);
    }
    strokeLine(ctx, tempSeries, i0, N, xOf, yTemp, "#ea580c", 1.65, null);
    strokeLine(ctx, H.px, i0, N, xOf, yPx, "#0f172a", 1.95, null);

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
    const leg = document.getElementById("hsi_sub_legend");
    if (!leg) return;
    if (activeSubMode === "pe_pb") {
      leg.innerHTML =
        `<span><i style="background:#1e40af"></i>PE_TTM 全样本(左轴)</span>` +
        `<span><i style="background:#38bdf8"></i>剔负PE(左轴虚线)</span>` +
        `<span><i style="background:#7c3aed"></i>精校PB(扣永续债,右轴)</span>` +
        `<span><i style="background:#a78bfa"></i>原始PB(右轴虚线)</span>`;
    } else if (activeSubMode === "dy_roe") {
      leg.innerHTML =
        `<span><i style="background:#059669"></i>股息率 DY%(左轴)</span>` +
        `<span><i style="background:#0284c7"></i>股息中债利差%(左轴虚线)</span>` +
        `<span><i style="background:#b45309"></i>隐含 ROE%(右轴)</span>`;
    } else if (activeSubMode === "erp_dual") {
      leg.innerHTML =
        `<span><i style="background:#059669"></i>美债ERP%(左轴)</span>` +
        `<span><i style="background:#1d4ed8"></i>中债ERP%(左轴)</span>` +
        `<span><i style="background:#dc2626"></i>10Y美债%(右轴)</span>` +
        `<span><i style="background:#f59e0b"></i>10Y中债%(右轴虚线)</span>`;
    } else {
      leg.innerHTML =
        `<span><i style="background:#dc2626"></i>亏损股权重占比%(左轴面积)</span>` +
        `<span><i style="background:#1e40af"></i>PE_TTM 全样本(右轴)</span>`;
    }
  }

  function drawSubChart(H) {
    const cv = document.getElementById("hsi_sub_cv");
    const D = (H && H.d) || [];
    if (!cv || !D.length) return;
    const rect = cv.getBoundingClientRect();
    if (rect.width < 40) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const W = Math.floor(rect.width);
    const Hh = Math.floor(rect.height || 220);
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

    const minMax = (arr) => {
      let mn = Infinity, mx = -Infinity;
      for (let i = i0; i < N; i++) {
        const v = (arr || [])[i];
        if (v == null || !isFinite(v)) continue;
        if (v < mn) mn = v;
        if (v > mx) mx = v;
      }
      if (!isFinite(mn) || !isFinite(mx)) return [0, 1];
      if (mn === mx) { mn -= 1; mx += 1; }
      return [mn, mx];
    };

    if (activeSubMode === "pe_pb") {
      let [p1Min, p1Max] = minMax(H.pe);
      let [p2Min, p2Max] = minMax(H.pe_pos);
      let lMin = Math.max(0, Math.min(p1Min, p2Min) * 0.90);
      let lMax = Math.max(p1Max, p2Max) * 1.06;
      let [b1Min, b1Max] = minMax(H.pb);
      let [b2Min, b2Max] = minMax(H.pb_raw);
      let rMin = Math.max(0, Math.min(b1Min, b2Min) * 0.90);
      let rMax = Math.max(b1Max, b2Max) * 1.06;
      const yL = v => padT + (1 - (v - lMin) / (lMax - lMin)) * plotH;
      const yR = v => padT + (1 - (v - rMin) / (rMax - rMin)) * plotH;

      ctx.strokeStyle = "#e2e8f0"; ctx.lineWidth = 1; ctx.font = "10px sans-serif";
      for (let g = 0; g <= 4; g++) {
        const y = padT + plotH * (g / 4);
        ctx.beginPath(); ctx.moveTo(padL, y); ctx.lineTo(W - padR, y); ctx.stroke();
        const lv = lMax - (lMax - lMin) * (g / 4);
        const rv = rMax - (rMax - rMin) * (g / 4);
        ctx.fillStyle = "#1e40af"; ctx.textAlign = "right"; ctx.fillText(lv.toFixed(1) + "x", padL - 4, y + 3.5);
        ctx.fillStyle = "#7c3aed"; ctx.textAlign = "left"; ctx.fillText(rv.toFixed(2) + "x", W - padR + 4, y + 3.5);
      }
      // PB=1.0 破净参考线
      if (1.0 >= rMin && 1.0 <= rMax) {
        const y1 = yR(1.0);
        ctx.save(); ctx.strokeStyle = "rgba(124,58,237,0.35)"; ctx.setLineDash([4, 3]);
        ctx.beginPath(); ctx.moveTo(padL, y1); ctx.lineTo(W - padR, y1); ctx.stroke(); ctx.restore();
      }
      strokeLine(ctx, H.pb_raw, i0, N, xOf, yR, "#a78bfa", 1.2, [3, 3]);
      strokeLine(ctx, H.pb, i0, N, xOf, yR, "#7c3aed", 1.75, null);
      strokeLine(ctx, H.pe_pos, i0, N, xOf, yL, "#38bdf8", 1.2, [3, 3]);
      strokeLine(ctx, H.pe, i0, N, xOf, yL, "#1e40af", 1.9, null);
    } else if (activeSubMode === "dy_roe") {
      let [d1Min, d1Max] = minMax(H.dy);
      let [d2Min, d2Max] = minMax(H.dy_sp);
      let lMin = Math.min(d1Min, d2Min, 0) - 0.3;
      let lMax = Math.max(d1Max, d2Max, 4.5) + 0.3;
      let [rMin, rMax] = minMax(H.roe);
      rMin = Math.max(0, rMin - 0.8);
      rMax = rMax + 0.8;
      const yL = v => padT + (1 - (v - lMin) / (lMax - lMin)) * plotH;
      const yR = v => padT + (1 - (v - rMin) / (rMax - rMin)) * plotH;

      ctx.strokeStyle = "#e2e8f0"; ctx.lineWidth = 1; ctx.font = "10px sans-serif";
      for (let g = 0; g <= 4; g++) {
        const y = padT + plotH * (g / 4);
        ctx.beginPath(); ctx.moveTo(padL, y); ctx.lineTo(W - padR, y); ctx.stroke();
        const lv = lMax - (lMax - lMin) * (g / 4);
        const rv = rMax - (rMax - rMin) * (g / 4);
        ctx.fillStyle = "#059669"; ctx.textAlign = "right"; ctx.fillText(lv.toFixed(1) + "%", padL - 4, y + 3.5);
        ctx.fillStyle = "#b45309"; ctx.textAlign = "left"; ctx.fillText(rv.toFixed(1) + "%", W - padR + 4, y + 3.5);
      }
      if (0 >= lMin && 0 <= lMax) {
        const y0 = yL(0);
        ctx.save(); ctx.strokeStyle = "rgba(15,23,42,0.32)"; ctx.setLineDash([4, 3]);
        ctx.beginPath(); ctx.moveTo(padL, y0); ctx.lineTo(W - padR, y0); ctx.stroke(); ctx.restore();
      }
      strokeLine(ctx, H.roe, i0, N, xOf, yR, "#b45309", 1.75, null);
      strokeLine(ctx, H.dy_sp, i0, N, xOf, yL, "#0284c7", 1.35, [4, 3]);
      strokeLine(ctx, H.dy, i0, N, xOf, yL, "#059669", 1.9, null);
    } else if (activeSubMode === "erp_dual") {
      let [e1Min, e1Max] = minMax(H.erp_us);
      let [e2Min, e2Max] = minMax(H.erp_cn);
      const lMin = Math.min(e1Min, e2Min) - 0.5;
      const lMax = Math.max(e1Max, e2Max) + 0.5;
      let [u1Min, u1Max] = minMax(H.us10y);
      let [u2Min, u2Max] = minMax(H.cn10y);
      const rMin = Math.max(0, Math.min(u1Min, u2Min) - 0.4);
      const rMax = Math.max(u1Max, u2Max) + 0.4;
      const yL = v => padT + (1 - (v - lMin) / (lMax - lMin)) * plotH;
      const yR = v => padT + (1 - (v - rMin) / (rMax - rMin)) * plotH;

      ctx.strokeStyle = "#e2e8f0"; ctx.lineWidth = 1; ctx.font = "10px sans-serif";
      for (let g = 0; g <= 4; g++) {
        const y = padT + plotH * (g / 4);
        ctx.beginPath(); ctx.moveTo(padL, y); ctx.lineTo(W - padR, y); ctx.stroke();
        const lv = lMax - (lMax - lMin) * (g / 4);
        const rv = rMax - (rMax - rMin) * (g / 4);
        ctx.fillStyle = "#059669"; ctx.textAlign = "right"; ctx.fillText(lv.toFixed(1) + "%", padL - 4, y + 3.5);
        ctx.fillStyle = "#dc2626"; ctx.textAlign = "left"; ctx.fillText(rv.toFixed(1) + "%", W - padR + 4, y + 3.5);
      }
      strokeLine(ctx, H.cn10y, i0, N, xOf, yR, "#f59e0b", 1.35, [4, 3]);
      strokeLine(ctx, H.us10y, i0, N, xOf, yR, "#dc2626", 1.45, null);
      strokeLine(ctx, H.erp_cn, i0, N, xOf, yL, "#1d4ed8", 1.8, null);
      strokeLine(ctx, H.erp_us, i0, N, xOf, yL, "#059669", 1.9, null);
    } else {
      let [, lwMax] = minMax(H.loss_w);
      const lMin = 0, lMax = Math.max(10, Math.ceil(lwMax / 2) * 2 + 2);
      let [pMin, pMax] = minMax(H.pe);
      const rMin = Math.max(0, pMin * 0.9), rMax = pMax * 1.06;
      const yL = v => padT + (1 - (v - lMin) / (lMax - lMin)) * plotH;
      const yR = v => padT + (1 - (v - rMin) / (rMax - rMin)) * plotH;

      ctx.strokeStyle = "#e2e8f0"; ctx.lineWidth = 1; ctx.font = "10px sans-serif";
      for (let g = 0; g <= 4; g++) {
        const y = padT + plotH * (g / 4);
        ctx.beginPath(); ctx.moveTo(padL, y); ctx.lineTo(W - padR, y); ctx.stroke();
        const lv = lMax - (lMax - lMin) * (g / 4);
        const rv = rMax - (rMax - rMin) * (g / 4);
        ctx.fillStyle = "#dc2626"; ctx.textAlign = "right"; ctx.fillText(lv.toFixed(1) + "%", padL - 4, y + 3.5);
        ctx.fillStyle = "#1e40af"; ctx.textAlign = "left"; ctx.fillText(rv.toFixed(1) + "x", W - padR + 4, y + 3.5);
      }
      ctx.save();
      ctx.beginPath();
      let fx = null, lx = null;
      for (let i = i0; i < N; i++) {
        const v = (H.loss_w || [])[i];
        if (v == null || !isFinite(v)) continue;
        const x = xOf(i), y = yL(v);
        if (fx === null) { fx = x; ctx.moveTo(x, padT + plotH); ctx.lineTo(x, y); }
        else { ctx.lineTo(x, y); }
        lx = x;
      }
      if (fx !== null && lx !== null) {
        ctx.lineTo(lx, padT + plotH); ctx.closePath();
        ctx.fillStyle = "rgba(220,38,38,0.14)"; ctx.fill();
      }
      ctx.restore();
      strokeLine(ctx, H.loss_w, i0, N, xOf, yL, "#dc2626", 1.75, null);
      strokeLine(ctx, H.pe, i0, N, xOf, yR, "#1e40af", 1.65, null);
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
    const tbody = document.getElementById("hsi_const_tbody");
    const cntEl = document.getElementById("hsi_const_count");
    if (!tbody) return;
    let rows = (data.constituents || []).slice();
    if (activeTableMode === "loss") {
      rows = rows.filter(r => r.loss === 1);
    } else if (activeTableMode === "high_dy") {
      rows = rows.filter(r => r.dy != null && Number(r.dy) >= 4.0);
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
      const lossBadge = isLoss ? '<span class="hsi-loss-tag">亏损</span>' : "";
      const dyBadge = (r.dy != null && Number(r.dy) >= 4.0) ? '<span class="hsi-dy-tag">高息</span>' : "";
      const npCls = (r.np != null && r.np < 0) ? "hsi-dn" : "";
      const peTxt = r.pe == null ? "-" : (r.pe < 0 ? `<span style="color:#b91c1c">${fmt(r.pe, 2)}x</span>` : `${fmt(r.pe, 2)}x`);
      const pbRawDiff = (r.pb != null && r.pb_raw != null && Math.abs(r.pb - r.pb_raw) >= 0.015)
        ? `<span style="color:#64748b;font-size:10.5px">(${fmt(r.pb_raw, 2)})</span>`
        : "";
      const finTxt = r.ad ? `${esc(r.q || "-")} <span style="font-size:10.5px">(${esc(r.ad)})</span>` : esc(r.q || "-");
      return `
        <tr class="${isLoss ? "hsi-loss-row" : ""}">
          <td><b>#${esc(r.rk)}</b></td>
          <td class="l"><code>${esc(r.c)}</code></td>
          <td class="l"><b>${esc(r.n)}</b>${lossBadge}${dyBadge}</td>
          <td><b>${fmt(r.w, 2)}%</b></td>
          <td>${fmt(r.px, 2)}</td>
          <td>${fmt(r.mc, 1)}</td>
          <td class="${npCls}">${fmt(r.np, 1)}</td>
          <td>${fmt(r.eq, 1)}</td>
          <td>${peTxt}</td>
          <td><b>${r.pb == null ? "-" : fmt(r.pb, 2) + "x"}</b> ${pbRawDiff}</td>
          <td>${r.pb_raw == null ? "-" : fmt(r.pb_raw, 2) + "x"}</td>
          <td style="color:${(r.dy || 0) >= 4 ? "#15803d" : "#0f172a"};font-weight:${(r.dy || 0) >= 4 ? "700" : "400"}">${r.dy == null ? "-" : fmt(r.dy, 2) + "%"}</td>
          <td class="l" style="color:#64748b">${finTxt}</td>
        </tr>
      `;
    }).join("");
  }

  function renderAll(rootId) {
    ensureCss();
    const data = window.HSI_PANEL_DATA;
    const root = document.getElementById(rootId || "sec_hsi");
    if (!root || !data) return;

    const m = data.meta || {};
    const cmd = data.command || {};
    const mt = data.metrics || {};
    const tc = data.trend_compass || {};
    const H = data.history_series || {};
    const allConst = data.constituents || [];

    const navSub = document.getElementById("hsi_nav_sub");
    if (navSub) {
      const shortTier = String(cmd.tier_short || cmd.tier_label || "").replace(/^\d档·/, "");
      navSub.textContent = `${fmt(cmd.temp_composite, 1)}\u00B0 ${shortTier} \uFF5C ${esc(m.data_date || "")}`;
    }

    const stInfo = ST_INFO[tc.state] || ST_INFO[2];
    const chgCls = (cmd.pct_chg != null && cmd.pct_chg >= 0) ? "#fca5a5" : "#86efac";
    const tColBright = tempBrightColor(cmd.temp_composite);
    const cbPass = m.circuit_status === "PASS";
    const cbAlertHtml = (m.circuit_alerts && m.circuit_alerts.length)
      ? `<div class="hsi-alert-bar">\uD83D\uDEA8 <b>数据熔断告警：</b>${m.circuit_alerts.map(esc).join(" \uFF5C ")}</div>`
      : "";

    let staleBannerHtml = "";
    if (m.data_date && /^\d{4}-\d{2}-\d{2}$/.test(String(m.data_date))) {
      const p = String(m.data_date).split("-").map(x => parseInt(x, 10));
      const dataUtc = Date.UTC(p[0], p[1] - 1, p[2]);
      const nowD = new Date();
      const todayUtc = Date.UTC(nowD.getFullYear(), nowD.getMonth(), nowD.getDate());
      const diffDays = Math.floor((todayUtc - dataUtc) / 86400000);
      if (diffDays > 5) {
        staleBannerHtml = `<div class="hsi-stale-bar" id="hsi_stale_warn">\uD83D\uDEA8 数据未更新警示：最新交易日为 ${esc(m.data_date)}，距今已超过 ${diffDays} 个自然日（&gt;5天），请检查恒指同步任务或确认港股假期！</div>`;
      }
    }

    const lossW = Number(mt.loss_weight_pct || 0);
    const lossCardCls = lossW >= 10 ? "tint-warn high" : "tint-warn";
    const hiDyCnt = allConst.filter(r => r.dy != null && Number(r.dy) >= 4.0).length;
    const lockActive = cmd.lock_flag && cmd.lock_flag !== "NONE";

    const kpiCardsHtml = `
      <div class="hsi-kpi">
        <div>
          <div class="hsi-kpi-top"><span class="hsi-kpi-name">PE_TTM (全样本)</span><span class="hsi-kpi-wt">权重 40%</span></div>
          <div class="hsi-kpi-val">${fmt(mt.pe_ttm_all, 2)}x <span style="font-size:12px;font-weight:600;color:#64748b">(剔负 ${fmt(mt.pe_ttm_pos, 2)}x)</span></div>
          <div class="hsi-kpi-sub">5Y主锚分位 <b style="color:${tempColor(mt.pe_pct_5y)}">${fmt(mt.pe_pct_5y, 1)}%</b> \uFF5C 10Y辅锚 <b>${fmt(mt.pe_pct_10y, 1)}%</b><br>全历史分位 <b>${fmt(mt.pe_pct_all, 1)}%</b></div>
        </div>
        <div class="hsi-bar-bg"><div class="hsi-bar-fg" style="width:${Math.max(4, Math.min(100, Number(mt.temp_pe || 0)))}%;background:${tempColor(mt.temp_pe)}"></div></div>
      </div>
      <div class="hsi-kpi">
        <div>
          <div class="hsi-kpi-top"><span class="hsi-kpi-name">精校 PB (扣永续债)</span><span class="hsi-kpi-wt">权重 25%</span></div>
          <div class="hsi-kpi-val">${fmt(mt.pb_lf, 2)}x <span style="font-size:12px;font-weight:600;color:#64748b">(原始 ${fmt(mt.pb_raw, 2)}x)</span></div>
          <div class="hsi-kpi-sub">5Y主锚分位 <b style="color:${tempColor(mt.pb_pct_5y)}">${fmt(mt.pb_pct_5y, 1)}%</b> \uFF5C 10Y辅锚 <b>${fmt(mt.pb_pct_10y, 1)}%</b><br>已剔除银行/金融永续债与优先股干扰</div>
        </div>
        <div class="hsi-bar-bg"><div class="hsi-bar-fg" style="width:${Math.max(4, Math.min(100, Number(mt.temp_pb || 0)))}%;background:${tempColor(mt.temp_pb)}"></div></div>
      </div>
      <div class="hsi-kpi tint-green">
        <div>
          <div class="hsi-kpi-top"><span class="hsi-kpi-name">股息率 DY (TTM)</span><span class="hsi-kpi-wt">权重 20%</span></div>
          <div class="hsi-kpi-val" style="color:#059669">${fmt(mt.dy_ttm, 2)}%</div>
          <div class="hsi-kpi-sub">维度温度 <b style="color:${tempColor(mt.temp_dy)}">${fmt(mt.temp_dy, 1)}&deg;</b>（反向分位）<br>5Y分位 <b>${fmt(mt.dy_pct_5y, 1)}%</b> \uFF5C 10Y分位 <b>${fmt(mt.dy_pct_10y, 1)}%</b></div>
        </div>
        <div class="hsi-bar-bg"><div class="hsi-bar-fg" style="width:${Math.max(4, Math.min(100, Number(mt.temp_dy || 0)))}%;background:${tempColor(mt.temp_dy)}"></div></div>
      </div>
      <div class="hsi-kpi tint-blue">
        <div>
          <div class="hsi-kpi-top"><span class="hsi-kpi-name">双锚 ERP（美债 / 中债）</span><span class="hsi-kpi-wt">权重 15%</span></div>
          <div class="hsi-kpi-val" style="font-size:17.5px">美 <span style="color:#059669">${fmtSign(mt.erp_us, 2)}%</span> / 中 <span style="color:#1d4ed8">${fmtSign(mt.erp_cn, 2)}%</span></div>
          <div class="hsi-kpi-sub">US10Y <b>${fmt(mt.us10y_yield, 2)}%</b>(5Y分位${fmt(mt.erp_us_pct_5y, 0)}%) \uFF5C CN10Y <b>${fmt(mt.cn10y_yield, 2)}%</b>(5Y${fmt(mt.erp_cn_pct_5y, 0)}%)<br>双锚综合维度温度 <b style="color:${tempColor(mt.temp_erp)}">${fmt(mt.temp_erp, 1)}&deg;</b></div>
        </div>
        <div class="hsi-bar-bg"><div class="hsi-bar-fg" style="width:${Math.max(4, Math.min(100, Number(mt.temp_erp || 0)))}%;background:${tempColor(mt.temp_erp)}"></div></div>
      </div>
    `;

    const monitorCardsHtml = `
      <div class="hsi-kpi tint-gold">
        <div>
          <div class="hsi-kpi-top"><span class="hsi-kpi-name">隐含 ROE (精校PB / PE)</span><span class="hsi-kpi-wt" style="background:#fef3c7;color:#92400e;">盈利质量</span></div>
          <div class="hsi-kpi-val" style="color:#b45309">${fmt(mt.roe_implied, 2)}%</div>
          <div class="hsi-kpi-sub">普通股股东综合净资产回报率<br>PB_lf ${fmt(mt.pb_lf, 2)}x &divide; PE_all ${fmt(mt.pe_ttm_all, 2)}x</div>
        </div>
      </div>
      <div class="hsi-kpi tint-green">
        <div>
          <div class="hsi-kpi-top"><span class="hsi-kpi-name">股息中债利差 (DY - CN10Y)</span><span class="hsi-kpi-wt" style="background:#dcfce7;color:#15803d;">红利比价</span></div>
          <div class="hsi-kpi-val" style="color:${(mt.dy_spread_cn || 0) >= 1.5 ? "#15803d" : "#0f172a"}">${fmtSign(mt.dy_spread_cn, 2)}%</div>
          <div class="hsi-kpi-sub">恒指股息率 ${fmt(mt.dy_ttm, 2)}% vs 中债10Y ${fmt(mt.cn10y_yield, 2)}%<br>南向红利资金配置吸引力锚尺</div>
        </div>
      </div>
      <div class="hsi-kpi ${lockActive ? "tint-gold" : ""}">
        <div>
          <div class="hsi-kpi-top"><span class="hsi-kpi-name">双保险锁实时状态</span><span class="hsi-kpi-wt" style="background:#e0e7ff;color:#3730a3;">防漂移锁</span></div>
          <div class="hsi-kpi-val" style="font-size:15.5px;color:${cmd.lock_flag === "BOTTOM_VALUE_ANCHOR" ? "#15803d" : (cmd.lock_flag === "TOP_ANTI_EARLY_SELL" ? "#b45309" : "#334155")}">${esc(cmd.lock_flag || "NONE")}</div>
          <div class="hsi-kpi-sub">原始温度 <b>${fmt(cmd.temp_raw, 1)}&deg;</b> &rarr; 合成 <b>${fmt(cmd.temp_composite, 1)}&deg;</b><br>全史触发：底锁 <b>${esc(mt.bottom_lock_days || 0)}日</b> / 顶锁 <b>${esc(mt.top_lock_days || 0)}日</b></div>
        </div>
      </div>
      <div class="hsi-kpi ${lossCardCls}">
        <div>
          <div class="hsi-kpi-top"><span class="hsi-kpi-name">\u26A0\uFE0F 亏损股权重占比</span><span class="hsi-kpi-wt" style="background:#fee2e2;color:#b91c1c;">盈利体检</span></div>
          <div class="hsi-kpi-val" style="color:${lossW >= 10 ? "#b91c1c" : "#b45309"}">${fmt(lossW, 2)}% <span style="font-size:12.5px;font-weight:700;color:#475569">(${esc(mt.loss_stock_count || 0)}只)</span></div>
          <div class="hsi-kpi-sub">全样本调和 PE 已纳入亏损股拖累<br>剔负 PE_pos 对照：<b>${fmt(mt.pe_ttm_pos, 2)}x</b></div>
        </div>
      </div>
    `;

    const nodesHtml = (mt.key_nodes || []).map((nd, idx) => {
      const isLast = idx === (mt.key_nodes || []).length - 1;
      const col = tempColor(nd.temp);
      const lkChip = nd.lock === "BOTTOM_VALUE_ANCHOR"
        ? '<span class="hsi-lock-chip bot">底锁</span>'
        : (nd.lock === "TOP_ANTI_EARLY_SELL" ? '<span class="hsi-lock-chip top">顶锁</span>' : "");
      return `
        <div class="hsi-node ${isLast ? "now" : ""}">
          <div class="hsi-node-lbl"><span>${esc(nd.label)}</span>${lkChip}</div>
          <div class="hsi-node-dt">${esc(nd.d)} \uFF5C 恒指 ${fmt(nd.px, 2)}</div>
          <div class="hsi-node-temp" style="color:${col}">${fmt(nd.temp, 1)}&deg; <span style="font-size:11px;font-weight:700">${esc(nd.tier)}</span></div>
          <div class="hsi-node-meta">
            PE ${fmt(nd.pe, 2)}x (5Y ${fmt(nd.pe_p5y, 0)}% / 10Y ${fmt(nd.pe_p10y, 0)}%)<br>
            PB ${fmt(nd.pb, 2)} vs 原始${fmt(nd.pb_raw, 2)} \uFF5C DY ${fmt(nd.dy, 2)}% \uFF5C ROE ${fmt(nd.roe, 1)}%<br>
            美ERP ${fmtSign(nd.erp_us, 2)}% \uFF5C 中ERP ${fmtSign(nd.erp_cn, 2)}%
          </div>
        </div>
      `;
    }).join("");

    root.innerHTML = `
      ${staleBannerHtml}
      <!-- 1. 顶部决策指令卡 -->
      <div class="hsi-cmd">
        <div class="hsi-cmd-top">
          <div>
            <div class="hsi-title">
              \uD83C\uDFDB\uFE0F 恒生指数（HSI · 港股核心蓝筹）独立估值指挥舱
              <span class="hsi-badge ${tierBadgeCls(cmd.tier_num)}">${esc(cmd.tier_label || "-")}</span>
              ${lockBadgeHtml(cmd.lock_flag)}
              <span class="hsi-badge">${esc(m.constituent_cnt || allConst.length)}只成分股</span>
              <span class="hsi-badge ${cbPass ? "ok" : "danger"}">${cbPass ? "熔断校验 PASS" : "熔断告警"}</span>
            </div>
            <div class="hsi-sub">
              最新数据日：<b>${esc(m.data_date || "-")}</b> \uFF5C 推送时间：<b>${esc(m.pushed_at_bjt || m.generated_at_bjt || "-")}</b> BJT \uFF5C 全历史：<b>${esc(m.start_date || "2012-10-22")} ~ ${esc(m.data_date || "-")}</b>（共 <b>${esc(m.total_trading_days || "-")}</b> 港股交易日） \uFF5C 权重覆盖：<b>${fmt(m.weight_coverage_pct, 2)}%</b><br>
              估值口径：${esc(m.model_spec || "PE_5Y(40%) + 精校PB_5Y(25%) + DY反向_5Y(20%) + 双锚ERP反向_5Y(15%) + 双保险锁")}
            </div>
          </div>
        </div>
        <div class="hsi-cmd-row">
          <div class="hsi-cmd-box">
            <div class="hsi-cmd-lbl">
              <span>综合估值温度（0&deg;–100&deg;，原值 ${fmt(cmd.temp_raw, 1)}&deg;）</span>
              <span style="color:#fde68a;font-weight:700">${esc(cmd.short_action || "")}</span>
            </div>
            <div class="hsi-temp-line">
              <span class="hsi-temp-big" style="color:${tColBright}">${fmt(cmd.temp_composite, 1)}&deg;</span>
              <span class="hsi-tier-txt" style="color:${tColBright}">${esc(cmd.tier_label || "-")}</span>
            </div>
            <div class="hsi-cmd-foot">
              恒指收盘：<b>${fmt(cmd.close, 2)}</b>（日涨跌 <b style="color:${chgCls}">${fmtSign(cmd.pct_chg, 2)}%</b>）\uFF5C 10Y美债 <b>${fmt(mt.us10y_yield, 2)}%</b> / 10Y中债 <b>${fmt(mt.cn10y_yield, 2)}%</b>
            </div>
          </div>
          <div class="hsi-cmd-box">
            <div class="hsi-cmd-lbl"><span>定投 / 仓位执行指令与双保险锁研判</span><span style="color:#bfdbfe">${esc(cmd.lock_label || "")}</span></div>
            <div class="hsi-cmd-val">${esc(cmd.action_advice || "-")}</div>
            <div class="hsi-cmd-foot">\uD83E\uDDED <b>估值 &times; 趋势共振：</b>${esc(cmd.rhythm_tip || "-")}</div>
          </div>
        </div>
        ${cbAlertHtml}
      </div>

      <!-- 2. 四维核心估值卡（PE 40% + 精校PB 25% + DY 20% + 双锚ERP 15%） -->
      <div class="hsi-kpi-grid">${kpiCardsHtml}</div>

      <!-- 2.5 深度监控卡（隐含ROE / 股息中债利差 / 双保险锁统计 / 亏损股权重占比） -->
      <div class="hsi-mon-grid">${monitorCardsHtml}</div>

      <!-- 3. 四维趋势罗盘 -->
      <div class="hsi-tc-strip" style="border-left-color:${stInfo.border}">
        <div class="hsi-tc-top">
          <div class="hsi-tc-badges">
            <span style="font-size:13.5px;font-weight:800;color:#0f172a;">\uD83E\uDDED 恒生指数四维趋势罗盘</span>
            <span class="hsi-tag ${stInfo.cls}">${stInfo.txt}</span>
          </div>
          <div class="hsi-tc-rhythm">${esc(tc.rhythm_tip || "")}</div>
        </div>
        <div class="hsi-tc-metrics">
          <div class="hsi-m">
            <div class="k">收盘点位 vs 均线通道</div>
            <div class="v">${fmt(cmd.close, 2)}</div>
            <div class="s">MA20: ${fmt(tc.ma20, 1)} \uFF5C MA60: <b>${fmt(tc.ma60, 1)}</b> \uFF5C MA200: <b>${fmt(tc.ma200, 1)}</b></div>
          </div>
          <div class="hsi-m">
            <div class="k">MA200 牛熊乖离度</div>
            <div class="v" style="color:${(tc.bias200_pct || 0) >= 0 ? "#15803d" : "#1d4ed8"}">${fmtSign(tc.bias200_pct, 2)}%</div>
            <div class="s">近5年乖离分位：<b>${fmt(tc.bias200_pct_5y, 1)}%</b></div>
          </div>
          <div class="hsi-m">
            <div class="k">252日滚动回撤 &amp; 区间位置</div>
            <div class="v" style="color:#dc2626">${fmt(tc.dd252_pct, 2)}%</div>
            <div class="s">近1年高低点位置：<b>${fmt(tc.pos252_pct, 1)}%</b></div>
          </div>
          <div class="hsi-m">
            <div class="k">252日年化实现波动率</div>
            <div class="v">${fmt(tc.vol252_pct, 1)}%</div>
            <div class="s">港股离岸核心宽基，双锚择时守纪律</div>
          </div>
        </div>
      </div>

      <!-- 4. 历史温度与估值交互双轴图 -->
      <div class="hsi-card">
        <div class="hsi-card-h">
          <span>\uD83D\uDCC8 恒生指数点位 vs 综合温度（2012–至今 14年双轴交互 · 悬停/滑动查任意日）</span>
          <div class="hsi-btn-grp">
            <div class="hsi-seg" role="group" aria-label="温度模式切换">
              <button type="button" class="hsi-btn temp ${activeTempMode === "comp" ? "active" : ""}" data-hsitemp="comp">双锁合成温度</button>
              <button type="button" class="hsi-btn temp ${activeTempMode === "raw" ? "active" : ""}" data-hsitemp="raw">原始5Y温度</button>
            </div>
            <button type="button" class="hsi-btn ${showMaOnMain ? "active" : ""}" id="hsi_toggle_ma">均线 MA60/200</button>
            <button type="button" class="hsi-btn rng ${activeDaysLimit === 252 ? "active" : ""}" data-hsidays="252">1年</button>
            <button type="button" class="hsi-btn rng ${activeDaysLimit === 756 ? "active" : ""}" data-hsidays="756">3年</button>
            <button type="button" class="hsi-btn rng ${activeDaysLimit === 1260 ? "active" : ""}" data-hsidays="1260">5年</button>
            <button type="button" class="hsi-btn rng ${activeDaysLimit === 2520 ? "active" : ""}" data-hsidays="2520">10年</button>
            <button type="button" class="hsi-btn rng ${activeDaysLimit === 0 ? "active" : ""}" data-hsidays="0">全历史</button>
          </div>
        </div>
        <div class="hsi-legend">
          <span><i style="background:#0f172a"></i>恒指点位(左轴)</span>
          <span><i style="background:#ea580c"></i><span id="hsi_temp_leg_txt">${activeTempMode === "raw" ? "原始5Y温度" : "综合温度(含双锁)"} 0&deg;–100&deg;(右轴)</span></span>
          <span><i style="background:#0284c7"></i>MA60</span>
          <span><i style="background:#7c3aed"></i>MA200(虚线)</span>
          <span><i style="background:#10b981"></i>底缘绿条=底锁触发</span>
          <span><i style="background:#f59e0b"></i>顶缘橙条=顶锁触发</span>
        </div>
        <div class="hsi-readout" id="hsi_main_rd">加载历史估值序列...</div>
        <div class="hsi-cv-wrap"><canvas id="hsi_main_cv"></canvas></div>

        <div style="border-top:1px dashed #e2e8f0;margin:12px 0 10px;"></div>
        <div class="hsi-controls">
          <div class="hsi-btn-grp">
            <button type="button" class="hsi-btn sub ${activeSubMode === "pe_pb" ? "active" : ""}" data-hsisub="pe_pb">PE &amp; 精校/原始PB</button>
            <button type="button" class="hsi-btn sub ${activeSubMode === "dy_roe" ? "active" : ""}" data-hsisub="dy_roe">股息率 DY / 股息利差 / ROE</button>
            <button type="button" class="hsi-btn sub ${activeSubMode === "erp_dual" ? "active" : ""}" data-hsisub="erp_dual">双锚 ERP (美债 / 中债)</button>
            <button type="button" class="hsi-btn sub ${activeSubMode === "loss_w" ? "active" : ""}" data-hsisub="loss_w">亏损股权重占比</button>
          </div>
          <span class="hsi-pill">主图 / 子图游标同步联动</span>
        </div>
        <div class="hsi-legend" id="hsi_sub_legend"></div>
        <div class="hsi-readout" id="hsi_sub_rd">加载子图指标...</div>
        <div class="hsi-cv-wrap sub"><canvas id="hsi_sub_cv"></canvas></div>
      </div>

      <!-- 5. 历史关键高低点对照表 -->
      <div class="hsi-card">
        <div class="hsi-card-h">
          <span>\uD83C\uDFAF 恒生指数历史关键高低点复盘对照（2015–至今 跨周期锚点检验）</span>
          <span class="hsi-pill gold">15大时代 / 16破净底 / 18顶 / 20疫情底 / 21顶 / 22极端底 / 24探底 / 最新</span>
        </div>
        <div class="hsi-nodes-grid">${nodesHtml}</div>
      </div>

      <!-- 6. 最新成分股明细表 -->
      <div class="hsi-card">
        <div class="hsi-card-h">
          <span>\uD83D\uDCCB 最新交易日（${esc(m.data_date || "-")}）恒生指数成分股估值明细（统一港币 HKD · 点击表头排序）</span>
          <span class="hsi-pill green" id="hsi_const_count">共 ${esc(allConst.length)} 只成分股</span>
        </div>
        <div class="hsi-toolbar">
          <div class="hsi-btn-grp">
            <button type="button" class="hsi-btn ${activeTableMode === "top15" ? "active" : ""}" data-hsitbl="top15">前 15 大权重股</button>
            <button type="button" class="hsi-btn ${activeTableMode === "all" ? "active" : ""}" data-hsitbl="all">全部 ${allConst.length} 只成分股</button>
            <button type="button" class="hsi-btn ${activeTableMode === "high_dy" ? "active" : ""}" data-hsitbl="high_dy">高息股 DY&ge;4% (${hiDyCnt}只)</button>
            <button type="button" class="hsi-btn ${activeTableMode === "loss" ? "active" : ""}" data-hsitbl="loss">仅看亏损股 (${esc(mt.loss_stock_count || 0)}只)</button>
          </div>
          <input class="hsi-search" id="hsi_const_search" type="text" placeholder="筛选代码 / 名称 / 财报期..." value="${esc(tableSearchQ)}" />
        </div>
        <div class="hsi-tbl-wrap">
          <table class="hsi-tbl">
            <thead><tr>
              <th data-hsik="rk">排名</th>
              <th class="l" data-hsik="c">代码</th>
              <th class="l" data-hsik="n">名称</th>
              <th data-hsik="w">权重%</th>
              <th data-hsik="px">现价(HKD)</th>
              <th data-hsik="mc" title="按港股收盘价 × 全公司总股本折算的 H 股隐含总市值（HKD）">H股隐含总市值(亿)</th>
              <th data-hsik="np">TTM归母(亿)</th>
              <th data-hsik="eq">精校净资产(亿)</th>
              <th data-hsik="pe">PE_TTM</th>
              <th data-hsik="pb">精校PB</th>
              <th data-hsik="pb_raw">原始PB</th>
              <th data-hsik="dy">股息率DY%</th>
              <th class="l" data-hsik="q">最新PIT财报(公告日)</th>
            </tr></thead>
            <tbody id="hsi_const_tbody"></tbody>
          </table>
        </div>
      </div>

      <div class="hsi-foot">
        <b>\uD83D\uDD0D 审计口径透明回执：</b>恒生指数估值数仓采用纯港币 HKD 同币种闭环（零二次汇率误差），每日成分优先取米筐 159920.XSHE 实物 PCF 保持全历史口径一致、缺失日补充上交所 513600.XSHG（严格校验 XML 真实交易日标签），已剔除 02909/02963/00823 并无缝衔接 2014 年腾讯拆股临时代码 02988&rarr;00700。精校 PB 扣除银行/金融股永续债与优先股（other_equity_instruments，季报未单列时最多向前回溯 4 个财报季/15个月继承），股息率采用滚动 380 天窗口并按财报归属槽位（MM-DD）去重防跨年除净日微漂双计/漏计；综合温度由近 5 年主锚四维加权（PE 40% + 精校PB 25% + DY反向 20% + 美债/中债双ERP反向 15%）并辅以 10 年辅锚对照与双保险锁（底锁 <code>BOTTOM_VALUE_ANCHOR</code>：0&lt;PB&le;1.0且DY&ge;4.2% 或 0&lt;PE&le;8.8x 时锁顶 &le;20&deg; 归入 1档·极度低估；顶锁 <code>TOP_ANTI_EARLY_SELL</code>：原温度&gt;80&deg;但0&lt;PE&lt;12x且美债ERP未破5Y均值-1&sigma;时锁顶 &le;78&deg;）。
      </div>
    `;

    updateSubLegend();
    renderConstituentRows(data);

    // 绑定控件交互
    root.querySelectorAll(".hsi-btn[data-hsitemp]").forEach(btn => {
      btn.addEventListener("click", () => {
        activeTempMode = btn.getAttribute("data-hsitemp") || "comp";
        root.querySelectorAll(".hsi-btn[data-hsitemp]").forEach(b => b.classList.toggle("active", b === btn));
        const legTxt = document.getElementById("hsi_temp_leg_txt");
        if (legTxt) {
          legTxt.innerHTML = (activeTempMode === "raw" ? "原始5Y温度" : "综合温度(含双锁)") + " 0&deg;–100&deg;(右轴)";
        }
        drawMainChart(H);
        const curIdx = (hoverIdx !== null && hoverIdx >= getRangeStart(H) && hoverIdx < (H.d || []).length)
          ? hoverIdx : ((H.d || []).length - 1);
        updateReadouts(H, curIdx);
      });
    });

    const btnMa = document.getElementById("hsi_toggle_ma");
    if (btnMa) {
      btnMa.addEventListener("click", () => {
        showMaOnMain = !showMaOnMain;
        btnMa.classList.toggle("active", showMaOnMain);
        drawMainChart(H);
      });
    }

    root.querySelectorAll(".hsi-btn[data-hsidays]").forEach(btn => {
      btn.addEventListener("click", () => {
        activeDaysLimit = parseInt(btn.getAttribute("data-hsidays") || "0", 10) || 0;
        hoverIdx = null;
        root.querySelectorAll(".hsi-btn[data-hsidays]").forEach(b => b.classList.toggle("active", b === btn));
        drawMainChart(H);
        drawSubChart(H);
      });
    });

    root.querySelectorAll(".hsi-btn[data-hsisub]").forEach(btn => {
      btn.addEventListener("click", () => {
        activeSubMode = btn.getAttribute("data-hsisub") || "pe_pb";
        root.querySelectorAll(".hsi-btn[data-hsisub]").forEach(b => b.classList.toggle("active", b === btn));
        updateSubLegend();
        drawSubChart(H);
        const curIdx = (hoverIdx !== null && hoverIdx >= getRangeStart(H) && hoverIdx < (H.d || []).length)
          ? hoverIdx : ((H.d || []).length - 1);
        updateReadouts(H, curIdx);
      });
    });

    root.querySelectorAll(".hsi-btn[data-hsitbl]").forEach(btn => {
      btn.addEventListener("click", () => {
        activeTableMode = btn.getAttribute("data-hsitbl") || "top15";
        root.querySelectorAll(".hsi-btn[data-hsitbl]").forEach(b => b.classList.toggle("active", b === btn));
        renderConstituentRows(data);
      });
    });

    const searchInp = document.getElementById("hsi_const_search");
    if (searchInp) {
      searchInp.addEventListener("input", e => {
        tableSearchQ = e.target.value || "";
        renderConstituentRows(data);
      });
    }

    root.querySelectorAll("table.hsi-tbl th[data-hsik]").forEach(th => {
      th.addEventListener("click", () => {
        const k = th.getAttribute("data-hsik");
        if (sortKey === k) {
          sortAsc = !sortAsc;
        } else {
          sortKey = k;
          sortAsc = (k === "rk" || k === "c" || k === "n");
        }
        renderConstituentRows(data);
      });
    });

    // 主图与子图游标联动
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

    const mainCv = document.getElementById("hsi_main_cv");
    const subCv = document.getElementById("hsi_sub_cv");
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

  window.renderHsiPanel = function () {
    renderAll("sec_hsi");
  };

  window.addEventListener("resize", () => {
    const pane = document.getElementById("sec_hsi");
    if (pane && pane.classList.contains("active") && window.HSI_PANEL_DATA) {
      renderAll("sec_hsi");
    }
  });

  if (window.HSI_PANEL_DATA) {
    renderAll("sec_hsi");
  }
})();
