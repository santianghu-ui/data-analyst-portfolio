/**
 * HR & Non-Technical Executive Portfolio App
 * Plain-English interactive showcase for Santiago Angarita Hurtado.
 */

(function () {
  const root = document.getElementById("hr-app");

  const STORIES = [
    {
      id: "dashboards",
      category: "1 · Executive Scorecards",
      title: "Putting All Sales & Marketing Numbers in One Clear Picture",
      inspiredBy: "Experience at Huge Inc (Stellantis NV & Google) & HP Inc. (6 LATAM markets + Canada)",
      plainSummary:
        "Instead of leaders waiting days for different teams to email spreadsheets that don't match, I create one clean visual scorecard where everyone sees the exact same revenue, customer growth, and regional performance in seconds.",
      before: "Teams spent days chasing 4 separate spreadsheets across regions and marketplaces with conflicting numbers.",
      after: "Leadership opens one automated scorecard every morning with clear regional targets and trends.",
      outcome: "Faster executive decisions across 7 countries (LATAM + North America)",
      widgetType: "toggle",
      widgetTitle: "Interactive Preview: See the Difference for Leadership",
      beforeLabel: "Before (Manual Spreadsheets)",
      afterLabel: "After (Unified Scorecard)",
      beforeStat: "5-day reporting lag · 4 conflicting files",
      afterStat: "Live daily view · 100% aligned numbers"
    },
    {
      id: "ecommerce",
      category: "2 · Online Store Improvements",
      title: "Finding Why Mobile Shoppers Leave Before Paying",
      inspiredBy: "Experience at Astound Commerce & Telefónica E-Commerce",
      plainSummary:
        "Many online shoppers browse on their phone, add items to their cart, and then leave at checkout because of extra steps or surprise shipping fees. I track where people drop off and show the product team exactly which fixes recover the most revenue.",
      before: "Mobile shoppers abandoned carts nearly twice as often as desktop shoppers, with no clear explanation why.",
      after: "Identified the exact checkout friction points and prioritized express mobile wallet & guest checkout fixes.",
      outcome: "Clear roadmap to recover lost monthly online store sales",
      widgetType: "ecom_fix",
      widgetTitle: "Try It: Toggle a Mobile Checkout Fix"
    },
    {
      id: "crm",
      category: "3 · Sales & Customer Alignment",
      title: "Helping Sales Teams Spot Stalled Deals Early",
      inspiredBy: "Experience at McCann Worldgroup (CRM, SEM & SEO alignment)",
      plainSummary:
        "When a big client deal sits in contract review for weeks without follow-up, it risks going cold. I connect marketing and sales data so managers can see which channels bring the best customers and which deals need attention today.",
      before: "Sales reps had to guess which leads came from marketing and didn't notice stalled deals until month-end.",
      after: "Automated alerts highlight slow stages early and show which marketing efforts actually closed revenue.",
      outcome: "Shorter sales cycles and clearer credit across marketing & sales",
      widgetType: "toggle",
      widgetTitle: "Interactive Preview: Sales & Marketing Visibility",
      beforeLabel: "Before (Disconnected Tools)",
      afterLabel: "After (Connected Pipeline)",
      beforeStat: "Deals stalled 28+ days unnoticed",
      afterStat: "Early warning alerts + clear marketing ROI"
    },
    {
      id: "automation",
      category: "4 · Time-Saving Automations",
      title: "Replacing Manual Monday Spreadsheets With Automatic Reports",
      inspiredBy: "Experience at Huge Inc (Google team time-savings & efficiency analysis)",
      plainSummary:
        "Teams often waste hours every Monday downloading files and copying numbers into slide decks. I build reliable, privacy-safe reporting pipelines that gather the data automatically and deliver ready-to-read summaries on schedule.",
      before: "Analysts and managers spent hours every week manually copying and checking recurring reports.",
      after: "Reports check themselves for accuracy and arrive automatically every Monday morning.",
      outcome: "Hundreds of team hours freed up each year for strategy & creative work",
      widgetType: "hours_slider",
      widgetTitle: "Try It: Estimate Hours Saved for Your Team"
    },
    {
      id: "paid_media",
      category: "5 · Smarter Ad Budgets",
      title: "Making Every Advertising Dollar Work 20% Harder",
      inspiredBy: "Experience at McCann Worldgroup (+20% YoY ROI/ROAS) & Huge Inc (NBC / Super Bowl media)",
      plainSummary:
        "Ad platforms often take credit for sales that would have happened anyway. Across TV, Super Bowl buys, Google Search, TikTok, Meta, and newsletters, I measure which ads truly bring new customers so budgets flow to what works best.",
      before: "Money stayed locked in channels that looked good on paper but weren't driving new buyers.",
      after: "Shifted budget toward high-performing channels, lifting return on ad spend year-over-year.",
      outcome: "+20% Year-over-Year increase in ROI & ROAS at McCann Worldgroup",
      widgetType: "toggle",
      widgetTitle: "Interactive Preview: Budget Reallocation Impact",
      beforeLabel: "Before (Ad Platform Guesswork)",
      afterLabel: "After (True Customer Impact)",
      beforeStat: "Over-spending on repeat/existing buyers",
      afterStat: "+20% higher return year-over-year"
    },
    {
      id: "growth",
      category: "6 · Growth & Green Strategy",
      title: "Testing New Ideas Safely (Including Eco-Friendly Options)",
      inspiredBy: "Passion for Growth Hacking, User Experience & Sustainability Strategies",
      plainSummary:
        "Before changing an entire website or pricing page, I help teams run small, controlled tests with real customers. That way we only launch changes proven to delight shoppers—such as clear privacy choices or carbon-neutral delivery options.",
      before: "Product and marketing ideas were debated based on opinions rather than real customer behavior.",
      after: "Every major idea is tested with real users first, keeping winners and avoiding costly mistakes.",
      outcome: "Higher customer trust, better conversion rates, and measurable green initiatives",
      widgetType: "toggle",
      widgetTitle: "Interactive Preview: Sustainability & UX Test Result",
      beforeLabel: "Standard Checkout",
      afterLabel: "With Carbon-Neutral Delivery Option",
      beforeStat: "5.1% repeat purchase rate",
      afterStat: "6.1% repeat rate (+19.6% customer loyalty lift)"
    }
  ];

  const EXPERIENCE = [
    {
      company: "Huge Inc",
      role: "Senior Data Analyst",
      period: "01/2025 – Present · Remote",
      summary:
        "Lead reporting, measurement, and client-facing presentations for global accounts Stellantis NV (media performance across newsletters, blogs, TV, NBC & Super Bowl buys) and Google (team efficiency, time savings, and measurement planning)."
    },
    {
      company: "McCann Worldgroup",
      role: "Senior Digital Specialist",
      period: "2023 – 12/2024 · Miami, FL (Remote)",
      summary:
        "Drove a 20% year-over-year increase in ROI and ROAS across search, CRM, and programmatic media; coordinated partner agencies and presented clear insights to senior leadership."
    },
    {
      company: "Astound Commerce",
      role: "Senior Data Analyst",
      period: "01/2023 – 08/2023 · Bogotá (Remote)",
      summary:
        "Partnered with e-commerce clients to turn website traffic, customer behavior, and sales data into clear strategies that grow online revenue."
    },
    {
      company: "Telefónica",
      role: "Tagging Specialist (E-commerce)",
      period: "07/2022 – 01/2023 · Bogotá, Colombia",
      summary:
        "Designed website tracking and executive dashboards for the e-commerce team while supporting inbound digital marketing."
    },
    {
      company: "HP Inc.",
      role: "Marketing Business Analyst",
      period: "07/2021 – 07/2022 · Bogotá, Colombia",
      summary:
        "Delivered campaign investment plans and performance reports across 6 LATAM countries and Canada, including Amazon and Mercado Libre marketplace strategy."
    },
    {
      company: "L'Oréal",
      role: "Marketing Intern (Hair Care & Hair Color)",
      period: "12/2020 – 06/2021 · Bogotá, Colombia",
      summary:
        "Supported brand planning, sell-in/sell-out reporting, and sales-force communication across distribution channels."
    }
  ];

  const FAQS = [
    {
      q: "Can he explain complex data to non-technical leaders and clients?",
      a: "Yes. At Huge Inc and McCann Worldgroup, Santiago regularly leads client-facing presentations for enterprise stakeholders (such as Stellantis NV and Google teams), translating analytics into clear, actionable business recommendations."
    },
    {
      q: "What languages does he speak for global teams?",
      a: "Native English, Native Spanish, and Advanced French—allowing him to collaborate seamlessly across North America, Latin America, and European stakeholder groups."
    },
    {
      q: "What industries and business models has he supported?",
      a: "Automotive & Enterprise Media (Stellantis NV), Big Tech Product & UX Teams (Google), E-Commerce & Marketplaces (Astound Commerce, HP across Amazon/Meli/Magalu), Telecom (Telefónica), and Beauty/CPG (L'Oréal)."
    },
    {
      q: "Does he understand data privacy and compliance?",
      a: "Yes—he is a OneTrust Certified Privacy Professional alongside holding a Google Analytics Certification and General Assembly Certified Marketer Level 1 (CM1) credential."
    }
  ];

  const state = {
    selectedStoryId: "dashboards",
    toggleStates: {},
    ecomFixEnabled: true,
    weeklyReports: 8,
    openFaq: { 0: true, 1: true }
  };

  function renderWidget(story) {
    if (story.widgetType === "toggle") {
      const showAfter = state.toggleStates[story.id] !== false;
      return `
        <div class="hr-mini-widget">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;margin-bottom:10px;">
            <strong style="font-size:13.5px;">${story.widgetTitle}</strong>
            <div style="display:flex;gap:6px;">
              <button class="hr-btn ${!showAfter ? "hr-btn-primary" : "hr-btn-outline"}" data-toggle-story="${story.id}" data-val="before" style="padding:5px 11px;font-size:12.5px;">Before</button>
              <button class="hr-btn ${showAfter ? "hr-btn-primary" : "hr-btn-outline"}" data-toggle-story="${story.id}" data-val="after" style="padding:5px 11px;font-size:12.5px;">After</button>
            </div>
          </div>
          <div style="padding:12px 14px;border-radius:8px;background:${showAfter ? "#ecfdf5" : "#fef2f2"};border:1px solid ${showAfter ? "#a7f3d0" : "#fecaca"};">
            <div style="font-size:12px;font-weight:700;color:${showAfter ? "#0f766e" : "#b91c1c"};">
              ${showAfter ? story.afterLabel : story.beforeLabel}
            </div>
            <div style="font-size:16px;font-weight:800;margin-top:2px;">
              ${showAfter ? story.afterStat : story.beforeStat}
            </div>
          </div>
        </div>
      `;
    }

    if (story.widgetType === "ecom_fix") {
      const rate = state.ecomFixEnabled ? "4.1%" : "2.6%";
      const rev = state.ecomFixEnabled ? "$825,000 / month" : "$523,000 / month";
      return `
        <div class="hr-mini-widget">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;margin-bottom:10px;">
            <strong style="font-size:13.5px;">${story.widgetTitle}</strong>
            <button id="hr-ecom-toggle" class="hr-btn ${state.ecomFixEnabled ? "hr-btn-primary" : "hr-btn-outline"}" style="padding:6px 12px;font-size:12.5px;">
              ${state.ecomFixEnabled ? "✓ Express Mobile Checkout ON" : "Turn ON Mobile Checkout Fix"}
            </button>
          </div>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;">
            <div style="background:#fff;padding:10px 12px;border-radius:8px;border:1px solid var(--border);">
              <div style="font-size:11.5px;color:var(--muted);font-weight:700;">MOBILE BUYERS COMPLETING ORDER</div>
              <div style="font-size:20px;font-weight:800;color:${state.ecomFixEnabled ? "var(--teal)" : "var(--ink)"};">${rate}</div>
            </div>
            <div style="background:#fff;padding:10px 12px;border-radius:8px;border:1px solid var(--border);">
              <div style="font-size:11.5px;color:var(--muted);font-weight:700;">ESTIMATED MONTHLY SALES</div>
              <div style="font-size:20px;font-weight:800;color:${state.ecomFixEnabled ? "var(--teal)" : "var(--ink)"};">${rev}</div>
            </div>
          </div>
        </div>
      `;
    }

    if (story.widgetType === "hours_slider") {
      const hrsSaved = Math.round(state.weeklyReports * 1.5 * 50);
      return `
        <div class="hr-mini-widget">
          <div style="display:flex;justify-content:space-between;font-size:13.5px;margin-bottom:6px;">
            <strong>${story.widgetTitle}</strong>
            <span><strong>${state.weeklyReports}</strong> weekly reports</span>
          </div>
          <input id="hr-reports-slider" type="range" min="2" max="20" value="${state.weeklyReports}" style="width:100%;accent-color:#0f766e;" />
          <div style="margin-top:8px;font-size:14px;">
            Estimated time given back to your team: <strong style="color:var(--teal);font-size:17px;">${hrsSaved.toLocaleString()} hours / year</strong>
          </div>
        </div>
      `;
    }

    return "";
  }

  function render() {
    const activeStory = STORIES.find((s) => s.id === state.selectedStoryId) || STORIES[0];

    root.innerHTML = `
      <section class="hr-hero">
        <div>
          <div class="hr-pill-row">
            <span class="hr-pill">Senior Data Analyst @ Huge Inc</span>
            <span class="hr-pill hr-pill-warm">5+ Years Experience</span>
            <span class="hr-pill">English · Spanish · French</span>
          </div>
          <h1>Turning Complex Business Data Into Clear Decisions &amp; Measurable Growth</h1>
          <p class="hr-hero-lead">
            Welcome! This simplified overview explains what I build in plain English—no technical jargon required.
            I help enterprise and e-commerce teams save time, improve online customer experiences, and make marketing budgets go further.
          </p>
          <div style="display:flex;gap:10px;flex-wrap:wrap;">
            <button id="hr-copy-email" class="hr-btn hr-btn-primary">Copy Email: santianghu@gmail.com</button>
            <a href="https://linkedin.com/in/santiago-angarita-hurtado/" target="_blank" rel="noopener noreferrer" class="hr-btn hr-btn-outline">View LinkedIn ↗</a>
            <a href="../index.html" class="hr-btn hr-btn-ghost">Open Technical Suite →</a>
          </div>
        </div>

        <div class="hr-fact-box">
          <div class="hr-fact-row"><span style="color:var(--muted);">Current Role</span><strong>Senior Data Analyst · Huge Inc</strong></div>
          <div class="hr-fact-row"><span style="color:var(--muted);">Key Clients</span><strong>Stellantis NV &amp; Google</strong></div>
          <div class="hr-fact-row"><span style="color:var(--muted);">Education</span><strong>U. de La Sabana (Mktg &amp; Logistics)</strong></div>
          <div class="hr-fact-row"><span style="color:var(--muted);">Location</span><strong>Colombia · Remote Ready</strong></div>
          <div class="hr-fact-row"><span style="color:var(--muted);">Phone</span><strong>+57 3508861649</strong></div>
        </div>
      </section>

      <section class="hr-highlights">
        <div class="hr-highlight-card">
          <div class="hr-highlight-label">Higher Marketing Return</div>
          <div class="hr-highlight-val">+20% YoY</div>
          <div class="hr-highlight-sub">Increased ROI &amp; ROAS at McCann Worldgroup through smarter budget allocation.</div>
        </div>
        <div class="hr-highlight-card">
          <div class="hr-highlight-label">Enterprise Trust</div>
          <div class="hr-highlight-val">Stellantis &amp; Google</div>
          <div class="hr-highlight-sub">Leading reporting &amp; stakeholder presentations at Huge Inc.</div>
        </div>
        <div class="hr-highlight-card">
          <div class="hr-highlight-label">International Scope</div>
          <div class="hr-highlight-val">7 Countries</div>
          <div class="hr-highlight-sub">Managed campaign &amp; marketplace analysis across 6 LATAM markets + Canada at HP.</div>
        </div>
        <div class="hr-highlight-card">
          <div class="hr-highlight-label">Certified &amp; Multilingual</div>
          <div class="hr-highlight-val">3 Credentials</div>
          <div class="hr-highlight-sub">Google Analytics, OneTrust Privacy &amp; General Assembly Marketer (EN / ES / FR).</div>
        </div>
      </section>

      <section id="stories">
        <div class="hr-section-head">
          <h2>What I Build for Business Stakeholders (Plain-English Guide)</h2>
          <p>Select any topic on the left to see the real business problem, the solution, and a simple interactive preview.</p>
        </div>

        <div class="hr-story-layout">
          <div class="hr-story-list">
            ${STORIES.map(
              (s) => `
              <button class="hr-story-tab ${s.id === activeStory.id ? "active" : ""}" data-story="${s.id}">
                <div class="hr-story-tab-cat">${s.category}</div>
                <div class="hr-story-tab-title">${s.title}</div>
              </button>
            `
            ).join("")}
          </div>

          <article class="hr-story-detail">
            <span class="hr-pill">${activeStory.category}</span>
            <h3 style="margin:10px 0 6px;font-size:21px;line-height:1.25;">${activeStory.title}</h3>
            <p style="margin:0 0 12px;font-size:13px;color:var(--muted);font-weight:600;">${activeStory.inspiredBy}</p>
            <p style="margin:0;font-size:15px;color:var(--ink-soft);">${activeStory.plainSummary}</p>

            <div class="hr-before-after">
              <div class="hr-ba-box hr-ba-before">
                <div style="font-size:11.5px;font-weight:800;color:#b91c1c;text-transform:uppercase;margin-bottom:4px;">The Problem Before</div>
                <div style="font-size:13.5px;">${activeStory.before}</div>
              </div>
              <div class="hr-ba-box hr-ba-after">
                <div style="font-size:11.5px;font-weight:800;color:#0f766e;text-transform:uppercase;margin-bottom:4px;">What I Delivered</div>
                <div style="font-size:13.5px;">${activeStory.after}</div>
              </div>
            </div>

            <div style="font-size:14px;font-weight:700;color:var(--teal);">
              Business Result: ${activeStory.outcome}
            </div>

            ${renderWidget(activeStory)}
          </article>
        </div>
      </section>

      <section id="experience" class="hr-two-col">
        <div class="hr-card">
          <div class="hr-section-head">
            <h2>Career Timeline</h2>
            <p>Progression across digital experience agencies, e-commerce, telecom &amp; tech</p>
          </div>
          ${EXPERIENCE.map(
            (e) => `
            <div class="hr-exp-item">
              <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
                <div><strong>${e.company}</strong> · <span style="color:var(--teal);font-weight:600;">${e.role}</span></div>
                <span style="font-size:12.5px;color:var(--muted);">${e.period}</span>
              </div>
              <p style="margin:5px 0 0;font-size:13.5px;color:var(--ink-soft);">${e.summary}</p>
            </div>
          `
          ).join("")}
        </div>

        <div class="hr-card">
          <div class="hr-section-head">
            <h2>Strengths, Education &amp; Credentials</h2>
            <p>Why hiring teams value working with Santiago</p>
          </div>
          <ul style="margin:0 0 18px;padding-left:18px;font-size:14px;color:var(--ink-soft);">
            <li style="margin-bottom:8px;"><strong>Executive Storyteller:</strong> Experienced leading client-facing presentations and aligning marketing, product, and finance leaders.</li>
            <li style="margin-bottom:8px;"><strong>Cross-Agency Leadership:</strong> Managed external agency teams at McCann Worldgroup to beat delivery expectations.</li>
            <li style="margin-bottom:8px;"><strong>Privacy &amp; Compliance Ready:</strong> OneTrust Certified Privacy Professional ensuring ethical, compliant measurement.</li>
            <li><strong>Sustainability Mindset:</strong> Passionate about green business strategies and eco-conscious user experiences.</li>
          </ul>

          <div style="background:var(--surface-warm);border-radius:12px;padding:14px;margin-bottom:12px;">
            <div style="font-size:11.5px;font-weight:700;color:var(--muted);text-transform:uppercase;">Education</div>
            <div style="font-weight:700;margin-top:2px;">Universidad de La Sabana (2017–2021)</div>
            <div style="font-size:13px;color:var(--ink-soft);">International Marketing and Logistics Manager</div>
          </div>

          <div style="background:var(--teal-soft);border-radius:12px;padding:14px;">
            <div style="font-size:11.5px;font-weight:700;color:var(--teal);text-transform:uppercase;">Certifications</div>
            <div style="font-size:13.5px;margin-top:4px;font-weight:600;">
              ✓ Google Analytics Certification<br/>
              ✓ OneTrust Certified Privacy Professional<br/>
              ✓ Certified Marketer Level 1 (General Assembly)
            </div>
          </div>
        </div>
      </section>

      <section id="faq">
        <div class="hr-section-head">
          <h2>Quick Answers for HR &amp; Hiring Teams</h2>
          <p>Click any question to expand or collapse the summary.</p>
        </div>
        <div class="hr-faq-grid">
          ${FAQS.map(
            (f, idx) => `
            <button class="hr-faq-card" data-faq="${idx}">
              <div class="hr-faq-q">
                <span>${f.q}</span>
                <span style="color:var(--teal);">${state.openFaq[idx] ? "−" : "+"}</span>
              </div>
              ${state.openFaq[idx] ? `<p class="hr-faq-a">${f.a}</p>` : ""}
            </button>
          `
          ).join("")}
        </div>
      </section>
    `;

    // Bind events
    root.querySelectorAll(".hr-story-tab").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.selectedStoryId = btn.dataset.story;
        render();
      });
    });

    root.querySelectorAll("[data-toggle-story]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.toggleStates[btn.dataset.toggleStory] = btn.dataset.val === "after";
        render();
      });
    });

    const ecomToggle = root.querySelector("#hr-ecom-toggle");
    if (ecomToggle) {
      ecomToggle.addEventListener("click", () => {
        state.ecomFixEnabled = !state.ecomFixEnabled;
        render();
      });
    }

    const repSlider = root.querySelector("#hr-reports-slider");
    if (repSlider) {
      repSlider.addEventListener("input", (e) => {
        state.weeklyReports = Number(e.target.value);
        render();
      });
    }

    root.querySelectorAll("[data-faq]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = btn.dataset.faq;
        state.openFaq[idx] = !state.openFaq[idx];
        render();
      });
    });

    const copyBtn = root.querySelector("#hr-copy-email");
    if (copyBtn) {
      copyBtn.addEventListener("click", () => {
        if (navigator.clipboard) navigator.clipboard.writeText("santianghu@gmail.com");
        copyBtn.textContent = "✓ Email Copied!";
        setTimeout(() => (copyBtn.textContent = "Copy Email: santianghu@gmail.com"), 1600);
      });
    }
  }

  document.getElementById("hr-print-btn").addEventListener("click", () => window.print());
  render();
})();
