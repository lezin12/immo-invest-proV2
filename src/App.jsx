import { useState, useCallback, useMemo } from "react";

// ─── PALETTE & STYLES ────────────────────────────────────────────────────────
const css = `
  @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Mono:wght@300;400;500&family=DM+Sans:wght@300;400;500&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --bg: #0a0c10;
    --surface: #111318;
    --surface2: #181b22;
    --surface3: #1e222c;
    --border: #252932;
    --border2: #2e3340;
    --gold: #c9a84c;
    --gold2: #e8c97a;
    --gold-dim: rgba(201,168,76,0.12);
    --gold-glow: rgba(201,168,76,0.25);
    --green: #3ecf8e;
    --green-dim: rgba(62,207,142,0.12);
    --red: #f05b5b;
    --red-dim: rgba(240,91,91,0.12);
    --blue: #5b9cf0;
    --blue-dim: rgba(91,156,240,0.12);
    --orange: #f0955b;
    --text: #e8eaf0;
    --text2: #9aa0b0;
    --text3: #5a6070;
    --radius: 12px;
    --radius-sm: 8px;
  }

  body { background: var(--bg); color: var(--text); font-family: 'DM Sans', sans-serif; font-size: 14px; line-height: 1.6; }

  .app { display: flex; min-height: 100vh; }

  /* SIDEBAR */
  .sidebar {
    width: 240px; min-height: 100vh; background: var(--surface);
    border-right: 1px solid var(--border); display: flex; flex-direction: column;
    position: fixed; left: 0; top: 0; z-index: 100;
  }
  .sidebar-logo {
    padding: 24px 20px 20px; border-bottom: 1px solid var(--border);
    font-family: 'Syne', sans-serif; font-weight: 800; font-size: 16px;
    letter-spacing: -0.02em;
  }
  .logo-accent { color: var(--gold); }
  .logo-sub { font-family: 'DM Mono', monospace; font-size: 10px; color: var(--text3); font-weight: 300; margin-top: 2px; letter-spacing: 0.1em; }

  .sidebar-nav { flex: 1; padding: 12px 12px; overflow-y: auto; }
  .nav-section-label { font-family: 'DM Mono', monospace; font-size: 9px; letter-spacing: 0.15em; color: var(--text3); padding: 12px 8px 6px; text-transform: uppercase; }
  .nav-item {
    display: flex; align-items: center; gap: 10px; padding: 9px 12px;
    border-radius: var(--radius-sm); cursor: pointer; margin-bottom: 2px;
    color: var(--text2); font-size: 13px; font-weight: 400; transition: all 0.15s;
    border: 1px solid transparent;
  }
  .nav-item:hover { background: var(--surface2); color: var(--text); }
  .nav-item.active { background: var(--gold-dim); color: var(--gold); border-color: rgba(201,168,76,0.2); }
  .nav-icon { font-size: 15px; width: 18px; text-align: center; }

  .sidebar-portfolio {
    padding: 16px; border-top: 1px solid var(--border);
  }
  .portfolio-summary { background: var(--surface2); border: 1px solid var(--border); border-radius: var(--radius); padding: 12px; }
  .ps-label { font-family: 'DM Mono', monospace; font-size: 9px; color: var(--text3); letter-spacing: 0.1em; margin-bottom: 6px; }
  .ps-value { font-family: 'Syne', sans-serif; font-size: 18px; font-weight: 700; color: var(--gold); }
  .ps-sub { font-size: 11px; color: var(--text3); margin-top: 2px; }

  /* MAIN */
  .main { margin-left: 240px; flex: 1; min-height: 100vh; }
  .topbar {
    height: 60px; background: var(--surface); border-bottom: 1px solid var(--border);
    display: flex; align-items: center; justify-content: space-between;
    padding: 0 28px; position: sticky; top: 0; z-index: 50;
  }
  .topbar-title { font-family: 'Syne', sans-serif; font-weight: 700; font-size: 16px; }
  .topbar-sub { font-size: 12px; color: var(--text3); margin-top: 1px; }
  .topbar-actions { display: flex; gap: 8px; }

  .content { padding: 28px; }

  /* BUTTONS */
  .btn {
    display: inline-flex; align-items: center; gap: 6px;
    padding: 8px 16px; border-radius: var(--radius-sm); font-size: 13px;
    font-weight: 500; cursor: pointer; border: none; transition: all 0.15s; font-family: 'DM Sans', sans-serif;
  }
  .btn-primary { background: var(--gold); color: #0a0c10; }
  .btn-primary:hover { background: var(--gold2); }
  .btn-outline { background: transparent; color: var(--text2); border: 1px solid var(--border2); }
  .btn-outline:hover { background: var(--surface2); color: var(--text); }
  .btn-ghost { background: transparent; color: var(--text2); }
  .btn-ghost:hover { color: var(--text); }
  .btn-sm { padding: 5px 10px; font-size: 12px; }
  .btn-danger { background: var(--red-dim); color: var(--red); border: 1px solid rgba(240,91,91,0.2); }

  /* CARDS */
  .card {
    background: var(--surface); border: 1px solid var(--border);
    border-radius: var(--radius); padding: 20px; margin-bottom: 16px;
  }
  .card-header { display: flex; align-items: center; justify-content: space-between; margin-bottom: 16px; }
  .card-title { font-family: 'Syne', sans-serif; font-weight: 700; font-size: 14px; display: flex; align-items: center; gap: 8px; }
  .card-title-icon { font-size: 16px; }

  /* GRID */
  .grid-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
  .grid-3 { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 16px; }
  .grid-4 { display: grid; grid-template-columns: repeat(4, 1fr); gap: 12px; }

  /* FORM */
  .form-group { margin-bottom: 14px; }
  .form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
  .form-row-3 { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 12px; }
  label { display: block; font-size: 11px; color: var(--text2); margin-bottom: 5px; font-family: 'DM Mono', monospace; letter-spacing: 0.04em; }
  .input-wrap { position: relative; }
  input, select {
    width: 100%; background: var(--surface2); border: 1px solid var(--border2);
    border-radius: var(--radius-sm); padding: 8px 12px; color: var(--text); font-size: 13px;
    font-family: 'DM Sans', sans-serif; transition: border-color 0.15s; outline: none;
  }
  input:focus, select:focus { border-color: var(--gold); }
  .input-unit {
    position: absolute; right: 10px; top: 50%; transform: translateY(-50%);
    font-family: 'DM Mono', monospace; font-size: 11px; color: var(--text3); pointer-events: none;
  }
  input.has-unit { padding-right: 32px; }
  select option { background: var(--surface2); }

  /* KPI CARDS */
  .kpi-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 12px; margin-bottom: 20px; }
  .kpi-card {
    background: var(--surface); border: 1px solid var(--border);
    border-radius: var(--radius); padding: 16px 18px;
    transition: border-color 0.2s;
  }
  .kpi-card:hover { border-color: var(--border2); }
  .kpi-card.positive { border-left: 3px solid var(--green); }
  .kpi-card.negative { border-left: 3px solid var(--red); }
  .kpi-card.neutral { border-left: 3px solid var(--gold); }
  .kpi-card.info { border-left: 3px solid var(--blue); }
  .kpi-label { font-family: 'DM Mono', monospace; font-size: 10px; color: var(--text3); letter-spacing: 0.08em; margin-bottom: 8px; }
  .kpi-value { font-family: 'Syne', sans-serif; font-size: 24px; font-weight: 800; line-height: 1; }
  .kpi-value.green { color: var(--green); }
  .kpi-value.red { color: var(--red); }
  .kpi-value.gold { color: var(--gold); }
  .kpi-value.blue { color: var(--blue); }
  .kpi-sub { font-size: 11px; color: var(--text3); margin-top: 4px; }

  /* SCORE */
  .score-ring-wrap { display: flex; align-items: center; gap: 20px; }
  .score-details { flex: 1; }
  .score-item { display: flex; align-items: center; justify-content: space-between; padding: 6px 0; border-bottom: 1px solid var(--border); }
  .score-item:last-child { border-bottom: none; }
  .score-label { font-size: 12px; color: var(--text2); }
  .score-badge { font-family: 'DM Mono', monospace; font-size: 11px; padding: 2px 8px; border-radius: 4px; }
  .score-badge.good { background: var(--green-dim); color: var(--green); }
  .score-badge.warn { background: rgba(240,149,91,0.12); color: var(--orange); }
  .score-badge.bad { background: var(--red-dim); color: var(--red); }
  .score-badge.neutral { background: var(--gold-dim); color: var(--gold); }

  /* AMORTIZATION TABLE */
  .table-wrap { overflow-x: auto; }
  table { width: 100%; border-collapse: collapse; font-size: 12px; }
  th { font-family: 'DM Mono', monospace; font-size: 10px; color: var(--text3); letter-spacing: 0.08em; padding: 8px 12px; text-align: right; border-bottom: 1px solid var(--border2); white-space: nowrap; }
  th:first-child { text-align: left; }
  td { padding: 7px 12px; text-align: right; border-bottom: 1px solid var(--border); font-family: 'DM Mono', monospace; }
  td:first-child { text-align: left; color: var(--text2); }
  tr:hover td { background: var(--surface2); }
  tr:last-child td { border-bottom: none; }
  .td-green { color: var(--green); }
  .td-red { color: var(--red); }
  .td-gold { color: var(--gold); }

  /* CHART */
  .chart-container { width: 100%; position: relative; }
  .chart-bars { display: flex; align-items: flex-end; gap: 3px; height: 140px; padding: 0 0 20px; }
  .chart-bar-wrap { flex: 1; display: flex; flex-direction: column; align-items: center; gap: 2px; height: 100%; justify-content: flex-end; }
  .chart-bar { width: 100%; border-radius: 3px 3px 0 0; transition: opacity 0.2s; position: relative; min-height: 2px; }
  .chart-bar:hover { opacity: 0.8; }
  .chart-bar.positive { background: linear-gradient(to top, rgba(62,207,142,0.6), rgba(62,207,142,0.9)); }
  .chart-bar.negative { background: linear-gradient(to top, rgba(240,91,91,0.6), rgba(240,91,91,0.9)); }
  .chart-label { font-family: 'DM Mono', monospace; font-size: 8px; color: var(--text3); white-space: nowrap; }

  /* ALERT */
  .alert { display: flex; gap: 10px; padding: 12px 14px; border-radius: var(--radius-sm); margin-bottom: 10px; font-size: 13px; }
  .alert.warn { background: rgba(240,149,91,0.1); border: 1px solid rgba(240,149,91,0.2); color: var(--orange); }
  .alert.success { background: var(--green-dim); border: 1px solid rgba(62,207,142,0.2); color: var(--green); }
  .alert.info { background: var(--blue-dim); border: 1px solid rgba(91,156,240,0.2); color: var(--blue); }
  .alert.error { background: var(--red-dim); border: 1px solid rgba(240,91,91,0.2); color: var(--red); }

  /* TABS */
  .tabs { display: flex; gap: 2px; background: var(--surface2); border-radius: var(--radius-sm); padding: 3px; margin-bottom: 20px; width: fit-content; }
  .tab {
    padding: 6px 16px; border-radius: 6px; cursor: pointer; font-size: 12px;
    color: var(--text3); transition: all 0.15s; font-weight: 500;
  }
  .tab.active { background: var(--surface); color: var(--text); box-shadow: 0 1px 3px rgba(0,0,0,0.3); }

  /* SCENARIO COMPARE */
  .scenario-row { display: flex; align-items: stretch; gap: 12px; margin-bottom: 12px; }
  .scenario-card {
    flex: 1; background: var(--surface2); border: 1px solid var(--border);
    border-radius: var(--radius); padding: 16px;
  }
  .scenario-card.highlight { border-color: var(--gold); background: var(--gold-dim); }
  .scenario-name { font-family: 'Syne', sans-serif; font-weight: 700; font-size: 13px; margin-bottom: 10px; }

  /* PROPERTY LIST */
  .property-item {
    display: flex; align-items: center; gap: 14px; padding: 14px 16px;
    background: var(--surface2); border: 1px solid var(--border);
    border-radius: var(--radius); margin-bottom: 8px; cursor: pointer; transition: all 0.15s;
  }
  .property-item:hover { border-color: var(--gold); }
  .property-item.active { border-color: var(--gold); background: var(--gold-dim); }
  .property-icon { width: 40px; height: 40px; border-radius: 8px; background: var(--surface3); display: flex; align-items: center; justify-content: center; font-size: 18px; }
  .property-name { font-weight: 600; font-size: 13px; }
  .property-loc { font-size: 11px; color: var(--text3); margin-top: 2px; }
  .property-kpi { text-align: right; }
  .property-yield { font-family: 'Syne', sans-serif; font-weight: 700; font-size: 16px; color: var(--green); }
  .property-cf { font-size: 11px; color: var(--text3); }

  /* SECTION HEADER */
  .section-header { display: flex; align-items: center; justify-content: space-between; margin-bottom: 20px; }
  .section-title { font-family: 'Syne', sans-serif; font-weight: 800; font-size: 20px; }
  .section-sub { font-size: 12px; color: var(--text3); margin-top: 3px; }

  /* DIVIDER */
  .divider { height: 1px; background: var(--border); margin: 16px 0; }

  /* BADGE */
  .badge { display: inline-flex; align-items: center; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 500; }
  .badge-gold { background: var(--gold-dim); color: var(--gold); }
  .badge-green { background: var(--green-dim); color: var(--green); }
  .badge-red { background: var(--red-dim); color: var(--red); }
  .badge-blue { background: var(--blue-dim); color: var(--blue); }

  /* RECOMMENDATION */
  .rec-item { display: flex; gap: 12px; padding: 12px; background: var(--surface2); border-radius: var(--radius-sm); margin-bottom: 8px; border: 1px solid var(--border); }
  .rec-icon { width: 28px; height: 28px; border-radius: 6px; display: flex; align-items: center; justify-content: center; font-size: 14px; flex-shrink: 0; }
  .rec-text { font-size: 13px; color: var(--text2); }
  .rec-text strong { color: var(--text); display: block; margin-bottom: 2px; font-size: 12px; }

  /* SVG CHART */
  .svg-chart { width: 100%; }

  /* PROGRESS BAR */
  .progress-wrap { margin-bottom: 12px; }
  .progress-header { display: flex; justify-content: space-between; margin-bottom: 5px; font-size: 12px; }
  .progress-bar { height: 6px; background: var(--surface3); border-radius: 3px; overflow: hidden; }
  .progress-fill { height: 100%; border-radius: 3px; transition: width 0.5s; }

  /* MODAL OVERLAY */
  .modal-overlay { position: fixed; inset: 0; background: rgba(0,0,0,0.7); z-index: 200; display: flex; align-items: center; justify-content: center; padding: 20px; }
  .modal { background: var(--surface); border: 1px solid var(--border2); border-radius: 16px; padding: 28px; width: 100%; max-width: 640px; max-height: 90vh; overflow-y: auto; }
  .modal-header { display: flex; align-items: center; justify-content: space-between; margin-bottom: 20px; }
  .modal-title { font-family: 'Syne', sans-serif; font-weight: 800; font-size: 18px; }

  /* EMPTY STATE */
  .empty-state { text-align: center; padding: 60px 20px; color: var(--text3); }
  .empty-icon { font-size: 48px; margin-bottom: 16px; }
  .empty-title { font-family: 'Syne', sans-serif; font-size: 18px; color: var(--text2); margin-bottom: 8px; }

  /* SCROLLBAR */
  ::-webkit-scrollbar { width: 6px; height: 6px; }
  ::-webkit-scrollbar-track { background: transparent; }
  ::-webkit-scrollbar-thumb { background: var(--border2); border-radius: 3px; }

  /* TOOLTIP */
  .tooltip { position: relative; cursor: help; }
  .tooltip::after { content: attr(data-tip); position: absolute; bottom: 100%; left: 50%; transform: translateX(-50%); background: var(--surface3); color: var(--text); font-size: 11px; padding: 5px 8px; border-radius: 6px; white-space: nowrap; border: 1px solid var(--border2); opacity: 0; pointer-events: none; transition: opacity 0.15s; z-index: 10; }
  .tooltip:hover::after { opacity: 1; }

  /* DUAL COLUMN LAYOUT */
  .dual-col { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; }
  .triple-col { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 16px; }

  @media (max-width: 1200px) {
    .kpi-grid { grid-template-columns: repeat(2, 1fr); }
    .grid-4 { grid-template-columns: repeat(2, 1fr); }
  }
`;

// ─── UTILITIES ────────────────────────────────────────────────────────────────
const fmt = (n, dec = 0) =>
  n == null || isNaN(n)
    ? "—"
    : n.toLocaleString("fr-FR", { minimumFractionDigits: dec, maximumFractionDigits: dec });
const fmtEur = (n, dec = 0) => (n == null || isNaN(n) ? "—" : fmt(n, dec) + " €");
const fmtPct = (n, dec = 2) => (n == null || isNaN(n) ? "—" : fmt(n, dec) + " %");
const fmtSign = (n) => (n >= 0 ? "+" : "") + fmtEur(n);

// ─── CORE CALCULATIONS ────────────────────────────────────────────────────────
function calcMensualite(capital, taux_annuel, duree_ans) {
  if (capital <= 0 || duree_ans <= 0) return 0;
  if (taux_annuel === 0) return capital / (duree_ans * 12);
  const r = taux_annuel / 100 / 12;
  const n = duree_ans * 12;
  return (capital * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
}

function buildAmortTable(capital, taux_annuel, duree_ans, assurance_mens) {
  const rows = [];
  let restant = capital;
  const r = taux_annuel / 100 / 12;
  const n = duree_ans * 12;
  const mensualite = calcMensualite(capital, taux_annuel, duree_ans);
  let totalInterets = 0;
  let totalCapital = 0;

  for (let i = 1; i <= n; i++) {
    const interets = restant * r;
    const capital_rem = mensualite - interets;
    restant = Math.max(0, restant - capital_rem);
    totalInterets += interets;
    totalCapital += capital_rem;
    rows.push({
      mois: i,
      annee: Math.ceil(i / 12),
      mensualite,
      interets,
      capital_rem,
      assurance: assurance_mens,
      total: mensualite + assurance_mens,
      restant_du: restant,
      totalInterets,
      totalCapital,
    });
  }
  return rows;
}

function calcFiscalite(data) {
  const {
    loyer_brut_annuel,
    charges_totales_annuelles,
    interets_annuels,
    regime,
    tmi,
    ps,
    amortissement_annuel,
  } = data;

  const result = {};
  const taux_total = (tmi + ps) / 100;

  if (regime === "micro-foncier") {
    const revenu_imposable = loyer_brut_annuel * 0.7;
    result.revenu_imposable = revenu_imposable;
    result.impot = revenu_imposable * taux_total;
    result.label = "Micro-foncier (abatt. 30%)";
  } else if (regime === "reel") {
    const charges_deductibles = charges_totales_annuelles + interets_annuels;
    const revenu_imposable = Math.max(0, loyer_brut_annuel - charges_deductibles);
    const deficit = Math.min(0, loyer_brut_annuel - charges_deductibles);
    result.revenu_imposable = revenu_imposable;
    result.deficit = deficit;
    result.impot = revenu_imposable * taux_total;
    result.label = "Régime réel";
  } else if (regime === "lmnp") {
    const charges_deductibles = charges_totales_annuelles + interets_annuels + amortissement_annuel;
    const revenu_imposable = Math.max(0, loyer_brut_annuel - charges_deductibles);
    result.revenu_imposable = revenu_imposable;
    result.impot = revenu_imposable * (ps / 100);
    result.impot_ir = revenu_imposable * (tmi / 100);
    result.label = "LMNP Réel";
  } else if (regime === "micro-bic") {
    const revenu_imposable = loyer_brut_annuel * 0.5;
    result.revenu_imposable = revenu_imposable;
    result.impot = revenu_imposable * taux_total;
    result.label = "Micro-BIC (abatt. 50%)";
  } else if (regime === "sci-is") {
    const benefice = Math.max(0, loyer_brut_annuel - charges_totales_annuelles - interets_annuels - amortissement_annuel);
    const is = benefice <= 42500 ? benefice * 0.15 : 42500 * 0.15 + (benefice - 42500) * 0.25;
    result.revenu_imposable = benefice;
    result.impot = is;
    result.label = "SCI à l'IS";
  } else {
    result.revenu_imposable = 0;
    result.impot = 0;
    result.label = regime;
  }

  return result;
}

function calcPlusValue(data) {
  const { prix_achat, frais_notaire, travaux, duree_detention, taux_revalorisation, frais_revente } = data;
  const prix_achat_total = prix_achat + frais_notaire + travaux;
  const valeur_revente = prix_achat * Math.pow(1 + taux_revalorisation / 100, duree_detention);
  const frais_rev = valeur_revente * (frais_revente / 100);
  const prix_net_vendeur = valeur_revente - frais_rev;
  const plus_value_brute = prix_net_vendeur - prix_achat_total;

  let abattement = 0;
  if (duree_detention > 5 && duree_detention <= 21) {
    abattement = (duree_detention - 5) * 6 / 100;
  } else if (duree_detention === 22) {
    abattement = 0.96;
  } else if (duree_detention > 22) {
    abattement = 1.0;
  }

  let abattement_ps = 0;
  if (duree_detention > 5 && duree_detention <= 21) {
    abattement_ps = (duree_detention - 5) * 1.65 / 100;
  } else if (duree_detention === 22) {
    abattement_ps = 0.2805;
  } else if (duree_detention > 22 && duree_detention <= 30) {
    abattement_ps = 0.2805 + (duree_detention - 22) * 9 / 100;
  } else if (duree_detention > 30) {
    abattement_ps = 1.0;
  }

  const pv_imposable_ir = Math.max(0, plus_value_brute * (1 - abattement));
  const pv_imposable_ps = Math.max(0, plus_value_brute * (1 - abattement_ps));
  const impot_ir = pv_imposable_ir * 0.19;
  const impot_ps = pv_imposable_ps * 0.172;

  return {
    valeur_revente,
    frais_rev,
    prix_net_vendeur,
    plus_value_brute,
    abattement_ir: abattement * 100,
    abattement_ps: abattement_ps * 100,
    pv_imposable_ir,
    pv_imposable_ps,
    impot_ir,
    impot_ps,
    impot_total: impot_ir + impot_ps,
    net_apres_impot: prix_net_vendeur - impot_ir - impot_ps,
  };
}

function calcAll(d) {
  // Cost basis
  const frais_notaire_mt = d.frais_notaire_type === "pct"
    ? d.prix_achat * d.frais_notaire_pct / 100
    : d.frais_notaire_mt;
  const cout_total = d.prix_achat + frais_notaire_mt + d.frais_agence + d.travaux_total;

  // Revenue
  const loyer_annuel = d.loyer_mensuel * 12 * (1 - d.vacance / 100);
  const loyer_brut_annuel = d.loyer_mensuel * 12;
  const charges_recup_annuel = d.charges_recup_mensuel * 12;

  // Charges annuelles
  const gestion_mt = d.gestion_type === "pct"
    ? loyer_annuel * d.gestion_pct / 100
    : d.gestion_mt;
  const charges_annuelles = {
    taxe_fonciere: d.taxe_fonciere,
    copro: d.copro_annuel,
    assurance: d.assurance_pno,
    gestion: gestion_mt,
    entretien: d.entretien_annuel,
    charge_excep: d.charge_excep,
  };
  const total_charges = Object.values(charges_annuelles).reduce((a, b) => a + b, 0);

  // Credit
  const capital_emprunte = d.montant_credit;
  const assurance_mens = d.assurance_type === "pct"
    ? (capital_emprunte * d.assurance_pct / 100) / 12
    : d.assurance_mt;
  const mensualite_credit = calcMensualite(capital_emprunte, d.taux_interet, d.duree_credit);
  const mensualite_totale = mensualite_credit + assurance_mens;
  const amortTable = buildAmortTable(capital_emprunte, d.taux_interet, d.duree_credit, assurance_mens);
  const cout_total_credit = amortTable.length > 0
    ? amortTable[amortTable.length - 1].totalInterets + assurance_mens * amortTable.length
    : 0;
  const interets_annuels_moy = amortTable.length > 0
    ? amortTable.slice(0, Math.min(12, amortTable.length)).reduce((a, r) => a + r.interets, 0)
    : 0;

  // Rentability
  const rentabilite_brute = loyer_brut_annuel / cout_total * 100;
  const rentabilite_nette = (loyer_annuel - total_charges) / cout_total * 100;

  // Fiscalite
  const amortissement_annuel = d.regime === "lmnp" || d.regime === "sci-is"
    ? (d.prix_achat * 0.85) / 25 + d.travaux_total / 10
    : 0;
  const fisc = calcFiscalite({
    loyer_brut_annuel,
    charges_totales_annuelles: total_charges,
    interets_annuels: interets_annuels_moy,
    regime: d.regime,
    tmi: d.tmi,
    ps: d.ps,
    amortissement_annuel,
  });

  const impot_annuel = fisc.impot || 0;
  const rentabilite_nette_nette = (loyer_annuel - total_charges - impot_annuel) / cout_total * 100;
  const rentabilite_apport = d.apport > 0
    ? (loyer_annuel - total_charges - mensualite_totale * 12 - impot_annuel) / d.apport * 100
    : null;

  // Cash-flow
  const cf_mensuel = (loyer_annuel - total_charges - mensualite_totale * 12 - impot_annuel) / 12;
  const cf_annuel = cf_mensuel * 12;

  // Plus-value
  const pv = calcPlusValue({
    prix_achat: d.prix_achat,
    frais_notaire: frais_notaire_mt,
    travaux: d.travaux_total,
    duree_detention: d.duree_detention,
    taux_revalorisation: d.taux_revalorisation,
    frais_revente: d.frais_revente_pct,
  });

  // TRI (Newton approx)
  const apport = d.apport > 0 ? d.apport : cout_total;
  let tri = null;
  try {
    const N = d.duree_detention * 12;
    const cf_ms = cf_mensuel;
    const terminal = pv.net_apres_impot - (capital_emprunte > 0 && amortTable[N - 1] ? amortTable[N - 1].restant_du : 0);
    const f = (r) => {
      let v = -apport;
      for (let i = 1; i <= N; i++) v += cf_ms / Math.pow(1 + r, i);
      v += terminal / Math.pow(1 + r, N);
      return v;
    };
    let r = 0.005;
    for (let i = 0; i < 200; i++) {
      const fr = f(r);
      const dr = (f(r + 0.0001) - fr) / 0.0001;
      if (Math.abs(dr) < 1e-10) break;
      r = r - fr / dr;
      if (r < -0.99 || r > 10) break;
    }
    tri = r * 12 * 100;
  } catch {}

  // VAN
  const tauxActu = 0.04;
  let van = -apport;
  const N_van = d.duree_detention * 12;
  for (let i = 1; i <= N_van; i++) {
    van += cf_mensuel / Math.pow(1 + tauxActu / 12, i);
  }
  van += pv.net_apres_impot / Math.pow(1 + tauxActu / 12, N_van);

  // Taux endettement
  const taux_endettement = d.revenus_mensuels > 0 ? (mensualite_totale / d.revenus_mensuels) * 100 : null;

  // Score
  let score = 50;
  if (rentabilite_brute > 8) score += 15;
  else if (rentabilite_brute > 6) score += 8;
  else if (rentabilite_brute < 4) score -= 15;
  if (cf_mensuel > 200) score += 15;
  else if (cf_mensuel > 0) score += 5;
  else if (cf_mensuel < -300) score -= 20;
  else if (cf_mensuel < 0) score -= 10;
  if (tri !== null && tri > 8) score += 10;
  if (van > 0) score += 5;
  if (d.vacance < 5) score += 5;
  else if (d.vacance > 10) score -= 5;
  score = Math.min(100, Math.max(0, score));

  // Projections
  const projections = [];
  for (let an = 0; an <= Math.min(d.duree_credit, 30); an++) {
    const loyer_an = d.loyer_mensuel * 12 * (1 - d.vacance / 100) * Math.pow(1 + d.revalorisation_loyer / 100, an);
    const amortIdx = amortTable[Math.min(an * 12, amortTable.length - 1)];
    const interets = amortIdx ? amortIdx.totalInterets / (an + 1) : 0;
    const cf_an = (loyer_an - total_charges - mensualite_totale * 12 - impot_annuel);
    const patrimoine = d.prix_achat * Math.pow(1 + d.taux_revalorisation / 100, an)
      - (amortIdx ? amortIdx.restant_du : 0) + d.apport;
    projections.push({ an, loyer_an, cf_an, patrimoine });
  }

  return {
    frais_notaire_mt,
    cout_total,
    loyer_annuel,
    loyer_brut_annuel,
    charges_annuelles,
    total_charges,
    mensualite_credit,
    assurance_mens,
    mensualite_totale,
    amortTable,
    cout_total_credit,
    interets_annuels_moy,
    rentabilite_brute,
    rentabilite_nette,
    rentabilite_nette_nette,
    rentabilite_apport,
    cf_mensuel,
    cf_annuel,
    impot_annuel,
    fisc,
    amortissement_annuel,
    pv,
    tri,
    van,
    taux_endettement,
    score,
    projections,
  };
}

// ─── DEFAULT DATA ─────────────────────────────────────────────────────────────
const DEFAULT = {
  nom: "Appartement T2 Lyon",
  type_bien: "appartement",
  surface: 42,
  localisation: "Lyon, 69003",
  type_location: "meublé",
  prix_achat: 180000,
  frais_notaire_type: "pct",
  frais_notaire_pct: 7.5,
  frais_notaire_mt: 13500,
  frais_agence: 0,
  travaux_renovation: 8000,
  travaux_ameublement: 4000,
  travaux_imprevus: 1200,
  travaux_total: 13200,
  loyer_mensuel: 850,
  charges_recup_mensuel: 80,
  vacance: 5,
  revalorisation_loyer: 1.5,
  taxe_fonciere: 800,
  copro_annuel: 1200,
  assurance_pno: 250,
  gestion_type: "pct",
  gestion_pct: 7,
  gestion_mt: 0,
  entretien_annuel: 600,
  charge_excep: 0,
  apport: 30000,
  montant_credit: 176700,
  taux_interet: 3.9,
  duree_credit: 20,
  type_pret: "amortissable",
  assurance_type: "pct",
  assurance_pct: 0.25,
  assurance_mt: 0,
  regime: "lmnp",
  tmi: 30,
  ps: 17.2,
  duree_detention: 15,
  taux_revalorisation: 1.5,
  frais_revente_pct: 5,
  revenus_mensuels: 4500,
};

// ─── COMPONENTS ───────────────────────────────────────────────────────────────

function Input({ label, value, onChange, unit, type = "number", min, step = "any", options }) {
  if (options) {
    return (
      <div className="form-group">
        {label && <label>{label}</label>}
        <select value={value} onChange={(e) => onChange(e.target.value)}>
          {options.map((o) => (
            <option key={o.value} value={o.value}>{o.label}</option>
          ))}
        </select>
      </div>
    );
  }
  return (
    <div className="form-group">
      {label && <label>{label}</label>}
      <div className="input-wrap">
        <input
          type={type}
          className={unit ? "has-unit" : ""}
          value={value}
          min={min}
          step={step}
          onChange={(e) => onChange(type === "number" ? parseFloat(e.target.value) || 0 : e.target.value)}
        />
        {unit && <span className="input-unit">{unit}</span>}
      </div>
    </div>
  );
}

function KpiCard({ label, value, sub, type = "neutral", tooltip }) {
  const cls = { positive: "green", negative: "red", neutral: "gold", info: "blue" }[type] || "gold";
  return (
    <div className={`kpi-card ${type}`}>
      <div className="kpi-label tooltip" data-tip={tooltip}>{label}</div>
      <div className={`kpi-value ${cls}`}>{value}</div>
      {sub && <div className="kpi-sub">{sub}</div>}
    </div>
  );
}

function ScoreRing({ score }) {
  const r = 45;
  const circ = 2 * Math.PI * r;
  const offset = circ - (score / 100) * circ;
  const color = score >= 70 ? "#3ecf8e" : score >= 50 ? "#c9a84c" : "#f05b5b";

  return (
    <svg width="120" height="120" viewBox="0 0 120 120">
      <circle cx="60" cy="60" r={r} fill="none" stroke="#1e222c" strokeWidth="10" />
      <circle
        cx="60" cy="60" r={r} fill="none"
        stroke={color} strokeWidth="10"
        strokeDasharray={circ} strokeDashoffset={offset}
        strokeLinecap="round"
        transform="rotate(-90 60 60)"
        style={{ transition: "stroke-dashoffset 0.8s cubic-bezier(.4,0,.2,1)" }}
      />
      <text x="60" y="55" textAnchor="middle" fill={color} fontSize="22" fontWeight="800" fontFamily="Syne, sans-serif">{score}</text>
      <text x="60" y="72" textAnchor="middle" fill="#5a6070" fontSize="11" fontFamily="DM Mono, monospace">/100</text>
    </svg>
  );
}

function CashFlowChart({ projections }) {
  if (!projections || projections.length === 0) return null;
  const vals = projections.map((p) => p.cf_an / 12);
  const max = Math.max(...vals.map(Math.abs), 1);

  return (
    <div className="chart-bars">
      {vals.map((v, i) => (
        <div key={i} className="chart-bar-wrap">
          <div
            className={`chart-bar ${v >= 0 ? "positive" : "negative"}`}
            style={{ height: `${(Math.abs(v) / max) * 100}%` }}
            title={`An ${i}: ${fmtSign(v)}/mois`}
          />
          {i % 5 === 0 && <div className="chart-label">A{i}</div>}
        </div>
      ))}
    </div>
  );
}

function PatrimoineChart({ projections }) {
  if (!projections || projections.length < 2) return null;
  const vals = projections.map((p) => p.patrimoine);
  const min = Math.min(...vals);
  const max = Math.max(...vals);
  const range = max - min || 1;
  const w = 500, h = 100;
  const pts = vals.map((v, i) => {
    const x = (i / (vals.length - 1)) * w;
    const y = h - ((v - min) / range) * h;
    return `${x},${y}`;
  });
  const path = "M" + pts.join(" L");
  const area = path + ` L${w},${h} L0,${h} Z`;

  return (
    <svg viewBox={`0 0 ${w} ${h + 20}`} className="svg-chart" style={{ height: 120 }}>
      <defs>
        <linearGradient id="grad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#c9a84c" stopOpacity="0.4" />
          <stop offset="100%" stopColor="#c9a84c" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={area} fill="url(#grad)" />
      <path d={path} fill="none" stroke="#c9a84c" strokeWidth="2" strokeLinecap="round" />
      {vals.filter((_, i) => i % 5 === 0).map((v, _, arr) => {
        const orig_i = projections.findIndex((p) => p.patrimoine === v && projections.indexOf(p) % 5 === 0);
        if (orig_i < 0) return null;
        const x = (orig_i / (vals.length - 1)) * w;
        return (
          <text key={orig_i} x={x} y={h + 16} textAnchor="middle" fill="#5a6070" fontSize="9" fontFamily="DM Mono, monospace">
            A{orig_i}
          </text>
        );
      })}
    </svg>
  );
}

// ─── MAIN APP ─────────────────────────────────────────────────────────────────
export default function App() {
  const [page, setPage] = useState("analyse");
  const [data, setData] = useState(DEFAULT);
  const [properties, setProperties] = useState([{ ...DEFAULT, id: 1 }]);
  const [activePropertyId, setActivePropertyId] = useState(1);
  const [scenarioTab, setScenarioTab] = useState(0);
  const [showAddModal, setShowAddModal] = useState(false);
  const [newPropData, setNewPropData] = useState({ ...DEFAULT, nom: "Nouveau bien" });
  const [activeInputTab, setActiveInputTab] = useState("bien");
  const [suivi, setSuivi] = useState([
    { id: 1, mois: "Mars 2026", loyer_prevu: 850, loyer_percu: 850, charges: 218 },
    { id: 2, mois: "Fév. 2026", loyer_prevu: 850, loyer_percu: 850, charges: 212 },
    { id: 3, mois: "Jan. 2026", loyer_prevu: 850, loyer_percu: 0, charges: 215, alerte: "Loyer impayé" },
  ]);

  const res = useMemo(() => calcAll(data), [data]);

  const updateData = useCallback((key, val) => {
    setData((prev) => {
      const next = { ...prev, [key]: val };
      // Auto-calc travaux total
      if (["travaux_renovation", "travaux_ameublement", "travaux_imprevus"].includes(key)) {
        next.travaux_total = (next.travaux_renovation || 0) + (next.travaux_ameublement || 0) + (next.travaux_imprevus || 0);
      }
      return next;
    });
  }, []);

  const scenarios = useMemo(() => {
    const base = res;
    const s1 = calcAll({ ...data, loyer_mensuel: data.loyer_mensuel * 0.9 });
    const s2 = calcAll({ ...data, taux_interet: data.taux_interet + 1 });
    const s3 = calcAll({ ...data, prix_achat: data.prix_achat * 0.95 });
    return [
      { label: "Base", data: base },
      { label: "Loyer -10%", data: s1 },
      { label: "Taux +1%", data: s2 },
      { label: "Prix -5%", data: s3 },
    ];
  }, [data, res]);

  const portfolioStats = useMemo(() => {
    const allRes = properties.map((p) => calcAll(p));
    const total_patrimoine = allRes.reduce((a, r) => a + r.pv.valeur_revente, 0);
    const total_cf = allRes.reduce((a, r) => a + r.cf_mensuel, 0);
    const avg_yield = allRes.reduce((a, r) => a + r.rentabilite_brute, 0) / allRes.length;
    return { total_patrimoine, total_cf, avg_yield, count: properties.length };
  }, [properties]);

  // NAV items
  const nav = [
    { id: "analyse", icon: "🧮", label: "Analyse" },
    { id: "scenarios", icon: "🔀", label: "Scénarios" },
    { id: "tableaux", icon: "📊", label: "Tableaux de bord" },
    { id: "decision", icon: "🧠", label: "Aide à la décision" },
    { id: "amortissement", icon: "🏦", label: "Crédit & Amortissement" },
    { id: "fiscalite", icon: "⚖️", label: "Fiscalité" },
    { id: "revente", icon: "📈", label: "Revente & Plus-value" },
    { id: "portefeuille", icon: "🏢", label: "Portefeuille" },
    { id: "suivi", icon: "📅", label: "Suivi réel" },
  ];

  return (
    <>
      <style>{css}</style>
      <div className="app">
        {/* SIDEBAR */}
        <aside className="sidebar">
          <div className="sidebar-logo">
            <div>Immo<span className="logo-accent">Invest</span> Pro</div>
            <div className="logo-sub">ANALYSE · SIMULATION · PILOTAGE</div>
          </div>
          <nav className="sidebar-nav">
            <div className="nav-section-label">Analyse</div>
            {nav.slice(0, 7).map((n) => (
              <div
                key={n.id}
                className={`nav-item ${page === n.id ? "active" : ""}`}
                onClick={() => setPage(n.id)}
              >
                <span className="nav-icon">{n.icon}</span>
                {n.label}
              </div>
            ))}
            <div className="nav-section-label">Gestion</div>
            {nav.slice(7).map((n) => (
              <div
                key={n.id}
                className={`nav-item ${page === n.id ? "active" : ""}`}
                onClick={() => setPage(n.id)}
              >
                <span className="nav-icon">{n.icon}</span>
                {n.label}
              </div>
            ))}
          </nav>
          <div className="sidebar-portfolio">
            <div className="portfolio-summary">
              <div className="ps-label">PORTEFEUILLE</div>
              <div className="ps-value">{fmtEur(portfolioStats.total_patrimoine)}</div>
              <div className="ps-sub">
                {portfolioStats.count} bien{portfolioStats.count > 1 ? "s" : ""} ·{" "}
                <span style={{ color: portfolioStats.total_cf >= 0 ? "var(--green)" : "var(--red)" }}>
                  {fmtSign(portfolioStats.total_cf)}/mois
                </span>
              </div>
            </div>
          </div>
        </aside>

        {/* MAIN CONTENT */}
        <main className="main">
          {/* TOPBAR */}
          <div className="topbar">
            <div>
              <div className="topbar-title">{nav.find((n) => n.id === page)?.label || ""}</div>
              <div className="topbar-sub">{data.nom} · {data.localisation}</div>
            </div>
            <div className="topbar-actions">
              <button className="btn btn-outline btn-sm" onClick={() => alert("Export PDF — fonctionnalité à intégrer avec une librairie PDF")}>
                ↓ Export PDF
              </button>
              <button className="btn btn-primary btn-sm">💾 Sauvegarder</button>
            </div>
          </div>

          <div className="content">
            {/* ── PAGE: ANALYSE ── */}
            {page === "analyse" && (
              <>
                <div className="dual-col" style={{ marginBottom: 20 }}>
                  {/* FORM LEFT */}
                  <div>
                    <div className="card">
                      <div className="card-header">
                        <div className="card-title"><span className="card-title-icon">🏠</span> Bien & Acquisition</div>
                      </div>
                      <div className="tabs" style={{ marginBottom: 14 }}>
                        {["bien", "revenus", "charges", "financement"].map((t, i) => (
                          <div key={t} className={`tab ${activeInputTab === t ? "active" : ""}`} onClick={() => setActiveInputTab(t)}>
                            {["Bien", "Revenus", "Charges", "Financement"][i]}
                          </div>
                        ))}
                      </div>

                      {activeInputTab === "bien" && (
                        <>
                          <div className="form-row">
                            <Input label="Nom du projet" value={data.nom} type="text" onChange={(v) => updateData("nom", v)} />
                            <Input label="Localisation" value={data.localisation} type="text" onChange={(v) => updateData("localisation", v)} />
                          </div>
                          <div className="form-row">
                            <Input label="Type de bien" value={data.type_bien} options={[
                              { value: "appartement", label: "Appartement" },
                              { value: "maison", label: "Maison" },
                              { value: "immeuble", label: "Immeuble" },
                              { value: "commercial", label: "Local commercial" },
                            ]} onChange={(v) => updateData("type_bien", v)} />
                            <Input label="Type de location" value={data.type_location} options={[
                              { value: "vide", label: "Location vide" },
                              { value: "meublé", label: "Meublé (LMNP)" },
                              { value: "courte", label: "Courte durée (Airbnb)" },
                            ]} onChange={(v) => updateData("type_location", v)} />
                          </div>
                          <div className="form-row">
                            <Input label="Prix d'achat" value={data.prix_achat} unit="€" onChange={(v) => updateData("prix_achat", v)} />
                            <Input label="Surface" value={data.surface} unit="m²" onChange={(v) => updateData("surface", v)} />
                          </div>
                          <div className="form-row">
                            <Input label="Frais de notaire" value={data.frais_notaire_pct} unit="%" onChange={(v) => updateData("frais_notaire_pct", v)} />
                            <Input label="Frais d'agence" value={data.frais_agence} unit="€" onChange={(v) => updateData("frais_agence", v)} />
                          </div>
                          <div className="divider" />
                          <div className="form-row">
                            <Input label="Travaux rénovation" value={data.travaux_renovation} unit="€" onChange={(v) => updateData("travaux_renovation", v)} />
                            <Input label="Ameublement" value={data.travaux_ameublement} unit="€" onChange={(v) => updateData("travaux_ameublement", v)} />
                          </div>
                          <div className="form-row">
                            <Input label="Imprévus" value={data.travaux_imprevus} unit="€" onChange={(v) => updateData("travaux_imprevus", v)} />
                            <div className="form-group">
                              <label>Total travaux</label>
                              <div style={{ padding: "8px 12px", background: "var(--surface3)", borderRadius: "var(--radius-sm)", fontFamily: "DM Mono", fontSize: 13, color: "var(--gold)" }}>
                                {fmtEur(data.travaux_total)}
                              </div>
                            </div>
                          </div>
                        </>
                      )}

                      {activeInputTab === "revenus" && (
                        <>
                          <div className="form-row">
                            <Input label="Loyer mensuel HC" value={data.loyer_mensuel} unit="€" onChange={(v) => updateData("loyer_mensuel", v)} />
                            <Input label="Charges récupérables" value={data.charges_recup_mensuel} unit="€/mois" onChange={(v) => updateData("charges_recup_mensuel", v)} />
                          </div>
                          <div className="form-row">
                            <Input label="Taux de vacance locative" value={data.vacance} unit="%" min={0} onChange={(v) => updateData("vacance", v)} />
                            <Input label="Revalorisation annuelle" value={data.revalorisation_loyer} unit="%" onChange={(v) => updateData("revalorisation_loyer", v)} />
                          </div>
                          <div className="divider" />
                          <div style={{ background: "var(--surface2)", borderRadius: "var(--radius-sm)", padding: "12px 14px" }}>
                            <div style={{ fontSize: 11, color: "var(--text3)", marginBottom: 6, fontFamily: "DM Mono" }}>REVENUS NETS ESTIMÉS</div>
                            <div style={{ display: "flex", gap: 20 }}>
                              <div><div style={{ fontSize: 11, color: "var(--text2)" }}>Loyer brut/an</div><div style={{ fontFamily: "Syne", fontWeight: 700, color: "var(--gold)" }}>{fmtEur(res.loyer_brut_annuel)}</div></div>
                              <div><div style={{ fontSize: 11, color: "var(--text2)" }}>Après vacance</div><div style={{ fontFamily: "Syne", fontWeight: 700, color: "var(--text)" }}>{fmtEur(res.loyer_annuel)}</div></div>
                              <div><div style={{ fontSize: 11, color: "var(--text2)" }}>Rendement brut</div><div style={{ fontFamily: "Syne", fontWeight: 700, color: "var(--green)" }}>{fmtPct(res.rentabilite_brute)}</div></div>
                            </div>
                          </div>
                        </>
                      )}

                      {activeInputTab === "charges" && (
                        <>
                          <div className="form-row">
                            <Input label="Taxe foncière" value={data.taxe_fonciere} unit="€/an" onChange={(v) => updateData("taxe_fonciere", v)} />
                            <Input label="Charges copro (non récup.)" value={data.copro_annuel} unit="€/an" onChange={(v) => updateData("copro_annuel", v)} />
                          </div>
                          <div className="form-row">
                            <Input label="Assurance PNO" value={data.assurance_pno} unit="€/an" onChange={(v) => updateData("assurance_pno", v)} />
                            <Input label="Entretien/réparations" value={data.entretien_annuel} unit="€/an" onChange={(v) => updateData("entretien_annuel", v)} />
                          </div>
                          <div className="form-row">
                            <div className="form-group">
                              <label>Frais de gestion</label>
                              <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                                <select value={data.gestion_type} onChange={(e) => updateData("gestion_type", e.target.value)} style={{ width: 80 }}>
                                  <option value="pct">%</option>
                                  <option value="fixe">Fixe €</option>
                                </select>
                                {data.gestion_type === "pct"
                                  ? <Input value={data.gestion_pct} unit="%" onChange={(v) => updateData("gestion_pct", v)} />
                                  : <Input value={data.gestion_mt} unit="€/an" onChange={(v) => updateData("gestion_mt", v)} />}
                              </div>
                            </div>
                            <Input label="Charges exceptionnelles" value={data.charge_excep} unit="€/an" onChange={(v) => updateData("charge_excep", v)} />
                          </div>
                          <div style={{ background: "var(--surface2)", borderRadius: "var(--radius-sm)", padding: "12px 14px", marginTop: 8 }}>
                            <div style={{ fontSize: 11, color: "var(--text3)", marginBottom: 8, fontFamily: "DM Mono" }}>RÉPARTITION DES CHARGES</div>
                            {Object.entries({
                              "Taxe foncière": res.charges_annuelles.taxe_fonciere,
                              "Copropriété": res.charges_annuelles.copro,
                              "Assurance PNO": res.charges_annuelles.assurance,
                              "Gestion": res.charges_annuelles.gestion,
                              "Entretien": res.charges_annuelles.entretien,
                            }).map(([k, v]) => (
                              <div key={k} className="progress-wrap">
                                <div className="progress-header">
                                  <span style={{ color: "var(--text2)" }}>{k}</span>
                                  <span style={{ fontFamily: "DM Mono", fontSize: 11 }}>{fmtEur(v)}</span>
                                </div>
                                <div className="progress-bar">
                                  <div className="progress-fill" style={{ width: `${(v / res.total_charges) * 100}%`, background: "var(--gold)" }} />
                                </div>
                              </div>
                            ))}
                            <div style={{ display: "flex", justifyContent: "space-between", fontFamily: "Syne", fontWeight: 700, fontSize: 13, marginTop: 8 }}>
                              <span>Total charges</span><span style={{ color: "var(--gold)" }}>{fmtEur(res.total_charges)}/an</span>
                            </div>
                          </div>
                        </>
                      )}

                      {activeInputTab === "financement" && (
                        <>
                          <div className="form-row">
                            <Input label="Apport personnel" value={data.apport} unit="€" onChange={(v) => updateData("apport", v)} />
                            <Input label="Montant du crédit" value={data.montant_credit} unit="€" onChange={(v) => updateData("montant_credit", v)} />
                          </div>
                          <div className="form-row">
                            <Input label="Taux d'intérêt" value={data.taux_interet} unit="%" onChange={(v) => updateData("taux_interet", v)} />
                            <Input label="Durée du crédit" value={data.duree_credit} unit="ans" onChange={(v) => updateData("duree_credit", v)} />
                          </div>
                          <div className="form-row">
                            <Input label="Type de prêt" value={data.type_pret} options={[
                              { value: "amortissable", label: "Amortissable" },
                              { value: "in-fine", label: "In fine" },
                            ]} onChange={(v) => updateData("type_pret", v)} />
                            <div className="form-group">
                              <label>Assurance emprunteur</label>
                              <div style={{ display: "flex", gap: 8 }}>
                                <select value={data.assurance_type} onChange={(e) => updateData("assurance_type", e.target.value)} style={{ width: 70 }}>
                                  <option value="pct">%</option>
                                  <option value="fixe">€</option>
                                </select>
                                {data.assurance_type === "pct"
                                  ? <Input value={data.assurance_pct} unit="%" onChange={(v) => updateData("assurance_pct", v)} />
                                  : <Input value={data.assurance_mt} unit="€/mois" onChange={(v) => updateData("assurance_mt", v)} />}
                              </div>
                            </div>
                          </div>
                          <div className="form-row">
                            <Input label="Régime fiscal" value={data.regime} options={[
                              { value: "micro-foncier", label: "Micro-foncier" },
                              { value: "reel", label: "Réel (revenus fonciers)" },
                              { value: "lmnp", label: "LMNP Réel" },
                              { value: "micro-bic", label: "Micro-BIC" },
                              { value: "sci-is", label: "SCI à l'IS" },
                            ]} onChange={(v) => updateData("regime", v)} />
                            <Input label="TMI" value={data.tmi} unit="%" options={[
                              { value: 0, label: "0%" },
                              { value: 11, label: "11%" },
                              { value: 30, label: "30%" },
                              { value: 41, label: "41%" },
                              { value: 45, label: "45%" },
                            ]} onChange={(v) => updateData("tmi", parseFloat(v))} />
                          </div>
                          <div className="form-row">
                            <Input label="Revenus mensuels (endettement)" value={data.revenus_mensuels} unit="€/mois" onChange={(v) => updateData("revenus_mensuels", v)} />
                          </div>
                        </>
                      )}
                    </div>
                  </div>

                  {/* RESULTS RIGHT */}
                  <div>
                    <div className="kpi-grid" style={{ gridTemplateColumns: "1fr 1fr" }}>
                      <KpiCard label="RENTABILITÉ BRUTE" value={fmtPct(res.rentabilite_brute)} type={res.rentabilite_brute > 6 ? "positive" : res.rentabilite_brute > 4 ? "neutral" : "negative"} sub={`Loyer net: ${fmtEur(res.loyer_annuel)}/an`} tooltip="Loyers bruts / Coût total acquisition" />
                      <KpiCard label="RENTABILITÉ NETTE" value={fmtPct(res.rentabilite_nette)} type={res.rentabilite_nette > 4 ? "positive" : res.rentabilite_nette > 2 ? "neutral" : "negative"} sub={`Charges: ${fmtEur(res.total_charges)}/an`} tooltip="(Loyers - Charges) / Coût total" />
                      <KpiCard label="RENTABILITÉ NETTE-NETTE" value={fmtPct(res.rentabilite_nette_nette)} type={res.rentabilite_nette_nette > 3 ? "positive" : res.rentabilite_nette_nette > 1 ? "neutral" : "negative"} sub={`Impôts: ${fmtEur(res.impot_annuel)}/an`} tooltip="Après impôts et charges" />
                      <KpiCard label="RENT. SUR APPORT" value={res.rentabilite_apport != null ? fmtPct(res.rentabilite_apport) : "—"} type={res.rentabilite_apport > 8 ? "positive" : "info"} sub="Effet de levier" tooltip="Cash-flow net / Apport" />
                    </div>

                    <div className="card">
                      <div className="card-header">
                        <div className="card-title"><span className="card-title-icon">💶</span> Cash-flow</div>
                        <span className={`badge ${res.cf_mensuel >= 0 ? "badge-green" : "badge-red"}`}>{res.cf_mensuel >= 0 ? "POSITIF" : "NÉGATIF"}</span>
                      </div>
                      <div style={{ display: "flex", gap: 20, marginBottom: 12 }}>
                        <div>
                          <div style={{ fontSize: 11, color: "var(--text3)", fontFamily: "DM Mono" }}>MENSUEL</div>
                          <div style={{ fontFamily: "Syne", fontWeight: 800, fontSize: 28, color: res.cf_mensuel >= 0 ? "var(--green)" : "var(--red)" }}>{fmtSign(res.cf_mensuel)}</div>
                        </div>
                        <div>
                          <div style={{ fontSize: 11, color: "var(--text3)", fontFamily: "DM Mono" }}>ANNUEL</div>
                          <div style={{ fontFamily: "Syne", fontWeight: 800, fontSize: 28, color: res.cf_annuel >= 0 ? "var(--green)" : "var(--red)" }}>{fmtSign(res.cf_annuel)}</div>
                        </div>
                      </div>
                      <div style={{ fontSize: 11, color: "var(--text3)", marginBottom: 8 }}>DÉCOMPOSITION MENSUELLE</div>
                      {[
                        ["Loyer encaissé", res.loyer_annuel / 12, "green"],
                        ["Charges", -res.total_charges / 12, "red"],
                        ["Mensualité crédit", -res.mensualite_totale, "red"],
                        ["Impôts (mensuel)", -res.impot_annuel / 12, "red"],
                      ].map(([l, v, c]) => (
                        <div key={l} style={{ display: "flex", justifyContent: "space-between", padding: "4px 0", borderBottom: "1px solid var(--border)", fontSize: 12 }}>
                          <span style={{ color: "var(--text2)" }}>{l}</span>
                          <span style={{ fontFamily: "DM Mono", color: `var(--${c})` }}>{fmtSign(v)}</span>
                        </div>
                      ))}
                    </div>

                    <div className="grid-2">
                      <div className="card">
                        <div className="kpi-label">TRI (TAUX RENTABILITÉ INTERNE)</div>
                        <div className={`kpi-value ${res.tri > 6 ? "green" : res.tri > 3 ? "gold" : "red"}`} style={{ fontSize: 22 }}>
                          {res.tri != null ? fmtPct(res.tri) : "—"}
                        </div>
                        <div className="kpi-sub">Sur {data.duree_detention} ans</div>
                      </div>
                      <div className="card">
                        <div className="kpi-label">VAN (4% taux actualisation)</div>
                        <div className={`kpi-value ${res.van > 0 ? "green" : "red"}`} style={{ fontSize: 22 }}>
                          {fmtEur(res.van)}
                        </div>
                        <div className="kpi-sub">Projet {res.van > 0 ? "✓ créateur" : "✗ destructeur"} de valeur</div>
                      </div>
                    </div>

                    <div className="card">
                      <div style={{ display: "flex", gap: 16, alignItems: "center" }}>
                        <div>
                          <div style={{ fontSize: 11, color: "var(--text3)", fontFamily: "DM Mono", marginBottom: 4 }}>COÛT TOTAL ACQUISITION</div>
                          <div style={{ fontFamily: "Syne", fontWeight: 800, fontSize: 18, color: "var(--gold)" }}>{fmtEur(res.cout_total)}</div>
                        </div>
                        <div style={{ flex: 1 }} />
                        <div>
                          <div style={{ fontSize: 11, color: "var(--text3)", fontFamily: "DM Mono", marginBottom: 4 }}>COÛT TOTAL CRÉDIT</div>
                          <div style={{ fontFamily: "Syne", fontWeight: 700, fontSize: 18, color: "var(--red)" }}>{fmtEur(res.cout_total_credit)}</div>
                        </div>
                        <div>
                          <div style={{ fontSize: 11, color: "var(--text3)", fontFamily: "DM Mono", marginBottom: 4 }}>TAUX ENDETTEMENT</div>
                          <div style={{ fontFamily: "Syne", fontWeight: 700, fontSize: 18, color: res.taux_endettement > 35 ? "var(--red)" : "var(--green)" }}>
                            {res.taux_endettement != null ? fmtPct(res.taux_endettement, 1) : "—"}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </>
            )}

            {/* ── PAGE: SCÉNARIOS ── */}
            {page === "scenarios" && (
              <>
                <div className="section-header">
                  <div>
                    <div className="section-title">Comparaison de scénarios</div>
                    <div className="section-sub">Analyse comparative des variations clés</div>
                  </div>
                </div>
                <div className="tabs">
                  {scenarios.map((s, i) => (
                    <div key={i} className={`tab ${scenarioTab === i ? "active" : ""}`} onClick={() => setScenarioTab(i)}>
                      {s.label}
                    </div>
                  ))}
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12, marginBottom: 20 }}>
                  {scenarios.map((s, i) => (
                    <div key={i} className={`scenario-card ${i === 0 ? "highlight" : ""}`}>
                      <div className="scenario-name">{s.label}{i === 0 && <span className="badge badge-gold" style={{ marginLeft: 6 }}>BASE</span>}</div>
                      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                        {[
                          ["Rent. brute", fmtPct(s.data.rentabilite_brute), s.data.rentabilite_brute > 5 ? "green" : "red"],
                          ["Rent. nette", fmtPct(s.data.rentabilite_nette), s.data.rentabilite_nette > 3 ? "green" : "red"],
                          ["CF/mois", fmtSign(s.data.cf_mensuel), s.data.cf_mensuel >= 0 ? "green" : "red"],
                          ["TRI", s.data.tri != null ? fmtPct(s.data.tri) : "—", s.data.tri > 5 ? "green" : "red"],
                          ["VAN", fmtEur(s.data.van), s.data.van > 0 ? "green" : "red"],
                          ["Score", s.data.score + "/100", s.data.score >= 60 ? "green" : "red"],
                        ].map(([l, v, c]) => (
                          <div key={l} style={{ display: "flex", justifyContent: "space-between", fontSize: 12, borderBottom: "1px solid var(--border)", paddingBottom: 4 }}>
                            <span style={{ color: "var(--text2)" }}>{l}</span>
                            <span style={{ fontFamily: "DM Mono", color: `var(--${c})` }}>{v}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
                <div className="card">
                  <div className="card-header"><div className="card-title">📊 Comparaison Cash-flow mensuel</div></div>
                  <div style={{ display: "flex", gap: 40, alignItems: "flex-end", height: 120, padding: "0 20px" }}>
                    {scenarios.map((s, i) => {
                      const maxCf = Math.max(...scenarios.map((x) => Math.abs(x.data.cf_mensuel)), 1);
                      const h = (Math.abs(s.data.cf_mensuel) / maxCf) * 100;
                      const pos = s.data.cf_mensuel >= 0;
                      return (
                        <div key={i} style={{ flex: 1, textAlign: "center" }}>
                          <div style={{ fontSize: 11, color: pos ? "var(--green)" : "var(--red)", fontFamily: "DM Mono", marginBottom: 4 }}>{fmtSign(s.data.cf_mensuel)}</div>
                          <div style={{ height: `${h}%`, minHeight: 4, background: pos ? "var(--green)" : "var(--red)", borderRadius: "4px 4px 0 0", opacity: 0.8 }} />
                          <div style={{ fontSize: 11, color: "var(--text3)", marginTop: 6, fontFamily: "DM Mono" }}>{s.label}</div>
                        </div>
                      );
                    })}
                  </div>
                </div>
                <div className="card">
                  <div className="card-header"><div className="card-title">⚙️ Paramètres personnalisés</div></div>
                  <div className="form-row">
                    <Input label="Variation loyer (%)" value={0} unit="%" onChange={() => {}} />
                    <Input label="Variation taux (%)" value={0} unit="%" onChange={() => {}} />
                    <Input label="Variation prix (%)" value={0} unit="%" onChange={() => {}} />
                  </div>
                  <div style={{ fontSize: 12, color: "var(--text3)", marginTop: 8 }}>💡 Modifiez les paramètres dans l'onglet Analyse pour recalculer en temps réel.</div>
                </div>
              </>
            )}

            {/* ── PAGE: TABLEAUX DE BORD ── */}
            {page === "tableaux" && (
              <>
                <div className="section-header">
                  <div className="section-title">Tableaux de bord</div>
                </div>
                <div className="kpi-grid">
                  <KpiCard label="RENDEMENT BRUT" value={fmtPct(res.rentabilite_brute)} type={res.rentabilite_brute > 6 ? "positive" : "neutral"} sub="Loyers / Coût" />
                  <KpiCard label="CASH-FLOW MENSUEL" value={fmtSign(res.cf_mensuel)} type={res.cf_mensuel >= 0 ? "positive" : "negative"} sub="Après toutes charges" />
                  <KpiCard label="PATRIMOINE ESTIMÉ" value={fmtEur(res.pv.valeur_revente)} type="info" sub={`Dans ${data.duree_detention} ans`} />
                  <KpiCard label="SCORE PROJET" value={res.score + "/100"} type={res.score >= 70 ? "positive" : res.score >= 50 ? "neutral" : "negative"} sub="Évaluation globale" />
                </div>
                <div className="dual-col">
                  <div className="card">
                    <div className="card-header"><div className="card-title">📈 Projection cash-flow mensuel</div></div>
                    <CashFlowChart projections={res.projections} />
                    <div style={{ fontSize: 11, color: "var(--text3)", marginTop: 8 }}>
                      Projection sur {data.duree_credit} ans (revalorisation loyer : +{data.revalorisation_loyer}%/an)
                    </div>
                  </div>
                  <div className="card">
                    <div className="card-header"><div className="card-title">🏛 Évolution du patrimoine net</div></div>
                    <PatrimoineChart projections={res.projections} />
                    <div style={{ display: "flex", justifyContent: "space-between", marginTop: 12, fontSize: 12 }}>
                      <div><div style={{ color: "var(--text3)" }}>Valeur initiale</div><div style={{ fontFamily: "DM Mono", color: "var(--text)" }}>{fmtEur(data.prix_achat)}</div></div>
                      <div><div style={{ color: "var(--text3)" }}>Dans {data.duree_detention} ans</div><div style={{ fontFamily: "DM Mono", color: "var(--gold)" }}>{fmtEur(res.pv.valeur_revente)}</div></div>
                      <div><div style={{ color: "var(--text3)" }}>Gain estimé</div><div style={{ fontFamily: "DM Mono", color: "var(--green)" }}>+{fmtEur(res.pv.valeur_revente - data.prix_achat)}</div></div>
                    </div>
                  </div>
                </div>
                <div className="card">
                  <div className="card-header"><div className="card-title">💰 Revenus passifs cumulés projetés</div></div>
                  <div style={{ display: "flex", gap: 24 }}>
                    {[1, 5, 10, 15, 20].filter((y) => y <= data.duree_credit + 1).map((y) => {
                      const cumul = res.projections.slice(0, y).reduce((a, p) => a + p.cf_an, 0);
                      return (
                        <div key={y} style={{ flex: 1, textAlign: "center", padding: "12px 8px", background: "var(--surface2)", borderRadius: "var(--radius-sm)" }}>
                          <div style={{ fontSize: 10, color: "var(--text3)", fontFamily: "DM Mono", marginBottom: 4 }}>AN {y}</div>
                          <div style={{ fontFamily: "Syne", fontWeight: 700, fontSize: 16, color: cumul >= 0 ? "var(--green)" : "var(--red)" }}>{fmtEur(cumul)}</div>
                          <div style={{ fontSize: 10, color: "var(--text3)" }}>cumulé</div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </>
            )}

            {/* ── PAGE: AIDE À LA DÉCISION ── */}
            {page === "decision" && (
              <>
                <div className="section-header">
                  <div className="section-title">Aide à la décision</div>
                </div>
                <div className="dual-col">
                  <div className="card">
                    <div className="card-header"><div className="card-title">🎯 Score global du projet</div></div>
                    <div className="score-ring-wrap">
                      <ScoreRing score={res.score} />
                      <div className="score-details" style={{ flex: 1 }}>
                        {[
                          ["Rentabilité brute", res.rentabilite_brute > 6 ? "good" : res.rentabilite_brute > 4 ? "warn" : "bad", fmtPct(res.rentabilite_brute)],
                          ["Cash-flow", res.cf_mensuel > 100 ? "good" : res.cf_mensuel >= 0 ? "warn" : "bad", fmtSign(res.cf_mensuel) + "/mois"],
                          ["TRI", res.tri > 7 ? "good" : res.tri > 4 ? "warn" : "bad", res.tri != null ? fmtPct(res.tri) : "—"],
                          ["Endettement", res.taux_endettement < 33 ? "good" : res.taux_endettement < 35 ? "warn" : "bad", res.taux_endettement != null ? fmtPct(res.taux_endettement, 1) : "—"],
                          ["Vacance locative", data.vacance < 5 ? "good" : data.vacance < 10 ? "warn" : "bad", data.vacance + "%"],
                          ["Fiscalité", res.impot_annuel < res.loyer_annuel * 0.1 ? "good" : res.impot_annuel < res.loyer_annuel * 0.2 ? "warn" : "bad", fmtEur(res.impot_annuel) + "/an"],
                        ].map(([l, c, v]) => (
                          <div key={l} className="score-item">
                            <span className="score-label">{l}</span>
                            <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                              <span style={{ fontFamily: "DM Mono", fontSize: 11, color: "var(--text2)" }}>{v}</span>
                              <span className={`score-badge ${c}`}>{c === "good" ? "✓ Bon" : c === "warn" ? "⚠ Moyen" : "✗ Faible"}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="card">
                    <div className="card-header"><div className="card-title">💡 Recommandations d'optimisation</div></div>
                    {res.cf_mensuel < 0 && (
                      <div className="rec-item">
                        <div className="rec-icon" style={{ background: "var(--red-dim)" }}>⚠️</div>
                        <div className="rec-text"><strong>Cash-flow négatif : {fmtSign(res.cf_mensuel)}/mois</strong>
                          Augmenter l'apport de {fmtEur(Math.abs(res.cf_mensuel) * 12 / (res.rentabilite_brute / 100))} réduirait la mensualité et pourrait rétablir l'équilibre.</div>
                      </div>
                    )}
                    {res.rentabilite_brute < 5 && (
                      <div className="rec-item">
                        <div className="rec-icon" style={{ background: "var(--gold-dim)" }}>💰</div>
                        <div className="rec-text"><strong>Rendement brut faible ({fmtPct(res.rentabilite_brute)})</strong>
                          Négocier le prix d'achat à la baisse de 5% ou augmenter le loyer permettrait d'atteindre un rendement de 5%+.</div>
                      </div>
                    )}
                    {data.regime === "micro-foncier" && data.tmi >= 30 && (
                      <div className="rec-item">
                        <div className="rec-icon" style={{ background: "var(--blue-dim)" }}>⚖️</div>
                        <div className="rec-text"><strong>Optimisation fiscale possible</strong>
                          Avec une TMI à {data.tmi}%, le régime réel pourrait être plus avantageux si vos charges dépassent 30% des loyers.</div>
                      </div>
                    )}
                    {data.regime !== "lmnp" && data.type_location === "meublé" && (
                      <div className="rec-item">
                        <div className="rec-icon" style={{ background: "var(--green-dim)" }}>✨</div>
                        <div className="rec-text"><strong>LMNP recommandé pour la location meublée</strong>
                          Le statut LMNP Réel permet d'amortir le bien ({fmtEur(res.amortissement_annuel)}/an) et d'annuler quasi-totalement l'impôt sur les loyers.</div>
                      </div>
                    )}
                    {res.taux_endettement > 35 && (
                      <div className="rec-item">
                        <div className="rec-icon" style={{ background: "var(--red-dim)" }}>🏦</div>
                        <div className="rec-text"><strong>Taux d'endettement dépassé ({fmtPct(res.taux_endettement, 1)})</strong>
                          Les banques refusent généralement au-delà de 35%. Augmenter l'apport ou allonger la durée du crédit pour réduire la mensualité.</div>
                      </div>
                    )}
                    {res.score >= 70 && (
                      <div className="alert success">✅ Ce projet présente d'excellents fondamentaux. Le rendement, le cash-flow et le TRI sont tous au vert.</div>
                    )}
                    {res.score >= 50 && res.score < 70 && (
                      <div className="alert warn">⚠️ Projet correct mais optimisable. Concentrez-vous sur les points orange ci-dessus.</div>
                    )}
                    {res.score < 50 && (
                      <div className="alert error">❌ Projet à risque. Plusieurs indicateurs sont en dessous des seuils recommandés. Révision nécessaire avant investissement.</div>
                    )}
                  </div>
                </div>

                <div className="card">
                  <div className="card-header"><div className="card-title">📋 Synthèse décisionnelle</div></div>
                  <div className="triple-col">
                    <div style={{ padding: 16, background: "var(--surface2)", borderRadius: "var(--radius)", border: "1px solid var(--border)" }}>
                      <div style={{ fontSize: 11, color: "var(--text3)", fontFamily: "DM Mono", marginBottom: 8 }}>INVESTISSEMENT TOTAL</div>
                      <div style={{ fontFamily: "Syne", fontWeight: 800, fontSize: 22, color: "var(--gold)" }}>{fmtEur(res.cout_total)}</div>
                      <div style={{ fontSize: 12, color: "var(--text2)", marginTop: 4 }}>Dont apport : {fmtEur(data.apport)}</div>
                      <div style={{ fontSize: 12, color: "var(--text2)" }}>Dont crédit : {fmtEur(data.montant_credit)}</div>
                    </div>
                    <div style={{ padding: 16, background: "var(--surface2)", borderRadius: "var(--radius)", border: "1px solid var(--border)" }}>
                      <div style={{ fontSize: 11, color: "var(--text3)", fontFamily: "DM Mono", marginBottom: 8 }}>REVENUS / CHARGES</div>
                      <div style={{ fontSize: 12 }}>Loyers annuels : <span style={{ color: "var(--green)", fontFamily: "DM Mono" }}>{fmtEur(res.loyer_annuel)}</span></div>
                      <div style={{ fontSize: 12 }}>Charges : <span style={{ color: "var(--red)", fontFamily: "DM Mono" }}>-{fmtEur(res.total_charges)}</span></div>
                      <div style={{ fontSize: 12 }}>Crédit : <span style={{ color: "var(--red)", fontFamily: "DM Mono" }}>-{fmtEur(res.mensualite_totale * 12)}</span></div>
                      <div style={{ fontSize: 12 }}>Impôts : <span style={{ color: "var(--red)", fontFamily: "DM Mono" }}>-{fmtEur(res.impot_annuel)}</span></div>
                    </div>
                    <div style={{ padding: 16, background: "var(--surface2)", borderRadius: "var(--radius)", border: res.cf_annuel >= 0 ? "1px solid rgba(62,207,142,0.3)" : "1px solid rgba(240,91,91,0.3)" }}>
                      <div style={{ fontSize: 11, color: "var(--text3)", fontFamily: "DM Mono", marginBottom: 8 }}>VERDICT</div>
                      <div style={{ fontFamily: "Syne", fontWeight: 800, fontSize: 22, color: res.cf_annuel >= 0 ? "var(--green)" : "var(--red)" }}>{res.cf_annuel >= 0 ? "✓ VIABLE" : "✗ DÉFICITAIRE"}</div>
                      <div style={{ fontSize: 12, color: "var(--text2)", marginTop: 4 }}>CF annuel : {fmtSign(res.cf_annuel)}</div>
                      <div style={{ fontSize: 12, color: "var(--text2)" }}>Score : {res.score}/100</div>
                    </div>
                  </div>
                </div>
              </>
            )}

            {/* ── PAGE: AMORTISSEMENT ── */}
            {page === "amortissement" && (
              <>
                <div className="section-header"><div className="section-title">Crédit & Tableau d'amortissement</div></div>
                <div className="kpi-grid">
                  <KpiCard label="MENSUALITÉ CRÉDIT" value={fmtEur(res.mensualite_credit)} type="neutral" sub="Hors assurance" />
                  <KpiCard label="MENSUALITÉ TOTALE" value={fmtEur(res.mensualite_totale)} type="neutral" sub={`Assurance : ${fmtEur(res.assurance_mens)}/mois`} />
                  <KpiCard label="COÛT TOTAL INTÉRÊTS" value={fmtEur(res.cout_total_credit)} type="negative" sub="Sur toute la durée" />
                  <KpiCard label="CAPITAL EMPRUNTÉ" value={fmtEur(data.montant_credit)} type="info" sub={`Sur ${data.duree_credit} ans`} />
                </div>
                <div className="card">
                  <div className="card-header"><div className="card-title">📋 Tableau d'amortissement annuel</div></div>
                  <div className="table-wrap">
                    <table>
                      <thead>
                        <tr>
                          <th>Année</th>
                          <th>Mensualité</th>
                          <th>Intérêts</th>
                          <th>Capital remb.</th>
                          <th>Assurance</th>
                          <th>Total mensuel</th>
                          <th>Capital restant dû</th>
                          <th>Cumul intérêts</th>
                        </tr>
                      </thead>
                      <tbody>
                        {Array.from({ length: data.duree_credit }, (_, y) => {
                          const rows_y = res.amortTable.filter((r) => r.annee === y + 1);
                          if (!rows_y.length) return null;
                          const last = rows_y[rows_y.length - 1];
                          const interets_y = rows_y.reduce((a, r) => a + r.interets, 0);
                          const capital_y = rows_y.reduce((a, r) => a + r.capital_rem, 0);
                          return (
                            <tr key={y}>
                              <td>An {y + 1}</td>
                              <td>{fmtEur(last.mensualite)}</td>
                              <td className="td-red">{fmtEur(interets_y)}</td>
                              <td className="td-green">{fmtEur(capital_y)}</td>
                              <td>{fmtEur(last.assurance)}</td>
                              <td className="td-gold">{fmtEur(last.total)}</td>
                              <td>{fmtEur(last.restant_du)}</td>
                              <td className="td-red">{fmtEur(last.totalInterets)}</td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </div>
              </>
            )}

            {/* ── PAGE: FISCALITÉ ── */}
            {page === "fiscalite" && (
              <>
                <div className="section-header"><div className="section-title">Analyse fiscale</div></div>
                <div className="dual-col">
                  <div className="card">
                    <div className="card-header">
                      <div className="card-title">⚖️ Régime actuel : {res.fisc.label}</div>
                      <span className="badge badge-gold">{data.regime.toUpperCase()}</span>
                    </div>
                    {[
                      ["Loyers bruts annuels", fmtEur(res.loyer_brut_annuel), "gold"],
                      ["Charges déductibles", fmtEur(res.total_charges), "red"],
                      ["Intérêts d'emprunt", fmtEur(res.interets_annuels_moy), "red"],
                      ...(data.regime === "lmnp" || data.regime === "sci-is" ? [["Amortissements", fmtEur(res.amortissement_annuel), "blue"]] : []),
                      ["Revenu imposable", fmtEur(res.fisc.revenu_imposable), "gold"],
                      ["Impôts estimés", fmtEur(res.impot_annuel), "red"],
                    ].map(([l, v, c]) => (
                      <div key={l} style={{ display: "flex", justifyContent: "space-between", padding: "7px 0", borderBottom: "1px solid var(--border)", fontSize: 13 }}>
                        <span style={{ color: "var(--text2)" }}>{l}</span>
                        <span style={{ fontFamily: "DM Mono", color: `var(--${c})` }}>{v}</span>
                      </div>
                    ))}
                    {res.fisc.deficit && res.fisc.deficit < 0 && (
                      <div className="alert info" style={{ marginTop: 12 }}>
                        💡 Déficit foncier de {fmtEur(Math.abs(res.fisc.deficit))} imputable sur le revenu global (plafond 10 700 €/an).
                      </div>
                    )}
                  </div>

                  <div className="card">
                    <div className="card-header"><div className="card-title">🔄 Comparaison des régimes</div></div>
                    {["micro-foncier", "reel", "lmnp", "micro-bic", "sci-is"].map((regime) => {
                      const f = calcFiscalite({
                        loyer_brut_annuel: res.loyer_brut_annuel,
                        charges_totales_annuelles: res.total_charges,
                        interets_annuels: res.interets_annuels_moy,
                        regime,
                        tmi: data.tmi,
                        ps: data.ps,
                        amortissement_annuel: (data.prix_achat * 0.85) / 25 + data.travaux_total / 10,
                      });
                      const impot = f.impot || 0;
                      const isActive = regime === data.regime;
                      return (
                        <div key={regime} style={{
                          display: "flex", justifyContent: "space-between", alignItems: "center",
                          padding: "8px 12px", borderRadius: "var(--radius-sm)", marginBottom: 6,
                          background: isActive ? "var(--gold-dim)" : "var(--surface2)",
                          border: `1px solid ${isActive ? "rgba(201,168,76,0.3)" : "var(--border)"}`,
                        }}>
                          <div>
                            <div style={{ fontSize: 13, fontWeight: isActive ? 600 : 400 }}>{f.label}</div>
                            <div style={{ fontSize: 11, color: "var(--text3)" }}>Revenu imposable : {fmtEur(f.revenu_imposable)}</div>
                          </div>
                          <div style={{ textAlign: "right" }}>
                            <div style={{ fontFamily: "Syne", fontWeight: 700, fontSize: 16, color: impot === 0 ? "var(--green)" : "var(--red)" }}>
                              {fmtEur(impot)}
                            </div>
                            <div style={{ fontSize: 10, color: "var(--text3)" }}>impôts/an</div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </>
            )}

            {/* ── PAGE: REVENTE ── */}
            {page === "revente" && (
              <>
                <div className="section-header"><div className="section-title">Revente & Plus-value</div></div>
                <div className="form-row" style={{ maxWidth: 480, marginBottom: 20 }}>
                  <Input label="Durée de détention" value={data.duree_detention} unit="ans" onChange={(v) => updateData("duree_detention", v)} />
                  <Input label="Revalorisation annuelle" value={data.taux_revalorisation} unit="%" onChange={(v) => updateData("taux_revalorisation", v)} />
                  <Input label="Frais de revente" value={data.frais_revente_pct} unit="%" onChange={(v) => updateData("frais_revente_pct", v)} />
                </div>
                <div className="kpi-grid">
                  <KpiCard label="VALEUR DE REVENTE" value={fmtEur(res.pv.valeur_revente)} type="info" sub={`Dans ${data.duree_detention} ans`} />
                  <KpiCard label="PLUS-VALUE BRUTE" value={fmtEur(res.pv.plus_value_brute)} type={res.pv.plus_value_brute > 0 ? "positive" : "negative"} sub="Avant abattements" />
                  <KpiCard label="IMPÔTS PLUS-VALUE" value={fmtEur(res.pv.impot_total)} type="negative" sub={`IR: ${fmtEur(res.pv.impot_ir)} + PS: ${fmtEur(res.pv.impot_ps)}`} />
                  <KpiCard label="NET APRÈS IMPÔT" value={fmtEur(res.pv.net_apres_impot)} type="positive" sub="Prix de cession net" />
                </div>
                <div className="dual-col">
                  <div className="card">
                    <div className="card-header"><div className="card-title">📊 Détail de la fiscalité plus-value</div></div>
                    {[
                      ["Prix d'achat total (avec frais)", fmtEur(data.prix_achat + res.frais_notaire_mt + data.travaux_total), "text"],
                      ["Valeur de revente brute", fmtEur(res.pv.valeur_revente), "gold"],
                      ["Frais de revente", fmtEur(res.pv.frais_rev), "red"],
                      ["Prix net vendeur", fmtEur(res.pv.prix_net_vendeur), "text"],
                      ["Plus-value brute", fmtEur(res.pv.plus_value_brute), "green"],
                      ["Abattement IR après " + data.duree_detention + " ans", fmtPct(res.pv.abattement_ir, 1), "blue"],
                      ["PV imposable IR", fmtEur(res.pv.pv_imposable_ir), "text"],
                      ["Impôt IR (19%)", fmtEur(res.pv.impot_ir), "red"],
                      ["Abattement PS", fmtPct(res.pv.abattement_ps, 1), "blue"],
                      ["PV imposable PS", fmtEur(res.pv.pv_imposable_ps), "text"],
                      ["Prélèvements sociaux (17.2%)", fmtEur(res.pv.impot_ps), "red"],
                      ["Net après impôt", fmtEur(res.pv.net_apres_impot), "green"],
                    ].map(([l, v, c]) => (
                      <div key={l} style={{ display: "flex", justifyContent: "space-between", padding: "6px 0", borderBottom: "1px solid var(--border)", fontSize: 12 }}>
                        <span style={{ color: "var(--text2)" }}>{l}</span>
                        <span style={{ fontFamily: "DM Mono", color: c === "text" ? "var(--text)" : `var(--${c})` }}>{v}</span>
                      </div>
                    ))}
                  </div>
                  <div className="card">
                    <div className="card-header"><div className="card-title">📅 Simulation par durée de détention</div></div>
                    <table>
                      <thead>
                        <tr>
                          <th style={{ textAlign: "left" }}>Durée</th>
                          <th>Valeur revente</th>
                          <th>PV brute</th>
                          <th>Impôts PV</th>
                          <th>Net cession</th>
                        </tr>
                      </thead>
                      <tbody>
                        {[5, 10, 15, 20, 22, 30].map((y) => {
                          const pv = calcPlusValue({ ...data, duree_detention: y, frais_notaire: res.frais_notaire_mt, travaux: data.travaux_total });
                          return (
                            <tr key={y} style={y === data.duree_detention ? { background: "var(--gold-dim)" } : {}}>
                              <td>{y} ans</td>
                              <td>{fmtEur(pv.valeur_revente)}</td>
                              <td className={pv.plus_value_brute >= 0 ? "td-green" : "td-red"}>{fmtEur(pv.plus_value_brute)}</td>
                              <td className="td-red">{fmtEur(pv.impot_total)}</td>
                              <td className="td-gold">{fmtEur(pv.net_apres_impot)}</td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                    <div className="alert info" style={{ marginTop: 12 }}>
                      ✅ Exonération totale IR après 22 ans — Exonération PS après 30 ans.
                    </div>
                  </div>
                </div>
              </>
            )}

            {/* ── PAGE: PORTEFEUILLE ── */}
            {page === "portefeuille" && (
              <>
                <div className="section-header">
                  <div>
                    <div className="section-title">Gestion de portefeuille</div>
                    <div className="section-sub">{properties.length} bien(s) — Cash-flow total : <span style={{ color: portfolioStats.total_cf >= 0 ? "var(--green)" : "var(--red)" }}>{fmtSign(portfolioStats.total_cf)}/mois</span></div>
                  </div>
                  <button className="btn btn-primary" onClick={() => setShowAddModal(true)}>+ Ajouter un bien</button>
                </div>
                <div className="kpi-grid" style={{ marginBottom: 20 }}>
                  <KpiCard label="PATRIMOINE TOTAL" value={fmtEur(portfolioStats.total_patrimoine)} type="info" sub="Valeur estimée actuelle" />
                  <KpiCard label="CASH-FLOW TOTAL" value={fmtSign(portfolioStats.total_cf)} type={portfolioStats.total_cf >= 0 ? "positive" : "negative"} sub="Mensuel net" />
                  <KpiCard label="RENDEMENT MOYEN" value={fmtPct(portfolioStats.avg_yield)} type={portfolioStats.avg_yield > 5 ? "positive" : "neutral"} sub="Tous biens" />
                  <KpiCard label="NOMBRE DE BIENS" value={portfolioStats.count} type="neutral" sub="dans le portefeuille" />
                </div>
                {properties.map((prop) => {
                  const r = calcAll(prop);
                  return (
                    <div key={prop.id} className={`property-item ${activePropertyId === prop.id ? "active" : ""}`}
                      onClick={() => { setActivePropertyId(prop.id); setData(prop); setPage("analyse"); }}>
                      <div className="property-icon">
                        {prop.type_bien === "appartement" ? "🏠" : prop.type_bien === "maison" ? "🏡" : prop.type_bien === "immeuble" ? "🏢" : "🏪"}
                      </div>
                      <div style={{ flex: 1 }}>
                        <div className="property-name">{prop.nom}</div>
                        <div className="property-loc">{prop.localisation} · {prop.surface}m² · {prop.type_location}</div>
                      </div>
                      <div style={{ textAlign: "center" }}>
                        <div style={{ fontFamily: "DM Mono", fontSize: 12, color: "var(--text2)" }}>Prix achat</div>
                        <div style={{ fontFamily: "Syne", fontWeight: 700, fontSize: 14 }}>{fmtEur(prop.prix_achat)}</div>
                      </div>
                      <div style={{ textAlign: "center" }}>
                        <div style={{ fontFamily: "DM Mono", fontSize: 12, color: "var(--text2)" }}>Rent. brute</div>
                        <div style={{ fontFamily: "Syne", fontWeight: 700, fontSize: 14, color: "var(--green)" }}>{fmtPct(r.rentabilite_brute)}</div>
                      </div>
                      <div style={{ textAlign: "center" }}>
                        <div style={{ fontFamily: "DM Mono", fontSize: 12, color: "var(--text2)" }}>CF/mois</div>
                        <div style={{ fontFamily: "Syne", fontWeight: 700, fontSize: 14, color: r.cf_mensuel >= 0 ? "var(--green)" : "var(--red)" }}>{fmtSign(r.cf_mensuel)}</div>
                      </div>
                      <div>
                        <ScoreRing score={r.score} />
                      </div>
                    </div>
                  );
                })}

                {showAddModal && (
                  <div className="modal-overlay" onClick={() => setShowAddModal(false)}>
                    <div className="modal" onClick={(e) => e.stopPropagation()}>
                      <div className="modal-header">
                        <div className="modal-title">Ajouter un bien</div>
                        <button className="btn btn-ghost" onClick={() => setShowAddModal(false)}>✕</button>
                      </div>
                      <div className="form-row">
                        <Input label="Nom du bien" value={newPropData.nom} type="text" onChange={(v) => setNewPropData({ ...newPropData, nom: v })} />
                        <Input label="Localisation" value={newPropData.localisation} type="text" onChange={(v) => setNewPropData({ ...newPropData, localisation: v })} />
                      </div>
                      <div className="form-row">
                        <Input label="Prix d'achat" value={newPropData.prix_achat} unit="€" onChange={(v) => setNewPropData({ ...newPropData, prix_achat: v })} />
                        <Input label="Loyer mensuel" value={newPropData.loyer_mensuel} unit="€" onChange={(v) => setNewPropData({ ...newPropData, loyer_mensuel: v })} />
                      </div>
                      <div className="form-row">
                        <Input label="Apport" value={newPropData.apport} unit="€" onChange={(v) => setNewPropData({ ...newPropData, apport: v })} />
                        <Input label="Montant crédit" value={newPropData.montant_credit} unit="€" onChange={(v) => setNewPropData({ ...newPropData, montant_credit: v })} />
                      </div>
                      <div style={{ display: "flex", gap: 10, marginTop: 16, justifyContent: "flex-end" }}>
                        <button className="btn btn-outline" onClick={() => setShowAddModal(false)}>Annuler</button>
                        <button className="btn btn-primary" onClick={() => {
                          const newId = Date.now();
                          const prop = { ...newPropData, id: newId, travaux_total: (newPropData.travaux_renovation || 0) + (newPropData.travaux_ameublement || 0) + (newPropData.travaux_imprevus || 0) };
                          setProperties([...properties, prop]);
                          setShowAddModal(false);
                        }}>Ajouter</button>
                      </div>
                    </div>
                  </div>
                )}
              </>
            )}

            {/* ── PAGE: SUIVI RÉEL ── */}
            {page === "suivi" && (
              <>
                <div className="section-header">
                  <div className="section-title">Suivi réel</div>
                </div>
                <div className="kpi-grid">
                  <KpiCard label="LOYERS PERÇUS (YTD)" value={fmtEur(suivi.reduce((a, s) => a + s.loyer_percu, 0))} type="positive" sub="Cumul année" />
                  <KpiCard label="LOYERS PRÉVUS (YTD)" value={fmtEur(suivi.reduce((a, s) => a + s.loyer_prevu, 0))} type="neutral" sub="Cible" />
                  <KpiCard label="TAUX ENCAISSEMENT" value={fmtPct(suivi.reduce((a, s) => a + s.loyer_percu, 0) / suivi.reduce((a, s) => a + s.loyer_prevu, 0) * 100, 1)} type={suivi.reduce((a, s) => a + s.loyer_percu, 0) === suivi.reduce((a, s) => a + s.loyer_prevu, 0) ? "positive" : "negative"} sub="" />
                  <KpiCard label="CHARGES RÉELLES" value={fmtEur(suivi.reduce((a, s) => a + s.charges, 0))} type="neutral" sub="Cumul" />
                </div>
                {suivi.filter((s) => s.alerte).map((s) => (
                  <div key={s.id} className="alert error">⚠️ {s.mois} — {s.alerte}</div>
                ))}
                <div className="card">
                  <div className="card-header"><div className="card-title">📋 Historique des encaissements</div></div>
                  <table>
                    <thead>
                      <tr>
                        <th style={{ textAlign: "left" }}>Mois</th>
                        <th>Loyer prévu</th>
                        <th>Loyer perçu</th>
                        <th>Écart</th>
                        <th>Charges</th>
                        <th>Cash-flow réel</th>
                        <th>Statut</th>
                      </tr>
                    </thead>
                    <tbody>
                      {suivi.map((s) => {
                        const ecart = s.loyer_percu - s.loyer_prevu;
                        const cf = s.loyer_percu - s.charges - res.mensualite_totale;
                        return (
                          <tr key={s.id}>
                            <td>{s.mois}</td>
                            <td>{fmtEur(s.loyer_prevu)}</td>
                            <td className={s.loyer_percu >= s.loyer_prevu ? "td-green" : "td-red"}>{fmtEur(s.loyer_percu)}</td>
                            <td className={ecart >= 0 ? "td-green" : "td-red"}>{fmtSign(ecart)}</td>
                            <td>{fmtEur(s.charges)}</td>
                            <td className={cf >= 0 ? "td-green" : "td-red"}>{fmtSign(cf)}</td>
                            <td>
                              {s.alerte
                                ? <span className="badge badge-red">{s.alerte}</span>
                                : <span className="badge badge-green">✓ OK</span>}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
                <div className="card">
                  <div className="card-header"><div className="card-title">➕ Saisir un loyer</div></div>
                  <div className="form-row">
                    <Input label="Mois" value="Avril 2026" type="text" onChange={() => {}} />
                    <Input label="Loyer perçu" value={850} unit="€" onChange={() => {}} />
                    <Input label="Charges réelles" value={215} unit="€" onChange={() => {}} />
                  </div>
                  <button className="btn btn-primary btn-sm" onClick={() => alert("Fonctionnalité complète disponible avec backend/stockage")}>Enregistrer</button>
                </div>
              </>
            )}
          </div>
        </main>
      </div>
    </>
  );
}
