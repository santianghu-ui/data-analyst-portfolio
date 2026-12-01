/**
 * Application Controller: Routing, State, Guided Tour, Theme & Profile Modal
 */

(function () {
  const D = window.PORTFOLIO_DATA;
  const VIEWS = window.PORTFOLIO_VIEWS;
  const STORAGE_KEY_PROFILE = "sda_portfolio_profile_v2";
  const STORAGE_KEY_THEME = "sda_portfolio_theme_v1";

  function loadProfile() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_PROFILE);
      if (saved) return { ...D.DEFAULT_PROFILE, ...JSON.parse(saved) };
    } catch (_) {
      // ignore storage errors
    }
    return { ...D.DEFAULT_PROFILE };
  }

  const state = {
    currentRoute: "overview",
    stakeholderFilter: "All Stakeholders",
    profile: loadProfile(),
    execDash: { range: "12M", region: "ALL", showSql: false },
    ecom: { device: "all", channel: "all", simCartRecovery: 10, simCheckoutFix: 15 },
    crm: { attributionModel: "markov", riskFilter: "All", selectedAccount: "Andes Mobility Group" },
    automation: {
      reportsPerWeek: 12,
      hoursPerReport: 1.5,
      hourlyRate: 85,
      reportType: "digital_ux",
      selectedTemplateId: "tpl_ux",
      customTemplate: null,
      selectedSourceId: "src_ux",
      customSource: null,
      pastFilter: "All",
      pastReports: D.PAST_REPORTS.map((r) => ({ ...r }))
    },
    paidMedia: { budgets: {} },
    growth: { leverFilter: "All", statusFilter: "All", selectedExpId: "EXP-104" },
    growthRoadmap: D.GROWTH_ROADMAP.map((x) => ({ ...x })),
    tour: { active: false, step: 0 }
  };

  const TOUR_STEPS = [
    {
      route: "executive-dashboard",
      title: "1. Executive Revenue Command Center",
      desc: "Filter regions and timeframes, inspect actuals vs. Finance targets, and explore the 6-month cohort retention heatmap."
    },
    {
      route: "ecommerce-funnel",
      title: "2. E-Commerce Funnel & Simulator",
      desc: "Compare Mobile vs. Desktop drop-offs and drag the What-If sliders to project annualized revenue recovery."
    },
    {
      route: "crm-reports",
      title: "3. CRM & RevOps Intelligence",
      desc: "Switch between First-Touch, Last-Touch, and Markov attribution, and click any at-risk deal to view playbook guidance."
    },
    {
      route: "report-automation",
      title: "4. Automated Slide & Report Builder",
      desc: "Upload a template and data source to compile Digital UX, Web Traffic, or CRM reports into a Google Slides presentation preview."
    },
    {
      route: "paid-media",
      title: "5. Paid Media & Incrementality",
      desc: "Contrast Platform ROAS vs. Geo-Lift Incremental ROAS and simulate diminishing-returns budget shifts."
    },
    {
      route: "growth-strategy",
      title: "6. Growth Strategy & Experimentation Lab",
      desc: "Inspect A/B test confidence intervals, CAC payback curves, and add new hypotheses to the ICE roadmap."
    }
  ];

  // DOM Elements
  const navEl = document.getElementById("product-nav");
  const contentEl = document.getElementById("app-content");
  const topbarTitleEl = document.getElementById("topbar-current-title");
  const sidebarNameEl = document.getElementById("sidebar-name");
  const stakeholderSelect = document.getElementById("global-stakeholder-filter");

  const sidebarEl = document.getElementById("sidebar");
  const sidebarBackdrop = document.getElementById("sidebar-backdrop");

  const profileModal = document.getElementById("profile-modal");
  const profileForm = document.getElementById("profile-form");

  const tourBanner = document.getElementById("tour-banner");
  const tourCounter = document.getElementById("tour-step-counter");
  const tourTitle = document.getElementById("tour-step-title");
  const tourDesc = document.getElementById("tour-step-desc");

  function closeMobileSidebar() {
    sidebarEl.classList.remove("open");
    sidebarBackdrop.classList.remove("open");
  }

  function renderNav() {
    sidebarNameEl.textContent = state.profile.name;
    navEl.innerHTML = D.PRODUCTS.map((p) => {
      const isActive = state.currentRoute === p.id;
      const matchesAudience =
        p.id === "overview" ||
        state.stakeholderFilter === "All Stakeholders" ||
        p.stakeholders.includes(state.stakeholderFilter);

      return `
        <button class="nav-item ${isActive ? "active" : ""} ${matchesAudience ? "" : "dimmed"}" data-route="${p.id}">
          <span class="nav-item-left">
            <span class="nav-dot"></span>
            <span class="nav-item-title">${p.navLabel}</span>
          </span>
          ${p.id === "overview" ? `<span class="badge">Hub</span>` : ""}
        </button>
      `;
    }).join("");

    navEl.querySelectorAll(".nav-item").forEach((btn) => {
      btn.addEventListener("click", () => {
        navigate(btn.dataset.route);
        closeMobileSidebar();
      });
    });
  }

  function renderActiveView() {
    const product = D.PRODUCTS.find((p) => p.id === state.currentRoute) || D.PRODUCTS[0];
    topbarTitleEl.textContent = product.navLabel;

    const renderer = VIEWS[state.currentRoute] || VIEWS.overview;
    renderer(contentEl, state, {
      navigate,
      startTour,
      setStakeholderFilter: (val) => {
        state.stakeholderFilter = val;
        stakeholderSelect.value = val;
        renderNav();
        renderActiveView();
      }
    });
  }

  function navigate(routeId) {
    if (!VIEWS[routeId]) routeId = "overview";
    state.currentRoute = routeId;
    if (window.location.hash !== `#${routeId}`) {
      history.replaceState(null, "", `#${routeId}`);
    }
    renderNav();
    renderActiveView();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // Tour Logic
  function renderTourBanner() {
    if (!state.tour.active) {
      tourBanner.hidden = true;
      return;
    }
    const step = TOUR_STEPS[state.tour.step];
    tourBanner.hidden = false;
    tourCounter.textContent = `${state.tour.step + 1} / ${TOUR_STEPS.length}`;
    tourTitle.textContent = step.title;
    tourDesc.textContent = step.desc;
    document.getElementById("tour-prev").disabled = state.tour.step === 0;
    document.getElementById("tour-next").textContent =
      state.tour.step === TOUR_STEPS.length - 1 ? "Finish Tour" : "Next Product →";
  }

  function startTour() {
    state.tour.active = true;
    state.tour.step = 0;
    navigate(TOUR_STEPS[0].route);
    renderTourBanner();
  }

  document.getElementById("btn-tour").addEventListener("click", startTour);
  document.getElementById("tour-prev").addEventListener("click", () => {
    if (state.tour.step > 0) {
      state.tour.step -= 1;
      navigate(TOUR_STEPS[state.tour.step].route);
      renderTourBanner();
    }
  });
  document.getElementById("tour-next").addEventListener("click", () => {
    if (state.tour.step < TOUR_STEPS.length - 1) {
      state.tour.step += 1;
      navigate(TOUR_STEPS[state.tour.step].route);
      renderTourBanner();
    } else {
      state.tour.active = false;
      renderTourBanner();
      navigate("overview");
    }
  });
  document.getElementById("tour-close").addEventListener("click", () => {
    state.tour.active = false;
    renderTourBanner();
  });

  // Stakeholder Filter
  stakeholderSelect.addEventListener("change", (e) => {
    state.stakeholderFilter = e.target.value;
    renderNav();
    renderActiveView();
  });

  // Theme Toggle
  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    try {
      localStorage.setItem(STORAGE_KEY_THEME, theme);
    } catch (_) {}
  }
  const savedTheme = (() => {
    try {
      return localStorage.getItem(STORAGE_KEY_THEME) || "light";
    } catch (_) {
      return "light";
    }
  })();
  applyTheme(savedTheme);

  document.getElementById("btn-theme-toggle").addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-theme");
    applyTheme(current === "dark" ? "light" : "dark");
  });

  // Print / PDF
  document.getElementById("btn-export-brief").addEventListener("click", () => window.print());

  // Mobile Drawer
  document.getElementById("sidebar-toggle").addEventListener("click", () => {
    sidebarEl.classList.add("open");
    sidebarBackdrop.classList.add("open");
  });
  document.getElementById("sidebar-close").addEventListener("click", closeMobileSidebar);
  sidebarBackdrop.addEventListener("click", closeMobileSidebar);

  // Profile Modal
  function openProfileModal() {
    profileForm.name.value = state.profile.name;
    profileForm.title.value = state.profile.title;
    profileForm.tagline.value = state.profile.tagline;
    profileForm.location.value = state.profile.location;
    profileForm.experience.value = state.profile.experience;
    profileForm.email.value = state.profile.email;
    profileForm.availability.value = state.profile.availability;
    profileForm.stack.value = state.profile.stack.join(", ");
    profileModal.hidden = false;
  }

  function closeProfileModal() {
    profileModal.hidden = true;
  }

  document.getElementById("open-profile-modal").addEventListener("click", openProfileModal);
  document.getElementById("open-profile-modal-sidebar").addEventListener("click", openProfileModal);
  document.getElementById("close-profile-modal").addEventListener("click", closeProfileModal);
  document.getElementById("cancel-profile-btn").addEventListener("click", closeProfileModal);

  profileForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const fd = new FormData(profileForm);
    state.profile = {
      ...state.profile,
      name: fd.get("name").trim() || D.DEFAULT_PROFILE.name,
      title: fd.get("title").trim() || D.DEFAULT_PROFILE.title,
      tagline: fd.get("tagline").trim() || D.DEFAULT_PROFILE.tagline,
      location: fd.get("location").trim(),
      experience: fd.get("experience").trim(),
      email: fd.get("email").trim(),
      availability: fd.get("availability").trim(),
      stack: String(fd.get("stack") || "")
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean)
    };
    try {
      localStorage.setItem(STORAGE_KEY_PROFILE, JSON.stringify(state.profile));
    } catch (_) {}
    closeProfileModal();
    renderNav();
    renderActiveView();
  });

  document.getElementById("reset-profile-btn").addEventListener("click", () => {
    state.profile = { ...D.DEFAULT_PROFILE };
    try {
      localStorage.removeItem(STORAGE_KEY_PROFILE);
    } catch (_) {}
    closeProfileModal();
    renderNav();
    renderActiveView();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (!profileModal.hidden) closeProfileModal();
      const repModal = document.getElementById("report-preview-modal");
      if (repModal && !repModal.hidden) repModal.hidden = true;
    }
  });

  // Init from hash
  const initialHash = window.location.hash.replace("#", "");
  if (initialHash && VIEWS[initialHash]) {
    state.currentRoute = initialHash;
  }
  renderNav();
  renderActiveView();
})();
