// CTS-OS v2027.9 Zero-Lag Mobile-Turbo & Cyber-Capsule Portfolio Engine

const isMobile = window.matchMedia("(max-width: 768px)").matches || "ontouchstart" in window;

document.addEventListener("DOMContentLoaded", () => {
  initBootSequence();
  initLightStarfieldCanvas();
  initDesktopCursor();
  initSmoothScrollReveal();
  initMagneticButtons();
  initSkillsMatrix();
  initProjectModals();
  initDossierTabs();
  initThemeSwitcher();
  initInteractiveCLI();
});

/* 1. Fast Boot Sequence */
function initBootSequence() {
  const bootScreen = document.getElementById("boot-screen");
  const bootLog = document.getElementById("boot-log");
  const bootBar = document.getElementById("boot-bar");

  const lines = [
    "[OK] Mounting CTS-OS 60FPS Mobile-Turbo Engine...",
    "[OK] Switching Geometry to Cyber-Capsule Architecture...",
    "[OK] Linking Direct WhatsApp & Instagram Channels...",
    "[READY] Smooth Spatial Interface Online."
  ];

  let idx = 0;
  const interval = setInterval(() => {
    if (idx < lines.length) {
      const p = document.createElement("div");
      p.textContent = lines[idx];
      bootLog.appendChild(p);
      bootBar.style.width = `${((idx + 1) / lines.length) * 100}%`;
      idx++;
    } else {
      clearInterval(interval);
      setTimeout(() => {
        bootScreen.classList.add("hidden");
      }, 240);
    }
  }, 130);
}

/* 2. Zero-Lag GPU-Light Starfield Canvas (No O(n^2) mobile lag!) */
function initLightStarfieldCanvas() {
  const canvas = document.getElementById("neural-canvas");
  const ctx = canvas.getContext("2d", { alpha: true });
  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);

  let resizeTimer;
  window.addEventListener("resize", () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    }, 150);
  });

  // Fewer nodes on mobile for locked 60fps scrolling
  const count = isMobile ? 28 : 55;
  const stars = Array.from({ length: count }, () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    vx: (Math.random() - 0.5) * 0.35,
    vy: (Math.random() - 0.5) * 0.35,
    r: Math.random() * 1.8 + 0.8
  }));

  let accent = "#00f5d4";
  const updateAccent = () => {
    accent = getComputedStyle(document.body).getPropertyValue("--accent-1").trim() || "#00f5d4";
  };
  updateAccent();
  document.getElementById("theme-toggle")?.addEventListener("click", () => setTimeout(updateAccent, 20));

  function draw() {
    ctx.clearRect(0, 0, width, height);
    ctx.fillStyle = accent;

    for (let i = 0; i < stars.length; i++) {
      const s = stars[i];
      s.x += s.vx;
      s.y += s.vy;

      if (s.x < 0) s.x = width;
      else if (s.x > width) s.x = 0;
      if (s.y < 0) s.y = height;
      else if (s.y > height) s.y = 0;

      ctx.globalAlpha = 0.45;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fill();
    }

    // Light constellation lines only on desktop
    if (!isMobile) {
      ctx.strokeStyle = accent;
      ctx.lineWidth = 0.8;
      for (let i = 0; i < stars.length; i++) {
        for (let j = i + 1; j < stars.length; j++) {
          const dx = stars[i].x - stars[j].x;
          const dy = stars[i].y - stars[j].y;
          const distSq = dx * dx + dy * dy;
          if (distSq < 15000) {
            ctx.globalAlpha = (1 - distSq / 15000) * 0.14;
            ctx.beginPath();
            ctx.moveTo(stars[i].x, stars[i].y);
            ctx.lineTo(stars[j].x, stars[j].y);
            ctx.stroke();
          }
        }
      }
    }

    requestAnimationFrame(draw);
  }
  requestAnimationFrame(draw);
}

/* 3. Desktop-Only Cursor & Spotlight */
function initDesktopCursor() {
  if (isMobile) return;
  const dot = document.getElementById("cursor-dot");
  const ring = document.getElementById("cursor-ring");
  const spotlight = document.getElementById("spotlight-glow");
  if (!dot || !ring) return;

  window.addEventListener(
    "mousemove",
    (e) => {
      dot.style.left = `${e.clientX}px`;
      dot.style.top = `${e.clientY}px`;
      ring.style.left = `${e.clientX}px`;
      ring.style.top = `${e.clientY}px`;
      if (spotlight) {
        spotlight.style.left = `${e.clientX}px`;
        spotlight.style.top = `${e.clientY}px`;
      }
    },
    { passive: true }
  );
}

/* 4. Zero-Lag IntersectionObserver Scroll Reveal (No continuous scroll listener jank!) */
function initSmoothScrollReveal() {
  const sections = document.querySelectorAll(".reveal-card");
  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08, rootMargin: "0px 0px -30px 0px" }
  );

  sections.forEach((sec) => observer.observe(sec));
}

/* 5. Desktop Magnetic Buttons */
function initMagneticButtons() {
  if (isMobile) return;
  document.querySelectorAll(".magnetic").forEach((btn) => {
    btn.addEventListener("mousemove", (e) => {
      const rect = btn.getBoundingClientRect();
      const dx = (e.clientX - rect.left - rect.width / 2) * 0.2;
      const dy = (e.clientY - rect.top - rect.height / 2) * 0.2;
      btn.style.transform = `translate3d(${dx}px, ${dy}px, 0)`;
    });
    btn.addEventListener("mouseleave", () => {
      btn.style.transform = "translate3d(0, 0, 0)";
    });
  });
}

/* 6. Interactive Skills Matrix (Circular Glowing Orbs) */
const SKILLS_DATA = [
  { name: "Python & PyTorch", cat: "ai", tier: "ARCHITECT", pips: 5 },
  { name: "Amazon Bedrock & GraphRAG", cat: "ai", tier: "SPECIALIST", pips: 5 },
  { name: "LangGraph Multi-Agent Systems", cat: "ai", tier: "SPECIALIST", pips: 5 },
  { name: "BlazeFace CNN & Tesseract OCR", cat: "ai", tier: "RESEARCH", pips: 5 },
  { name: "SAP ABAP Cloud & RAP", cat: "enterprise", tier: "CERTIFIED", pips: 5 },
  { name: "SAP S/4HANA Backend", cat: "enterprise", tier: "ENTERPRISE", pips: 4 },
  { name: "Java & Spring Boot", cat: "enterprise", tier: "CORE", pips: 4 },
  { name: "MySQL 8.0 Database Dev", cat: "enterprise", tier: "CERTIFIED", pips: 5 },
  { name: "Next.js & React", cat: "fullstack", tier: "PRODUCTION", pips: 5 },
  { name: "Flask & REST APIs", cat: "fullstack", tier: "PRODUCTION", pips: 4 },
  { name: "AWS, Vercel & Streamlit Cloud", cat: "fullstack", tier: "DEPLOYED", pips: 4 },
  { name: "Linux CLI & Git Workflows", cat: "fullstack", tier: "CORE", pips: 5 }
];

function initSkillsMatrix() {
  const grid = document.getElementById("skills-grid");
  const buttons = document.querySelectorAll(".filter-btn");

  function render(filter) {
    grid.innerHTML = "";
    const filtered = filter === "all" ? SKILLS_DATA : SKILLS_DATA.filter((s) => s.cat === filter);
    filtered.forEach((skill) => {
      const pipsHtml = Array.from({ length: 5 }, (_, idx) =>
        `<span class="orb-pip ${idx < skill.pips ? "" : "dim"}"></span>`
      ).join("");

      const div = document.createElement("div");
      div.className = "skill-node";
      div.innerHTML = `
        <div class="skill-top">
          <span>${skill.name}</span>
          <span class="skill-tier">${skill.tier}</span>
        </div>
        <div class="orb-dots">${pipsHtml}</div>
      `;
      grid.appendChild(div);
    });
  }

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      buttons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      render(btn.dataset.filter);
    });
  });

  render("all");
}

/* 7. Project Blueprint Modals */
const PROJECT_BLUEPRINTS = {
  nexus: {
    tag: "UIPATH AGENTHACK GLOBAL // AI DECISION TWIN",
    title: "NEXUS — Autonomous Decision Simulation Platform",
    desc: "Built for the UiPath AgentHack global hackathon, NEXUS constructs a dynamic knowledge graph of enterprise dependencies and runs counterfactual multi-agent simulations before decisions are executed.",
    diagram: `[Enterprise Data] ---> [GraphRAG Knowledge Mesh] ---> [LangGraph Orchestrator]
                                                              |
[Executive Simulation UI] <--- [Scenario Risk Engine] <--- [Amazon Bedrock LLMs]`,
    highlights: [
      "● Multi-agent reasoning loops orchestrated via LangGraph state machines.",
      "● Grounded enterprise retrieval using GraphRAG to eliminate hallucinated dependencies.",
      "● Powered by Amazon Bedrock foundation models for real-time what-if scenario synthesis."
    ]
  },
  vyoma: {
    tag: "BHARATIYA ANTARIKSH HACKATHON 2026 // TEAM VYOM BHARATA",
    title: "VYOMA — Earth-Intelligence Orchestration",
    desc: "Designed and submitted as a core member of Team Vyom Bharata to unify multi-spectral satellite observations with automated intelligence pipelines.",
    diagram: `[Satellite Telemetry] ---> [Spatial Ingestion Layer] ---> [Earth-Intelligence Agents]
                                                                 |
[Actionable Geospatial Insights] <--- [Anomaly & Trend Synthesis]`,
    highlights: [
      "● Modular orchestration pipeline tailored for large-scale Earth observation datasets.",
      "● Authored technical proposal and system architecture for Bharatiya Antariksh Hackathon 2026."
    ]
  },
  cropdoctor: {
    tag: "BUILD WITH AI // TEAM AGRIVISION",
    title: "CropDoctor V32 — Physics-Guided & Causal Agricultural AI",
    desc: "Co-engineered an agricultural decision support platform combining biophysical crop simulation models with causal AI inference inside a Next.js web application.",
    diagram: `[Field & Weather Inputs] ---> [Physics-Guided Crop Model] ---> [Causal Inference Engine]
                                                                       |
[Next.js Farmer Dashboard] <--- [Multi-Agent Advisory Synthesis] <-------+`,
    highlights: [
      "● Fuses domain-specific crop physics with machine learning for reliable yield & disease diagnostics.",
      "● Built with Next.js and multi-agent advisory workflows for Code for Communities."
    ]
  },
  vision: {
    tag: "5TH OPJU INTL. TECHNOLOGY CONFERENCE (OTCON 2026)",
    title: "Deep Vision Smart Attendance & Concentration Monitor",
    desc: "Primary-authored research paper introducing an automated classroom intelligence system utilizing real-time CCTV video streams.",
    diagram: `[CCTV Video Stream] ---> [BlazeFace CNN Detector] ---> [Temporal Identity Fusion]
                                                               |
[Concentration & Attendance Analytics] <--- [Tesseract OCR & Attention Scoring]`,
    highlights: [
      "● High-speed face detection via BlazeFace CNN paired with temporal identity fusion.",
      "● Integrated Tesseract OCR and engagement analytics submitted to OTCON 2026."
    ]
  }
};

function initProjectModals() {
  const modal = document.getElementById("project-modal");
  const closeBtn = document.getElementById("close-modal");

  document.querySelectorAll(".inspect-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const data = PROJECT_BLUEPRINTS[btn.dataset.project];
      if (!data) return;
      document.getElementById("modal-tag").textContent = data.tag;
      document.getElementById("modal-title").textContent = data.title;
      document.getElementById("modal-desc").textContent = data.desc;
      document.getElementById("modal-diagram").textContent = data.diagram;
      document.getElementById("modal-highlights").innerHTML = data.highlights
        .map((h) => `<div>${h}</div>`)
        .join("");
      modal.classList.add("open");
    });
  });

  closeBtn.addEventListener("click", () => modal.classList.remove("open"));
  modal.addEventListener("click", (e) => {
    if (e.target === modal) modal.classList.remove("open");
  });
}

/* 8. Bio-Data Dossier Tabs */
function initDossierTabs() {
  const tabs = document.querySelectorAll(".d-tab");
  const panels = document.querySelectorAll(".d-panel");

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      tabs.forEach((t) => t.classList.remove("active"));
      panels.forEach((p) => p.classList.remove("active"));
      tab.classList.add("active");
      document.getElementById(`tab-${tab.dataset.tab}`).classList.add("active");
    });
  });
}

/* 9. Color Spectrum Theme Switcher */
function initThemeSwitcher() {
  const btn = document.getElementById("theme-toggle");
  const label = document.getElementById("theme-label");
  const themes = [
    { cls: "", name: "QUANTUM TEAL" },
    { cls: "theme-gold", name: "CYBER-GOLD" },
    { cls: "theme-crimson", name: "NEON-CRIMSON" }
  ];
  let idx = 0;

  btn.addEventListener("click", () => {
    idx = (idx + 1) % themes.length;
    document.body.className = themes[idx].cls;
    label.textContent = themes[idx].name;
  });
}

/* 10. Interactive Neural Terminal (`) */
function initInteractiveCLI() {
  const overlay = document.getElementById("cli-overlay");
  const toggleBtn = document.getElementById("terminal-toggle");
  const heroBtn = document.getElementById("open-cli-hero");
  const closeBtn = document.getElementById("close-cli");
  const form = document.getElementById("cli-form");
  const input = document.getElementById("cli-input");
  const output = document.getElementById("cli-output");

  function openCLI() {
    overlay.classList.add("open");
    input.focus();
    if (!output.innerHTML) {
      printLine("CTS-OS Capsule Shell initialized. Type 'help' to inspect available commands.");
    }
  }

  function printLine(text, isCmd = false) {
    const div = document.createElement("div");
    div.style.marginBottom = "8px";
    div.style.color = isCmd ? "var(--accent-1)" : "var(--text-main)";
    div.textContent = text;
    output.appendChild(div);
    output.scrollTop = output.scrollHeight;
  }

  toggleBtn.addEventListener("click", openCLI);
  heroBtn.addEventListener("click", openCLI);
  closeBtn.addEventListener("click", () => overlay.classList.remove("open"));

  document.addEventListener("keydown", (e) => {
    if (e.key === "`") {
      e.preventDefault();
      overlay.classList.contains("open") ? overlay.classList.remove("open") : openCLI();
    } else if (e.key === "Escape") {
      overlay.classList.remove("open");
      document.getElementById("project-modal").classList.remove("open");
    }
  });

  const commands = {
    help: "Available commands: whoami | education | projects | certs | contact | whatsapp | insta | clear",
    whoami: "CHANDRA TEJA SAI | Final-Year B.Tech CST (Roll: 23A81A0609) at Sri Vasavi Engineering College | Tanuku, AP, India.",
    education: "B.Tech CST (2023-2027) @ Sri Vasavi Engg. College | Inter: Sasi Junior College | SSC: Sri Chaitanya EM High School (Distinction).",
    projects: "1. NEXUS (Bedrock/GraphRAG/LangGraph) | 2. VYOMA (Earth-Intelligence) | 3. CropDoctor V32 (Causal AI) | 4. OTCON 2026 Smart Vision Paper.",
    certs: "SAP Certified ABAP Cloud Back-End Dev (2026) | OCI 2025 GenAI Pro | MySQL 8.0 Dev | NPTEL ML & IoT.",
    contact: "WhatsApp: +91 7569503305 | Instagram: @the_tej_ki_ng | Email: chandratejasai@gmail.com | GitHub: github.com/chanteja"
  };

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const cmd = input.value.trim().toLowerCase();
    if (!cmd) return;
    printLine(`chandra@nexus:~$ ${cmd}`, true);
    if (cmd === "clear") {
      output.innerHTML = "";
    } else if (cmd === "whatsapp") {
      printLine("Redirecting to WhatsApp (+91 7569503305)...");
      window.open("https://wa.me/917569503305?text=Hi%20Chandra%20Teja%20Sai!", "_blank");
    } else if (cmd === "insta" || cmd === "instagram") {
      printLine("Opening Instagram (@the_tej_ki_ng)...");
      window.open("https://www.instagram.com/the_tej_ki_ng/", "_blank");
    } else if (commands[cmd]) {
      printLine(commands[cmd]);
    } else {
      printLine(`Command not found: '${cmd}'. Type 'help' for valid commands.`);
    }
    input.value = "";
  });
}
