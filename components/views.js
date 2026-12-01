/**
 * Interactive Views for Senior Data Analyst Portfolio
 */

window.PORTFOLIO_VIEWS = (function () {
  const D = window.PORTFOLIO_DATA;
  const C = window.PORTFOLIO_CHARTS;

  function renderProductHeader(product, rightActionsHtml = "") {
    return `
      <div class="product-header">
        <div>
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
            <span class="badge badge-blue">${product.category}</span>
            <span class="badge badge-green">${product.impactBadge}</span>
            ${product.stakeholders.map((s) => `<span class="badge">${s}</span>`).join("")}
          </div>
          <h1 class="product-title">${product.title}</h1>
          <div class="stack-chips" style="margin-top:6px;">
            ${product.tools.map((t) => `<span class="chip">${t}</span>`).join("")}
          </div>
        </div>
        <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
          ${rightActionsHtml}
        </div>
      </div>

      <div class="product-context-bar">
        <div>
          <div class="context-label">Business Problem</div>
          <p class="context-text">${product.problem}</p>
        </div>
        <div>
          <div class="context-label">Analytics Product & Outcome</div>
          <p class="context-text">${product.solution}</p>
        </div>
      </div>
    `;
  }

  // =========================================================================
  // 0. PORTFOLIO HUB (OVERVIEW)
  // =========================================================================
  function renderOverview(container, state, actions) {
    const { profile, stakeholderFilter } = state;
    const products = D.PRODUCTS.filter((p) => p.id !== "overview");
    const filtered =
      stakeholderFilter === "All Stakeholders"
        ? products
        : products.filter((p) => p.stakeholders.includes(stakeholderFilter));

    container.innerHTML = `
      <section class="hero-card">
        <div>
          <div class="hero-eyebrow">
            <span class="pulse-dot"></span>
            <span>${profile.availability}</span>
          </div>
          <h1 class="hero-title">${profile.name} — ${profile.title}</h1>
          <p class="hero-tagline">${profile.tagline}</p>
          <div class="stack-chips" style="margin-bottom:18px;">
            ${profile.stack.map((s) => `<span class="chip">${s}</span>`).join("")}
          </div>
          <div style="display:flex;gap:10px;flex-wrap:wrap;">
            <button class="btn btn-primary" id="hub-start-tour">Launch Guided Stakeholder Tour</button>
            <button class="btn btn-secondary" id="hub-open-exec">Open Revenue Dashboard →</button>
            <a class="btn btn-ghost" href="${profile.linkedin}" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
          </div>
        </div>

        <div class="hero-meta-box">
          <div class="meta-row"><span class="meta-label">Location</span><span class="meta-val">${profile.location}</span></div>
          <div class="meta-row"><span class="meta-label">Languages</span><span class="meta-val">${profile.languages || "Spanish · English · French"}</span></div>
          <div class="meta-row"><span class="meta-label">Education</span><span class="meta-val">U. de La Sabana · Mktg &amp; Int'l Logistics</span></div>
          <div class="meta-row"><span class="meta-label">Contact</span><span class="meta-val">${profile.email} · ${profile.phone || ""}</span></div>
        </div>
      </section>

      <section class="kpi-grid">
        ${D.IMPACT_METRICS.map(
          (m) => `
          <div class="kpi-card">
            <div class="kpi-top">
              <span class="kpi-label">${m.label}</span>
              <span class="badge badge-green">${m.delta}</span>
            </div>
            <div class="kpi-value tnum">${m.value}</div>
            <div class="kpi-foot">${m.context}</div>
          </div>
        `
        ).join("")}
      </section>

      <section class="grid-main-aside" style="margin-bottom:24px;">
        <div class="card">
          <div class="card-header">
            <div>
              <h3 class="card-title">Experience &amp; Enterprise Accounts</h3>
              <p class="card-subtitle">Track record across global digital experience agencies, telecom, and e-commerce</p>
            </div>
            <span class="badge badge-blue">${profile.experience}</span>
          </div>
          <div style="display:flex;flex-direction:column;gap:12px;">
            ${D.EXPERIENCE_TIMELINE.map(
              (exp) => `
              <div style="padding-bottom:10px;border-bottom:1px dashed var(--border);">
                <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
                  <div>
                    <strong style="font-size:14px;">${exp.company}</strong>
                    <span style="color:var(--accent-ink);font-weight:600;margin-left:6px;">${exp.role}</span>
                  </div>
                  <span class="badge">${exp.period} · ${exp.location}</span>
                </div>
                <ul style="margin:6px 0 0;padding-left:18px;font-size:12.5px;color:var(--ink-secondary);">
                  ${exp.highlights.map((h) => `<li style="margin-bottom:2px;">${h}</li>`).join("")}
                </ul>
              </div>
            `
            ).join("")}
          </div>
        </div>

        <div class="card">
          <div class="card-header">
            <div>
              <h3 class="card-title">Credentials &amp; Focus Areas</h3>
              <p class="card-subtitle">Certified measurement, privacy governance &amp; sustainable growth</p>
            </div>
          </div>
          <div style="margin-bottom:16px;">
            <div class="context-label">Certifications</div>
            <div style="display:flex;flex-direction:column;gap:8px;margin-top:6px;">
              ${(profile.certifications || [])
                .map(
                  (c) => `
                <div style="background:var(--surface-alt);border:1px solid var(--border);border-radius:8px;padding:9px 12px;font-size:12.5px;font-weight:600;">
                  ✓ ${c}
                </div>
              `
                )
                .join("")}
            </div>
          </div>
          <div style="margin-bottom:16px;">
            <div class="context-label">Education</div>
            <p style="margin:4px 0 0;font-size:13px;color:var(--ink-secondary);">${profile.education || ""}</p>
          </div>
          <div>
            <div class="context-label">Specialties</div>
            <div class="stack-chips" style="margin-top:6px;">
              <span class="chip">E-commerce Optimization</span>
              <span class="chip">Growth Hacking</span>
              <span class="chip">Digital Marketing</span>
              <span class="chip">Sustainability &amp; Green Strategies</span>
              <span class="chip">User Experience (UX)</span>
            </div>
          </div>
        </div>
      </section>

      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:14px;gap:12px;flex-wrap:wrap;">
        <div>
          <h2 style="margin:0;font-size:18px;">Interactive Product Showcase</h2>
          <p style="margin:2px 0 0;font-size:13px;color:var(--muted);">
            Showing <strong>${filtered.length}</strong> of ${products.length} products${
              stakeholderFilter !== "All Stakeholders" ? ` tailored for <strong>${stakeholderFilter}</strong>` : ""
            }. Click any product to explore live mock data.
          </p>
        </div>
        ${
          stakeholderFilter !== "All Stakeholders"
            ? `<button class="btn btn-secondary btn-sm" id="hub-reset-audience">Show All Stakeholders</button>`
            : ""
        }
      </div>

      <section class="catalog-grid">
        ${filtered
          .map(
            (p) => `
          <article class="product-card">
            <div>
              <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
                <span class="badge badge-blue">${p.category}</span>
                <span class="badge badge-green">${p.impactBadge}</span>
              </div>
              <h3 class="product-card-title">${p.navLabel}</h3>
              <p class="product-card-desc">${p.shortDesc}</p>
            </div>

            <div>
              <div class="stack-chips" style="margin-bottom:12px;">
                ${p.stakeholders.map((s) => `<span class="chip">${s}</span>`).join("")}
              </div>
              <div class="product-card-foot">
                <span style="font-size:12px;color:var(--muted);">${p.tools.slice(0, 2).join(" · ")}</span>
                <button class="btn btn-primary btn-sm launch-product-btn" data-product="${p.id}">
                  Launch Demo →
                </button>
              </div>
            </div>
          </article>
        `
          )
          .join("")}
      </section>
    `;

    container.querySelectorAll(".launch-product-btn").forEach((btn) => {
      btn.addEventListener("click", () => actions.navigate(btn.dataset.product));
    });
    const tourBtn = container.querySelector("#hub-start-tour");
    if (tourBtn) tourBtn.addEventListener("click", actions.startTour);
    const execBtn = container.querySelector("#hub-open-exec");
    if (execBtn) execBtn.addEventListener("click", () => actions.navigate("executive-dashboard"));
    const resetAud = container.querySelector("#hub-reset-audience");
    if (resetAud) resetAud.addEventListener("click", () => actions.setStakeholderFilter("All Stakeholders"));
  }

  // =========================================================================
  // 1. EXECUTIVE DATA DASHBOARD
  // =========================================================================
  function renderExecutiveDashboard(container, state) {
    const product = D.PRODUCTS.find((p) => p.id === "executive-dashboard");
    const ui = state.execDash;

    const monthsSlice =
      ui.range === "3M"
        ? D.EXEC_MONTHLY_SERIES.slice(-3)
        : ui.range === "6M"
        ? D.EXEC_MONTHLY_SERIES.slice(-6)
        : D.EXEC_MONTHLY_SERIES;

    const regionKey = ui.region;
    const regionShare = { ALL: 1, NA: 0.49, EMEA: 0.25, LATAM: 0.11, APAC: 0.15 }[regionKey];

    const series = monthsSlice.map((m) => {
      const actual =
        regionKey === "ALL"
          ? m.region.NA + m.region.EMEA + m.region.LATAM + m.region.APAC
          : m.region[regionKey];
      const target = Math.round(m.target * regionShare);
      return {
        label: m.month,
        actual,
        target,
        customers: Math.round(m.customers * regionShare),
        nrr: m.nrr,
        ltvCac: +(m.ltv / m.cac).toFixed(2)
      };
    });

    const latest = series[series.length - 1];
    const prev = series[Math.max(0, series.length - 2)];
    const totalPeriodRev = series.reduce((s, r) => s + r.actual, 0);
    const totalTarget = series.reduce((s, r) => s + r.target, 0);
    const revDelta = (((latest.actual - prev.actual) / prev.actual) * 100).toFixed(1);
    const targetAttain = ((totalPeriodRev / totalTarget) * 100).toFixed(1);

    const cohorts = D.EXEC_COHORTS;

    const heatBg = (val) => {
      if (val === null) return "background:var(--surface-alt);color:var(--muted);";
      if (val >= 94) return "background:rgba(5,150,105,0.22);color:var(--emerald);";
      if (val >= 89) return "background:rgba(37,99,235,0.16);color:var(--accent-ink);";
      if (val >= 85) return "background:rgba(217,119,6,0.16);color:var(--amber);";
      return "background:rgba(220,38,38,0.15);color:var(--rose);";
    };

    const regionTotals = monthsSlice.reduce(
      (acc, m) => {
        acc.NA += m.region.NA * 1000;
        acc.LATAM += m.region.LATAM * 1000;
        acc.EMEA += m.region.EMEA * 1000;
        acc.APAC += m.region.APAC * 1000;
        return acc;
      },
      { NA: 0, LATAM: 0, EMEA: 0, APAC: 0 }
    );

    container.innerHTML = `<div class="product-theme-exec">
      ${renderProductHeader(
        product,
        `<button id="exec-export-csv" class="btn btn-secondary btn-sm">Export Segment CSV</button>
         <button id="exec-toggle-sql" class="btn btn-primary btn-sm">${ui.showSql ? "Hide SQL Model" : "Inspect dbt SQL"}</button>`
      )}

      <section class="exec-banner">
        <div>
          <div class="exec-banner-label">Boardroom Snapshot · ${ui.range}</div>
          <div style="font-size:18px;font-weight:800;margin:4px 0;">Global Revenue Command</div>
          <div class="exec-banner-sub">Target Attainment: <strong style="color:#34d399;">${targetAttain}%</strong></div>
        </div>
        <div class="exec-banner-stat">
          <div class="exec-banner-label">Period Net Revenue</div>
          <div class="exec-banner-val tnum">${C.fmtCompactCurrency(totalPeriodRev * 1000)}</div>
          <div class="exec-banner-sub">+${revDelta}% MoM</div>
        </div>
        <div class="exec-banner-stat">
          <div class="exec-banner-label">Active Accounts</div>
          <div class="exec-banner-val tnum">${C.fmtNumber(latest.customers)}</div>
          <div class="exec-banner-sub">+${C.fmtNumber(latest.customers - prev.customers)} net new</div>
        </div>
        <div class="exec-banner-stat">
          <div class="exec-banner-label">Net Retention (NDR)</div>
          <div class="exec-banner-val tnum">${latest.nrr}%</div>
          <div class="exec-banner-sub">Expansion &gt; Churn</div>
        </div>
        <div class="exec-banner-stat">
          <div class="exec-banner-label">Blended LTV : CAC</div>
          <div class="exec-banner-val tnum">${latest.ltvCac}x</div>
          <div class="exec-banner-sub">Payback &lt; 6 months</div>
        </div>
      </section>

      <div class="filter-toolbar">
        <div class="filter-group">
          <span class="select-label">Timeframe:</span>
          <div class="segmented" id="exec-range-seg">
            ${["3M", "6M", "12M"]
              .map((r) => `<button class="seg-btn ${ui.range === r ? "active" : ""}" data-range="${r}">${r}</button>`)
              .join("")}
          </div>
          <span class="select-label" style="margin-left:8px;">Region:</span>
          <select id="exec-region-select" class="select-input">
            <option value="ALL" ${ui.region === "ALL" ? "selected" : ""}>All Regions (Global)</option>
            <option value="NA" ${ui.region === "NA" ? "selected" : ""}>North America (US &amp; Canada)</option>
            <option value="LATAM" ${ui.region === "LATAM" ? "selected" : ""}>LATAM (6 Markets &amp; Marketplaces)</option>
            <option value="EMEA" ${ui.region === "EMEA" ? "selected" : ""}>EMEA</option>
            <option value="APAC" ${ui.region === "APAC" ? "selected" : ""}>APAC</option>
          </select>
        </div>
        <span class="badge badge-blue">Region Filter: ${ui.region}</span>
      </div>

      ${
        ui.showSql
          ? `<div class="card" style="margin-bottom:18px;">
               <div class="card-header">
                 <div>
                   <h3 class="card-title">Analytics Engineering Layer · <span class="mono">mart_exec_revenue_monthly.sql</span></h3>
                   <p class="card-subtitle">SQL model reconciling DTC, LATAM marketplaces (Meli/Magalu/B2W/Amazon), and Finance targets</p>
                 </div>
                 <span class="badge badge-green">SLA: Fresh &lt; 2h</span>
               </div>
               <pre class="code-block">WITH monthly_billings AS (
  SELECT
    DATE_TRUNC('month', invoiced_at) AS revenue_month,
    region_code,
    customer_segment,
    SUM(net_amount_usd) / 1000.0 AS actual_rev_k,
    COUNT(DISTINCT account_id) AS active_accounts
  FROM {{ ref('fct_stripe_invoices_reconciled') }}
  WHERE status = 'paid'
  GROUP BY 1, 2, 3
)
SELECT
  b.*,
  t.target_rev_k,
  ROUND((b.actual_rev_k - t.target_rev_k) / NULLIF(t.target_rev_k, 0) * 100, 2) AS variance_pct
FROM monthly_billings b
LEFT JOIN {{ ref('dim_finance_targets') }} t
  USING (revenue_month, region_code, customer_segment);</pre>
             </div>`
          : ""
      }

      <div class="grid-main-aside">
        <div class="card">
          <div class="card-header">
            <div>
              <h3 class="card-title">Monthly Net Revenue vs. Finance Plan ($K)</h3>
              <p class="card-subtitle">Hover data points to inspect actuals, budget target, and variance %</p>
            </div>
            <div style="display:flex;gap:12px;font-size:12px;color:var(--muted);">
              <span>● Actual</span>
              <span>┈ Target Plan</span>
            </div>
          </div>
          <div id="exec-rev-chart"></div>
        </div>

        <div class="card">
          <div class="card-header">
            <div>
              <h3 class="card-title">Regional Revenue Mix (${ui.range})</h3>
              <p class="card-subtitle">Share across North America, LATAM, EMEA &amp; APAC</p>
            </div>
          </div>
          <div id="exec-donut-chart"></div>
        </div>
      </div>

      <div class="grid-aside-main">
        <div class="card">
          <div class="card-header">
            <div>
              <h3 class="card-title">Channel &amp; Segment Economics</h3>
              <p class="card-subtitle">ARR, YoY growth, NRR &amp; margin</p>
            </div>
          </div>
          <div class="table-wrap">
            <table class="data-table">
              <thead>
                <tr>
                  <th>Segment</th>
                  <th class="num-col">ARR</th>
                  <th class="num-col">YoY</th>
                  <th class="num-col">GM%</th>
                </tr>
              </thead>
              <tbody>
                ${D.EXEC_SEGMENTS.map(
                  (seg) => `
                  <tr>
                    <td>
                      <div style="font-weight:600;">${seg.segment}</div>
                      <div style="font-size:11.5px;color:var(--muted);">${C.fmtNumber(seg.accounts)} accounts · ${seg.nrr}% NRR</div>
                    </td>
                    <td class="num-col"><strong>${C.fmtCompactCurrency(seg.arr)}</strong></td>
                    <td class="num-col"><span class="badge badge-green">+${seg.growth}%</span></td>
                    <td class="num-col">${seg.margin}%</td>
                  </tr>
                `
                ).join("")}
              </tbody>
            </table>
          </div>
        </div>

        <div class="card">
          <div class="card-header">
            <div>
              <h3 class="card-title">Monthly Cohort Retention Heatmap (%)</h3>
              <p class="card-subtitle">Post-onboarding stickiness from Month 0 through Month 6</p>
            </div>
            <span class="badge badge-green">+5 pts in May/Jun</span>
          </div>
          <div class="table-wrap">
            <table class="data-table">
              <thead>
                <tr>
                  <th>Cohort</th>
                  <th class="num-col">Size</th>
                  <th class="num-col">M0</th>
                  <th class="num-col">M1</th>
                  <th class="num-col">M2</th>
                  <th class="num-col">M3</th>
                  <th class="num-col">M4</th>
                  <th class="num-col">M5</th>
                  <th class="num-col">M6</th>
                </tr>
              </thead>
              <tbody>
                ${cohorts
                  .map(
                    (row) => `
                  <tr>
                    <td style="font-weight:600;">${row.cohort}</td>
                    <td class="num-col">${row.size}</td>
                    ${row.retention
                      .map(
                        (val) => `
                      <td>
                        <div class="heatmap-cell" style="${heatBg(val)}">${val === null ? "—" : val + "%"}</div>
                      </td>
                    `
                      )
                      .join("")}
                  </tr>
                `
                  )
                  .join("")}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>`;

    C.renderRevenueChart(container.querySelector("#exec-rev-chart"), series);
    C.renderDonutChart(
      container.querySelector("#exec-donut-chart"),
      [
        { label: "North America (US/CA)", value: regionTotals.NA, color: "#1d4ed8" },
        { label: "LATAM (6 Markets)", value: regionTotals.LATAM, color: "#059669" },
        { label: "EMEA", value: regionTotals.EMEA, color: "#7c3aed" },
        { label: "APAC", value: regionTotals.APAC, color: "#d97706" }
      ],
      "Global Mix",
      C.fmtCompactCurrency(regionTotals.NA + regionTotals.LATAM + regionTotals.EMEA + regionTotals.APAC)
    );

    container.querySelectorAll("#exec-range-seg .seg-btn").forEach((b) => {
      b.addEventListener("click", () => {
        ui.range = b.dataset.range;
        renderExecutiveDashboard(container, state);
      });
    });
    container.querySelector("#exec-region-select").addEventListener("change", (e) => {
      ui.region = e.target.value;
      renderExecutiveDashboard(container, state);
    });
    container.querySelector("#exec-toggle-sql").addEventListener("click", () => {
      ui.showSql = !ui.showSql;
      renderExecutiveDashboard(container, state);
    });
    container.querySelector("#exec-export-csv").addEventListener("click", () => {
      C.exportCSV(
        "executive_segment_economics.csv",
        ["Segment", "Accounts", "ARR_USD", "YoY_Growth_Pct", "NRR_Pct", "Gross_Margin_Pct", "Annual_Churn_Pct"],
        D.EXEC_SEGMENTS.map((s) => [s.segment, s.accounts, s.arr, s.growth, s.nrr, s.margin, s.churn])
      );
    });
  }

  // =========================================================================
  // 2. E-COMMERCE CONVERSION FUNNEL & SIMULATOR
  // =========================================================================
  function renderEcommerceFunnel(container, state) {
    const product = D.PRODUCTS.find((p) => p.id === "ecommerce-funnel");
    const ui = state.ecom;

    const base = D.ECOM_FUNNELS[ui.device];
    const mod = D.ECOM_CHANNEL_MODIFIERS[ui.channel];

    const stages = [
      { key: "sessions", label: "1. Store Sessions", count: base.sessions },
      { key: "productView", label: "2. Product View", count: Math.round(base.productView * Math.min(1.08, 0.92 + mod * 0.08)) },
      { key: "addToCart", label: "3. Add to Cart", count: Math.round(base.addToCart * mod) },
      { key: "checkoutStart", label: "4. Checkout Started", count: Math.round(base.checkoutStart * mod) },
      { key: "paymentInfo", label: "5. Payment Entered", count: Math.round(base.paymentInfo * mod) },
      { key: "purchase", label: "6. Order Completed", count: Math.round(base.purchase * mod) }
    ];

    const topCount = stages[0].count;
    const purchases = stages[stages.length - 1].count;
    const overallCVR = (purchases / topCount) * 100;
    const currentMonthlyRev = purchases * base.aov;

    // What-If Simulator Math
    const cartToCheckoutLift = 1 + ui.simCartRecovery / 100;
    const checkoutCompletionLift = 1 + ui.simCheckoutFix / 100;
    const projectedPurchases = Math.round(purchases * cartToCheckoutLift * checkoutCompletionLift);
    const incrementalOrders = projectedPurchases - purchases;
    const incrementalMonthlyRev = incrementalOrders * base.aov;
    const incrementalAnnualRev = incrementalMonthlyRev * 12;

    container.innerHTML = `<div class="product-theme-ecom">
      ${renderProductHeader(
        product,
        `<button id="ecom-export-csv" class="btn btn-secondary btn-sm">Export Funnel CSV</button>`
      )}

      <div class="filter-toolbar">
        <div class="filter-group">
          <span class="select-label">Device:</span>
          <div class="segmented" id="ecom-device-seg">
            ${[
              { id: "all", label: "All Devices" },
              { id: "desktop", label: "Desktop" },
              { id: "mobile", label: "Mobile Web" },
              { id: "app", label: "iOS App" }
            ]
              .map((d) => `<button class="seg-btn ${ui.device === d.id ? "active" : ""}" data-dev="${d.id}">${d.label}</button>`)
              .join("")}
          </div>
        </div>
        <div class="filter-group">
          <span class="select-label">Channel:</span>
          <select id="ecom-channel-select" class="select-input">
            <option value="all" ${ui.channel === "all" ? "selected" : ""}>All Channels</option>
            <option value="paid_social" ${ui.channel === "paid_social" ? "selected" : ""}>Paid Social (Meta/TikTok)</option>
            <option value="paid_search" ${ui.channel === "paid_search" ? "selected" : ""}>Paid Search (Shopping)</option>
            <option value="organic" ${ui.channel === "organic" ? "selected" : ""}>Organic Search</option>
            <option value="email_sms" ${ui.channel === "email_sms" ? "selected" : ""}>Email &amp; SMS Retention</option>
          </select>
          <span class="badge ${overallCVR >= 5 ? "badge-green" : "badge-amber"}">CVR: ${overallCVR.toFixed(2)}% · AOV ${C.fmtCurrency(base.aov)}</span>
        </div>
      </div>

      <div class="grid-main-aside">
        <div class="card">
          <div class="card-header">
            <div>
              <h3 class="card-title">Visual Storefront Drop-Off Funnel</h3>
              <p class="card-subtitle">Hover any funnel stage to inspect user counts and step conversion rate (${C.fmtNumber(topCount)} sessions → ${C.fmtNumber(purchases)} orders)</p>
            </div>
            <span class="badge badge-blue">Baseline: ${C.fmtCompactCurrency(currentMonthlyRev)}/mo</span>
          </div>
          <div id="ecom-trapezoid-funnel"></div>
        </div>

        <div class="ecom-simulator-panel">
          <div class="card-header">
            <div>
              <h3 class="card-title">What-If CRO Revenue Recovery Studio</h3>
              <p class="card-subtitle">Simulate fixing mobile checkout &amp; cart abandonment friction</p>
            </div>
            <span class="badge badge-amber">Live Model</span>
          </div>

          <div class="slider-row">
            <div class="slider-header">
              <span>Cart-to-Checkout Recovery Lift</span>
              <strong class="tnum">+${ui.simCartRecovery}%</strong>
            </div>
            <input id="sim-cart-slider" type="range" min="0" max="25" step="1" value="${ui.simCartRecovery}" />
          </div>

          <div class="slider-row">
            <div class="slider-header">
              <span>Express Wallet Checkout Lift</span>
              <strong class="tnum">+${ui.simCheckoutFix}%</strong>
            </div>
            <input id="sim-checkout-slider" type="range" min="0" max="30" step="1" value="${ui.simCheckoutFix}" />
          </div>

          <div style="background:var(--surface);border:1px solid var(--border);border-radius:12px;padding:16px;margin-top:14px;">
            <div class="meta-row">
              <span class="meta-label">Baseline Monthly Revenue</span>
              <span class="meta-val tnum">${C.fmtCurrency(currentMonthlyRev)}</span>
            </div>
            <div class="meta-row">
              <span class="meta-label">Incremental Orders / Mo</span>
              <span class="meta-val tnum" style="color:var(--emerald);">+${C.fmtNumber(incrementalOrders)}</span>
            </div>
            <div class="meta-row">
              <span class="meta-label">Projected Monthly Lift</span>
              <span class="meta-val tnum" style="color:var(--emerald);">+${C.fmtCurrency(incrementalMonthlyRev)}</span>
            </div>
            <div class="meta-row">
              <span class="meta-label">Annualized Revenue Upside</span>
              <span class="meta-val tnum" style="font-size:18px;color:#ea580c;">+${C.fmtCompactCurrency(incrementalAnnualRev)}</span>
            </div>
          </div>
        </div>
      </div>

      <div class="card">
        <div class="card-header">
          <div>
            <h3 class="card-title">Top 5 Checkout Friction Drivers (Exit Telemetry)</h3>
            <p class="card-subtitle">Root causes identified via GA4/GTM checkout tagging and session exit surveys</p>
          </div>
        </div>
        <div class="ecom-friction-pills">
          ${D.ECOM_FRICTION_REASONS.map(
            (r) => `
            <div class="friction-mini-card">
              <div>
                <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
                  <span class="badge badge-rose">${r.share}% exits</span>
                  <span style="font-size:11px;color:var(--muted);">${r.device}</span>
                </div>
                <div style="font-weight:700;font-size:13px;line-height:1.35;">${r.reason}</div>
              </div>
              <div style="font-size:13px;font-weight:800;color:var(--rose);" class="tnum">${C.fmtCurrency(r.estLoss)}/mo lost</div>
            </div>
          `
          ).join("")}
        </div>
      </div>
    </div>`;

    C.renderTrapezoidFunnel(container.querySelector("#ecom-trapezoid-funnel"), stages);

    container.querySelectorAll("#ecom-device-seg .seg-btn").forEach((b) => {
      b.addEventListener("click", () => {
        ui.device = b.dataset.dev;
        renderEcommerceFunnel(container, state);
      });
    });
    container.querySelector("#ecom-channel-select").addEventListener("change", (e) => {
      ui.channel = e.target.value;
      renderEcommerceFunnel(container, state);
    });
    container.querySelector("#sim-cart-slider").addEventListener("input", (e) => {
      ui.simCartRecovery = Number(e.target.value);
      renderEcommerceFunnel(container, state);
    });
    container.querySelector("#sim-checkout-slider").addEventListener("input", (e) => {
      ui.simCheckoutFix = Number(e.target.value);
      renderEcommerceFunnel(container, state);
    });
    container.querySelector("#ecom-export-csv").addEventListener("click", () => {
      C.exportCSV(
        `ecommerce_funnel_${ui.device}_${ui.channel}.csv`,
        ["Stage", "Users", "Pct_Of_Sessions"],
        stages.map((s) => [s.label, s.count, ((s.count / topCount) * 100).toFixed(2)])
      );
    });
  }

  // =========================================================================
  // 3. CRM & REVOPS PIPELINE INTELLIGENCE
  // =========================================================================
  function renderCrmReports(container, state) {
    const product = D.PRODUCTS.find((p) => p.id === "crm-reports");
    const ui = state.crm;

    const attrRows = D.CRM_ATTRIBUTION[ui.attributionModel];
    const filteredDeals =
      ui.riskFilter === "All" ? D.CRM_DEALS : D.CRM_DEALS.filter((d) => d.risk === ui.riskFilter);

    const selectedDeal =
      D.CRM_DEALS.find((d) => d.account === ui.selectedAccount) || filteredDeals[0] || D.CRM_DEALS[0];

    const riskBadge = (risk) => {
      if (risk === "High") return `<span class="badge badge-rose">High Risk</span>`;
      if (risk === "Medium") return `<span class="badge badge-amber">Medium Risk</span>`;
      return `<span class="badge badge-green">Healthy</span>`;
    };

    const attrColors = ["#4f46e5", "#0d9488", "#d97706", "#7c3aed", "#64748b"];

    container.innerHTML = `<div class="product-theme-crm">
      ${renderProductHeader(
        product,
        `<button id="crm-export-csv" class="btn btn-secondary btn-sm">Export Pipeline CSV</button>`
      )}

      <section class="pipeline-kanban">
        ${D.CRM_STAGES.map((st) => {
          const isBottleneck = st.avgDays > st.benchmarkDays + 3;
          return `
            <div class="kanban-stage ${isBottleneck ? "bottleneck" : ""}">
              <div style="display:flex;justify-content:space-between;align-items:center;">
                <span style="font-size:11.5px;font-weight:700;color:var(--muted);">${st.stage}</span>
                ${
                  isBottleneck
                    ? `<span class="badge badge-rose">Bottleneck</span>`
                    : `<span class="badge badge-green">${st.convNext}% next</span>`
                }
              </div>
              <div class="tnum" style="font-size:21px;font-weight:800;">${C.fmtNumber(st.count)} deals</div>
              <div class="tnum" style="font-size:12.5px;font-weight:600;color:var(--accent-ink);">
                ${st.value ? C.fmtCompactCurrency(st.value) : "Top-of-Funnel"}
              </div>
              <div style="font-size:11.5px;color:${isBottleneck ? "var(--rose)" : "var(--muted)"};">
                Median: <strong>${st.avgDays}d</strong> (SLA ${st.benchmarkDays}d)
              </div>
            </div>
          `;
        }).join("")}
      </section>

      <div class="grid-aside-main">
        <div class="card">
          <div class="card-header">
            <div>
              <h3 class="card-title">Stage Aging vs. SLA Target</h3>
              <p class="card-subtitle">Pinpoints Proposal/Legal (+7.4d over SLA)</p>
            </div>
          </div>
          <div id="crm-stage-chart"></div>
        </div>

        <div class="card">
          <div class="card-header">
            <div>
              <h3 class="card-title">Multi-Touch Revenue Attribution</h3>
              <p class="card-subtitle">Compare channel credit across attribution models</p>
            </div>
            <div class="segmented" id="crm-attr-seg">
              ${[
                { id: "markov", label: "Markov" },
                { id: "first_touch", label: "First-Touch" },
                { id: "last_touch", label: "Last-Touch" },
                { id: "linear", label: "Linear" }
              ]
                .map((m) => `<button class="seg-btn ${ui.attributionModel === m.id ? "active" : ""}" data-model="${m.id}">${m.label}</button>`)
                .join("")}
            </div>
          </div>

          <div class="stacked-attr-bar" title="Channel attribution share">
            ${attrRows
              .map(
                (r, idx) =>
                  `<div style="width:${r.share}%;background:${attrColors[idx % attrColors.length]};" title="${r.channel}: ${r.share}%"></div>`
              )
              .join("")}
          </div>

          <div class="table-wrap">
            <table class="data-table">
              <thead>
                <tr>
                  <th>Channel</th>
                  <th class="num-col">Pipeline</th>
                  <th class="num-col">Closed-Won</th>
                  <th class="num-col">Credit %</th>
                </tr>
              </thead>
              <tbody>
                ${attrRows
                  .map(
                    (r, idx) => `
                  <tr>
                    <td style="font-weight:600;">
                      <span style="display:inline-block;width:9px;height:9px;border-radius:2px;background:${attrColors[idx % attrColors.length]};margin-right:6px;"></span>
                      ${r.channel}
                    </td>
                    <td class="num-col">${C.fmtCompactCurrency(r.pipeline)}</td>
                    <td class="num-col"><strong>${C.fmtCompactCurrency(r.closedWon)}</strong></td>
                    <td class="num-col"><span class="badge badge-blue">${r.share}%</span></td>
                  </tr>
                `
                  )
                  .join("")}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <div class="grid-main-aside">
        <div class="card">
          <div class="card-header">
            <div>
              <h3 class="card-title">Deal Health &amp; Stall Risk Monitor</h3>
              <p class="card-subtitle">Click any account row to inspect telemetry signals and recommended next step</p>
            </div>
            <div class="segmented" id="crm-risk-seg">
              ${["All", "High", "Medium", "Healthy"]
                .map((r) => `<button class="seg-btn ${ui.riskFilter === r ? "active" : ""}" data-risk="${r}">${r}</button>`)
                .join("")}
            </div>
          </div>
          <div class="table-wrap">
            <table class="data-table">
              <thead>
                <tr>
                  <th>Account</th>
                  <th>Stage</th>
                  <th class="num-col">ACV</th>
                  <th class="num-col">Days</th>
                  <th>Risk</th>
                </tr>
              </thead>
              <tbody>
                ${filteredDeals
                  .map(
                    (d) => `
                  <tr class="clickable-row ${selectedDeal.account === d.account ? "selected-row" : ""}" data-account="${d.account}">
                    <td>
                      <div style="font-weight:600;">${d.account}</div>
                      <div style="font-size:11.5px;color:var(--muted);">${d.tier} · Owner: ${d.owner}</div>
                    </td>
                    <td>${d.stage}</td>
                    <td class="num-col"><strong>${C.fmtCurrency(d.amount)}</strong></td>
                    <td class="num-col">${d.daysInStage}d</td>
                    <td>${riskBadge(d.risk)}</td>
                  </tr>
                `
                  )
                  .join("")}
              </tbody>
            </table>
          </div>
        </div>

        <div class="card">
          <div class="card-header">
            <div>
              <h3 class="card-title">Account Signal Inspector</h3>
              <p class="card-subtitle">Automated CRM activity &amp; buyer engagement summary</p>
            </div>
            ${riskBadge(selectedDeal.risk)}
          </div>
          <h4 style="margin:0 0 6px;font-size:16px;">${selectedDeal.account}</h4>
          <p style="margin:0 0 12px;color:var(--muted);font-size:12.5px;">
            ${selectedDeal.tier} · Stage: <strong>${selectedDeal.stage}</strong> · ${C.fmtCurrency(selectedDeal.amount)}
          </p>
          <div style="background:var(--surface-alt);border:1px solid var(--border);border-radius:10px;padding:12px;margin-bottom:12px;">
            <div class="context-label">Detected Telemetry Signal</div>
            <p style="margin:0;font-size:13px;">${selectedDeal.signal}</p>
          </div>
          <div style="background:var(--accent-soft);border-radius:10px;padding:12px;">
            <div class="context-label" style="color:var(--accent-ink);">Recommended Playbook</div>
            <p style="margin:0;font-size:13px;">
              ${
                selectedDeal.risk === "High"
                  ? "Trigger executive sponsor outreach within 24h and offer a fast-track MSA redline call."
                  : selectedDeal.risk === "Medium"
                  ? "Share customized ROI calculator & security whitepaper with technical evaluator."
                  : "Maintain closing cadence; prepare onboarding handoff ticket for Customer Success."
              }
            </p>
          </div>
        </div>
      </div>
    </div>`;

    C.renderPairedBarChart(
      container.querySelector("#crm-stage-chart"),
      D.CRM_STAGES.slice(0, 4).map((s) => ({
        label: s.stage,
        valA: s.benchmarkDays,
        valB: s.avgDays,
        colorB: s.avgDays > s.benchmarkDays ? "#dc2626" : "#059669"
      })),
      "SLA Target (Days)",
      "Actual Median (Days)",
      "d"
    );

    container.querySelectorAll("#crm-attr-seg .seg-btn").forEach((b) => {
      b.addEventListener("click", () => {
        ui.attributionModel = b.dataset.model;
        renderCrmReports(container, state);
      });
    });
    container.querySelectorAll("#crm-risk-seg .seg-btn").forEach((b) => {
      b.addEventListener("click", () => {
        ui.riskFilter = b.dataset.risk;
        renderCrmReports(container, state);
      });
    });
    container.querySelectorAll("tr[data-account]").forEach((row) => {
      row.addEventListener("click", () => {
        ui.selectedAccount = row.dataset.account;
        renderCrmReports(container, state);
      });
    });
    container.querySelector("#crm-export-csv").addEventListener("click", () => {
      C.exportCSV(
        "crm_pipeline_deals.csv",
        ["Account", "Tier", "Stage", "ACV_USD", "Days_In_Stage", "Owner", "Risk", "Signal"],
        filteredDeals.map((d) => [d.account, d.tier, d.stage, d.amount, d.daysInStage, d.owner, d.risk, d.signal])
      );
    });
  }

  // =========================================================================
  // 4. REPORT BUILDING AUTOMATIONS & GOOGLE SLIDES REPORT BUILDER
  // =========================================================================
  function openReportPreviewModal(record) {
    const D_REF = window.PORTFOLIO_DATA;
    const blueprint = D_REF.REPORT_BLUEPRINTS[record.typeId] || D_REF.REPORT_BLUEPRINTS.digital_ux;
    const modal = document.getElementById("report-preview-modal");
    const titleEl = document.getElementById("report-preview-title");
    const subEl = document.getElementById("report-preview-subtitle");
    const bodyEl = document.getElementById("report-preview-body");
    if (!modal || !bodyEl) return;

    titleEl.textContent = record.title || blueprint.title;
    subEl.textContent = `Google Slides Deck · ${blueprint.typeLabel} · Template: ${record.templateName} · Source: ${record.sourceName}`;

    const slides = [
      {
        shortTitle: "Executive Summary",
        notes: `Welcome stakeholders to the ${blueprint.typeLabel} deck compiled from ${record.sourceName}. Highlight the 4 headline KPIs and confirm ${record.qaStatus}.`,
        render: () => `
          <div class="slide-accent-bar"></div>
          <div>
            <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;margin-top:6px;">
              <span class="badge ${blueprint.badgeClass}">${blueprint.typeLabel}</span>
              <span class="badge badge-green">${record.qaStatus}</span>
            </div>
            <h3 style="margin:14px 0 6px;font-size:24px;line-height:1.2;color:#0f172a;">${blueprint.title}</h3>
            <p style="margin:0 0 10px;font-size:13.5px;color:#475569;max-width:62ch;">${blueprint.subtitle}</p>
            <div style="display:flex;gap:8px;flex-wrap:wrap;font-size:11.5px;color:#475569;">
              <span class="badge">Template: ${record.templateName}</span>
              <span class="badge">Source: ${record.sourceName}</span>
              ${record.customColumns ? `<span class="badge mono">${record.customColumns}</span>` : ""}
            </div>
          </div>
          <div class="slide-kpi-grid">
            ${blueprint.kpis
              .map(
                (k) => `
              <div class="slide-kpi-box">
                <div style="font-size:10.5px;font-weight:700;color:#64748b;text-transform:uppercase;">${k.label}</div>
                <div class="tnum" style="font-size:20px;font-weight:800;color:#0f172a;margin:4px 0;">${k.value}</div>
                <div style="font-size:11px;font-weight:700;color:#059669;">${k.delta}</div>
              </div>
            `
              )
              .join("")}
          </div>
          <div class="slide-footer-bar">
            <span>${record.author} · ${record.generatedAt}</span>
            <span>Slide 1 / 4</span>
          </div>
        `
      },
      {
        shortTitle: "Performance Chart",
        notes: `Walk through ${blueprint.chartTitle}. Point out the top-performing segment and where attention is needed next sprint.`,
        render: () => `
          <div class="slide-accent-bar"></div>
          <div>
            <div style="font-size:11px;font-weight:700;color:#1a73e8;text-transform:uppercase;letter-spacing:0.06em;">Visual Breakdown</div>
            <h3 style="margin:4px 0 14px;font-size:20px;color:#0f172a;">${blueprint.chartTitle}</h3>
            <div style="display:flex;flex-direction:column;gap:14px;">
              ${blueprint.bars
                .map(
                  (b) => `
                <div>
                  <div style="display:flex;justify-content:space-between;font-size:13px;margin-bottom:5px;">
                    <span style="font-weight:700;color:#1e293b;">${b.label}</span>
                    <span class="tnum" style="font-weight:600;color:#475569;">${b.display}</span>
                  </div>
                  <div style="height:14px;background:#e2e8f0;border-radius:999px;overflow:hidden;">
                    <div style="height:100%;width:${b.value}%;background:${b.color};border-radius:999px;"></div>
                  </div>
                </div>
              `
                )
                .join("")}
            </div>
          </div>
          <div class="slide-footer-bar">
            <span>${blueprint.title}</span>
            <span>Slide 2 / 4</span>
          </div>
        `
      },
      {
        shortTitle: "Data Matrix",
        notes: `Reference this structured table for exact metrics exported from ${record.sourceName}. Stakeholders can also download the underlying CSV directly from the toolbar.`,
        render: () => `
          <div class="slide-accent-bar"></div>
          <div>
            <div style="font-size:11px;font-weight:700;color:#1a73e8;text-transform:uppercase;letter-spacing:0.06em;">Detailed Metrics</div>
            <h3 style="margin:4px 0 12px;font-size:20px;color:#0f172a;">Structured Performance Breakdown</h3>
            <table style="width:100%;border-collapse:collapse;font-size:12.5px;">
              <thead>
                <tr style="background:#f1f5f9;">
                  ${blueprint.tableHeaders
                    .map(
                      (h) =>
                        `<th style="text-align:left;padding:9px 10px;border-bottom:2px solid #cbd5e1;font-size:11px;text-transform:uppercase;color:#475569;">${h}</th>`
                    )
                    .join("")}
                </tr>
              </thead>
              <tbody>
                ${blueprint.tableRows
                  .map(
                    (row) => `
                  <tr>
                    ${row
                      .map(
                        (cell, idx) =>
                          `<td style="padding:10px;border-bottom:1px solid #e2e8f0;color:#0f172a;${idx === 0 ? "font-weight:700;" : ""}">${cell}</td>`
                      )
                      .join("")}
                  </tr>
                `
                  )
                  .join("")}
              </tbody>
            </table>
          </div>
          <div class="slide-footer-bar">
            <span>Source: ${record.sourceName}</span>
            <span>Slide 3 / 4</span>
          </div>
        `
      },
      {
        shortTitle: "Key Takeaways",
        notes: `Close with concrete stakeholder decisions and ownership. Copy these speaker notes to share directly in your post-meeting recap.`,
        render: () => `
          <div class="slide-accent-bar"></div>
          <div>
            <div style="font-size:11px;font-weight:700;color:#0d9488;text-transform:uppercase;letter-spacing:0.06em;">Recommendations &amp; Next Steps</div>
            <h3 style="margin:4px 0 14px;font-size:20px;color:#0f172a;">Executive Takeaways &amp; Action Plan</h3>
            <div style="display:flex;flex-direction:column;gap:11px;">
              ${blueprint.takeaways
                .map(
                  (t, i) => `
                <div style="display:flex;gap:12px;align-items:flex-start;background:#f8fafc;border:1px solid #e2e8f0;border-left:4px solid #1a73e8;border-radius:8px;padding:12px 14px;">
                  <span style="width:24px;height:24px;border-radius:999px;background:#1a73e8;color:#fff;font-size:12px;font-weight:800;display:grid;place-items:center;flex-shrink:0;">${i + 1}</span>
                  <div style="font-size:13.5px;color:#1e293b;line-height:1.45;">${t}</div>
                </div>
              `
                )
                .join("")}
            </div>
          </div>
          <div class="slide-footer-bar">
            <span>${record.id} · Automated Presentation Deck</span>
            <span>Slide 4 / 4</span>
          </div>
        `
      }
    ];

    let activeSlideIdx = 0;

    function renderSlideModalBody() {
      const current = slides[activeSlideIdx];
      bodyEl.innerHTML = `
        <div class="gslides-toolbar">
          <div style="display:flex;align-items:center;gap:8px;">
            <button type="button" id="gslides-prev" class="btn btn-secondary btn-sm" ${activeSlideIdx === 0 ? "disabled" : ""}>← Prev Slide</button>
            <span class="tnum" style="font-size:12.5px;font-weight:700;padding:0 6px;">Slide ${activeSlideIdx + 1} of ${slides.length}</span>
            <button type="button" id="gslides-next" class="btn btn-secondary btn-sm" ${activeSlideIdx === slides.length - 1 ? "disabled" : ""}>Next Slide →</button>
          </div>
          <div style="display:flex;align-items:center;gap:8px;">
            <span class="badge badge-amber">16:9 Widescreen</span>
            <span class="badge badge-green">${record.qaStatus}</span>
          </div>
        </div>

        <div class="gslides-workspace">
          <aside class="gslides-filmstrip" aria-label="Slide thumbnails">
            ${slides
              .map(
                (sl, idx) => `
              <button type="button" class="slide-thumb-btn ${idx === activeSlideIdx ? "active" : ""}" data-slide-idx="${idx}">
                <span class="slide-thumb-num">${idx + 1}</span>
                <div class="slide-thumb-card">
                  <div style="height:3px;background:${idx === 3 ? "#0d9488" : "#1a73e8"};border-radius:2px;"></div>
                  <div style="font-size:10px;font-weight:800;line-height:1.25;">${sl.shortTitle}</div>
                  <div style="font-size:9px;color:#64748b;">${blueprint.typeLabel.split(" ")[0]}</div>
                </div>
              </button>
            `
              )
              .join("")}
          </aside>

          <div class="gslides-stage-wrap">
            <div class="slide-canvas">
              ${current.render()}
            </div>
            <div class="slide-notes-bar">
              <strong style="color:var(--ink);">Speaker Notes:</strong> ${current.notes}
            </div>
          </div>
        </div>
      `;

      bodyEl.querySelector("#gslides-prev").onclick = () => {
        if (activeSlideIdx > 0) {
          activeSlideIdx -= 1;
          renderSlideModalBody();
        }
      };
      bodyEl.querySelector("#gslides-next").onclick = () => {
        if (activeSlideIdx < slides.length - 1) {
          activeSlideIdx += 1;
          renderSlideModalBody();
        }
      };
      bodyEl.querySelectorAll(".slide-thumb-btn").forEach((b) => {
        b.onclick = () => {
          activeSlideIdx = Number(b.dataset.slideIdx);
          renderSlideModalBody();
        };
      });
    }

    renderSlideModalBody();
    modal.hidden = false;

    document.getElementById("close-report-preview-modal").onclick = () => {
      modal.hidden = true;
    };
    document.getElementById("report-preview-print").onclick = () => window.print();
    document.getElementById("report-preview-csv").onclick = () => {
      C.exportCSV(`${blueprint.typeId}_report_${record.id}.csv`, blueprint.tableHeaders, blueprint.tableRows);
    };
    document.getElementById("report-preview-copy").onclick = () => {
      const notesAll = slides.map((s, i) => `Slide ${i + 1} (${s.shortTitle}): ${s.notes}`).join("\n");
      if (navigator.clipboard) navigator.clipboard.writeText(notesAll);
      const btn = document.getElementById("report-preview-copy");
      btn.textContent = "Copied!";
      setTimeout(() => (btn.textContent = "Copy Speaker Notes"), 1400);
    };
  }

  function renderReportAutomation(container, state) {
    const product = D.PRODUCTS.find((p) => p.id === "report-automation");
    const ui = state.automation;

    const weeklyHoursSaved = ui.reportsPerWeek * ui.hoursPerReport * 0.88;
    const annualHoursSaved = Math.round(weeklyHoursSaved * 50);
    const annualDollarSaved = Math.round(annualHoursSaved * ui.hourlyRate);

    const activeBlueprint = D.REPORT_BLUEPRINTS[ui.reportType] || D.REPORT_BLUEPRINTS.digital_ux;
    const activeTpl =
      ui.customTemplate ||
      D.REPORT_TEMPLATES.find((t) => t.id === ui.selectedTemplateId) ||
      D.REPORT_TEMPLATES[0];
    const activeSrc =
      ui.customSource ||
      D.REPORT_DATA_SOURCES.find((s) => s.id === ui.selectedSourceId) ||
      D.REPORT_DATA_SOURCES[0];

    const filteredPastReports =
      ui.pastFilter === "All"
        ? ui.pastReports
        : ui.pastReports.filter((r) => r.typeId === ui.pastFilter);

    container.innerHTML = `<div class="product-theme-auto">
      ${renderProductHeader(
        product,
        `<button id="builder-quick-preview" class="btn btn-primary btn-sm">❐ Preview Active Deck</button>`
      )}

      <!-- INTERACTIVE REPORT BUILDER -->
      <div class="card" style="margin-bottom:18px;">
        <div class="card-header">
          <div>
            <h3 class="card-title">Automated Report Builder</h3>
            <p class="card-subtitle">Upload a template &amp; data source (or choose mock presets) to generate a 4-slide Google Slides presentation</p>
          </div>
          <div class="segmented" id="builder-type-seg">
            ${[
              { id: "digital_ux", label: "Digital UX Resources Usage" },
              { id: "web_traffic", label: "Web Traffic Performance" },
              { id: "crm_performance", label: "CRM Performance" }
            ]
              .map((t) => `<button class="seg-btn ${ui.reportType === t.id ? "active" : ""}" data-rtype="${t.id}">${t.label}</button>`)
              .join("")}
          </div>
        </div>

        <div class="builder-grid">
          <!-- 1. Template Upload Section -->
          <div class="upload-dropzone" id="tpl-dropzone">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
              <div>
                <div class="context-label">1. Template Upload Section</div>
                <strong style="font-size:14px;">Select or Upload Slide Template</strong>
              </div>
              <label class="btn btn-secondary btn-sm" style="cursor:pointer;">
                Upload Template
                <input id="tpl-file-input" type="file" accept=".pptx,.docx,.pdf,.html,.json" hidden />
              </label>
            </div>
            <p style="margin:6px 0 8px;font-size:12px;color:var(--muted);">
              Active Template: <strong style="color:var(--ink);">${activeTpl.name}</strong> (${activeTpl.format} · ${activeTpl.size})
            </p>
            <div class="preset-list">
              ${D.REPORT_TEMPLATES.map(
                (t) => `
                <button type="button" class="preset-option ${!ui.customTemplate && ui.selectedTemplateId === t.id ? "active" : ""}" data-tpl="${t.id}">
                  <div>
                    <div style="font-weight:600;font-size:12.5px;">${t.name}</div>
                    <div style="font-size:11px;color:var(--muted);">${t.blocks.join(" · ")}</div>
                  </div>
                  <span class="badge">${t.format}</span>
                </button>
              `
              ).join("")}
            </div>
          </div>

          <!-- 2. Data Source Upload Section -->
          <div class="upload-dropzone" id="src-dropzone">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
              <div>
                <div class="context-label">2. Data Source Upload Section</div>
                <strong style="font-size:14px;">Connect or Upload Data Extract (CSV / JSON)</strong>
              </div>
              <label class="btn btn-secondary btn-sm" style="cursor:pointer;">
                Upload CSV / JSON
                <input id="src-file-input" type="file" accept=".csv,.json,.xlsx" hidden />
              </label>
            </div>
            <p style="margin:6px 0 8px;font-size:12px;color:var(--muted);">
              Active Source: <strong style="color:var(--ink);">${activeSrc.name}</strong> (${C.fmtNumber(activeSrc.rows)} rows · ${activeSrc.freshness})
            </p>
            <div class="preset-list">
              ${D.REPORT_DATA_SOURCES.map(
                (s) => `
                <button type="button" class="preset-option ${!ui.customSource && ui.selectedSourceId === s.id ? "active" : ""}" data-src="${s.id}">
                  <div>
                    <div style="font-weight:600;font-size:12.5px;">${s.name}</div>
                    <div style="font-size:11px;color:var(--muted);" class="mono">${s.columns.slice(0, 3).join(", ")}...</div>
                  </div>
                  <span class="badge badge-green">${C.fmtNumber(s.rows)} rows</span>
                </button>
              `
              ).join("")}
            </div>
          </div>
        </div>

        <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;padding-top:12px;border-top:1px solid var(--border);">
          <div style="font-size:12.5px;color:var(--muted);">
            Target Deck: <strong style="color:var(--ink);">${activeBlueprint.title}</strong> · 4 Slides (16:9) · <span class="badge badge-green">Ready to Compile</span>
          </div>
          <button id="builder-generate-btn" class="btn btn-primary">
            Generate &amp; Preview Slide Deck →
          </button>
        </div>
      </div>

      <!-- PAST PERFORMANCE REPORTS SECTION -->
      <div class="card" style="margin-bottom:18px;">
        <div class="card-header">
          <div>
            <h3 class="card-title">Past Performance Reports Archive</h3>
            <p class="card-subtitle">Previously compiled Google Slides decks across Digital UX Resources, Web Traffic, and CRM Performance</p>
          </div>
          <div class="segmented" id="past-filter-seg">
            ${[
              { id: "All", label: "All Types" },
              { id: "digital_ux", label: "Digital UX" },
              { id: "web_traffic", label: "Web Traffic" },
              { id: "crm_performance", label: "CRM" }
            ]
              .map((f) => `<button class="seg-btn ${ui.pastFilter === f.id ? "active" : ""}" data-pfilter="${f.id}">${f.label}</button>`)
              .join("")}
          </div>
        </div>
        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr>
                <th>Report Deck</th>
                <th>Type</th>
                <th>Template &amp; Source</th>
                <th>Generated</th>
                <th>QA Gate</th>
                <th class="num-col">Actions</th>
              </tr>
            </thead>
            <tbody>
              ${filteredPastReports
                .map((r) => {
                  const bp = D.REPORT_BLUEPRINTS[r.typeId] || D.REPORT_BLUEPRINTS.digital_ux;
                  return `
                    <tr>
                      <td>
                        <div style="font-weight:600;">${r.title}</div>
                        <div style="font-size:11.5px;color:var(--muted);">${r.id} · ${r.author}</div>
                      </td>
                      <td><span class="badge ${bp.badgeClass}">${bp.typeLabel}</span></td>
                      <td>
                        <div style="font-size:12px;font-weight:600;">${r.templateName}</div>
                        <div style="font-size:11.5px;color:var(--muted);">${r.sourceName}</div>
                      </td>
                      <td style="font-size:12px;color:var(--muted);">${r.generatedAt}</td>
                      <td><span class="badge badge-green">${r.qaStatus}</span></td>
                      <td class="num-col">
                        <div style="display:inline-flex;gap:6px;">
                          <button class="btn btn-primary btn-sm preview-past-btn" data-rid="${r.id}">Preview Slides</button>
                          <button class="btn btn-secondary btn-sm csv-past-btn" data-rid="${r.id}">CSV</button>
                        </div>
                      </td>
                    </tr>
                  `;
                })
                .join("")}
            </tbody>
          </table>
        </div>
      </div>

      <div class="grid-2">
        <div class="card">
          <div class="card-header">
            <div>
              <h3 class="card-title">Team Time-Savings &amp; Tool ROI</h3>
              <p class="card-subtitle">Model annual hours reclaimed across stakeholder teams by automating recurring decks</p>
            </div>
          </div>

          <div class="slider-row">
            <div class="slider-header"><span>Recurring Stakeholder Decks / Week</span><strong class="tnum">${ui.reportsPerWeek}</strong></div>
            <input id="auto-rep-slider" type="range" min="2" max="25" value="${ui.reportsPerWeek}" />
          </div>
          <div class="slider-row">
            <div class="slider-header"><span>Avg Manual Prep Hours / Deck</span><strong class="tnum">${ui.hoursPerReport} hrs</strong></div>
            <input id="auto-hrs-slider" type="range" min="1" max="8" step="0.5" value="${ui.hoursPerReport}" />
          </div>
          <div class="slider-row">
            <div class="slider-header"><span>Blended Loaded Hourly Rate</span><strong class="tnum">$${ui.hourlyRate}/hr</strong></div>
            <input id="auto-rate-slider" type="range" min="45" max="150" step="5" value="${ui.hourlyRate}" />
          </div>

          <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:14px;">
            <div style="background:var(--emerald-soft);padding:14px;border-radius:10px;">
              <div style="font-size:11.5px;font-weight:700;color:var(--emerald);">ANNUAL HOURS RECLAIMED</div>
              <div class="tnum" style="font-size:24px;font-weight:800;color:var(--emerald);">${C.fmtNumber(annualHoursSaved)} hrs</div>
            </div>
            <div style="background:var(--accent-soft);padding:14px;border-radius:10px;">
              <div style="font-size:11.5px;font-weight:700;color:var(--accent-ink);">LABOR VALUE SAVED / YR</div>
              <div class="tnum" style="font-size:24px;font-weight:800;color:var(--accent-ink);">${C.fmtCurrency(annualDollarSaved)}</div>
            </div>
          </div>
        </div>

        <div class="card">
          <div class="card-header">
            <div>
              <h3 class="card-title">How the Slide Automation Works</h3>
              <p class="card-subtitle">Standardized workflow turning raw exports into client-facing presentations</p>
            </div>
            <span class="badge badge-amber">16:9 Google Slides</span>
          </div>
          <div style="display:flex;flex-direction:column;gap:10px;">
            <div style="background:var(--surface-alt);border:1px solid var(--border);border-radius:8px;padding:12px;">
              <strong>1. Bind Layout Template</strong>
              <p style="margin:3px 0 0;font-size:12.5px;color:var(--muted);">Maps KPI cards, chart placeholders, and table schemas into your branded PPTX/Slides master layout.</p>
            </div>
            <div style="background:var(--surface-alt);border:1px solid var(--border);border-radius:8px;padding:12px;">
              <strong>2. Validate Data &amp; Privacy</strong>
              <p style="margin:3px 0 0;font-size:12.5px;color:var(--muted);">Runs schema checks and OneTrust consent/PII validation on uploaded CSVs before populating slides.</p>
            </div>
            <div style="background:var(--surface-alt);border:1px solid var(--border);border-radius:8px;padding:12px;">
              <strong>3. Compile Slides + Speaker Notes</strong>
              <p style="margin:3px 0 0;font-size:12.5px;color:var(--muted);">Generates a 4-slide stakeholder deck with automated executive takeaways and presenter notes.</p>
            </div>
          </div>
        </div>
      </div>
    </div>`;

    // Report Type switcher
    container.querySelectorAll("#builder-type-seg .seg-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const rtype = btn.dataset.rtype;
        ui.reportType = rtype;
        const mapTpl = { digital_ux: "tpl_ux", web_traffic: "tpl_web", crm_performance: "tpl_crm" };
        const mapSrc = { digital_ux: "src_ux", web_traffic: "src_web", crm_performance: "src_crm" };
        if (!ui.customTemplate) ui.selectedTemplateId = mapTpl[rtype];
        if (!ui.customSource) ui.selectedSourceId = mapSrc[rtype];
        renderReportAutomation(container, state);
      });
    });

    // Template presets & upload
    container.querySelectorAll("[data-tpl]").forEach((btn) => {
      btn.addEventListener("click", () => {
        ui.customTemplate = null;
        ui.selectedTemplateId = btn.dataset.tpl;
        renderReportAutomation(container, state);
      });
    });
    container.querySelector("#tpl-file-input").addEventListener("change", (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      ui.customTemplate = {
        id: "custom_tpl",
        name: file.name,
        format: "Uploaded Template",
        size: `${Math.max(1, Math.round(file.size / 1024))} KB`
      };
      renderReportAutomation(container, state);
    });

    // Source presets & upload
    container.querySelectorAll("[data-src]").forEach((btn) => {
      btn.addEventListener("click", () => {
        ui.customSource = null;
        ui.selectedSourceId = btn.dataset.src;
        renderReportAutomation(container, state);
      });
    });
    container.querySelector("#src-file-input").addEventListener("change", (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        const text = String(reader.result || "");
        const lines = text.split(/\r?\n/).filter(Boolean);
        const headerCols = lines[0] ? lines[0].split(",").slice(0, 4).join(", ") : "custom_schema";
        ui.customSource = {
          id: "custom_src",
          name: file.name,
          rows: Math.max(1, lines.length - 1),
          freshness: "Uploaded just now",
          columnsSummary: headerCols
        };
        renderReportAutomation(container, state);
      };
      reader.readAsText(file.slice(0, 32768));
    });

    function buildAndPreview() {
      const bp = D.REPORT_BLUEPRINTS[ui.reportType] || D.REPORT_BLUEPRINTS.digital_ux;
      const ts = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
      const newRec = {
        id: `RPT-2026-${1130 + ui.pastReports.length}`,
        typeId: ui.reportType,
        title: `${bp.typeLabel} · Automated Slide Deck`,
        templateName: activeTpl.name,
        sourceName: activeSrc.name,
        customColumns: activeSrc.columnsSummary || "",
        generatedAt: `Today · ${ts}`,
        author: state.profile.name,
        qaStatus: "100% QA Passed"
      };
      ui.pastReports.unshift(newRec);
      renderReportAutomation(container, state);
      openReportPreviewModal(newRec);
    }

    // Generate & Preview Final Report
    container.querySelector("#builder-generate-btn").addEventListener("click", buildAndPreview);
    container.querySelector("#builder-quick-preview").addEventListener("click", () => {
      const match = ui.pastReports.find((r) => r.typeId === ui.reportType) || ui.pastReports[0];
      if (match) openReportPreviewModal(match);
    });

    // Past reports filters & actions
    container.querySelectorAll("#past-filter-seg .seg-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        ui.pastFilter = btn.dataset.pfilter;
        renderReportAutomation(container, state);
      });
    });
    container.querySelectorAll(".preview-past-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const rec = ui.pastReports.find((r) => r.id === btn.dataset.rid);
        if (rec) openReportPreviewModal(rec);
      });
    });
    container.querySelectorAll(".csv-past-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const rec = ui.pastReports.find((r) => r.id === btn.dataset.rid);
        if (!rec) return;
        const bp = D.REPORT_BLUEPRINTS[rec.typeId] || D.REPORT_BLUEPRINTS.digital_ux;
        C.exportCSV(`${bp.typeId}_${rec.id}.csv`, bp.tableHeaders, bp.tableRows);
      });
    });

    container.querySelector("#auto-rep-slider").addEventListener("input", (e) => {
      ui.reportsPerWeek = Number(e.target.value);
      renderReportAutomation(container, state);
    });
    container.querySelector("#auto-hrs-slider").addEventListener("input", (e) => {
      ui.hoursPerReport = Number(e.target.value);
      renderReportAutomation(container, state);
    });
    container.querySelector("#auto-rate-slider").addEventListener("input", (e) => {
      ui.hourlyRate = Number(e.target.value);
      renderReportAutomation(container, state);
    });
  }

  // =========================================================================
  // 5. PAID MEDIA & ROAS INCREMENTALITY
  // =========================================================================
  function renderPaidMedia(container, state) {
    const product = D.PRODUCTS.find((p) => p.id === "paid-media");
    const ui = state.paidMedia;

    const channels = D.PAID_CHANNELS.map((ch) => {
      const newSpend = ui.budgets[ch.id] ?? ch.spend;
      const ratio = newSpend / ch.spend;
      // Diminishing returns curve: revenue scales by ratio^alpha
      const projectedPlatformRev = ch.revenuePlatform * Math.pow(ratio, ch.saturationAlpha);
      const projectedIncRev = projectedPlatformRev * ch.incrementalFactor;
      const projectedConv = Math.round(ch.conversions * Math.pow(ratio, ch.saturationAlpha));
      const platRoas = projectedPlatformRev / newSpend;
      const incRoas = projectedIncRev / newSpend;
      const cpa = newSpend / Math.max(1, projectedConv);
      return {
        ...ch,
        newSpend,
        projectedPlatformRev,
        projectedIncRev,
        projectedConv,
        platRoas,
        incRoas,
        cpa
      };
    });

    const totalSpend = channels.reduce((s, c) => s + c.newSpend, 0);
    const totalPlatRev = channels.reduce((s, c) => s + c.projectedPlatformRev, 0);
    const totalIncRev = channels.reduce((s, c) => s + c.projectedIncRev, 0);
    const totalConv = channels.reduce((s, c) => s + c.projectedConv, 0);

    const baselineIncRev = D.PAID_CHANNELS.reduce((s, c) => s + c.revenuePlatform * c.incrementalFactor, 0);
    const baselineSpend = D.PAID_CHANNELS.reduce((s, c) => s + c.spend, 0);
    const incLiftDollars = totalIncRev - baselineIncRev;

    container.innerHTML = `<div class="product-theme-media">
      ${renderProductHeader(
        product,
        `<button id="paid-reset-budget" class="btn btn-secondary btn-sm">Reset Budgets</button>
         <button id="paid-apply-rec" class="btn btn-primary btn-sm">Apply Analyst Recommendation</button>
         <button id="paid-export-csv" class="btn btn-secondary btn-sm">Export Channel CSV</button>`
      )}

      <div style="display:flex;gap:10px;flex-wrap:wrap;margin-bottom:16px;">
        <span class="badge badge-violet">Total Spend: ${C.fmtCurrency(totalSpend)} (${totalSpend === baselineSpend ? "Baseline" : "Simulated"})</span>
        <span class="badge">Platform ROAS: ${(totalPlatRev / totalSpend).toFixed(2)}x</span>
        <span class="badge badge-green">True Incremental ROAS: ${(totalIncRev / totalSpend).toFixed(2)}x (${incLiftDollars >= 0 ? "+" : ""}${C.fmtCurrency(incLiftDollars)})</span>
        <span class="badge badge-blue">Blended CPA: ${C.fmtCurrency(totalSpend / Math.max(1, totalConv))} (${C.fmtNumber(totalConv)} Conv)</span>
      </div>

      <div class="grid-2">
        <div class="card">
          <div class="card-header">
            <div>
              <h3 class="card-title">Spend vs. Incremental ROAS Efficiency Map</h3>
              <p class="card-subtitle">Bubble size = conversions · Hover any channel to inspect saturation efficiency</p>
            </div>
          </div>
          <div id="paid-bubble-chart"></div>
        </div>

        <div class="card">
          <div class="card-header">
            <div>
              <h3 class="card-title">Platform ROAS vs. True Incremental ROAS</h3>
              <p class="card-subtitle">Contrasts ad-manager claims against geo-lift incrementality</p>
            </div>
          </div>
          <div id="paid-roas-chart"></div>
        </div>
      </div>

      <div class="card" style="margin-bottom:18px;">
        <div class="card-header">
          <div>
            <h3 class="card-title">Interactive Channel Budget Allocation Cockpit</h3>
            <p class="card-subtitle">Adjust monthly budgets per channel to model diminishing returns in real time</p>
          </div>
        </div>
        <div class="media-channel-grid">
          ${channels
            .map(
              (ch) => `
            <div class="media-dial-card">
              <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;margin-bottom:8px;">
                <strong style="font-size:13px;line-height:1.3;">${ch.name}</strong>
                <span class="badge ${ch.fatigueRisk === "High" ? "badge-rose" : ch.fatigueRisk === "Medium" ? "badge-amber" : "badge-green"}">${ch.fatigueRisk} fatigue</span>
              </div>
              <div style="display:flex;justify-content:space-between;font-size:12.5px;margin-bottom:6px;" class="tnum">
                <span>Spend: <strong>${C.fmtCurrency(ch.newSpend)}</strong></span>
                <span style="color:var(--accent-ink);">Inc ROAS: <strong>${ch.incRoas.toFixed(2)}x</strong></span>
              </div>
              <input class="paid-budget-slider" data-ch="${ch.id}" type="range" min="10000" max="120000" step="2000" value="${ch.newSpend}" style="width:100%;" />
              <div style="display:flex;justify-content:space-between;font-size:11px;color:var(--muted);margin-top:4px;" class="tnum">
                <span>${C.fmtNumber(ch.projectedConv)} conv</span>
                <span>CPA: ${C.fmtCurrency(ch.cpa)}</span>
                <span>Freq: ${ch.frequency.toFixed(1)}</span>
              </div>
            </div>
          `
            )
            .join("")}
        </div>
      </div>

      <div class="card">
        <div class="card-header">
          <div>
            <h3 class="card-title">Channel Performance &amp; Creative Fatigue Matrix</h3>
            <p class="card-subtitle">Full comparison across all 6 paid &amp; owned media levers</p>
          </div>
        </div>
        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr>
                <th>Channel</th>
                <th class="num-col">Spend</th>
                <th class="num-col">Conv.</th>
                <th class="num-col">CPA</th>
                <th class="num-col">Platform ROAS</th>
                <th class="num-col">Incremental ROAS</th>
                <th class="num-col">Freq.</th>
                <th>Fatigue Risk</th>
              </tr>
            </thead>
            <tbody>
              ${channels
                .map((ch) => {
                  const fatBadge =
                    ch.fatigueRisk === "High"
                      ? "badge-rose"
                      : ch.fatigueRisk === "Medium"
                      ? "badge-amber"
                      : "badge-green";
                  return `
                    <tr>
                      <td style="font-weight:600;">${ch.name}</td>
                      <td class="num-col">${C.fmtCurrency(ch.newSpend)}</td>
                      <td class="num-col">${C.fmtNumber(ch.projectedConv)}</td>
                      <td class="num-col">${C.fmtCurrency(ch.cpa)}</td>
                      <td class="num-col">${ch.platRoas.toFixed(2)}x</td>
                      <td class="num-col"><strong style="color:var(--accent-ink);">${ch.incRoas.toFixed(2)}x</strong></td>
                      <td class="num-col">${ch.frequency.toFixed(1)}</td>
                      <td><span class="badge ${fatBadge}">${ch.fatigueRisk}</span></td>
                    </tr>
                  `;
                })
                .join("")}
            </tbody>
          </table>
        </div>
      </div>
    </div>`;

    C.renderScatterBubbleChart(container.querySelector("#paid-bubble-chart"), channels);
    C.renderPairedBarChart(
      container.querySelector("#paid-roas-chart"),
      channels.map((ch) => ({
        label: ch.name.split(" (")[0],
        valA: ch.platRoas,
        valB: ch.incRoas,
        colorB: ch.incRoas >= ch.platRoas ? "#059669" : "#7c3aed"
      })),
      "Platform ROAS",
      "Incremental ROAS",
      "x"
    );

    container.querySelectorAll(".paid-budget-slider").forEach((sl) => {
      sl.addEventListener("input", (e) => {
        ui.budgets[sl.dataset.ch] = Number(e.target.value);
        renderPaidMedia(container, state);
      });
    });

    container.querySelector("#paid-reset-budget").addEventListener("click", () => {
      ui.budgets = {};
      renderPaidMedia(container, state);
    });

    container.querySelector("#paid-apply-rec").addEventListener("click", () => {
      // Shift $27K from over-attributed SEM & fatigued Affiliate into TV/Programmatic, TikTok & Newsletters
      ui.budgets = {
        tv_prog: 102000,
        sem: 60000,
        meta: 68000,
        tiktok: 46000,
        newsletters: 31000,
        affiliate: 18000
      };
      renderPaidMedia(container, state);
    });

    container.querySelector("#paid-export-csv").addEventListener("click", () => {
      C.exportCSV(
        "paid_media_incrementality.csv",
        ["Channel", "Spend", "Conversions", "CPA", "Platform_ROAS", "Incremental_ROAS", "Fatigue_Risk"],
        channels.map((c) => [c.name, c.newSpend, c.projectedConv, c.cpa.toFixed(2), c.platRoas.toFixed(2), c.incRoas.toFixed(2), c.fatigueRisk])
      );
    });
  }

  // =========================================================================
  // 6. GROWTH MARKETING STRATEGY & EXPERIMENTATION LAB
  // =========================================================================
  function renderGrowthStrategy(container, state) {
    const product = D.PRODUCTS.find((p) => p.id === "growth-strategy");
    const ui = state.growth;

    const exps = D.EXPERIMENTS.filter((e) => {
      const matchLever = ui.leverFilter === "All" || e.lever === ui.leverFilter;
      const matchStatus = ui.statusFilter === "All" || e.status === ui.statusFilter;
      return matchLever && matchStatus;
    });

    const selectedExp = D.EXPERIMENTS.find((e) => e.id === ui.selectedExpId) || exps[0] || D.EXPERIMENTS[0];
    const relLift = (((selectedExp.variantConv - selectedExp.controlConv) / selectedExp.controlConv) * 100).toFixed(1);

    const roadmap = [...state.growthRoadmap].sort((a, b) => {
      const scoreA = a.impact * a.confidence * a.ease;
      const scoreB = b.impact * b.confidence * b.ease;
      return scoreB - scoreA;
    });

    const statusBadge = (st) => {
      if (st.startsWith("Winner")) return `<span class="badge badge-green">${st}</span>`;
      if (st === "Running") return `<span class="badge badge-blue">${st}</span>`;
      if (st === "Inconclusive") return `<span class="badge badge-amber">${st}</span>`;
      return `<span class="badge badge-rose">${st}</span>`;
    };

    container.innerHTML = `<div class="product-theme-growth">
      ${renderProductHeader(
        product,
        `<button id="growth-export-csv" class="btn btn-secondary btn-sm">Export Experiments CSV</button>`
      )}

      <div class="grid-2">
        <div class="card">
          <div class="card-header">
            <div>
              <h3 class="card-title">ICE Strategy Quadrant (Ease vs. Impact)</h3>
              <p class="card-subtitle">Bubble size = Confidence · Hover any node (G-01..G-05) to inspect score</p>
            </div>
          </div>
          <div id="growth-ice-quadrant"></div>
        </div>

        <div class="card">
          <div class="card-header">
            <div>
              <h3 class="card-title">12-Month Cumulative CAC Payback Curves</h3>
              <p class="card-subtitle">Net cumulative gross profit per acquired customer from Month 0 (-CAC) to Month 12</p>
            </div>
          </div>
          <div id="growth-payback-chart"></div>
        </div>
      </div>

      <div class="grid-main-aside">
        <div class="card">
          <div class="card-header">
            <div>
              <h3 class="card-title">A/B Experimentation Registry</h3>
              <p class="card-subtitle">Click any experiment to inspect statistical power, 95% CI, and decision memo</p>
            </div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              <select id="growth-lever-filter" class="select-input">
                <option value="All" ${ui.leverFilter === "All" ? "selected" : ""}>All Levers</option>
                <option value="Acquisition" ${ui.leverFilter === "Acquisition" ? "selected" : ""}>Acquisition</option>
                <option value="Activation" ${ui.leverFilter === "Activation" ? "selected" : ""}>Activation</option>
                <option value="Retention" ${ui.leverFilter === "Retention" ? "selected" : ""}>Retention</option>
                <option value="Monetization" ${ui.leverFilter === "Monetization" ? "selected" : ""}>Monetization</option>
              </select>
              <select id="growth-status-filter" class="select-input">
                <option value="All" ${ui.statusFilter === "All" ? "selected" : ""}>All Statuses</option>
                <option value="Winner - Shipped" ${ui.statusFilter === "Winner - Shipped" ? "selected" : ""}>Winner - Shipped</option>
                <option value="Running" ${ui.statusFilter === "Running" ? "selected" : ""}>Running</option>
                <option value="Inconclusive" ${ui.statusFilter === "Inconclusive" ? "selected" : ""}>Inconclusive</option>
                <option value="Loss - Reverted" ${ui.statusFilter === "Loss - Reverted" ? "selected" : ""}>Loss - Reverted</option>
              </select>
            </div>
          </div>

          <div class="table-wrap">
            <table class="data-table">
              <thead>
                <tr>
                  <th>Experiment</th>
                  <th>Lever</th>
                  <th class="num-col">Control → Variant</th>
                  <th>Status</th>
                  <th>Impact</th>
                </tr>
              </thead>
              <tbody>
                ${exps
                  .map(
                    (e) => `
                  <tr class="clickable-row ${selectedExp.id === e.id ? "selected-row" : ""}" data-exp="${e.id}">
                    <td>
                      <div style="font-weight:600;">${e.name}</div>
                      <div style="font-size:11.5px;color:var(--muted);">${e.id} · n=${C.fmtNumber(e.sampleSize)}</div>
                    </td>
                    <td><span class="badge">${e.lever}</span></td>
                    <td class="num-col">${e.controlConv}% → <strong>${e.variantConv}%</strong></td>
                    <td>${statusBadge(e.status)}</td>
                    <td style="font-weight:600;">${e.estAnnualImpact}</td>
                  </tr>
                `
                  )
                  .join("")}
              </tbody>
            </table>
          </div>
        </div>

        <div class="card">
          <div class="card-header">
            <div>
              <h3 class="card-title">Statistical Readout · ${selectedExp.id}</h3>
              <p class="card-subtitle">${selectedExp.name}</p>
            </div>
            ${statusBadge(selectedExp.status)}
          </div>

          <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:14px;">
            <div style="background:var(--surface-alt);padding:10px 12px;border-radius:8px;border:1px solid var(--border);">
              <div style="font-size:11px;color:var(--muted);font-weight:700;">RELATIVE LIFT</div>
              <div class="tnum" style="font-size:20px;font-weight:800;color:${Number(relLift) >= 0 ? "var(--emerald)" : "var(--rose)"};">
                ${Number(relLift) >= 0 ? "+" : ""}${relLift}%
              </div>
            </div>
            <div style="background:var(--surface-alt);padding:10px 12px;border-radius:8px;border:1px solid var(--border);">
              <div style="font-size:11px;color:var(--muted);font-weight:700;">P-VALUE (TWO-TAILED)</div>
              <div class="tnum" style="font-size:20px;font-weight:800;">${selectedExp.pValue}</div>
            </div>
          </div>

          <div style="margin-bottom:14px;">
            <div style="display:flex;justify-content:space-between;font-size:12px;margin-bottom:5px;">
              <span>95% Confidence Interval</span>
              <strong class="tnum">[${selectedExp.ciLow}%, ${selectedExp.ciHigh}%]</strong>
            </div>
            <div style="position:relative;height:14px;background:var(--surface-hover);border-radius:999px;overflow:hidden;">
              ${(() => {
                const minScale = -50;
                const maxScale = 60;
                const span = maxScale - minScale;
                const leftPct = Math.max(0, ((selectedExp.ciLow - minScale) / span) * 100);
                const rightPct = Math.min(100, ((selectedExp.ciHigh - minScale) / span) * 100);
                const zeroPct = ((0 - minScale) / span) * 100;
                const color = selectedExp.ciLow > 0 ? "var(--emerald)" : selectedExp.ciHigh < 0 ? "var(--rose)" : "var(--amber)";
                return `
                  <div style="position:absolute;left:${zeroPct}%;top:0;bottom:0;width:2px;background:var(--ink-secondary);z-index:2;"></div>
                  <div style="position:absolute;left:${leftPct}%;width:${Math.max(3, rightPct - leftPct)}%;top:2px;bottom:2px;background:${color};border-radius:999px;"></div>
                `;
              })()}
            </div>
            <div style="display:flex;justify-content:space-between;font-size:10.5px;color:var(--muted);margin-top:3px;">
              <span>-50%</span><span>0% (Null)</span><span>+60%</span>
            </div>
          </div>

          <div style="background:var(--surface-alt);border:1px solid var(--border);border-radius:10px;padding:12px;">
            <div class="context-label">Analyst Decision Memo</div>
            <p style="margin:0;font-size:13px;">${selectedExp.memo}</p>
          </div>
        </div>
      </div>

      <div class="card">
        <div class="card-header">
          <div>
            <h3 class="card-title">Growth Strategy ICE Prioritization Roadmap</h3>
            <p class="card-subtitle">Ranked by Impact × Confidence × Ease (Max 1000) — add a new hypothesis to update both the table and Quadrant plot above</p>
          </div>
        </div>

        <div class="table-wrap" style="margin-bottom:14px;">
          <table class="data-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Initiative</th>
                <th>Lever</th>
                <th class="num-col">I·C·E</th>
                <th class="num-col">Score</th>
              </tr>
            </thead>
            <tbody>
              ${roadmap
                .map(
                  (r) => `
                <tr>
                  <td><span class="badge badge-green">${r.id}</span></td>
                  <td>
                    <div style="font-weight:600;">${r.initiative}</div>
                    <div style="font-size:11.5px;color:var(--muted);">${r.quarter} · ${r.owner}</div>
                  </td>
                  <td><span class="badge">${r.lever}</span></td>
                  <td class="num-col">${r.impact}·${r.confidence}·${r.ease}</td>
                  <td class="num-col"><span class="badge badge-blue">${r.impact * r.confidence * r.ease}</span></td>
                </tr>
              `
                )
                .join("")}
            </tbody>
          </table>
        </div>

        <form id="ice-add-form" style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
          <input type="text" name="initiative" placeholder="Add new growth or sustainability hypothesis..." required
            style="flex:1;min-width:190px;padding:7px 10px;border:1px solid var(--border-strong);border-radius:8px;background:var(--surface);color:var(--ink);" />
          <select name="lever" class="select-input">
            <option value="Acquisition">Acquisition</option>
            <option value="Activation">Activation</option>
            <option value="Retention">Retention</option>
            <option value="Monetization">Monetization</option>
          </select>
          <input type="number" name="impact" min="1" max="10" value="8" title="Impact (1-10)"
            style="width:58px;padding:7px;border:1px solid var(--border-strong);border-radius:8px;background:var(--surface);color:var(--ink);" />
          <input type="number" name="confidence" min="1" max="10" value="8" title="Confidence (1-10)"
            style="width:58px;padding:7px;border:1px solid var(--border-strong);border-radius:8px;background:var(--surface);color:var(--ink);" />
          <input type="number" name="ease" min="1" max="10" value="7" title="Ease (1-10)"
            style="width:58px;padding:7px;border:1px solid var(--border-strong);border-radius:8px;background:var(--surface);color:var(--ink);" />
          <button type="submit" class="btn btn-primary btn-sm">+ Add Hypothesis</button>
        </form>
      </div>
    </div>`;

    C.renderIceQuadrantChart(container.querySelector("#growth-ice-quadrant"), roadmap);
    C.renderPaybackChart(container.querySelector("#growth-payback-chart"), D.PAYBACK_CURVES);

    container.querySelector("#growth-lever-filter").addEventListener("change", (e) => {
      ui.leverFilter = e.target.value;
      renderGrowthStrategy(container, state);
    });
    container.querySelector("#growth-status-filter").addEventListener("change", (e) => {
      ui.statusFilter = e.target.value;
      renderGrowthStrategy(container, state);
    });
    container.querySelectorAll("tr[data-exp]").forEach((row) => {
      row.addEventListener("click", () => {
        ui.selectedExpId = row.dataset.exp;
        renderGrowthStrategy(container, state);
      });
    });
    container.querySelector("#ice-add-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      state.growthRoadmap.push({
        id: "G-" + (state.growthRoadmap.length + 1),
        initiative: fd.get("initiative"),
        lever: fd.get("lever"),
        impact: Number(fd.get("impact")),
        confidence: Number(fd.get("confidence")),
        ease: Number(fd.get("ease")),
        owner: "Growth Squad",
        quarter: "Q2"
      });
      renderGrowthStrategy(container, state);
    });
    container.querySelector("#growth-export-csv").addEventListener("click", () => {
      C.exportCSV(
        "growth_experiments.csv",
        ["ID", "Experiment", "Lever", "Status", "SampleSize", "Control_Pct", "Variant_Pct", "P_Value", "Impact"],
        exps.map((e) => [e.id, e.name, e.lever, e.status, e.sampleSize, e.controlConv, e.variantConv, e.pValue, e.estAnnualImpact])
      );
    });
  }

  return {
    overview: renderOverview,
    "executive-dashboard": renderExecutiveDashboard,
    "ecommerce-funnel": renderEcommerceFunnel,
    "crm-reports": renderCrmReports,
    "report-automation": renderReportAutomation,
    "paid-media": renderPaidMedia,
    "growth-strategy": renderGrowthStrategy
  };
})();
