// CTS-OS v2027.8 Full-Page Diamond Spatial Scroll & Kinetic Engine

document.addEventListener("DOMContentLoaded", () => {
  initBootSequence();
  initNeuralCanvas();
  initCustomCursor();
  initHoloCard();
  initFullPageDiamondScroll();
  initMagneticButtons();
  initSkillsMatrix();
  initProjectModals();
  initDossierTabs();
  initThemeSwitcher();
  initInteractiveCLI();
});

/* 1. Boot Sequence */
function initBootSequence() {
  const bootScreen = document.getElementById("boot-screen");
  const bootLog = document.getElementById("boot-log");
  const bootBar = document.getElementById("boot-bar");

  const lines = [
    "[OK] Mounting CTS-OS Diamond Spatial Engine v2027.8...",
    "[OK] Calibrating Full-Page Diamond Prism Rotation...",
    "[OK] Linking Direct WhatsApp & Instagram Channels...",
    "[OK] Verifying SAP ABAP Cloud & OCI GenAI Credentials...",
    "[READY] Spatial Diamond Interface Online."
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
      }, 360);
    }
  }, 180);
}

/* 2. Interactive 3D Neural Diamond Lattice Canvas */
function initNeuralCanvas() {
  const canvas = document.getElementById("neural-canvas");
  const ctx = canvas.getContext("2d");
  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);

  const mouse = { x: width / 2, y: height / 2 };
  window.addEventListener("mousemove", (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
  });

  window.addEventListener("resize", () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });

  const nodeCount = Math.min(80, Math.floor((width * height) / 16500));
  const nodes = Array.from({ length: nodeCount }, () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    vx: (Math.random() - 0.5) * 0.6,
    vy: (Math.random() - 0.5) * 0.6,
    r: Math.random() * 2.5 + 1.5
  }));

  function drawDiamond(x, y, size) {
    ctx.beginPath();
    ctx.moveTo(x, y - size);
    ctx.lineTo(x + size, y);
    ctx.lineTo(x, y + size);
    ctx.lineTo(x - size, y);
    ctx.closePath();
  }

  function draw() {
    ctx.clearRect(0, 0, width, height);
    const accent = getComputedStyle(document.body).getPropertyValue("--accent-1").trim() || "#00f5d4";

    for (let i = 0; i < nodes.length; i++) {
      const a = nodes[i];
      a.x += a.vx;
      a.y += a.vy;

      if (a.x < 0 || a.x > width) a.vx *= -1;
      if (a.y < 0 || a.y > height) a.vy *= -1;

      drawDiamond(a.x, a.y, a.r);
      ctx.fillStyle = accent;
      ctx.globalAlpha = 0.55;
      ctx.fill();

      for (let j = i + 1; j < nodes.length; j++) {
        const b = nodes[j];
        const dist = Math.hypot(a.x - b.x, a.y - b.y);
        if (dist < 140) {
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.strokeStyle = accent;
          ctx.globalAlpha = (1 - dist / 140) * 0.18;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }

      const mouseDist = Math.hypot(a.x - mouse.x, a.y - mouse.y);
      if (mouseDist < 185) {
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(mouse.x, mouse.y);
        ctx.strokeStyle = accent;
        ctx.globalAlpha = (1 - mouseDist / 185) * 0.4;
        ctx.stroke();
      }
    }
    requestAnimationFrame(draw);
  }
  draw();
}

/* 3. Custom Diamond Cursor & Ambient Spotlight */
function initCustomCursor() {
  const dot = document.getElementById("cursor-dot");
  const ring = document.getElementById("cursor-ring");
  const spotlight = document.getElementById("spotlight-glow");
  if (!dot || !ring) return;

  window.addEventListener("mousemove", (e) => {
    dot.style.left = `${e.clientX}px`;
    dot.style.top = `${e.clientY}px`;
    ring.style.left = `${e.clientX}px`;
    ring.style.top = `${e.clientY}px`;
    if (spotlight) {
      spotlight.style.left = `${e.clientX}px`;
      spotlight.style.top = `${e.clientY}px`;
    }
  });
}

/* 4. 3D Holographic Card Hover Tilt */
function initHoloCard() {
  const wrapper = document.getElementById("holo-card");
  const card = wrapper?.querySelector(".holo-card");
  if (!wrapper || !card) return;

  wrapper.addEventListener("mousemove", (e) => {
    const rect = wrapper.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    card.style.transform = `rotateY(${x * 22}deg) rotateX(${-y * 22}deg)`;
  });

  wrapper.addEventListener("mouseleave", () => {
    card.style.transform = "rotateY(0deg) rotateX(0deg)";
  });
}

/* 5. FULL-PAGE DIAMOND SCROLL ROTATION ENGINE */
function initFullPageDiamondScroll() {
  const vortexOuter = document.getElementById("vortex-outer");
  const vortexMid = document.getElementById("vortex-mid");
  const vortexInner = document.getElementById("vortex-inner");
  const scrollCube = document.getElementById("scroll-cube");
  const ribbon = document.getElementById("kinetic-ribbon");
  const diamondSections = document.querySelectorAll(".diamond-scroll-section");
  const facetCards = document.querySelectorAll(".diamond-facet-card");

  function updateDiamondScroll() {
    const scrollY = window.scrollY;
    const vh = window.innerHeight;

    // 1. Rotate Full-Viewport Background Diamond Vortex on Scroll
    if (vortexOuter && vortexMid && vortexInner) {
      vortexOuter.style.transform = `rotate(${45 + scrollY * 0.14}deg) scale(${1 + Math.sin(scrollY * 0.002) * 0.08})`;
      vortexMid.style.transform = `rotate(${45 - scrollY * 0.24}deg) scale(${1 + Math.cos(scrollY * 0.002) * 0.08})`;
      vortexInner.style.transform = `rotate(${45 + scrollY * 0.36}deg)`;
    }

    // 2. Rotate Hero 3D Diamond Crystal Core
    if (scrollCube) {
      scrollCube.style.transform = `rotateX(${-22 + scrollY * 0.35}deg) rotateY(${32 + scrollY * 0.55}deg) rotateZ(${45 + scrollY * 0.25}deg)`;
    }

    // 3. Scroll-Driven Kinetic Ribbon
    if (ribbon) {
      ribbon.style.transform = `translateX(${-(scrollY * 0.35) % 900}px)`;
    }

    // 4. FULL PAGE DIAMOND ROTATION: Every section rotates in 3D diamond space as you scroll!
    diamondSections.forEach((sec, idx) => {
      const rect = sec.getBoundingClientRect();
      const secCenter = rect.top + rect.height / 2;
      const offset = (secCenter - vh / 2) / vh; // -1 (above viewport) to +1 (below viewport)
      const clamped = Math.max(-1.2, Math.min(1.2, offset));
      const direction = idx % 2 === 0 ? 1 : -1;

      // Dynamic diamond twist: rotateZ + rotateX + rotateY + subtle scale prism effect
      const rotZ = clamped * 8.5 * direction;
      const rotX = clamped * 12;
      const rotY = clamped * -10 * direction;
      const scale = 1 - Math.min(0.08, Math.abs(clamped) * 0.06);
      const opacity = 1 - Math.min(0.45, Math.max(0, (Math.abs(clamped) - 0.55) * 0.7));

      sec.style.transform = `perspective(1600px) rotateZ(${rotZ}deg) rotateX(${rotX}deg) rotateY(${rotY}deg) scale(${scale})`;
      sec.style.opacity = opacity;
    });

    // 5. Individual Diamond Facet Cards counter-tilt inside sections
    facetCards.forEach((card, i) => {
      const rect = card.getBoundingClientRect();
      const offset = (rect.top + rect.height / 2 - vh / 2) / vh;
      const clamped = Math.max(-1, Math.min(1, offset));
      const dir = i % 2 === 0 ? -1 : 1;
      card.style.transform = `rotateZ(${clamped * 3.5 * dir}deg) rotateY(${clamped * 6 * dir}deg)`;
    });
  }

  window.addEventListener("scroll", updateDiamondScroll, { passive: true });
  window.addEventListener("resize", updateDiamondScroll);
  updateDiamondScroll();
}

/* 6. Magnetic CTA Buttons */
function initMagneticButtons() {
  document.querySelectorAll(".magnetic").forEach((btn) => {
    btn.addEventListener("mousemove", (e) => {
      const rect = btn.getBoundingClientRect();
      const dx = (e.clientX - rect.left - rect.width / 2) * 0.22;
      const dy = (e.clientY - rect.top - rect.height / 2) * 0.22;
      btn.style.transform = `translate(${dx}px, ${dy}px)`;
    });
    btn.addEventListener("mouseleave", () => {
      btn.style.transform = "translate(0px, 0px)";
    });
  });
}

/* 7. Interactive Skills Matrix (Diamond Tier Crystals — Zero Percentages) */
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
        `<span class="crystal-pip ${idx < skill.pips ? "" : "dim"}"></span>`
      ).join("");

      const div = document.createElement("div");
      div.className = "skill-node";
      div.innerHTML = `
        <div class="skill-top">
          <span>${skill.name}</span>
          <span class="skill-tier">${skill.tier}</span>
        </div>
        <div class="crystal-dots">${pipsHtml}</div>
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

/* 8. Project Blueprint Modals */
const PROJECT_BLUEPRINTS = {
  nexus: {
    tag: "UIPATH AGENTHACK GLOBAL // AI DECISION TWIN",
    title: "NEXUS — Autonomous Decision Simulation Platform",
    desc: "Built for the UiPath AgentHack global hackathon, NEXUS constructs a dynamic knowledge graph of enterprise dependencies and runs counterfactual multi-agent simulations before decisions are executed.",
    diagram: `[Enterprise Data] ---> [GraphRAG Knowledge Mesh] ---> [LangGraph Orchestrator]
                                                              |
[Executive Simulation UI] <--- [Scenario Risk Engine] <--- [Amazon Bedrock LLMs]`,
    highlights: [
      "◆ Multi-agent reasoning loops orchestrated via LangGraph state machines.",
      "◆ Grounded enterprise retrieval using GraphRAG to eliminate hallucinated dependencies.",
      "◆ Powered by Amazon Bedrock foundation models for real-time what-if scenario synthesis."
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
      "◆ Modular orchestration pipeline tailored for large-scale Earth observation datasets.",
      "◆ Authored technical proposal and system architecture for Bharatiya Antariksh Hackathon 2026."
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
      "◆ Fuses domain-specific crop physics with machine learning for reliable yield & disease diagnostics.",
      "◆ Built with Next.js and multi-agent advisory workflows for Code for Communities."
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
      "◆ High-speed face detection via BlazeFace CNN paired with temporal identity fusion.",
      "◆ Integrated Tesseract OCR and engagement analytics submitted to OTCON 2026."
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

/* 9. Bio-Data Dossier Tabs */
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

/* 10. Reality Spectrum Theme Switcher */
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

/* 11. Interactive Neural Terminal (`) */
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
      printLine("CTS-OS Diamond Shell initialized. Type 'help' to inspect available commands.");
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
