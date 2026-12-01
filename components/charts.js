/**
 * Formatting Utilities, CSV Exporter, and Interactive SVG Chart Components
 */

window.PORTFOLIO_CHARTS = (function () {
  function fmtCurrency(n) {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      maximumFractionDigits: 0
    }).format(n);
  }

  function fmtCompactCurrency(n) {
    if (Math.abs(n) >= 1_000_000) return "$" + (n / 1_000_000).toFixed(2) + "M";
    if (Math.abs(n) >= 1_000) return "$" + (n / 1_000).toFixed(1) + "K";
    return fmtCurrency(n);
  }

  function fmtNumber(n) {
    return new Intl.NumberFormat("en-US").format(Math.round(n));
  }

  function fmtPercent(n, decimals = 1) {
    return `${Number(n).toFixed(decimals)}%`;
  }

  function exportCSV(filename, headers, rows) {
    const escapeCell = (val) => {
      const str = String(val ?? "");
      if (str.includes(",") || str.includes('"') || str.includes("\n")) {
        return `"${str.replace(/"/g, '""')}"`;
      }
      return str;
    };
    const csv = [headers.map(escapeCell).join(",")]
      .concat(rows.map((r) => r.map(escapeCell).join(",")))
      .join("\n");

    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }

  function showTooltip(evt, html) {
    const tip = document.getElementById("chart-tooltip");
    if (!tip) return;
    tip.innerHTML = html;
    tip.hidden = false;
    const pad = 14;
    const x = Math.min(window.innerWidth - tip.offsetWidth - pad, evt.clientX + pad);
    const y = Math.max(pad, evt.clientY - tip.offsetHeight - 10);
    tip.style.left = `${x}px`;
    tip.style.top = `${y}px`;
  }

  function hideTooltip() {
    const tip = document.getElementById("chart-tooltip");
    if (tip) tip.hidden = true;
  }

  function renderSparkline(values, color = "#2563eb") {
    if (!values || values.length < 2) return "";
    const w = 88;
    const h = 26;
    const min = Math.min(...values);
    const max = Math.max(...values);
    const span = max - min || 1;
    const pts = values
      .map((v, i) => {
        const x = (i / (values.length - 1)) * (w - 4) + 2;
        const y = h - 3 - ((v - min) / span) * (h - 6);
        return `${x.toFixed(1)},${y.toFixed(1)}`;
      })
      .join(" ");
    return `
      <svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" aria-hidden="true">
        <polyline fill="none" stroke="${color}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" points="${pts}" />
      </svg>
    `;
  }

  /**
   * Dual-line / Area SVG chart with interactive hover points
   */
  function renderRevenueChart(container, data, options = {}) {
    if (!container || !data.length) return;
    const W = 720;
    const H = 265;
    const pad = { top: 20, right: 20, bottom: 32, left: 56 };
    const cw = W - pad.left - pad.right;
    const ch = H - pad.top - pad.bottom;

    const allVals = data.flatMap((d) => [d.actual, d.target || 0]);
    const maxVal = Math.max(...allVals) * 1.12 || 100;
    const minVal = 0;

    const xAt = (i) => pad.left + (data.length === 1 ? cw / 2 : (i / (data.length - 1)) * cw);
    const yAt = (v) => pad.top + ch - ((v - minVal) / (maxVal - minVal)) * ch;

    const actualPts = data.map((d, i) => `${xAt(i).toFixed(1)},${yAt(d.actual).toFixed(1)}`);
    const targetPts = data.map((d, i) => `${xAt(i).toFixed(1)},${yAt(d.target).toFixed(1)}`);
    const areaPts = `${xAt(0).toFixed(1)},${(pad.top + ch).toFixed(1)} ${actualPts.join(" ")} ${xAt(data.length - 1).toFixed(1)},${(pad.top + ch).toFixed(1)}`;

    const yTicks = [0, 0.25, 0.5, 0.75, 1].map((t) => {
      const val = minVal + t * (maxVal - minVal);
      const y = yAt(val);
      return `
        <line x1="${pad.left}" y1="${y}" x2="${W - pad.right}" y2="${y}" stroke="var(--border)" stroke-dasharray="3,3" />
        <text x="${pad.left - 8}" y="${y + 4}" text-anchor="end" font-size="11" fill="var(--muted)">${options.unitPrefix || "$"}${Math.round(val)}K</text>
      `;
    });

    const xLabels = data.map((d, i) => {
      const x = xAt(i);
      return `<text x="${x}" y="${H - 8}" text-anchor="middle" font-size="11" fill="var(--muted)">${d.label}</text>`;
    });

    const dots = data.map((d, i) => {
      const x = xAt(i);
      const y = yAt(d.actual);
      const variance = d.target ? (((d.actual - d.target) / d.target) * 100).toFixed(1) : "0.0";
      const sign = Number(variance) >= 0 ? "+" : "";
      const tip = `<strong>${d.label}</strong><br/>Actual: $${fmtNumber(d.actual)}K<br/>Target: $${fmtNumber(d.target)}K<br/>Variance: ${sign}${variance}%`;
      return `
        <circle class="chart-hover-pt" cx="${x}" cy="${y}" r="5" fill="#2563eb" stroke="var(--surface)" stroke-width="2"
          data-tip="${tip.replace(/"/g, "&quot;")}" style="cursor:pointer;" />
      `;
    });

    container.innerHTML = `
      <svg viewBox="0 0 ${W} ${H}" style="width:100%;height:auto;display:block;" role="img" aria-label="Revenue trend vs target">
        <defs>
          <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#2563eb" stop-opacity="0.22" />
            <stop offset="100%" stop-color="#2563eb" stop-opacity="0.01" />
          </linearGradient>
        </defs>
        ${yTicks.join("")}
        <polygon points="${areaPts}" fill="url(#revGrad)" />
        <polyline fill="none" stroke="#94a3b8" stroke-width="2" stroke-dasharray="5,5" points="${targetPts.join(" ")}" />
        <polyline fill="none" stroke="#2563eb" stroke-width="2.75" stroke-linecap="round" stroke-linejoin="round" points="${actualPts.join(" ")}" />
        ${xLabels.join("")}
        ${dots.join("")}
      </svg>
    `;

    attachTooltipEvents(container);
  }

  /**
   * Paired Horizontal Bar Comparison Chart (e.g. Platform vs Incremental ROAS)
   */
  function renderPairedBarChart(container, items, legendA = "Series A", legendB = "Series B", unitSuffix = "x") {
    if (!container || !items.length) return;
    const maxVal = Math.max(...items.flatMap((d) => [d.valA, d.valB])) * 1.15 || 10;

    const rowsHtml = items
      .map((item) => {
        const wA = Math.min(100, (item.valA / maxVal) * 100).toFixed(1);
        const wB = Math.min(100, (item.valB / maxVal) * 100).toFixed(1);
        const tipA = `<strong>${item.label}</strong><br/>${legendA}: ${item.valA.toFixed(2)}${unitSuffix}`;
        const tipB = `<strong>${item.label}</strong><br/>${legendB}: ${item.valB.toFixed(2)}${unitSuffix}`;
        return `
          <div style="margin-bottom:13px;">
            <div style="display:flex;justify-content:space-between;font-size:12.5px;margin-bottom:4px;">
              <span style="font-weight:600;color:var(--ink);">${item.label}</span>
              <span class="tnum" style="color:var(--muted);">
                ${legendA}: <strong>${item.valA.toFixed(2)}${unitSuffix}</strong> · ${legendB}: <strong style="color:var(--accent-ink);">${item.valB.toFixed(2)}${unitSuffix}</strong>
              </span>
            </div>
            <div style="display:flex;flex-direction:column;gap:4px;">
              <div class="progress-track" style="height:9px;">
                <div class="progress-fill chart-hover-pt" data-tip="${tipA.replace(/"/g, "&quot;")}" style="width:${wA}%;background:#94a3b8;cursor:pointer;"></div>
              </div>
              <div class="progress-track" style="height:9px;">
                <div class="progress-fill chart-hover-pt" data-tip="${tipB.replace(/"/g, "&quot;")}" style="width:${wB}%;background:${item.colorB || "#2563eb"};cursor:pointer;"></div>
              </div>
            </div>
          </div>
        `;
      })
      .join("");

    container.innerHTML = `
      <div style="display:flex;gap:16px;font-size:12px;margin-bottom:14px;color:var(--muted);">
        <span style="display:inline-flex;align-items:center;gap:6px;"><span style="width:10px;height:10px;border-radius:2px;background:#94a3b8;display:inline-block;"></span>${legendA}</span>
        <span style="display:inline-flex;align-items:center;gap:6px;"><span style="width:10px;height:10px;border-radius:2px;background:#2563eb;display:inline-block;"></span>${legendB}</span>
      </div>
      ${rowsHtml}
    `;

    attachTooltipEvents(container);
  }

  /**
   * CAC Payback Multi-Line SVG Curve (Months 0 to 12)
   */
  function renderPaybackChart(container, curves) {
    if (!container || !curves.length) return;
    const W = 680;
    const H = 250;
    const pad = { top: 20, right: 20, bottom: 32, left: 60 };
    const cw = W - pad.left - pad.right;
    const ch = H - pad.top - pad.bottom;

    const months = Array.from({ length: 13 }, (_, i) => i);
    const colors = ["#2563eb", "#059669", "#d97706", "#7c3aed", "#db2777"];

    const series = curves.map((c, idx) => ({
      name: c.channel,
      color: colors[idx % colors.length],
      pts: months.map((m) => ({ m, net: -c.cac + m * c.monthlyGrossMargin }))
    }));

    const allNets = series.flatMap((s) => s.pts.map((p) => p.net));
    const minY = Math.min(...allNets, -200);
    const maxY = Math.max(...allNets, 400);

    const xAt = (m) => pad.left + (m / 12) * cw;
    const yAt = (v) => pad.top + ch - ((v - minY) / (maxY - minY)) * ch;

    const zeroY = yAt(0);
    const lines = series.map((s) => {
      const d = s.pts.map((p) => `${xAt(p.m).toFixed(1)},${yAt(p.net).toFixed(1)}`).join(" ");
      return `<polyline fill="none" stroke="${s.color}" stroke-width="2.4" stroke-linecap="round" points="${d}" />`;
    });

    const xLabels = months
      .filter((m) => m % 2 === 0)
      .map((m) => `<text x="${xAt(m)}" y="${H - 8}" text-anchor="middle" font-size="11" fill="var(--muted)">M${m}</text>`);

    const yTicks = [minY, 0, maxY / 2, maxY].map((val) => {
      const y = yAt(val);
      return `
        <line x1="${pad.left}" y1="${y}" x2="${W - pad.right}" y2="${y}" stroke="${val === 0 ? "#64748b" : "var(--border)"}" stroke-dasharray="${val === 0 ? "4,2" : "3,3"}" />
        <text x="${pad.left - 8}" y="${y + 4}" text-anchor="end" font-size="11" fill="var(--muted)">${fmtCompactCurrency(val)}</text>
      `;
    });

    const legend = series
      .map(
        (s) =>
          `<span style="display:inline-flex;align-items:center;gap:6px;"><span style="width:12px;height:3px;background:${s.color};display:inline-block;"></span>${s.name}</span>`
      )
      .join("");

    container.innerHTML = `
      <div style="display:flex;flex-wrap:wrap;gap:14px;font-size:12px;margin-bottom:8px;color:var(--ink-secondary);">${legend}</div>
      <svg viewBox="0 0 ${W} ${H}" style="width:100%;height:auto;display:block;">
        ${yTicks.join("")}
        <text x="${pad.left + 6}" y="${zeroY - 6}" font-size="10.5" font-weight="700" fill="var(--emerald)">Break-Even ($0)</text>
        ${xLabels.join("")}
        ${lines.join("")}
      </svg>
    `;
  }

  /**
   * Multi-Region / Category Donut Ring Chart
   */
  function renderDonutChart(container, slices, centerLabel = "Total", centerValue = "") {
    if (!container || !slices.length) return;
    const total = slices.reduce((s, x) => s + x.value, 0) || 1;
    const size = 180;
    const cx = 90;
    const cy = 90;
    const r = 64;
    const circ = 2 * Math.PI * r;
    let offset = 0;

    const arcs = slices
      .map((sl) => {
        const frac = sl.value / total;
        const dash = frac * circ;
        const seg = `<circle class="chart-hover-pt" cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${sl.color}" stroke-width="24"
          stroke-dasharray="${dash.toFixed(2)} ${(circ - dash).toFixed(2)}"
          stroke-dashoffset="${(-offset).toFixed(2)}"
          transform="rotate(-90 ${cx} ${cy})"
          data-tip="<strong>${sl.label}</strong><br/>${fmtCompactCurrency(sl.value)} (${(frac * 100).toFixed(1)}%)"
          style="cursor:pointer;" />`;
        offset += dash;
        return seg;
      })
      .join("");

    const legend = slices
      .map((sl) => {
        const pct = ((sl.value / total) * 100).toFixed(1);
        return `
          <div style="display:flex;align-items:center;justify-content:space-between;font-size:12.5px;padding:4px 0;border-bottom:1px dashed var(--border);">
            <span style="display:inline-flex;align-items:center;gap:7px;">
              <span style="width:10px;height:10px;border-radius:3px;background:${sl.color};display:inline-block;"></span>
              <span>${sl.label}</span>
            </span>
            <strong class="tnum">${pct}%</strong>
          </div>
        `;
      })
      .join("");

    container.innerHTML = `
      <div style="display:grid;grid-template-columns:180px 1fr;gap:16px;align-items:center;">
        <svg viewBox="0 0 ${size} ${size}" style="width:180px;height:180px;display:block;">
          ${arcs}
          <text x="${cx}" y="${cy - 4}" text-anchor="middle" font-size="11" fill="var(--muted)">${centerLabel}</text>
          <text x="${cx}" y="${cy + 16}" text-anchor="middle" font-size="16" font-weight="800" fill="var(--ink)">${centerValue}</text>
        </svg>
        <div>${legend}</div>
      </div>
    `;
    attachTooltipEvents(container);
  }

  /**
   * Stepped Trapezoid SVG Funnel for E-Commerce CRO
   */
  function renderTrapezoidFunnel(container, stages) {
    if (!container || !stages.length) return;
    const W = 540;
    const rowH = 52;
    const gap = 6;
    const H = stages.length * (rowH + gap);
    const maxW = 360;
    const topCount = stages[0].count || 1;
    const palette = ["#0f766e", "#0d9488", "#14b8a6", "#f97316", "#ea580c", "#e11d48"];

    const shapes = stages
      .map((st, idx) => {
        const pct = st.count / topCount;
        const nextPct = idx < stages.length - 1 ? stages[idx + 1].count / topCount : pct * 0.85;
        const wTop = Math.max(44, pct * maxW);
        const wBot = Math.max(36, nextPct * maxW);
        const y = idx * (rowH + gap);
        const cx = 200;
        const x1 = cx - wTop / 2;
        const x2 = cx + wTop / 2;
        const x3 = cx + wBot / 2;
        const x4 = cx - wBot / 2;
        const stepCvr = idx === 0 ? "100%" : `${((st.count / stages[idx - 1].count) * 100).toFixed(1)}% step`;
        const tip = `<strong>${st.label}</strong><br/>${fmtNumber(st.count)} users (${(pct * 100).toFixed(1)}% of sessions)<br/>${stepCvr}`;

        return `
          <polygon class="chart-hover-pt" points="${x1},${y} ${x2},${y} ${x3},${y + rowH} ${x4},${y + rowH}"
            fill="${palette[idx % palette.length]}" opacity="0.9" style="cursor:pointer;"
            data-tip="${tip.replace(/"/g, "&quot;")}" />
          <text x="${cx}" y="${y + rowH / 2 + 4}" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff" style="pointer-events:none;">
            ${(pct * 100).toFixed(1)}%
          </text>
          <text x="395" y="${y + 21}" font-size="12.5" font-weight="700" fill="var(--ink)">${st.label}</text>
          <text x="395" y="${y + 38}" font-size="11.5" fill="var(--muted)">${fmtNumber(st.count)} users · ${stepCvr}</text>
        `;
      })
      .join("");

    container.innerHTML = `
      <svg viewBox="0 0 ${W} ${H}" style="width:100%;height:auto;display:block;">
        ${shapes}
      </svg>
    `;
    attachTooltipEvents(container);
  }

  /**
   * Paid Media Spend vs. Incremental ROAS Bubble Scatter Chart
   */
  function renderScatterBubbleChart(container, channels) {
    if (!container || !channels.length) return;
    const W = 580;
    const H = 260;
    const pad = { top: 20, right: 24, bottom: 38, left: 52 };
    const cw = W - pad.left - pad.right;
    const ch = H - pad.top - pad.bottom;

    const maxSpend = Math.max(...channels.map((c) => c.newSpend)) * 1.15;
    const maxRoas = Math.max(...channels.map((c) => c.incRoas), 5.5) * 1.1;
    const colors = ["#7c3aed", "#2563eb", "#db2777", "#d97706", "#059669", "#64748b"];

    const xAt = (s) => pad.left + (s / maxSpend) * cw;
    const yAt = (r) => pad.top + ch - (r / maxRoas) * ch;

    const grid = [1, 2, 3, 4, 5].map((r) => {
      if (r > maxRoas) return "";
      const y = yAt(r);
      return `
        <line x1="${pad.left}" y1="${y}" x2="${W - pad.right}" y2="${y}" stroke="var(--border)" stroke-dasharray="3,3" />
        <text x="${pad.left - 8}" y="${y + 4}" text-anchor="end" font-size="11" fill="var(--muted)">${r.toFixed(1)}x</text>
      `;
    });

    const bubbles = channels.map((c, idx) => {
      const cx = xAt(c.newSpend);
      const cy = yAt(c.incRoas);
      const rad = Math.max(9, Math.min(26, Math.sqrt(c.projectedConv) * 0.42));
      const shortName = c.name.split(" (")[0].split(" / ")[0];
      const tip = `<strong>${c.name}</strong><br/>Spend: ${fmtCurrency(c.newSpend)}<br/>Inc. ROAS: ${c.incRoas.toFixed(2)}x<br/>Conv: ${fmtNumber(c.projectedConv)}`;
      return `
        <circle class="chart-hover-pt" cx="${cx}" cy="${cy}" r="${rad}" fill="${colors[idx % colors.length]}" fill-opacity="0.72" stroke="${colors[idx % colors.length]}" stroke-width="2"
          data-tip="${tip.replace(/"/g, "&quot;")}" style="cursor:pointer;" />
        <text x="${cx}" y="${cy - rad - 5}" text-anchor="middle" font-size="10.5" font-weight="600" fill="var(--ink-secondary)">${shortName}</text>
      `;
    });

    container.innerHTML = `
      <svg viewBox="0 0 ${W} ${H}" style="width:100%;height:auto;display:block;">
        ${grid.join("")}
        <line x1="${pad.left}" y1="${pad.top + ch}" x2="${W - pad.right}" y2="${pad.top + ch}" stroke="var(--border-strong)" />
        <text x="${W / 2}" y="${H - 8}" text-anchor="middle" font-size="11" fill="var(--muted)">Monthly Channel Spend ($) — Bubble Size = Conversions</text>
        ${bubbles.join("")}
      </svg>
    `;
    attachTooltipEvents(container);
  }

  /**
   * ICE Prioritization Quadrant Plot (Ease vs. Impact)
   */
  function renderIceQuadrantChart(container, roadmap) {
    if (!container || !roadmap.length) return;
    const W = 520;
    const H = 240;
    const pad = { top: 22, right: 24, bottom: 34, left: 46 };
    const cw = W - pad.left - pad.right;
    const ch = H - pad.top - pad.bottom;

    const xAt = (ease) => pad.left + ((ease - 3) / 7.5) * cw;
    const yAt = (imp) => pad.top + ch - ((imp - 4) / 6.5) * ch;
    const midX = xAt(7);
    const midY = yAt(7.5);

    const pts = roadmap.map((item) => {
      const cx = xAt(item.ease);
      const cy = yAt(item.impact);
      const r = 5 + item.confidence * 0.9;
      const tip = `<strong>${item.initiative}</strong><br/>Impact: ${item.impact} · Confidence: ${item.confidence} · Ease: ${item.ease}<br/>ICE Score: ${item.impact * item.confidence * item.ease}`;
      return `
        <circle class="chart-hover-pt" cx="${cx}" cy="${cy}" r="${r}" fill="#0d9488" fill-opacity="0.78" stroke="#0f766e" stroke-width="2"
          data-tip="${tip.replace(/"/g, "&quot;")}" style="cursor:pointer;" />
        <text x="${cx}" y="${cy + 3}" text-anchor="middle" font-size="9.5" font-weight="700" fill="#ffffff" style="pointer-events:none;">${item.id}</text>
      `;
    });

    container.innerHTML = `
      <svg viewBox="0 0 ${W} ${H}" style="width:100%;height:auto;display:block;">
        <rect x="${midX}" y="${pad.top}" width="${W - pad.right - midX}" height="${midY - pad.top}" fill="rgba(13,148,136,0.08)" />
        <text x="${W - pad.right - 8}" y="${pad.top + 14}" text-anchor="end" font-size="10.5" font-weight="700" fill="#0f766e">Quick High-Impact Wins</text>
        <line x1="${midX}" y1="${pad.top}" x2="${midX}" y2="${pad.top + ch}" stroke="var(--border-strong)" stroke-dasharray="4,4" />
        <line x1="${pad.left}" y1="${midY}" x2="${W - pad.right}" y2="${midY}" stroke="var(--border-strong)" stroke-dasharray="4,4" />
        <text x="${W / 2}" y="${H - 8}" text-anchor="middle" font-size="11" fill="var(--muted)">Execution Ease (1–10) →</text>
        <text x="14" y="${H / 2}" text-anchor="middle" font-size="11" fill="var(--muted)" transform="rotate(-90 14 ${H / 2})">Impact (1–10) →</text>
        ${pts.join("")}
      </svg>
    `;
    attachTooltipEvents(container);
  }

  function attachTooltipEvents(root) {
    root.querySelectorAll(".chart-hover-pt").forEach((el) => {
      el.addEventListener("mousemove", (e) => showTooltip(e, el.dataset.tip));
      el.addEventListener("mouseleave", hideTooltip);
    });
  }

  return {
    fmtCurrency,
    fmtCompactCurrency,
    fmtNumber,
    fmtPercent,
    exportCSV,
    renderSparkline,
    renderRevenueChart,
    renderPairedBarChart,
    renderPaybackChart,
    renderDonutChart,
    renderTrapezoidFunnel,
    renderScatterBubbleChart,
    renderIceQuadrantChart
  };
})();
