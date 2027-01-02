
/**
 * Pocketcode Website Configuration & Interactive Logic
 * --------------------------------------------------------------------------
 * Update the URLs inside POCKETCODE_CONFIG below to connect your live links.
 */

const POCKETCODE_CONFIG = {
  brandName: "Pocketcode",
  phone: "9163421114",
  phoneIntl: "919163421114",
  email: "officialpocketcode@gmail.com",
  happyClientsCount: "500+",
  averageRating: "4.9/5",

  whatsappUrl: "https://wa.me/919163421114?text=Hello%20Pocketcode%2C%20I%20would%20like%20to%20discuss%20a%20service%20request.",
  bookSeatUrl: "https://forms.gle/A1xuA41jMgkxDzMc9",
  googleFormUrl: "https://forms.gle/DUMMY-QUERY-FORM",
  googleSheetViewUrl: "https://docs.google.com/spreadsheets/d/DUMMY-SHEET-ID/edit",

  googleFormEmbedUrl: "",
  googleSheetEndpoint: "https://script.google.com/macros/s/AKfycbzWhQ7XCx-reW97G-iZNIZiXAsF-LbLgw8eNnNQLWmud2zD_Yf55jS7GoegRvhPgtkK/exec"
};


/* ==========================================================================
   SERVICE CATALOG DATA
   ========================================================================== */

const ACADEMIC_FORMATS = [
  { name: "Essay", desc: "Structured arguments, critical synthesis, and clean referencing." },
  { name: "Report", desc: "Executive-ready findings, tables, analysis, and clear recommendations." },
  { name: "Dissertation", desc: "Chapter-by-chapter research design, literature review, and methodology." },
  { name: "Proposal", desc: "Focused problem statements, objectives, scope, and project timelines." },
  { name: "PPT", desc: "Clear, cohesive slide decks built for academic defenses and briefings." },
  { name: "Poster", desc: "High-impact visual research posters structured for quick scanning." },
  { name: "Templates", desc: "Reusable, properly formatted documents, trackers, and slide masters." },
  { name: "Blogs", desc: "Accessible, well-researched articles grounded in credible sources." },
  { name: "CV", desc: "Sharp academic and professional resumes tailored to target roles." },
  { name: "Reflective paper", desc: "Thoughtful first-person reflections mapped to established frameworks." }
];

const ACADEMIC_DOMAINS = [
  "Management",
  "Law",
  "HR",
  "Business plans",
  "Computer science",
  "Finance",
  "Nursing",
  "Healthcare",
  "Sociology",
  "History",
  "English",
  "Philosophy"
];

const TECHNICAL_SERVICES = [
  { code: "WEB", name: "Website building", desc: "Fast, responsive marketing sites, portfolios, and custom web pages." },
  { code: "UI", name: "UI", desc: "Clean visual interfaces, typography hierarchies, and component systems." },
  { code: "UX", name: "UX", desc: "User journeys, wireframes, and frictionless interaction architecture." },
  { code: "STACK", name: "Fullstack", desc: "End-to-end applications connecting frontend interfaces with live APIs." },
  { code: "API", name: "Backend support", desc: "Server logic, REST integrations, authentication, and deployment fixes." },
  { code: "APP", name: "Android support", desc: "Android app builds, UI polish, debugging, and project handoff support." },
  { code: "SQL", name: "Database management", desc: "Schema design, SQL queries, normalization, backups, and optimization." },
  { code: "DATA", name: "Data Analysis", desc: "Data cleaning, exploratory analysis, charts, and actionable reporting." }
];


/* ==========================================================================
   TESTIMONIALS
   ========================================================================== */

const TESTIMONIALS = [
  {
    name: "Rohan Kulkarni",
    role: "MSc Computer Science",
    service: "Dissertation · Fullstack",
    initials: "RK",
    quote: "Pocketcode handled both my research methodology chapter and the working fullstack prototype seamlessly. Every revision arrived on time and the 24×7 support kept me stress-free."
  },
  {
    name: "Priya Mehta",
    role: "MBA, Management",
    service: "Business plan · PPT",
    initials: "PM",
    quote: "Sharp structure, credible citations, and a presentation deck that genuinely impressed my panel. Their team answered late-night questions within minutes."
  },
  {
    name: "Arjun Sharma",
    role: "Startup Founder",
    service: "Website building · UI/UX",
    initials: "AS",
    quote: "They rebuilt our company landing page with clean UI/UX and zero clutter. Fast communication on WhatsApp and everything tracked clearly through their request sheet."
  },
  {
    name: "Neha Hazarika",
    role: "BSc Nursing",
    service: "Reflective paper · Report",
    initials: "NH",
    quote: "My clinical reflective paper and healthcare report followed the exact grading rubric down to every reference. Calm, reliable, and genuinely supportive."
  },
  {
    name: "Vikram Tiwari",
    role: "Operations Lead",
    service: "Data Analysis · Database",
    initials: "VT",
    quote: "Pocketcode cleaned our messy spreadsheets, normalized the SQL schema, and delivered crisp charts we could use straight in our quarterly leadership review."
  },
  {
    name: "Sneha Mukherjee",
    role: "LLM Candidate, Law",
    service: "Proposal · Essay",
    initials: "SM",
    quote: "Well-reasoned legal arguments, balanced case references, and polished academic prose. Booking my slot ahead of the deadline made the whole process effortless."
  }
];


/* ==========================================================================
   TEAM DATA
   ========================================================================== */

const TEAM = [
  { name: "Sukalyan", role: "Team Member", stars: 5, tasks: "250+" },
  { name: "Utsab", role: "Team Member", stars: 4, tasks: "200+" },
  { name: "Debabrata", role: "Team Member", stars: 5, tasks: "200+" },
  { name: "Saugata", role: "Team Member", stars: 5, tasks: "150+" },
  { name: "K.Subramanian", role: "Team Member", stars: 5, tasks: "120+", sample: true },
  { name: "Abhishek", role: "Team Member", stars: 4, tasks: "90+", sample: true },
  { name: "Ananya", role: "Team Member", stars: 4, tasks: "140+", sample: true },
  { name: "Rahul", role: "Team Member", stars: 3, tasks: "75+", sample: true },
  { name: "Rohan", role: "Team Member", stars: 3, tasks: "60+", sample: true },
  { name: "Arjun", role: "Team Member", stars: 4, tasks: "110+", sample: true }
];


function renderTeam() {
  const grid = document.getElementById("team-grid");
  if (!grid) return;

  grid.innerHTML = TEAM.map((m) => `
    <article class="team-card">
      <span class="team-avatar" aria-hidden="true">${m.name.charAt(0)}</span>
      <h3 class="team-name">${m.name}</h3>
      <p class="team-role">${m.role}</p>
      <p class="team-stars" role="img" aria-label="${m.stars} out of 5 stars">${"★".repeat(m.stars)}${"☆".repeat(5 - m.stars)}</p>
      <p class="team-tasks"><strong>${m.tasks}</strong> tasks completed</p>
    </article>
  `).join("");
}


/* ==========================================================================
   SELECTION STATE
   ========================================================================== */

const selection = {
  format: "",
  domain: "",
  tech: ""
};


/* ==========================================================================
   INITIALIZATION
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  applyConfigLinks();
  renderAcademicFormats();
  renderAcademicDomains();
  renderTechnicalServices();
  renderTestimonials();
  renderTeam();
  populateFormSelects();
  setupAcademicTabs();
  setupFormTabs();
  setupBriefBarActions();
  setupQueryForm();
  setupGoogleFormEmbed();
  setupHeaderAndMenu();
  setupScrollReveals();

  const yearEl = document.getElementById("current-year");

  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
});


/* ==========================================================================
   CONFIG LINKS
   ========================================================================== */

function applyConfigLinks() {
  document.querySelectorAll("[data-config-href]").forEach((el) => {
    const key = el.getAttribute("data-config-href");

    if (key && POCKETCODE_CONFIG[key]) {
      el.setAttribute("href", POCKETCODE_CONFIG[key]);
    }
  });

  document.querySelectorAll("[data-config-text]").forEach((el) => {
    const key = el.getAttribute("data-config-text");

    if (key && POCKETCODE_CONFIG[key]) {
      el.textContent = POCKETCODE_CONFIG[key];
    }
  });
}


/* ==========================================================================
   ACADEMIC FORMATS
   ========================================================================== */

function renderAcademicFormats() {
  const grid = document.getElementById("academic-formats-grid");
  if (!grid) return;

  grid.innerHTML = ACADEMIC_FORMATS.map((item, idx) => {
    const num = String(idx + 1).padStart(2, "0");

    return `
      <button
        type="button"
        class="format-card"
        role="listitem"
        data-format="${escapeAttr(item.name)}"
        aria-pressed="false"
      >
        <span class="format-index">${num}</span>
        <span class="format-title">${escapeHtml(item.name)}</span>
        <span class="format-desc">${escapeHtml(item.desc)}</span>
        <span class="format-action">+ Select format</span>
      </button>
    `;
  }).join("");

  grid.addEventListener("click", (event) => {
    const card = event.target.closest(".format-card");
    if (!card) return;

    const value = card.getAttribute("data-format") || "";

    selection.format = selection.format === value ? "" : value;

    syncSelectionUI();
  });
}


/* ==========================================================================
   ACADEMIC DOMAINS
   ========================================================================== */

function renderAcademicDomains() {
  const grid = document.getElementById("academic-domains-grid");
  if (!grid) return;

  grid.innerHTML = ACADEMIC_DOMAINS.map((name, idx) => {
    const num = String(idx + 1).padStart(2, "0");

    return `
      <button
        type="button"
        class="domain-tile"
        role="listitem"
        data-domain="${escapeAttr(name)}"
        aria-pressed="false"
      >
        <span class="domain-left">
          <span class="domain-num">${num}</span>
          <span class="domain-name">${escapeHtml(name)}</span>
        </span>
        <span class="domain-indicator" aria-hidden="true">+</span>
      </button>
    `;
  }).join("");

  grid.addEventListener("click", (event) => {
    const tile = event.target.closest(".domain-tile");
    if (!tile) return;

    const value = tile.getAttribute("data-domain") || "";

    selection.domain = selection.domain === value ? "" : value;

    syncSelectionUI();
  });
}


/* ==========================================================================
   TECHNICAL SERVICES
   ========================================================================== */

function renderTechnicalServices() {
  const grid = document.getElementById("technical-services-grid");
  if (!grid) return;

  grid.innerHTML = TECHNICAL_SERVICES.map((item, idx) => {
    const num = String(idx + 1).padStart(2, "0");

    return `
      <button
        type="button"
        class="tech-card"
        role="listitem"
        data-tech="${escapeAttr(item.name)}"
        aria-pressed="false"
      >
        <div class="tech-top">
          <span class="tech-code">${escapeHtml(item.code)}</span>
          <span class="tech-index">${num}</span>
        </div>
        <span class="tech-title">${escapeHtml(item.name)}</span>
        <span class="tech-desc">${escapeHtml(item.desc)}</span>
        <span class="tech-action">+ Request service</span>
      </button>
    `;
  }).join("");

  grid.addEventListener("click", (event) => {
    const card = event.target.closest(".tech-card");
    if (!card) return;

    const value = card.getAttribute("data-tech") || "";

    selection.tech = selection.tech === value ? "" : value;

    syncSelectionUI();

    showToast(
      selection.tech
        ? `Added "${selection.tech}" to your brief`
        : "Removed technical service"
    );
  });
}


/* ==========================================================================
   TESTIMONIALS
   ========================================================================== */

function renderTestimonials() {
  const grid = document.getElementById("testimonials-grid");
  if (!grid) return;

  grid.innerHTML = TESTIMONIALS.map((item, idx) => `
    <article class="testimonial-card" role="listitem">
      <div class="testimonial-top">
        <span class="testimonial-stars" aria-label="5 out of 5 stars">&#9733;&#9733;&#9733;&#9733;&#9733;</span>
        <span class="testimonial-tag">${escapeHtml(item.service)}</span>
      </div>

      <blockquote class="testimonial-quote">&ldquo;${escapeHtml(item.quote)}&rdquo;</blockquote>

      <div class="testimonial-author">
        <span class="author-monogram${idx % 2 === 1 ? " is-accent" : ""}" aria-hidden="true">${escapeHtml(item.initials)}</span>

        <div class="author-meta">
          <span class="author-name">${escapeHtml(item.name)}</span>
          <span class="author-role">${escapeHtml(item.role)}</span>
        </div>
      </div>
    </article>
  `).join("");
}


/* ==========================================================================
   FORM SELECT DROPDOWNS
   ========================================================================== */

function populateFormSelects() {
  const formatSelect = document.getElementById("req-format");
  const domainSelect = document.getElementById("req-domain");
  const techSelect = document.getElementById("req-tech");

  if (formatSelect) {
    ACADEMIC_FORMATS.forEach((f) => {
      formatSelect.add(new Option(f.name, f.name));
    });
  }

  if (domainSelect) {
    ACADEMIC_DOMAINS.forEach((d) => {
      domainSelect.add(new Option(d, d));
    });
  }

  if (techSelect) {
    TECHNICAL_SERVICES.forEach((t) => {
      techSelect.add(new Option(t.name, t.name));
    });
  }
}


/* ==========================================================================
   SYNC SELECTION UI
   ========================================================================== */

function syncSelectionUI() {
  document.querySelectorAll(".format-card").forEach((el) => {
    const active = el.getAttribute("data-format") === selection.format;

    el.classList.toggle("selected", active);
    el.setAttribute("aria-pressed", String(active));

    const act = el.querySelector(".format-action");

    if (act) {
      act.textContent = active ? "Selected ✓" : "+ Select format";
    }
  });

  document.querySelectorAll(".domain-tile").forEach((el) => {
    const active = el.getAttribute("data-domain") === selection.domain;

    el.classList.toggle("selected", active);
    el.setAttribute("aria-pressed", String(active));

    const ind = el.querySelector(".domain-indicator");

    if (ind) {
      ind.textContent = active ? "✓" : "+";
    }
  });

  document.querySelectorAll(".tech-card").forEach((el) => {
    const active = el.getAttribute("data-tech") === selection.tech;

    el.classList.toggle("selected", active);
    el.setAttribute("aria-pressed", String(active));

    const act = el.querySelector(".tech-action");

    if (act) {
      act.textContent = active ? "Selected ✓" : "+ Request service";
    }
  });

  const bar = document.getElementById("brief-bar");
  const chips = document.getElementById("brief-chips");

  const activeItems = [];

  if (selection.format) activeItems.push(selection.format);
  if (selection.domain) activeItems.push(selection.domain);
  if (selection.tech) activeItems.push(selection.tech);

  if (bar && chips) {
    bar.hidden = activeItems.length === 0;

    chips.innerHTML = activeItems
      .map((label) => `<span class="brief-chip">${escapeHtml(label)}</span>`)
      .join("");
  }

  const formatSelect = document.getElementById("req-format");
  const domainSelect = document.getElementById("req-domain");
  const techSelect = document.getElementById("req-tech");
  const catSelect = document.getElementById("req-category");

  if (formatSelect) formatSelect.value = selection.format;
  if (domainSelect) domainSelect.value = selection.domain;
  if (techSelect) techSelect.value = selection.tech;

  if (catSelect) {
    const hasAcademic = Boolean(selection.format || selection.domain);
    const hasTech = Boolean(selection.tech);

    if (hasAcademic && hasTech) {
      catSelect.value = "Both (Academic + Technical)";
    } else if (hasAcademic) {
      catSelect.value = "Academic Services";
    } else if (hasTech) {
      catSelect.value = "Technical Services";
    }
  }
}


/* ==========================================================================
   ACADEMIC TABS
   ========================================================================== */

function setupAcademicTabs() {
  const buttons = document.querySelectorAll("[data-academic-tab]");

  const formatsBlock = document.getElementById("academic-formats-block");
  const domainsBlock = document.getElementById("academic-domains-block");

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const mode = btn.getAttribute("data-academic-tab");

      buttons.forEach((b) => {
        const isActive = b === btn;

        b.classList.toggle("active", isActive);
        b.setAttribute("aria-selected", String(isActive));
      });

      if (formatsBlock) formatsBlock.hidden = mode === "domains";
      if (domainsBlock) domainsBlock.hidden = mode === "formats";
    });
  });
}


/* ==========================================================================
   BRIEF BAR BUTTONS
   ========================================================================== */

function setupBriefBarActions() {
  const clearBtn = document.getElementById("clear-brief-btn");
  const applyBtn = document.getElementById("apply-brief-btn");

  if (clearBtn) {
    clearBtn.addEventListener("click", () => {
      selection.format = "";
      selection.domain = "";
      selection.tech = "";

      syncSelectionUI();
    });
  }

  if (applyBtn) {
    applyBtn.addEventListener("click", () => {
      activateFormTab("sheet");

      const queryEl = document.getElementById("query");

      if (queryEl) {
        queryEl.scrollIntoView({ behavior: "smooth" });
      }

      setTimeout(() => {
        const nameInput = document.getElementById("req-name");

        if (nameInput) {
          nameInput.focus({ preventScroll: true });
        }
      }, 450);
    });
  }
}


/* ==========================================================================
   FORM TABS
   ========================================================================== */

function setupFormTabs() {
  document.querySelectorAll("[data-form-tab]").forEach((btn) => {
    btn.addEventListener("click", () => {
      activateFormTab(btn.getAttribute("data-form-tab") || "sheet");
    });
  });
}


function activateFormTab(tab) {
  document.querySelectorAll("[data-form-tab]").forEach((btn) => {
    const active = btn.getAttribute("data-form-tab") === tab;

    btn.classList.toggle("active", active);
    btn.setAttribute("aria-selected", String(active));
  });

  const sheetPanel = document.getElementById("panel-sheet-form");
  const embedPanel = document.getElementById("panel-google-embed");

  if (sheetPanel) {
    sheetPanel.hidden = tab !== "sheet";
    sheetPanel.classList.toggle("active", tab === "sheet");
  }

  if (embedPanel) {
    embedPanel.hidden = tab !== "embed";
    embedPanel.classList.toggle("active", tab === "embed");
  }
}


/* ==========================================================================
   GOOGLE FORM EMBED
   ========================================================================== */

function setupGoogleFormEmbed() {
  const container = document.getElementById("google-embed-container");

  const url = (POCKETCODE_CONFIG.googleFormEmbedUrl || "").trim();

  if (!container || !url) return;

  container.innerHTML = `
    <iframe
      src="${escapeAttr(url)}"
      class="google-form-iframe"
      title="Pocketcode Request Google Form"
      loading="lazy"
    >
      Loading Google Form…
    </iframe>
  `;
}


/* ==========================================================================
   QUERY FORM + GOOGLE RECAPTCHA V2
   ========================================================================== */

function setupQueryForm() {
  const form = document.getElementById("query-form");
  const statusEl = document.getElementById("form-status");
  const submitBtn = document.getElementById("submit-query-btn");
  const waBtn = document.getElementById("send-whatsapp-btn");

  if (!form) return;


  // ========================================
  // WHATSAPP SHORTCUT
  // ========================================

  if (waBtn) {
    waBtn.addEventListener("click", () => {
      const payload = collectFormData(form);

      const emailInput = document.getElementById("req-email");

      const emailPattern =
        /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

      const email = emailInput.value.trim();

      if (!emailPattern.test(email)) {
        emailInput.setCustomValidity(
          "Please enter a valid email address (e.g. name@gmail.com)."
        );

        emailInput.reportValidity();
        emailInput.focus();

        return;
      } else {
        emailInput.setCustomValidity("");
      }

      const lines = [
        "Hello Pocketcode,",
        `Name: ${payload.name}`,
        `Email: ${payload.email}`,
        `Query / Project Details: ${payload.details}`
      ];

      const message = encodeURIComponent(lines.join("\n"));

      const waTarget =
        `https://wa.me/${POCKETCODE_CONFIG.phoneIntl}?text=${message}`;

      window.open(waTarget, "_blank", "noopener,noreferrer");
    });
  }


  // ========================================
  // MAIN FORM SUBMISSION
  // ========================================

  form.addEventListener("submit", async (event) => {

    event.preventDefault();

    // STEP 1: Collect existing form data
    const payload = collectFormData(form);


    // STEP 2: Required field validation
    if (!payload.name || !payload.email || !payload.details) {
      showFormStatus(
        statusEl,
        "error",
        "Please fill in all required fields marked with * before submitting."
      );

      return;
    }


    // STEP 3: Email validation
    const emailValid =
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(payload.email);

    if (!emailValid) {
      showFormStatus(
        statusEl,
        "error",
        "Please enter a valid email address."
      );

      return;
    }


    // ========================================
    // STEP 4: GOOGLE RECAPTCHA VALIDATION
    // ========================================

    if (typeof grecaptcha === "undefined") {
      showFormStatus(
        statusEl,
        "error",
        "Google reCAPTCHA could not load. Please refresh the page and try again."
      );

      return;
    }

    const captchaToken = grecaptcha.getResponse();

    if (!captchaToken) {
      showFormStatus(
        statusEl,
        "error",
        "Please complete the reCAPTCHA verification before submitting."
      );

      return;
    }


    // ========================================
    // STEP 5: ADD CAPTCHA TOKEN TO PAYLOAD
    // ========================================

    payload.captchaToken = captchaToken;


    // ========================================
    // STEP 6: DISABLE SUBMIT BUTTON
    // ========================================

    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = "Submitting…";
    }


    // ========================================
    // STEP 7: GOOGLE SHEET SUBMISSION
    // ========================================

    const endpoint =
      (POCKETCODE_CONFIG.googleSheetEndpoint || "").trim();

    try {

      if (endpoint) {

        // No "no-cors" here: we need to read the reply from Apps Script
        const response = await fetch(endpoint, {
          method: "POST",
          headers: {
            "Content-Type": "text/plain;charset=utf-8"
          },
          body: JSON.stringify(payload)
        });

        const result = await response.json();

        if (!result.success) {
          console.error("Form submission failed:", result);

          showFormStatus(
            statusEl,
            "error",
            `Your request was not submitted: ${result.error || "Unknown error"}`
          );

          return;
        }

        showFormStatus(
          statusEl,
          "success",
          "Request received! We will contact you shortly."
        );

        form.reset();

        // Reset selection state
        selection.format = "";
        selection.domain = "";
        selection.tech = "";

        syncSelectionUI();

      } else {

        showFormStatus(
          statusEl,
          "success",
          "Preview submission captured! Connect your Google Apps Script Web App URL in script.js (googleSheetEndpoint) to save entries live to your Google Sheet, or click “Send via WhatsApp” to share this request now."
        );

      }

    } catch (err) {

      showFormStatus(
        statusEl,
        "error",
        "Could not confirm your submission. Please try again or reach us directly on WhatsApp or email."
      );

    } finally {

      // ========================================
      // STEP 8: RESET CAPTCHA AFTER ATTEMPT
      // ========================================

      if (typeof grecaptcha !== "undefined") {
        grecaptcha.reset();
      }

      // Re-enable Submit button
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = "Submit Request";
      }

    }

  });
}


/* ==========================================================================
   COLLECT FORM DATA
   ========================================================================== */

function collectFormData(form) {
  const data = new FormData(form);

  return {
    timestamp: new Date().toISOString(),
    name: String(data.get("name") || "").trim(),
    phone: String(data.get("phone") || "").trim(),
    email: String(data.get("email") || "").trim(),
    category: String(data.get("category") || "").trim(),
    format: String(data.get("format") || "").trim(),
    domain: String(data.get("domain") || "").trim(),
    techService: String(data.get("techService") || "").trim(),
    deadline: String(data.get("deadline") || "").trim(),
    details: String(data.get("details") || "").trim()
  };
}


/* ==========================================================================
   FORM STATUS
   ========================================================================== */

function showFormStatus(el, type, message) {
  if (!el) return;

  el.hidden = false;
  el.className = `form-status ${type}`;
  el.textContent = message;
}


/* ==========================================================================
   TOAST NOTIFICATION
   ========================================================================== */

let toastTimer;

function showToast(message) {
  const toast = document.getElementById("toast");

  if (!toast) return;

  toast.textContent = message;
  toast.hidden = false;

  clearTimeout(toastTimer);

  toastTimer = setTimeout(() => {
    toast.hidden = true;
  }, 2400);
}


/* ==========================================================================
   HEADER + MOBILE MENU
   ========================================================================== */

function setupHeaderAndMenu() {
  const header = document.getElementById("site-header");
  const toggle = document.getElementById("mobile-menu-toggle");
  const drawer = document.getElementById("mobile-drawer");

  const onScroll = () => {
    if (!header) return;

    header.classList.toggle("scrolled", window.scrollY > 12);
  };

  onScroll();

  window.addEventListener("scroll", onScroll, { passive: true });

  if (toggle && drawer) {

    const closeMenu = () => {
      toggle.setAttribute("aria-expanded", "false");
      drawer.hidden = true;
    };

    toggle.addEventListener("click", () => {
      const isOpen =
        toggle.getAttribute("aria-expanded") === "true";

      toggle.setAttribute("aria-expanded", String(!isOpen));
      drawer.hidden = isOpen;
    });

    drawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeMenu);
    });

  }
}


/* ==========================================================================
   SCROLL REVEAL ANIMATIONS
   ========================================================================== */

function setupScrollReveals() {
  const els = document.querySelectorAll(".reveal");

  if (!("IntersectionObserver" in window)) return;

  const observer = new IntersectionObserver(
    (entries) => {

      entries.forEach((entry) => {

        if (entry.isIntersecting) {
          entry.target.classList.remove("is-waiting");
          observer.unobserve(entry.target);
        }

      });

    },
    { threshold: 0.12 }
  );

  els.forEach((el) => {

    const rect = el.getBoundingClientRect();

    if (rect.top > window.innerHeight * 0.92) {
      el.classList.add("is-waiting");
      observer.observe(el);
    }

  });
}


/* ==========================================================================
   TINY ESCAPING HELPERS
   ========================================================================== */

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}


function escapeAttr(str) {
  return escapeHtml(str);
}
