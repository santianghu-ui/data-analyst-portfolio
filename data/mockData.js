/**
 * Mock Datasets & Portfolio Configuration
 * ---------------------------------------------------------------------------
 * Tailored to the professional profile of Santiago Angarita Hurtado.
 * Interactive figures are illustrative mock datasets designed to showcase
 * production-style analytics products for senior stakeholders.
 */

window.PORTFOLIO_DATA = (function () {
  const DEFAULT_PROFILE = {
    name: "Santiago Angarita Hurtado",
    initials: "SA",
    title: "Senior Data Analyst · E-Commerce, Attribution & Growth",
    tagline:
      "Graduate in International Marketing & Logistics (Universidad de La Sabana) leading cross-channel reporting infrastructure, GTM/GA4 measurement frameworks, and attribution analytics for global enterprise accounts including Stellantis NV, Google, HP, and Telefónica.",
    location: "Colombia · Remote (Americas & Global)",
    experience: "5+ Years Enterprise & Agency Analytics",
    languages: "Spanish (Native) · English (Native) · French (Advanced)",
    phone: "+57 3508861649",
    email: "santianghu@gmail.com",
    linkedin: "https://linkedin.com/in/santiago-angarita-hurtado/",
    education: "International Marketing & Logistics Manager — Universidad de La Sabana (2017–2021)",
    certifications: [
      "Google Analytics Certification — Google",
      "OneTrust Certified Privacy Professional — OneTrust",
      "Certified Marketer Level 1 (CM1) — General Assembly"
    ],
    stack: [
      "GA4 & GTM",
      "Adobe Analytics",
      "Domo",
      "Looker Studio & Power BI",
      "SQL & Excel",
      "TikTok Ads & Business Manager",
      "CRM & Affiliate",
      "CRO & Privacy (OneTrust)"
    ],
    availability: "Senior Data Analyst @ Huge Inc (01/2025 – Present)"
  };

  const EXPERIENCE_TIMELINE = [
    {
      company: "Huge Inc",
      role: "Senior Data Analyst",
      period: "01/2025 – Present",
      location: "Remote",
      highlights: [
        "Lead reporting, measurement, and analytics workstreams for Stellantis NV and Google (Ads Format Framework & Chrome System UX).",
        "Stellantis NV: Cross-channel media performance dashboards spanning newsletters, blogs, TV, and programmatic placements (including NBC & Super Bowl buys).",
        "Google: Analyze internal resource efficiency, time savings, and tool utilization; author GTM/GA4 measurement plans and extraction queries."
      ]
    },
    {
      company: "McCann Worldgroup",
      role: "Senior Digital Specialist",
      period: "2023 – 12/2024",
      location: "Miami, FL · Remote",
      highlights: [
        "Drove a +20% YoY increase in ROI and ROAS across SEM, SEO, CRM, and programmatic campaigns.",
        "Implemented advanced attribution models for budget allocation and built interactive Domo & Adobe Analytics dashboards."
      ]
    },
    {
      company: "Astound Commerce",
      role: "Senior Data Analyst",
      period: "01/2023 – 08/2023",
      location: "Bogotá · Remote",
      highlights: [
        "Delivered e-commerce data analysis across website traffic, customer behavior, and sales using SQL, Excel, and BI tools."
      ]
    },
    {
      company: "Telefónica",
      role: "Tagging Specialist (E-commerce)",
      period: "07/2022 – 01/2023",
      location: "Bogotá, Colombia",
      highlights: [
        "Built GTM tagging strategies and GA attribution web flows; designed Looker Studio & Power BI reporting for inbound e-commerce."
      ]
    },
    {
      company: "HP Inc.",
      role: "Marketing Business Analyst",
      period: "07/2021 – 07/2022",
      location: "Bogotá, Colombia",
      highlights: [
        "Produced multi-market campaign reporting across 6 LATAM countries and Canada, plus marketplace strategy (Meli, Magalu, B2W, Amazon)."
      ]
    }
  ];

  const IMPACT_METRICS = [
    {
      label: "Proven ROI & ROAS Lift",
      value: "+20% YoY",
      delta: "McCann Worldgroup",
      context: "Achieved via advanced attribution modeling across SEM, SEO, CRM & programmatic"
    },
    {
      label: "Enterprise Accounts Led",
      value: "Stellantis & Google",
      delta: "Huge Inc · Current",
      context: "Cross-channel media (NBC/Super Bowl) & internal UX/tool efficiency measurement"
    },
    {
      label: "Multi-Market Coverage",
      value: "7 Countries",
      delta: "6 LATAM + Canada",
      context: "Category, brand & marketplace analytics (Meli, Magalu, B2W, Amazon) at HP"
    },
    {
      label: "Privacy & Measurement",
      value: "OneTrust + GA4",
      delta: "3x Certified",
      context: "Privacy-first GTM tagging, consent governance, and multilingual stakeholder delivery"
    }
  ];

  const PRODUCTS = [
    {
      id: "overview",
      navLabel: "Portfolio Hub",
      category: "All",
      stakeholders: ["All Stakeholders"],
      shortDesc: "Executive profile, career timeline, certifications, and interactive product catalog."
    },
    {
      id: "executive-dashboard",
      navLabel: "Executive Data Dashboard",
      title: "Multi-Market & Marketplace Revenue Command Center",
      category: "BI & Executive Dashboards",
      stakeholders: ["VP of Growth", "Finance / CFO", "Executive"],
      impactBadge: "7-Country Visibility",
      tools: ["Domo", "Looker Studio", "Power BI", "SQL"],
      problem:
        "Regional and enterprise leads lacked unified visibility across LATAM marketplaces (Meli, Magalu, B2W, Amazon), North America DTC, and finance targets.",
      solution:
        "Built a unified executive command center tracking net revenue vs. plan, cohort retention, and category unit economics with SQL auditability.",
      shortDesc:
        "Multi-region revenue vs. plan (LATAM, NA/Canada, EMEA), 6-month cohort retention heatmap, and SQL model inspector."
    },
    {
      id: "ecommerce-funnel",
      navLabel: "E-Commerce Funnels",
      title: "DTC & Marketplace Conversion Funnel & CRO Simulator",
      category: "Product & E-Commerce",
      stakeholders: ["E-Commerce Lead", "VP of Growth", "Product"],
      impactBadge: "CRO & UX Recovery",
      tools: ["GA4", "GTM", "Adobe Analytics", "CRO"],
      problem:
        "High mobile acquisition spend was leaking at checkout and tagging gaps obscured which device and channel segments drove cart abandonment.",
      solution:
        "Structured GTM/GA4 funnel tagging across product views, cart, and checkout steps, paired with a live What-If CRO lift simulator.",
      shortDesc:
        "Step-by-step e-commerce waterfall segmented by device/channel with live What-If CRO revenue recovery sliders."
    },
    {
      id: "crm-reports",
      navLabel: "CRM & Attribution Reports",
      title: "CRM Pipeline, Retention & Multi-Touch Attribution",
      category: "RevOps & CRM",
      stakeholders: ["RevOps / Sales", "VP of Growth"],
      impactBadge: "+20% YoY ROI/ROAS",
      tools: ["CRM Analytics", "Markov Attribution", "SQL", "Domo"],
      problem:
        "Last-touch reporting undervalued upper-funnel SEO, content, and CRM nurture while hiding stage bottlenecks in enterprise pipelines.",
      solution:
        "Implemented multi-touch attribution comparisons across SEM, SEO, CRM, and programmatic alongside automated pipeline health signals.",
      shortDesc:
        "Stage SLA bottlenecks, 4-model attribution comparison (Markov, First, Last, Linear), and account signal inspector."
    },
    {
      id: "report-automation",
      navLabel: "Report Automations",
      title: "Automated Slide Deck & Report Builder Studio",
      category: "Analytics Engineering",
      stakeholders: ["Marketing Ops", "Executive", "Data Engineering"],
      impactBadge: "Time Savings & Tool ROI",
      tools: ["Google Slides Automation", "GA4 & GTM", "SQL Queries", "OneTrust QA"],
      problem:
        "Cross-functional stakeholder teams lost hours each week pulling CSVs and manually formatting recurring decks for UX, web traffic, and CRM reviews.",
      solution:
        "Built an automated template + data source report builder that compiles validated CSV extracts into presentation-ready stakeholder slide decks.",
      shortDesc:
        "Template & data source upload builder generating Google Slides-style decks for Digital UX, Web Traffic, and CRM Performance."
    },
    {
      id: "paid-media",
      navLabel: "Paid Media & ROAS",
      title: "Cross-Channel Paid Media & Programmatic ROAS Lab",
      category: "Performance Marketing",
      stakeholders: ["VP of Growth", "Marketing Ops", "Finance / CFO"],
      impactBadge: "TV, Programmatic & Social",
      tools: ["Business Manager", "TikTok Ads", "Adobe Analytics", "Programmatic"],
      problem:
        "Media mixes spanning NBC/Super Bowl TV buys, programmatic, newsletters, blogs, Meta, and TikTok required true incremental ROAS calibration.",
      solution:
        "Unified cross-channel media dashboards contrasting platform-reported ROAS against incremental lift with a saturation-aware budget optimizer.",
      shortDesc:
        "Programmatic, TV, Social (Meta/TikTok), Newsletter & Search ROAS comparison with live budget reallocation sliders."
    },
    {
      id: "growth-strategy",
      navLabel: "Growth & Green Strategy Lab",
      title: "Growth Hacking, CRO & Sustainable Strategy Matrix",
      category: "Growth & Experimentation",
      stakeholders: ["VP of Growth", "Product", "E-Commerce Lead"],
      impactBadge: "CRO + Sustainability",
      tools: ["CRO Testing", "ICE Scoring", "CAC Payback", "Green UX"],
      problem:
        "Growth, UX, and sustainability initiatives needed rigorous statistical prioritization grounded in conversion lift and CAC payback.",
      solution:
        "Built an experimentation registry with 95% confidence intervals, channel CAC payback curves, and an interactive ICE growth roadmap.",
      shortDesc:
        "A/B test statistical readout, 12-month CAC payback curves, and ICE matrix featuring CRO & green e-commerce experiments."
    }
  ];

  // -------------------------------------------------------------------------
  // PRODUCT 1: Executive Dashboard Mock Data
  // -------------------------------------------------------------------------
  const EXEC_MONTHLY_SERIES = [
    { month: "Jan", region: { NA: 390, LATAM: 225, EMEA: 145, APAC: 85 }, target: 810, customers: 3180, nrr: 112, cac: 395, ltv: 2140 },
    { month: "Feb", region: { NA: 412, LATAM: 238, EMEA: 152, APAC: 92 }, target: 850, customers: 3290, nrr: 113, cac: 388, ltv: 2180 },
    { month: "Mar", region: { NA: 448, LATAM: 256, EMEA: 164, APAC: 98 }, target: 910, customers: 3440, nrr: 114, cac: 380, ltv: 2230 },
    { month: "Apr", region: { NA: 440, LATAM: 268, EMEA: 169, APAC: 104 }, target: 940, customers: 3560, nrr: 115, cac: 376, ltv: 2270 },
    { month: "May", region: { NA: 478, LATAM: 289, EMEA: 181, APAC: 112 }, target: 990, customers: 3730, nrr: 116, cac: 368, ltv: 2320 },
    { month: "Jun", region: { NA: 512, LATAM: 308, EMEA: 192, APAC: 119 }, target: 1050, customers: 3910, nrr: 117, cac: 362, ltv: 2380 },
    { month: "Jul", region: { NA: 528, LATAM: 324, EMEA: 198, APAC: 124 }, target: 1090, customers: 4060, nrr: 117, cac: 358, ltv: 2410 },
    { month: "Aug", region: { NA: 556, LATAM: 342, EMEA: 209, APAC: 132 }, target: 1150, customers: 4230, nrr: 118, cac: 352, ltv: 2470 },
    { month: "Sep", region: { NA: 594, LATAM: 368, EMEA: 224, APAC: 141 }, target: 1220, customers: 4450, nrr: 119, cac: 345, ltv: 2530 },
    { month: "Oct", region: { NA: 625, LATAM: 392, EMEA: 236, APAC: 149 }, target: 1290, customers: 4670, nrr: 120, cac: 340, ltv: 2590 },
    { month: "Nov", region: { NA: 672, LATAM: 425, EMEA: 254, APAC: 162 }, target: 1380, customers: 4920, nrr: 121, cac: 334, ltv: 2660 },
    { month: "Dec", region: { NA: 710, LATAM: 452, EMEA: 268, APAC: 174 }, target: 1460, customers: 5190, nrr: 122, cac: 328, ltv: 2740 }
  ];

  const EXEC_COHORTS = [
    { cohort: "2026 Q1 (Jan)", size: 420, retention: [100, 94, 89, 86, 84, 83, 82] },
    { cohort: "2026 Q1 (Feb)", size: 448, retention: [100, 95, 91, 88, 86, 85, null] },
    { cohort: "2026 Q1 (Mar)", size: 482, retention: [100, 96, 92, 90, 89, null, null] },
    { cohort: "2026 Q2 (Apr)", size: 465, retention: [100, 95, 92, 90, null, null, null] },
    { cohort: "2026 Q2 (May)", size: 528, retention: [100, 97, 94, null, null, null, null] },
    { cohort: "2026 Q2 (Jun)", size: 564, retention: [100, 98, null, null, null, null, null] }
  ];

  const EXEC_SEGMENTS = [
    { segment: "DTC Flagship Store (US / CA / LATAM)", accounts: 4120, arr: 7840000, growth: 31.4, nrr: 124, margin: 82, churn: 3.2 },
    { segment: "LATAM Marketplaces (Meli / Magalu / B2W / Amazon)", accounts: 920, arr: 5420000, growth: 28.6, nrr: 118, margin: 76, churn: 4.8 },
    { segment: "B2B & Affiliate Partner Portal", accounts: 150, arr: 2960000, growth: 22.1, nrr: 129, margin: 85, churn: 2.1 }
  ];

  // -------------------------------------------------------------------------
  // PRODUCT 2: E-Commerce Funnel Mock Data
  // -------------------------------------------------------------------------
  const ECOM_FUNNELS = {
    all: {
      sessions: 420000,
      productView: 256200,
      addToCart: 71736,
      checkoutStart: 41607,
      paymentInfo: 28709,
      purchase: 22680,
      aov: 118
    },
    desktop: {
      sessions: 168000,
      productView: 114240,
      addToCart: 34272,
      checkoutStart: 22620,
      paymentInfo: 17191,
      purchase: 14612,
      aov: 132
    },
    mobile: {
      sessions: 210000,
      productView: 115500,
      addToCart: 28875,
      checkoutStart: 13860,
      paymentInfo: 7900,
      purchase: 5451,
      aov: 96
    },
    app: {
      sessions: 42000,
      productView: 26460,
      addToCart: 8589,
      checkoutStart: 5127,
      paymentInfo: 3618,
      purchase: 2617,
      aov: 124
    }
  };

  const ECOM_CHANNEL_MODIFIERS = {
    all: 1.0,
    paid_social: 0.81,
    paid_search: 1.21,
    organic: 1.14,
    email_sms: 1.48
  };

  const ECOM_FRICTION_REASONS = [
    { reason: "Unexpected shipping & duties revealed at Step 2", share: 36, device: "Mobile Web", estLoss: 62400 },
    { reason: "Forced registration before guest checkout", share: 24, device: "All Devices", estLoss: 41800 },
    { reason: "GTM consent / tag latency delaying express wallets", share: 19, device: "Mobile Web / iOS", estLoss: 33100 },
    { reason: "Coupon field leakage sending shoppers off-site", share: 12, device: "Desktop", estLoss: 19200 },
    { reason: "LATAM local card 3DS / installment friction", share: 9, device: "LATAM Regional", estLoss: 14600 }
  ];

  // -------------------------------------------------------------------------
  // PRODUCT 3: CRM & Attribution Mock Data
  // -------------------------------------------------------------------------
  const CRM_STAGES = [
    { stage: "MQL (Inbound / CRM)", count: 1840, value: 0, avgDays: 3.1, benchmarkDays: 4.0, convNext: 45 },
    { stage: "SQL (Qualified)", count: 828, value: 19870000, avgDays: 8.2, benchmarkDays: 7.0, convNext: 58 },
    { stage: "Discovery / Audit", count: 480, value: 12000000, avgDays: 13.8, benchmarkDays: 11.0, convNext: 53 },
    { stage: "Proposal / Legal", count: 254, value: 6858000, avgDays: 19.4, benchmarkDays: 12.0, convNext: 46 },
    { stage: "Closed-Won", count: 117, value: 3276000, avgDays: 44.5, benchmarkDays: 34.0, convNext: 100 }
  ];

  const CRM_ATTRIBUTION = {
    markov: [
      { channel: "SEM (High-Intent Search)", pipeline: 5640000, closedWon: 942000, share: 28.8 },
      { channel: "SEO & Organic Content", pipeline: 4920000, closedWon: 812000, share: 24.8 },
      { channel: "CRM Lifecycle & Nurture", pipeline: 3890000, closedWon: 648000, share: 19.8 },
      { channel: "Programmatic & Display", pipeline: 3180000, closedWon: 524000, share: 16.0 },
      { channel: "Affiliate & Partner Media", pipeline: 2240000, closedWon: 350000, share: 10.6 }
    ],
    first_touch: [
      { channel: "SEO & Organic Content", pipeline: 6850000, closedWon: 1110000, share: 33.9 },
      { channel: "Programmatic & Display", pipeline: 5120000, closedWon: 820000, share: 25.0 },
      { channel: "Affiliate & Partner Media", pipeline: 3640000, closedWon: 580000, share: 17.7 },
      { channel: "SEM (High-Intent Search)", pipeline: 2740000, closedWon: 486000, share: 14.8 },
      { channel: "CRM Lifecycle & Nurture", pipeline: 1520000, closedWon: 280000, share: 8.6 }
    ],
    last_touch: [
      { channel: "SEM (High-Intent Search)", pipeline: 6420000, closedWon: 1180000, share: 36.0 },
      { channel: "CRM Lifecycle & Nurture", pipeline: 5380000, closedWon: 910000, share: 27.8 },
      { channel: "SEO & Organic Content", pipeline: 3740000, closedWon: 560000, share: 17.1 },
      { channel: "Affiliate & Partner Media", pipeline: 2450000, closedWon: 376000, share: 11.5 },
      { channel: "Programmatic & Display", pipeline: 1880000, closedWon: 250000, share: 7.6 }
    ],
    linear: [
      { channel: "SEM (High-Intent Search)", pipeline: 4920000, closedWon: 820000, share: 25.0 },
      { channel: "SEO & Organic Content", pipeline: 4720000, closedWon: 786000, share: 24.0 },
      { channel: "CRM Lifecycle & Nurture", pipeline: 4120000, closedWon: 688000, share: 21.0 },
      { channel: "Programmatic & Display", pipeline: 3560000, closedWon: 589000, share: 18.0 },
      { channel: "Affiliate & Partner Media", pipeline: 2550000, closedWon: 393000, share: 12.0 }
    ]
  };

  const CRM_DEALS = [
    { account: "Andes Mobility Group", tier: "Enterprise", stage: "Proposal / Legal", amount: 185000, daysInStage: 28, owner: "S. Angarita", risk: "High", signal: "Media stakeholder changed roles; 16 days without exec touch" },
    { account: "Pacific Cloud Systems", tier: "Enterprise", stage: "Discovery / Audit", amount: 240000, daysInStage: 11, owner: "L. Mendoza", risk: "Healthy", signal: "GA4/GTM audit approved; 4 active cross-team champions" },
    { account: "Mercado Retail Latam", tier: "Mid-Market", stage: "Proposal / Legal", amount: 78000, daysInStage: 24, owner: "C. Rivera", risk: "High", signal: "OneTrust privacy addendum pending legal review" },
    { account: "NovaGreen Energy", tier: "Enterprise", stage: "SQL (Qualified)", amount: 145000, daysInStage: 16, owner: "L. Mendoza", risk: "Medium", signal: "Attribution walkthrough completed; awaiting CFO sign-off" },
    { account: "Lumina Beauty DTC", tier: "Mid-Market", stage: "Proposal / Legal", amount: 64000, daysInStage: 7, owner: "A. Morales", risk: "Healthy", signal: "Verbal approval on Domo dashboard scope; MSA sent" },
    { account: "Veloce Auto Commerce", tier: "Enterprise", stage: "Discovery / Audit", amount: 210000, daysInStage: 21, owner: "S. Angarita", risk: "Medium", signal: "Need ROI projection for TV + programmatic attribution" },
    { account: "Iberia Telecom Partner", tier: "Mid-Market", stage: "SQL (Qualified)", amount: 52000, daysInStage: 19, owner: "A. Morales", risk: "High", signal: "2 rescheduled workshops; low CRM email engagement" }
  ];

  // -------------------------------------------------------------------------
  // PRODUCT 4: Report Automation & Measurement Pipeline Mock Data
  // -------------------------------------------------------------------------
  const AUTOMATION_NODES = [
    {
      id: "sources",
      step: "01",
      title: "GTM & GA4 Events",
      subtitle: "Web, Mobile, Adobe Analytics & OneTrust Consent",
      sla: "99.9% Tag Integrity",
      latency: "Real-Time",
      rows: "2.4M events/day",
      status: "Healthy",
      details: "Standardized Google Tag Manager dataLayer events paired with OneTrust consent flags and Adobe Analytics eVars.",
      checks: ["OneTrust consent state enforced before firing", "GTM server-side deduplication active", "Zero orphaned purchase_id events"]
    },
    {
      id: "ingest",
      step: "02",
      title: "Multi-Source Extract",
      subtitle: "GA4 BigQuery, Meta, TikTok, TV & Marketplace APIs",
      sla: "06:15 UTC SLA",
      latency: "6m 10s",
      rows: "1.9M clean rows",
      status: "Healthy",
      details: "Scheduled SQL extraction queries pulling ad spend, NBC/Super Bowl TV flight logs, newsletters, and Meli/Amazon sales.",
      checks: ["Zero duplicate campaign primary keys", "LATAM & NA currencies normalized to USD", "UTM taxonomy compliance > 99.4%"]
    },
    {
      id: "dbt",
      step: "03",
      title: "Measurement Marts",
      subtitle: "SQL Attribution, Tool Utilization & Time-Savings Models",
      sla: "06:30 UTC SLA",
      latency: "7m 45s",
      rows: "38 models built",
      status: "Healthy",
      details: "Modular SQL transformations linking campaign creative, Chrome/Ads tool telemetry, and client revenue goals.",
      checks: ["not_null & unique tests: 112/112 passed", "Cross-channel spend within $10 of finance", "Stakeholder team hours-saved tracked"]
    },
    {
      id: "qa",
      step: "04",
      title: "Privacy & QA Gate",
      subtitle: "PII Scrubbing, OneTrust Audit & Anomaly Checks",
      sla: "Zero Silent Failures",
      latency: "1m 15s",
      rows: "24 assertions",
      status: "Healthy",
      details: "Automated validation blocking delivery if consent rates shift unexpectedly, spend spikes >3 sigma, or tag firing drops.",
      checks: ["Zero unhashed PII in reporting tables", "Funnel monotonicity verified", "Freshness < 2 hours verified"]
    },
    {
      id: "delivery",
      step: "05",
      title: "BI & Exec Delivery",
      subtitle: "Domo, Looker Studio, Power BI & Client Decks",
      sla: "07:00 AM Local",
      latency: "0m 40s",
      rows: "6 stakeholder hubs",
      status: "Healthy",
      details: "Refreshes executive Domo/Looker/Power BI dashboards and compiles concise Monday summary bullets for client presentations.",
      checks: ["Stellantis & Google weekly insight brief", "LATAM 6-country + Canada HP-style pack", "Automated Slack KPI delta alerts"]
    }
  ];

  // -------------------------------------------------------------------------
  // PRODUCT 5: Paid Media & ROAS Mock Data
  // -------------------------------------------------------------------------
  const PAID_CHANNELS = [
    {
      id: "tv_prog",
      name: "Programmatic & TV (NBC / Super Bowl)",
      spend: 92000,
      impressions: 12400000,
      clicks: 98000,
      conversions: 2150,
      revenuePlatform: 344000,
      incrementalFactor: 1.16,
      saturationAlpha: 0.82,
      frequency: 2.3,
      fatigueRisk: "Low"
    },
    {
      id: "sem",
      name: "SEM / Paid Search (GSC + Shopping)",
      spend: 74000,
      impressions: 2100000,
      clicks: 109200,
      conversions: 3120,
      revenuePlatform: 421200,
      incrementalFactor: 0.72,
      saturationAlpha: 0.66,
      frequency: 1.7,
      fatigueRisk: "Low"
    },
    {
      id: "meta",
      name: "Meta Business Manager (Social Paid)",
      spend: 68000,
      impressions: 8900000,
      clicks: 124600,
      conversions: 2340,
      revenuePlatform: 315900,
      incrementalFactor: 0.81,
      saturationAlpha: 0.74,
      frequency: 3.5,
      fatigueRisk: "Medium"
    },
    {
      id: "tiktok",
      name: "TikTok Ads (Creator & Spark)",
      spend: 36000,
      impressions: 7200000,
      clicks: 93600,
      conversions: 990,
      revenuePlatform: 123750,
      incrementalFactor: 1.22,
      saturationAlpha: 0.85,
      frequency: 2.0,
      fatigueRisk: "Low"
    },
    {
      id: "newsletters",
      name: "Newsletters & Branded Blogs",
      spend: 24000,
      impressions: 1950000,
      clicks: 54600,
      conversions: 810,
      revenuePlatform: 109350,
      incrementalFactor: 1.19,
      saturationAlpha: 0.84,
      frequency: 1.6,
      fatigueRisk: "Low"
    },
    {
      id: "affiliate",
      name: "Affiliate Marketing & Marketplace Ads",
      spend: 31000,
      impressions: 3400000,
      clicks: 68000,
      conversions: 1290,
      revenuePlatform: 167700,
      incrementalFactor: 0.64,
      saturationAlpha: 0.63,
      frequency: 4.2,
      fatigueRisk: "High"
    }
  ];

  // -------------------------------------------------------------------------
  // PRODUCT 6: Growth Strategy & Experiments Mock Data
  // -------------------------------------------------------------------------
  const EXPERIMENTS = [
    {
      id: "EXP-104",
      name: "Express Wallet + 2-Step Mobile Checkout (CRO)",
      lever: "Monetization",
      status: "Winner - Shipped",
      sampleSize: 48200,
      controlConv: 4.2,
      variantConv: 5.4,
      ciLow: 18.4,
      ciHigh: 38.8,
      pValue: 0.0004,
      estAnnualImpact: "+$860K ARR",
      memo: "Mobile checkout completion rose +28.6% relative after removing redundant shipping fields and prioritizing digital wallets."
    },
    {
      id: "EXP-109",
      name: "Carbon-Neutral Delivery Badge & Green Packaging Toggle",
      lever: "Retention",
      status: "Winner - Shipped",
      sampleSize: 34600,
      controlConv: 5.1,
      variantConv: 6.1,
      ciLow: 10.2,
      ciHigh: 29.4,
      pValue: 0.0018,
      estAnnualImpact: "+19.6% Repeat Rate",
      memo: "Aligned with sustainability strategy: eco-conscious buyers showed +19.6% higher 60-day repeat purchase rate and higher NPS."
    },
    {
      id: "EXP-112",
      name: "OneTrust Transparent Consent Banner UX Redesign",
      lever: "Activation",
      status: "Winner - Shipped",
      sampleSize: 52400,
      controlConv: 64.0,
      variantConv: 76.8,
      ciLow: 14.5,
      ciHigh: 25.5,
      pValue: 0.0002,
      estAnnualImpact: "+20% Observed Signal",
      memo: "Clear privacy value copy lifted opt-in analytics consent by +12.8 pts, restoring GA4 attribution accuracy while staying 100% compliant."
    },
    {
      id: "EXP-115",
      name: "Marketplace Bundle Pricing (Meli & Amazon LATAM)",
      lever: "Monetization",
      status: "Inconclusive",
      sampleSize: 22100,
      controlConv: 3.9,
      variantConv: 3.8,
      ciLow: -9.8,
      ciHigh: 3.2,
      pValue: 0.184,
      estAnnualImpact: "Neutral Margin",
      memo: "Higher AOV was offset by marketplace commission tiers. Recommended testing only on high-margin accessories."
    },
    {
      id: "EXP-118",
      name: "TikTok Creator Whitelisting vs Studio Creative",
      lever: "Acquisition",
      status: "Running",
      sampleSize: 16800,
      controlConv: 1.9,
      variantConv: 2.42,
      ciLow: 7.4,
      ciHigh: 47.2,
      pValue: 0.014,
      estAnnualImpact: "Est. -21% CPA",
      memo: "Trending positive at 98.6% confidence; holding for full 14-day attribution window before scaling budget."
    },
    {
      id: "EXP-121",
      name: "Mandatory Phone Gate on Inbound E-Commerce Lead Form",
      lever: "Acquisition",
      status: "Loss - Reverted",
      sampleSize: 16400,
      controlConv: 11.4,
      variantConv: 7.9,
      ciLow: -38.2,
      ciHigh: -23.1,
      pValue: 0.0001,
      estAnnualImpact: "Prevented -$410K Loss",
      memo: "Reverted in 5 days. Phone requirement cut form completions by 30.7% without improving qualified pipeline conversion."
    }
  ];

  const GROWTH_ROADMAP = [
    { id: "G-01", initiative: "NBC / Programmatic Geo-Holdout Incrementality Test", lever: "Acquisition", impact: 9, confidence: 8, ease: 7, owner: "Analytics + Media", quarter: "Q1" },
    { id: "G-02", initiative: "Eco-Consolidated Shipping Incentive (Green Strategy)", lever: "Retention", impact: 8, confidence: 9, ease: 8, owner: "E-Com + Sustainability", quarter: "Q1" },
    { id: "G-03", initiative: "Server-Side GTM + GA4 Event Deduplication Upgrade", lever: "Activation", impact: 9, confidence: 9, ease: 6, owner: "Tagging & Analytics", quarter: "Q1" },
    { id: "G-04", initiative: "LATAM 6-Country Marketplace Price Elasticity Model", lever: "Monetization", impact: 8, confidence: 7, ease: 6, owner: "Regional BI", quarter: "Q2" },
    { id: "G-05", initiative: "Internal Stakeholder BI Self-Serve Adoption Program", lever: "Activation", impact: 8, confidence: 8, ease: 8, owner: "Analytics Enablement", quarter: "Q2" }
  ];

  const PAYBACK_CURVES = [
    { channel: "SEO & GSC Organic", cac: 175, monthlyGrossMargin: 66, monthsToPayback: 2.7, ltv12: 792 },
    { channel: "CRM / Lifecycle", cac: 90, monthlyGrossMargin: 58, monthsToPayback: 1.6, ltv12: 696 },
    { channel: "SEM / Paid Search", cac: 320, monthlyGrossMargin: 69, monthsToPayback: 4.6, ltv12: 828 },
    { channel: "Meta & TikTok Paid", cac: 390, monthlyGrossMargin: 64, monthsToPayback: 6.1, ltv12: 768 },
    { channel: "Programmatic / TV", cac: 460, monthlyGrossMargin: 72, monthsToPayback: 6.4, ltv12: 864 }
  ];

  // -------------------------------------------------------------------------
  // PRODUCT 4B: Automated Report Builder Mock Templates, Sources & 3 Reports
  // -------------------------------------------------------------------------
  const REPORT_TEMPLATES = [
    {
      id: "tpl_ux",
      name: "UX_Resource_Efficiency_Deck.pptx",
      format: "PPTX · 12 Slides",
      size: "2.4 MB",
      blocks: ["Executive KPI Strip", "Team Adoption Bars", "Time-Savings Table", "Action Memos"]
    },
    {
      id: "tpl_web",
      name: "GA4_Web_Traffic_Scorecard.pdf",
      format: "PDF · Executive Brief",
      size: "1.8 MB",
      blocks: ["Traffic & CVR Hero", "Channel Acquisition Mix", "Landing Page Table", "Tag QA Stamp"]
    },
    {
      id: "tpl_crm",
      name: "CRM_Pipeline_Performance_Pack.html",
      format: "HTML · Interactive Brief",
      size: "940 KB",
      blocks: ["Pipeline Velocity KPIs", "Stage Conversion Bars", "At-Risk Deals Table", "Next-Step Playbook"]
    }
  ];

  const REPORT_DATA_SOURCES = [
    {
      id: "src_ux",
      name: "ux_resources_utilization_nov.csv",
      rows: 1420,
      size: "312 KB",
      freshness: "Synced 14m ago",
      columns: ["team_name", "tool_module", "weekly_active_pct", "hours_saved_wk", "cycle_time_delta"],
      reportType: "digital_ux"
    },
    {
      id: "src_web",
      name: "ga4_gtm_web_traffic_weekly.csv",
      rows: 48600,
      size: "4.1 MB",
      freshness: "Synced 22m ago",
      columns: ["channel_group", "sessions", "engaged_pct", "conversions", "cvr_pct", "revenue_usd"],
      reportType: "web_traffic"
    },
    {
      id: "src_crm",
      name: "crm_pipeline_performance_q4.csv",
      rows: 3840,
      size: "890 KB",
      freshness: "Synced 8m ago",
      columns: ["stage_name", "deals_count", "pipeline_usd", "avg_days_in_stage", "win_rate_pct"],
      reportType: "crm_performance"
    }
  ];

  const REPORT_BLUEPRINTS = {
    digital_ux: {
      typeId: "digital_ux",
      typeLabel: "Digital UX Resources Usage",
      badgeClass: "badge-blue",
      title: "Digital UX Resources & Tool Efficiency Report",
      subtitle: "Internal stakeholder tool utilization, sprint velocity, and time savings across Ads Format & Chrome UX teams",
      kpis: [
        { label: "Active Tool Adoption", value: "88.4%", delta: "+14.2 pts QoQ" },
        { label: "Team Hours Reclaimed", value: "312 hrs/mo", delta: "+24% vs Target" },
        { label: "Asset Reuse Rate", value: "74.0%", delta: "+18% QoQ" },
        { label: "Design-to-QA Cycle", value: "3.2 days", delta: "-1.9 days faster" }
      ],
      chartTitle: "Weekly Resource Adoption (%) by Stakeholder Team",
      bars: [
        { label: "Chrome System UX Squad", value: 94, display: "94% adopted · 118 hrs/mo saved", color: "#38bdf8" },
        { label: "Ads Format Framework", value: 91, display: "91% adopted · 96 hrs/mo saved", color: "#2563eb" },
        { label: "Design Systems & Tokens", value: 86, display: "86% adopted · 54 hrs/mo saved", color: "#0d9488" },
        { label: "Localized Creative Ops", value: 78, display: "78% adopted · 44 hrs/mo saved", color: "#7c3aed" }
      ],
      tableHeaders: ["Stakeholder Team", "Primary Tool Module", "Adoption %", "Hours Saved / Mo", "QA Error Reduction"],
      tableRows: [
        ["Chrome System UX", "Component Library & Telemetry", "94.2%", "118 hrs", "-42%"],
        ["Ads Format Framework", "Interactive Spec Validator", "91.0%", "96 hrs", "-38%"],
        ["Design Systems", "Figma-to-Token Sync", "86.4%", "54 hrs", "-31%"],
        ["Creative Localization", "Automated Asset Checker", "78.1%", "44 hrs", "-26%"]
      ],
      takeaways: [
        "Chrome System UX and Ads Format Framework exceeded the 90% adoption milestone, reclaiming 214 combined hours/month.",
        "Standardized spec templates cut handoff QA rework by 38% across global stakeholder squads.",
        "Next Sprint Focus: Onboard Regional Creative Ops teams onto the automated asset checker to lift adoption above 85%."
      ]
    },
    web_traffic: {
      typeId: "web_traffic",
      typeLabel: "Web Traffic Performance",
      badgeClass: "badge-green",
      title: "Omnichannel Web Traffic & Conversion Performance Report",
      subtitle: "GA4 & GTM-verified sessions, engagement rate, conversion velocity, and revenue attribution across markets",
      kpis: [
        { label: "Total Qualified Sessions", value: "420,400", delta: "+16.8% MoM" },
        { label: "Engaged Session Rate", value: "68.4%", delta: "+4.1 pts MoM" },
        { label: "Blended Site CVR", value: "5.40%", delta: "+0.62 pts MoM" },
        { label: "Attributed Web Revenue", value: "$2.68M", delta: "+19.4% MoM" }
      ],
      chartTitle: "Traffic Volume & Conversion Share by Acquisition Channel",
      bars: [
        { label: "Organic Search (SEO + GSC)", value: 84, display: "148,200 sessions · 6.1% CVR", color: "#059669" },
        { label: "Paid Search (SEM / Shopping)", value: 68, display: "112,400 sessions · 6.5% CVR", color: "#2563eb" },
        { label: "Paid Social (Meta & TikTok)", value: 56, display: "94,800 sessions · 3.4% CVR", color: "#7c3aed" },
        { label: "CRM Email & Direct", value: 42, display: "65,000 sessions · 7.2% CVR", color: "#d97706" }
      ],
      tableHeaders: ["Channel Group", "Sessions", "Engagement Rate", "Conversion Rate", "Attributed Revenue"],
      tableRows: [
        ["Organic Search (SEO + GSC)", "148,200", "74.2%", "6.10%", "$984,600"],
        ["Paid Search (SEM / Shopping)", "112,400", "69.5%", "6.52%", "$864,200"],
        ["Paid Social (Meta & TikTok)", "94,800", "58.1%", "3.42%", "$382,400"],
        ["CRM Email & Direct", "65,000", "77.8%", "7.18%", "$448,800"]
      ],
      takeaways: [
        "OneTrust consent UX optimization restored +12.8 pts of measurable GA4 session tracking across EU and LATAM traffic.",
        "Organic Search and SEM drive 69% of total web revenue, while CRM/Direct delivers the highest conversion efficiency (7.18%).",
        "Recommendation: Prioritize mobile checkout speed fixes on Paid Social landing pages to lift 3.42% CVR toward 4.5%."
      ]
    },
    crm_performance: {
      typeId: "crm_performance",
      typeLabel: "CRM Performance",
      badgeClass: "badge-violet",
      title: "CRM Pipeline Velocity & Revenue Performance Report",
      subtitle: "Full-funnel HubSpot/CRM lead progression, stage SLA adherence, win rates, and multi-touch attribution",
      kpis: [
        { label: "Qualified SQL Pipeline", value: "$19.87M", delta: "3.8x Quota Coverage" },
        { label: "SQL-to-Closed-Won", value: "14.1%", delta: "+3.4 pts QoQ" },
        { label: "Median Sales Cycle", value: "44.5 days", delta: "-6.2 days faster" },
        { label: "Closed-Won Revenue", value: "$3.28M", delta: "+22.0% QoQ" }
      ],
      chartTitle: "Stage-by-Stage Funnel Conversion Efficiency (%)",
      bars: [
        { label: "MQL → SQL Qualification", value: 45, display: "45% conv · 3.1d median", color: "#4f46e5" },
        { label: "SQL → Discovery / Audit", value: 58, display: "58% conv · 8.2d median", color: "#2563eb" },
        { label: "Discovery → Proposal / Legal", value: 53, display: "53% conv · 13.8d median", color: "#0d9488" },
        { label: "Proposal / Legal → Closed-Won", value: 46, display: "46% conv · 19.4d median (SLA Alert)", color: "#dc2626" }
      ],
      tableHeaders: ["Pipeline Stage", "Active Deals", "Pipeline Value", "Median Days", "Stage SLA Status"],
      tableRows: [
        ["MQL (Inbound / CRM)", "1,840", "Top-of-Funnel", "3.1 days", "On Track (SLA 4d)"],
        ["SQL (Qualified)", "828", "$19,870,000", "8.2 days", "Watch (+1.2d)"],
        ["Discovery / Audit", "480", "$12,000,000", "13.8 days", "Watch (+2.8d)"],
        ["Proposal / Legal", "254", "$6,858,000", "19.4 days", "Bottleneck (+7.4d)"]
      ],
      takeaways: [
        "Proposal / Legal remains the single largest velocity drag (+7.4 days over SLA), with $263K across 2 enterprise accounts stalled >21 days.",
        "Markov multi-touch attribution credits SEM (28.8%), SEO (24.8%), and CRM Lifecycle (19.8%) as top closed-won drivers.",
        "Action: Trigger executive sponsor outreach and pre-approved OneTrust privacy addendums to accelerate late-stage legal sign-off."
      ]
    }
  };

  const PAST_REPORTS = [
    {
      id: "RPT-2026-1124",
      typeId: "digital_ux",
      title: "W47 Digital UX Resources & Chrome Tool Efficiency",
      templateName: "UX_Resource_Efficiency_Deck.pptx",
      sourceName: "ux_resources_utilization_nov.csv",
      generatedAt: "Nov 24, 2026 · 07:00 AM",
      author: "Automated DAG · S. Angarita",
      qaStatus: "112/112 QA Passed"
    },
    {
      id: "RPT-2026-1121",
      typeId: "web_traffic",
      title: "W47 GA4 Global Web Traffic & Checkout CVR Brief",
      templateName: "GA4_Web_Traffic_Scorecard.pdf",
      sourceName: "ga4_gtm_web_traffic_weekly.csv",
      generatedAt: "Nov 21, 2026 · 07:00 AM",
      author: "Automated DAG · S. Angarita",
      qaStatus: "24/24 OneTrust QA Passed"
    },
    {
      id: "RPT-2026-1118",
      typeId: "crm_performance",
      title: "Q4 Mid-Quarter CRM Pipeline & Legal Velocity Audit",
      templateName: "CRM_Pipeline_Performance_Pack.html",
      sourceName: "crm_pipeline_performance_q4.csv",
      generatedAt: "Nov 18, 2026 · 08:15 AM",
      author: "Automated DAG · S. Angarita",
      qaStatus: "100% Reconciled"
    }
  ];

  return {
    DEFAULT_PROFILE,
    EXPERIENCE_TIMELINE,
    IMPACT_METRICS,
    PRODUCTS,
    EXEC_MONTHLY_SERIES,
    EXEC_COHORTS,
    EXEC_SEGMENTS,
    ECOM_FUNNELS,
    ECOM_CHANNEL_MODIFIERS,
    ECOM_FRICTION_REASONS,
    CRM_STAGES,
    CRM_ATTRIBUTION,
    CRM_DEALS,
    AUTOMATION_NODES,
    PAID_CHANNELS,
    EXPERIMENTS,
    GROWTH_ROADMAP,
    PAYBACK_CURVES,
    REPORT_TEMPLATES,
    REPORT_DATA_SOURCES,
    REPORT_BLUEPRINTS,
    PAST_REPORTS
  };
})();
