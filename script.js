document.addEventListener("DOMContentLoaded", () => {
  const header = document.getElementById("siteHeader");
  const mobileToggle = document.getElementById("mobileToggle");
  const mobileDrawer = document.getElementById("mobileDrawer");
  const mobileDrawerClose = document.getElementById("mobileDrawerClose");
  const navLinks = document.querySelectorAll(".nav-link");
  const mobileLinks = document.querySelectorAll(".mobile-link, .mobile-cta");
  const currentYearEl = document.getElementById("currentYear");

  if (currentYearEl) {
    currentYearEl.textContent = String(new Date().getFullYear());
  }

  // Scroll header styling & active nav link highlight
  const sections = document.querySelectorAll("main section[id]");
  const updateHeaderState = () => {
    if (window.scrollY > 40) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }

    let currentId = "home";
    const offset = 140;
    sections.forEach((sec) => {
      const top = sec.offsetTop - offset;
      if (window.scrollY >= top) {
        currentId = sec.getAttribute("id");
      }
    });

    navLinks.forEach((link) => {
      const href = link.getAttribute("href");
      link.classList.toggle("active", href === `#${currentId}`);
    });
  };

  window.addEventListener("scroll", updateHeaderState, { passive: true });
  updateHeaderState();

  // Mobile drawer toggle
  const setDrawerOpen = (isOpen) => {
    mobileDrawer.classList.toggle("open", isOpen);
    mobileDrawer.setAttribute("aria-hidden", String(!isOpen));
    mobileToggle.setAttribute("aria-expanded", String(isOpen));
    document.body.style.overflow = isOpen ? "hidden" : "";
  };

  mobileToggle?.addEventListener("click", () => {
    const isOpen = !mobileDrawer.classList.contains("open");
    setDrawerOpen(isOpen);
  });

  mobileDrawerClose?.addEventListener("click", () => setDrawerOpen(false));

  mobileLinks.forEach((link) => {
    link.addEventListener("click", () => setDrawerOpen(false));
  });

  mobileDrawer?.addEventListener("click", (e) => {
    if (e.target === mobileDrawer) setDrawerOpen(false);
  });

  // Discipline Deliverable Explorer
  const disciplineData = {
    hvac: {
      title: "HVAC Mechanical Drafting & Fabrication Layouts",
      description:
        "Complete airside and waterside mechanical drawing packages engineered for clear ceiling coordination and rapid field installation.",
      standard: "ASHRAE 90.1 / SMACNA",
      formats: "AutoCAD DWG, Revit RVT, PDF",
      items: [
        "Single-line & double-line supply, return, and exhaust ductwork plans",
        "Diffuser, VAV box, AHU, and rooftop unit tagging & airflow schedules",
        "Chilled water & heating hot water piping schematics and pump details",
        "Roof penetration, curb, and structural support coordinate callouts",
        "SMACNA-compliant mechanical shop drawings & hanger layouts"
      ]
    },
    plumbing: {
      title: "Plumbing, Drainage & Hydronic Piping Packages",
      description:
        "Precision domestic water, sanitary, storm, and specialty piping layouts complete with fixture schedules and 3D isometric risers.",
      standard: "IPC / UPC / ASPE",
      formats: "Revit MEP, AutoCAD, Navisworks",
      items: [
        "Domestic cold, hot, and tempered water distribution & recirculation loops",
        "Sanitary waste, vent, grease interceptor, and storm drainage slope plans",
        "Full-building isometric plumbing riser diagrams & invert elevation tables",
        "Water heater, booster pump, and backflow preventer room enlargements",
        "Under-slab rough-in layouts coordinated with structural foundations"
      ]
    },
    bim: {
      title: "Revit BIM Modeling & Multi-Trade Clash Resolution",
      description:
        "LOD 300 to LOD 400 building information models built to eliminate costly field conflicts before fabrication begins.",
      standard: "BIMForum LOD 300–400",
      formats: "RVT, NWC, NWD, IFC",
      items: [
        "Scan-to-BIM & 2D CAD-to-Revit mechanical/plumbing conversion",
        "Navisworks Manage clash detection matrices against structure & ceiling grids",
        "Sleeve, wall penetration, and slab opening coordination drawings",
        "Constructability section views in tight corridors and mechanical shafts",
        "Annotated clash resolution reports ready for weekly OAC meetings"
      ]
    },
    asbuilt: {
      title: "Permit Submittals, Redlines & As-Built Records",
      description:
        "Fast-turnaround drafting support to absorb peak studio workloads, update engineer markups, and finalize record documentation.",
      standard: "Client CAD/BIM Standards",
      formats: "Layered DWG, RVT, Bluebeam PDF",
      items: [
        "24–48 hour turnaround on engineer redline markups & plan-check comments",
        "Title block setup, sheet indexing, and plotted permit submittal sets",
        "Equipment schedule transcription and detail library standardization",
        "Field markup incorporation into clean As-Built record drawings",
        "Seamless integration with your firm's CTB plot styles & Revit templates"
      ]
    }
  };

  const explorerPanel = document.getElementById("explorerPanel");
  const tabButtons = document.querySelectorAll(".tab-btn");

  const renderDiscipline = (key) => {
    const data = disciplineData[key];
    if (!data || !explorerPanel) return;

    explorerPanel.innerHTML = `
      <div class="panel-summary">
        <h4>${data.title}</h4>
        <p>${data.description}</p>
        <div class="panel-meta-grid">
          <div class="panel-meta-box">
            <span>CODE &amp; STANDARDS</span>
            <strong>${data.standard}</strong>
          </div>
          <div class="panel-meta-box">
            <span>DELIVERABLE FORMATS</span>
            <strong>${data.formats}</strong>
          </div>
        </div>
      </div>
      <ul class="panel-checklist">
        ${data.items.map((item) => `<li>${item}</li>`).join("")}
      </ul>
    `;
  };

  tabButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      tabButtons.forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");
      renderDiscipline(btn.dataset.discipline);
    });
  });

  renderDiscipline("hvac");

  // Project Filter
  const filterBtns = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter;
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      projectCards.forEach((card) => {
        const match = filter === "all" || card.dataset.category === filter;
        card.classList.toggle("hidden", !match);
      });
    });
  });

  // Project Scope Modal
  const projectDetails = {
    meridian: {
      kicker: "COMMERCIAL • SHEET SERIES M-101 / P-201",
      title: "Meridian Glass Atrium & Offices",
      summary:
        "AN ATELIER produced the complete Revit LOD 350 HVAC and plumbing construction document set for a five-story sunlit commercial headquarters featuring exposed architectural ductwork.",
      specs: [
        { label: "AREA", value: "185,000 sq. ft." },
        { label: "DELIVERABLE", value: "Revit RVT + 68 Plotted Sheets" },
        { label: "DISCIPLINES", value: "HVAC, Hydronics & Plumbing" },
        { label: "CLASHES RESOLVED", value: "142 Pre-Bid Conflicts" }
      ],
      highlights: [
        "Coordinated exposed spiral copper-finish ductwork along perimeter curtain walls.",
        "Produced enlarged mechanical penthouse piping plans and VAV zoning schedules.",
        "Delivered zero-clash Navisworks NWD model ahead of steel fabrication freeze."
      ]
    },
    solis: {
      kicker: "HEALTHCARE • SHEET SERIES M-401 / P-305",
      title: "Solis Outpatient Surgical Pavilion",
      summary:
        "High-complexity healthcare MEP drafting supporting operating suites, sterile corridors, and precision medical gas and pressure-controlled HVAC manifolds.",
      specs: [
        { label: "AREA", value: "92,000 sq. ft." },
        { label: "DELIVERABLE", value: "LOD 400 Fabrication Model" },
        { label: "DISCIPLINES", value: "Critical HVAC & Med Gas" },
        { label: "TURNAROUND", value: "3 Weeks Full Submittal" }
      ],
      highlights: [
        "Modeled laminar-flow ceiling diffusers and positive/negative pressure zone boundaries.",
        "Created multi-service corridor rack sections with full hanger & seismic brace callouts.",
        "Issued clean sleeve & penetration drawings for cast-in-place concrete slabs."
      ]
    },
    aurelia: {
      kicker: "HOSPITALITY • SHEET SERIES P-101 / M-210",
      title: "The Aurelia Residences & Spa",
      summary:
        "Detailed plumbing, thermal spa hydronic loops, and stacked residential wet-wall risers across 14 stories of luxury hospitality and wellness suites.",
      specs: [
        { label: "SCALE", value: "14 Stories / 110 Keys" },
        { label: "DELIVERABLE", value: "AutoCAD + Isometric Risers" },
        { label: "DISCIPLINES", value: "Plumbing & Domestic Hot Water" },
        { label: "STANDARDS", value: "IPC & ASPE Compliant" }
      ],
      highlights: [
        "Drafted balanced hot water return risers and acoustic-isolated drainage stacks.",
        "Detailed basement booster pump room, grease interceptor, and heat-recovery loops.",
        "Delivered rapid 24-hour revisions through municipal plan check."
      ]
    }
  };

  const modal = document.getElementById("projectModal");
  const modalBody = document.getElementById("modalBody");
  const modalClose = document.getElementById("modalClose");

  const closeModal = () => {
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  };

  document.querySelectorAll(".project-detail-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const info = projectDetails[btn.dataset.project];
      if (!info) return;

      modalBody.innerHTML = `
        <span class="modal-kicker">${info.kicker}</span>
        <h3 id="modalTitle">${info.title}</h3>
        <p>${info.summary}</p>
        <div class="modal-specs">
          ${info.specs
            .map(
              (s) => `
            <div class="modal-spec-box">
              <span>${s.label}</span>
              <strong>${s.value}</strong>
            </div>`
            )
            .join("")}
        </div>
        <ul class="service-list">
          ${info.highlights.map((h) => `<li>${h}</li>`).join("")}
        </ul>
      `;

      modal.classList.add("open");
      modal.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
    });
  });

  modalClose?.addEventListener("click", closeModal);
  modal?.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal.classList.contains("open")) closeModal();
  });

  // Contact Form Validation & Feedback
  const contactForm = document.getElementById("contactForm");
  const formStatus = document.getElementById("formStatus");

  contactForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("fullName").value.trim();
    const email = document.getElementById("email").value.trim();
    const discipline = document.getElementById("discipline").value.trim();
    const message = document.getElementById("message").value.trim();

    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    if (!name || !emailValid || !discipline || !message) {
      formStatus.className = "form-status error";
      formStatus.textContent =
        "Please complete your name, a valid work email, primary discipline, and project scope.";
      return;
    }

    formStatus.className = "form-status success";
    formStatus.textContent = `Thank you, ${name}. Your ${discipline} inquiry has been logged — our drafting lead will respond within 1 business day.`;
    contactForm.reset();
  });

  // Intersection Observer for Smooth Reveal
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("visible"));
  }
});
