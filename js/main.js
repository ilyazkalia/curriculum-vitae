import { CV_DATA } from "../data/cv-data.js";
import { createGravityArena } from "./gravity.js";
import { initLivingBackground } from "./background.js";
import { createClipDeck } from "./clipdeck.js";

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => document.querySelectorAll(selector);

let gravityController = null;
let bgController = null;
let toastTimer = null;

function showToast(message) {
  const toast = $("#toast");
  toast.textContent = message;
  toast.classList.add("is-visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("is-visible"), 2200);
}

async function copyEmail() {
  const email = CV_DATA.profile.email;
  try {
    await navigator.clipboard.writeText(email);
    showToast(`EMAIL DISALIN: ${email}`);
  } catch {
    const temp = document.createElement("textarea");
    temp.value = email;
    document.body.appendChild(temp);
    temp.select();
    document.execCommand("copy");
    document.body.removeChild(temp);
    showToast(`EMAIL DISALIN: ${email}`);
  }
}

function hydrateProfile() {
  const { profile } = CV_DATA;
  document.title = `${profile.name} — Interactive Web CV`;

  $("#heroStatus").textContent = profile.statusText;
  $("#heroName").textContent = profile.name;
  $("#heroRole").textContent = profile.role;
  $("#heroTagline").textContent = profile.tagline;
  $("#cardHandle").textContent = profile.handle;
  $("#cardLocation").textContent = profile.location;
  $("#giantEmailBtn").textContent = profile.email;

  const avatar = $("#heroAvatar");
  avatar.src = profile.avatarUrl;
  avatar.alt = profile.avatarAlt || profile.name;

  $("#footerYear").textContent = `${new Date().getFullYear()} // ${profile.handle}`;

  // Kinetic Marquee
  const marqueeTrack = $("#marqueeTrack");
  if (marqueeTrack && profile.marqueeItems) {
    const itemsHtml = profile.marqueeItems
      .map((item) => `<span class="marquee-item">${item}<span class="marquee-sep">◆</span></span>`)
      .join("");
    marqueeTrack.innerHTML = itemsHtml + itemsHtml;
  }
}

function hydrateManifesto() {
  const { about } = CV_DATA;
  $("#aboutHeadline").textContent = about.headline;

  const bodyEl = $("#aboutParagraphs");
  bodyEl.innerHTML = about.paragraphs.map((p) => `<p>${p}</p>`).join("");

  const statsEl = $("#quickStatsStrip");
  statsEl.innerHTML = about.quickStats
    .map(
      (s) => `
      <div class="stat-card">
        <div class="stat-label">${s.label}</div>
        <div class="stat-value">${s.value}</div>
      </div>`
    )
    .join("");
}

function hydrateWorks() {
  const listEl = $("#worksList");
  listEl.innerHTML = CV_DATA.projects
    .map(
      (proj) => `
      <button type="button" class="work-row" data-project-id="${proj.id}">
        <span class="work-year">${proj.year}</span>
        <div>
          <h3 class="work-title">${proj.title}</h3>
          <span class="work-cat">${proj.category}</span>
        </div>
        <p class="work-summary">${proj.summary}</p>
        <span class="work-cta">INSPECT ↗</span>
      </button>`
    )
    .join("");

  listEl.addEventListener("click", (e) => {
    const row = e.target.closest(".work-row");
    if (!row) return;
    const project = CV_DATA.projects.find((p) => p.id === row.dataset.projectId);
    if (project) openProjectModal(project);
  });
}

function hydrateWorkflow() {
  const gridEl = $("#workflowGrid");
  gridEl.innerHTML = CV_DATA.workflow
    .map(
      (item) => `
      <article class="workflow-card">
        <div class="workflow-top">
          <span class="workflow-num">${item.index}</span>
          <span class="workflow-tag">${item.tag}</span>
        </div>
        <h3 class="workflow-title">${item.title}</h3>
        <p class="workflow-desc">${item.description}</p>
      </article>`
    )
    .join("");
}

function renderTimeline(filter = "ALL") {
  const listEl = $("#timelineList");
  const items =
    filter === "ALL"
      ? CV_DATA.experience
      : CV_DATA.experience.filter((item) => item.type === filter);

  if (items.length === 0) {
    listEl.innerHTML = `<div class="timeline-item"><span class="muted-text">Belum ada data untuk kategori ${filter}.</span></div>`;
    return;
  }

  listEl.innerHTML = items
    .map(
      (item) => `
      <article class="timeline-item">
        <div>
          <div class="timeline-period">${item.period}</div>
          <span class="timeline-type">${item.type}</span>
        </div>
        <div>
          <h3 class="timeline-role">${item.role}</h3>
          <div class="timeline-place">${item.place}</div>
          <ul class="timeline-highlights">
            ${item.highlights.map((h) => `<li>${h}</li>`).join("")}
          </ul>
        </div>
      </article>`
    )
    .join("");
}

function hydrateSocials() {
  const gridEl = $("#socialGrid");
  gridEl.innerHTML = CV_DATA.socials
    .map(
      (soc) => `
      <a href="${soc.url}" target="_blank" rel="noopener noreferrer" class="social-card">
        <div>
          <span class="social-name">${soc.label}</span>
          <span class="social-handle">${soc.handle}</span>
        </div>
        <span>↗</span>
      </a>`
    )
    .join("");
}

/* Project Inspector Modal */
function openProjectModal(project) {
  const modal = $("#projectModal");
  $("#modalCategory").textContent = project.category;
  $("#modalYearRole").textContent = `${project.year} // ${project.role}`;
  $("#modalTitle").textContent = project.title;
  $("#modalDesc").textContent = project.description;
  $("#modalMetrics").textContent = project.metrics || "";

  const img = $("#modalImage");
  img.src = project.imageUrl;
  img.alt = project.title;

  $("#modalStack").innerHTML = project.stack
    .map((tech) => `<span class="stack-pill">${tech}</span>`)
    .join("");

  const liveLink = $("#modalLiveLink");
  const repoLink = $("#modalRepoLink");
  liveLink.textContent = project.primaryLabel || "LIVE DEMO ↗";
  repoLink.textContent = project.secondaryLabel || "SOURCE CODE ↗";
  liveLink.href = project.liveUrl || "#";
  repoLink.href = project.repoUrl || "#";
  liveLink.style.display = project.liveUrl ? "inline-flex" : "none";
  repoLink.style.display = project.repoUrl ? "inline-flex" : "none";

  modal.hidden = false;
  document.body.style.overflow = "hidden";
}

function closeProjectModal() {
  const modal = $("#projectModal");
  if (modal.hidden) return;
  modal.hidden = true;
  document.body.style.overflow = "";
}

/* 3D Tilt Portrait Badge */
function initTiltCard() {
  const card = $("#tiltCard");
  const glare = $("#cardGlare");
  if (!card) return;

  card.addEventListener("pointermove", (e) => {
    if (document.body.classList.contains("clean-mode")) return;
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;

    const rotateY = (x - 0.5) * 22;
    const rotateX = (0.5 - y) * 22;

    card.style.transform = `rotateX(${rotateX.toFixed(1)}deg) rotateY(${rotateY.toFixed(1)}deg)`;
    if (glare) {
      glare.style.background = `radial-gradient(circle at ${(x * 100).toFixed(0)}% ${(y * 100).toFixed(0)}%, rgba(226, 194, 117, 0.3), transparent 60%)`;
    }
  });

  card.addEventListener("pointerleave", () => {
    card.style.transform = "rotateX(0deg) rotateY(0deg)";
  });

  // Subtle 3D hover tilt on How I Work cards (desktop fine pointer)
  if (window.matchMedia("(pointer: fine)").matches) {
    $$(".workflow-card").forEach((wfCard) => {
      wfCard.addEventListener("pointermove", (e) => {
        const rect = wfCard.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width;
        const y = (e.clientY - rect.top) / rect.height;
        const ry = (x - 0.5) * 9;
        const rx = (0.5 - y) * 9;
        wfCard.style.transform = `translateY(-4px) rotateX(${rx.toFixed(1)}deg) rotateY(${ry.toFixed(1)}deg)`;
      });
      wfCard.addEventListener("pointerleave", () => {
        wfCard.style.transform = "";
      });
    });
  }
}

/* Scroll Progress & Reveal */
function initScrollEffects() {
  const progressEl = $("#scrollProgress");
  window.addEventListener("scroll", () => {
    if (!progressEl) return;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? (window.scrollY / docHeight) * 100 : 0;
    progressEl.style.width = `${Math.min(100, pct).toFixed(1)}%`;
  });

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  $$(".reveal-on-scroll").forEach((el) => observer.observe(el));
}

/* Live Clock & Telemetry Cursor */
function initTelemetryAndCursor() {
  const coordsEl = $("#coordsReadout");
  const clockEl = $("#clockReadout");
  const dot = $("#cursorDot");
  const ring = $("#cursorRing");

  let mouseX = window.innerWidth / 2;
  let mouseY = window.innerHeight / 2;
  let ringX = mouseX;
  let ringY = mouseY;

  window.addEventListener("pointermove", (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    if (coordsEl) {
      const rx = String(Math.round(mouseX)).padStart(3, "0");
      const ry = String(Math.round(mouseY)).padStart(3, "0");
      coordsEl.textContent = `X:${rx} Y:${ry}`;
    }
    if (dot) {
      dot.style.left = `${mouseX}px`;
      dot.style.top = `${mouseY}px`;
    }
  });

  function animateRing() {
    ringX += (mouseX - ringX) * 0.18;
    ringY += (mouseY - ringY) * 0.18;
    if (ring) {
      ring.style.left = `${ringX}px`;
      ring.style.top = `${ringY}px`;
    }
    requestAnimationFrame(animateRing);
  }
  animateRing();

  document.addEventListener("pointerover", (e) => {
    if (!ring) return;
    if (e.target.closest("a, button, .skill-chip, .portrait-badge, .clip-card")) {
      ring.classList.add("is-hover");
    }
  });

  document.addEventListener("pointerout", (e) => {
    if (!ring) return;
    if (e.target.closest("a, button, .skill-chip, .portrait-badge, .clip-card")) {
      ring.classList.remove("is-hover");
    }
  });

  function updateClock() {
    if (!clockEl) return;
    const now = new Date();
    const formatted = now.toLocaleTimeString("id-ID", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false
    });
    clockEl.textContent = `LOCAL // ${formatted}`;
  }
  updateClock();
  setInterval(updateClock, 1000);
}

function initControls() {
  $("#copyEmailBtn").addEventListener("click", copyEmail);
  $("#giantEmailBtn").addEventListener("click", copyEmail);
  $("#printCvBtn").addEventListener("click", () => window.print());

  const cleanBtn = $("#toggleCleanMode");
  cleanBtn.addEventListener("click", () => {
    const isClean = document.body.classList.toggle("clean-mode");
    if (gravityController) gravityController.setPaused(isClean);
    const labelSpan = cleanBtn.querySelector("span:last-child");
    if (labelSpan) labelSpan.textContent = isClean ? "DARK CV" : "LIGHT CV";
    showToast(isClean ? "MODE TERANG AKTIF (WARM ALABASTER)" : "MODE GELAP AKTIF (OBSIDIAN & GOLD)");
  });

  $$(".filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      $$(".filter-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      renderTimeline(btn.dataset.filter);
    });
  });

  $("#modalCloseBtn").addEventListener("click", closeProjectModal);
  $("#projectModal").addEventListener("click", (e) => {
    if (e.target === $("#projectModal")) closeProjectModal();
  });
  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeProjectModal();
  });

  const btnZeroG = $("#btnZeroG");
  btnZeroG.addEventListener("click", () => {
    if (!gravityController) return;
    const isZero = gravityController.toggleZeroG();
    btnZeroG.textContent = isZero ? "ZERO-G: ON" : "ZERO-G: OFF";
    btnZeroG.classList.toggle("is-active", isZero);
  });

  $("#btnShake").addEventListener("click", () => {
    if (gravityController) gravityController.shake();
  });

  $("#btnResetGravity").addEventListener("click", () => {
    if (!gravityController) return;
    gravityController.reset();
    btnZeroG.textContent = "ZERO-G: OFF";
    btnZeroG.classList.remove("is-active");
  });
}

function boot() {
  hydrateProfile();
  hydrateManifesto();
  hydrateWorks();
  hydrateWorkflow();
  renderTimeline("ALL");
  hydrateSocials();

  bgController = initLivingBackground($("#bgParticles"), $("#bgSpotlight"));

  createClipDeck($("#clipStack"), CV_DATA.clips, {
    glowEl: $("#clipAmbientGlow"),
    counterEl: $("#clipCounter"),
    prevBtn: $("#clipPrevBtn"),
    nextBtn: $("#clipNextBtn"),
    muteBtn: $("#clipMuteBtn")
  });

  const arena = $("#gravityArena");
  if (arena) {
    gravityController = createGravityArena(arena, CV_DATA.gravitySkills);
  }

  initTiltCard();
  initScrollEffects();
  initTelemetryAndCursor();
  initControls();
}

document.addEventListener("DOMContentLoaded", boot);
