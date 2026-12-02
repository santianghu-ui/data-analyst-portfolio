# Santiago Angarita Hurtado — Senior Data Analyst Interactive Portfolio

An interactive, zero-dependency analytics product portfolio built with pure HTML, CSS, and JavaScript. Designed for **live stakeholder demos, hiring reviews, and executive walkthroughs**, it includes **two dedicated web apps** tailored to different audiences:

1. **Technical Interactive Product Suite** ([index.html](index.html)) — 6 hands-on analytics products with live filters, what-if simulators, CSV exports, SQL inspection, and a Google Slides-style report builder.
2. **HR & Non-Technical Portfolio App** ([hr-version/index.html](hr-version/index.html)) — A plain-English executive & recruiter edition with zero jargon, interactive *Before → After* story cards, career timeline, and hiring Q&A.

> **Note on Data:** All dashboard numbers, funnels, pipeline deals, and report extracts use realistic **mock datasets** structured around enterprise e-commerce, digital media, CRM, and analytics engineering workflows.

---

## Which Version Should I Open?

| Audience | Recommended App | What You'll Find |
| :--- | :--- | :--- |
| **Hiring Managers, Analytics Leads, Product & Marketing Stakeholders** | **Technical Interactive Suite** (`index.html`) | Live dashboards, attribution switchers, budget optimizers, statistical A/B readouts, and an automated slide report builder. |
| **HR, Talent Acquisition, Non-Technical Executives** | **HR / Non-Technical Version** (`hr-version/index.html`) | 30-second recruiter summary, plain-English business stories, interactive ROI previews, and a Q&A section. |

You can switch between both versions anytime using the **HR / Non-Tech View ↗** and **Technical Sandbox ↗** buttons in each app's top navigation bar.

---

## How to Use the Technical Interactive Suite

### Global Controls (Top Bar & Sidebar)
- **Audience Filter:** Filter products in the Hub and highlight relevant tools in the sidebar for `VP of Growth`, `E-Commerce Lead`, `RevOps / Sales`, `Marketing Ops`, `Finance / CFO`, or `Executive`.
- **Guided Tour:** Launches a step-by-step walkthrough banner across all 6 products (`Prev` / `Next Product →`).
- **Print / PDF Brief:** Formats the active view cleanly for printing or saving as a PDF.
- **Light / Dark Theme (`◐`):** Toggles between light editorial and dark mode (saved in `localStorage`).
- **Edit Profile:** Personalize the portfolio header, stack, email, and availability directly in the browser (persisted in `localStorage`, with a **Reset to Demo** option).

### Product-by-Product Guide

1. **Executive Data Dashboard (`#executive-dashboard`)**
   - Switch timeframes (`3M`, `6M`, `12M`) and regions (`All Regions`, `North America`, `LATAM`, `EMEA`, `APAC`).
   - Hover the **Monthly Net Revenue vs. Finance Plan** chart and **Regional Revenue Mix** donut ring for exact figures.
   - Click **Inspect dbt SQL** to view the underlying SQL aggregation logic, or **Export Segment CSV** to download segment economics.

2. **E-Commerce Funnels (`#ecommerce-funnel`)**
   - Segment the 6-stage **Stepped Funnel** by Device (`All Devices`, `Desktop`, `Mobile Web`, `iOS App`) and Acquisition Channel.
   - Drag the **Cart-to-Checkout Recovery Lift** and **Express Wallet Checkout Lift** sliders to project incremental monthly orders and annualized revenue upside.

3. **CRM & Attribution Reports (`#crm-reports`)**
   - Inspect the **5-Stage Pipeline Kanban** across the top (`Proposal / Legal` is flagged as the SLA bottleneck).
   - Switch between 4 attribution models (**Markov**, **First-Touch**, **Last-Touch**, **Linear**) to see how channel credit shifts across SEM, SEO, CRM, Programmatic, and Affiliate.
   - Filter deals by risk (`All`, `High`, `Medium`, `Healthy`) and click any account row to open its **Account Signal Inspector** and recommended playbook.

4. **Report Automations (`#report-automation`)**
   - **Select Report Type:** Choose between **Digital UX Resources Usage**, **Web Traffic Performance**, or **CRM Performance**.
   - **1. Template Upload Section:** Pick a preset template (`.pptx`, `.pdf`, `.html`) or upload your own template file.
   - **2. Data Source Upload Section:** Pick a preset dataset or upload a local `.csv` / `.json` extract (automatically reads row count and header columns).
   - **Generate & Preview Slide Deck →:** Appends the run to **Past Performance Reports Archive** and opens a **4-slide Google Slides-style presentation preview** (`Executive Summary`, `Performance Chart`, `Data Matrix`, `Key Takeaways`) with clickable thumbnails, **Speaker Notes**, **Copy Speaker Notes**, **Download CSV**, and **Print / Save PDF**.
   - **Team Time-Savings & Tool ROI:** Adjust weekly deck counts, manual prep hours, and hourly rate to calculate annual hours reclaimed.

5. **Paid Media & ROAS (`#paid-media`)**
   - Compare **Platform-Reported ROAS** vs. **True Incremental ROAS** across `Programmatic & TV (NBC / Super Bowl)`, `SEM`, `Meta Business Manager`, `TikTok Ads`, `Newsletters`, and `Affiliate`.
   - Use the **Channel Budget Allocation Cockpit** sliders (or click **Apply Analyst Recommendation**) to simulate diminishing-returns budget shifts in real time.

6. **Growth & Green Strategy Lab (`#growth-strategy`)**
   - Filter A/B experiments by lever (`Acquisition`, `Activation`, `Retention`, `Monetization`) or status, and click any row to inspect relative lift, p-value, 95% confidence interval, and decision memo.
   - View **12-Month Cumulative CAC Payback Curves** and add new ideas to the **ICE Strategy Quadrant & Roadmap** using the **+ Add Hypothesis** form.

---

## How to Use the HR / Non-Technical Version

Open `hr-version/index.html` (or append `/hr-version/` to the live site URL):
- **30-Second Summary:** Copy email in one click, open LinkedIn/GitHub, or print a clean PDF summary.
- **Plain-English Case Studies:** Click any of the 6 business stories on the left to view **The Problem Before**, **What I Delivered**, and an interactive widget (such as toggling a Mobile Checkout Fix or sliding weekly reports to estimate hours saved).
- **Career Timeline & Recruiter Q&A:** Review work history, certifications (`Google Analytics`, `OneTrust Privacy Professional`, `CM1`), and click any FAQ card to expand answers.

---

## Running Locally

No Node.js, Python, or build tools are required:
- **Direct Open:** Double-click `index.html` or `hr-version/index.html` in your file explorer.
- **Optional Local Server:** Serve the root folder with any static HTTP server (e.g., VS Code Live Server).

---

## Publishing on GitHub Pages (`santianghu-ui`)

1. Upload all files and folders in this directory (`index.html`, `app.js`, `styles.css`, `README.md`, `components/`, `data/`, `hr-version/`) to the root of a public GitHub repository.
2. In your GitHub repository, open **Settings → Pages → Build and deployment**.
3. Set **Source** to **Deploy from a branch**, select **`main`** and **`/ (root)`**, and click **Save**.
4. Once deployed (~1–2 minutes), your live links will be available at:
   - If the repo is named `santianghu-ui.github.io`:
     - Technical Suite: `https://santianghu-ui.github.io/`
     - HR Version: `https://santianghu-ui.github.io/hr-version/`
   - If the repo is named `data-analyst-portfolio` (or another repo name):
     - Technical Suite: `https://santianghu-ui.github.io/<repo-name>/`
     - HR Version: `https://santianghu-ui.github.io/<repo-name>/hr-version/`

---

## Project Structure

```text
├── index.html              # Technical Interactive Suite shell & modals
├── app.js                  # Routing, state, guided tour, theme & profile persistence
├── styles.css              # Design system, per-product themes & Google Slides modal styles
├── data/
│   └── mockData.js         # Profile config, experience, & mock datasets for all 6 products
├── components/
│   ├── charts.js           # SVG charts (Line/Area, Donut, Trapezoid Funnel, Bubble, ICE, Payback) & CSV export
│   └── views.js            # Interactive views for Portfolio Hub & 6 analytics products
├── hr-version/
│   ├── index.html          # Standalone HR / Non-Technical shell
│   ├── hr.css              # Warm editorial HR stylesheet
│   └── hr.js               # Plain-English case stories, timeline, widgets & FAQ
└── README.md               # Documentation & GitHub Pages setup guide
```

---

## Author & Contact

**Santiago Angarita Hurtado** — Senior Data Analyst  
- Email: `santianghu@gmail.com`  
- LinkedIn: [linkedin.com/in/santiago-angarita-hurtado](https://linkedin.com/in/santiago-angarita-hurtado/)  
- GitHub: [github.com/santianghu-ui](https://github.com/santianghu-ui)
