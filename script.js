// Replace this placeholder before publishing.
const SREYA_EMAIL = "YOUR_EMAIL_HERE";

const projectData = {
  sequence: {
    title: "DNA Sequence Insight Tool",
    summary: "A compact Python project that reads a FASTA sequence and produces clear, useful summary statistics.",
    steps: [
      "Read a FASTA file using Python or Biopython.",
      "Calculate sequence length, GC content and nucleotide counts.",
      "Identify basic motifs or reverse complements.",
      "Export a clean results table and one visualisation."
    ],
    outcomes: [
      "A public GitHub repository with a readable README.",
      "Sample input and output files.",
      "A screenshot or short demo GIF.",
      "A brief reflection on biological meaning and limitations."
    ]
  },
  expression: {
    title: "Gene Expression Explorer",
    summary: "An R-based exploratory analysis using a small public gene-expression dataset.",
    steps: [
      "Select and document a beginner-friendly public dataset.",
      "Clean the data and explain each transformation.",
      "Create distributions, heatmaps or group comparisons.",
      "Write a short interpretation without overstating conclusions."
    ],
    outcomes: [
      "An R Markdown or Quarto report.",
      "Publication-style figures with captions.",
      "A reproducible environment and source references.",
      "A concise project story for LinkedIn and interviews."
    ]
  },
  variants: {
    title: "Variant Annotation Notebook",
    summary: "A guided notebook that introduces VCF structure and summarises variants from a small example dataset.",
    steps: [
      "Explain core VCF columns and genotype notation.",
      "Parse a small VCF file in Python.",
      "Summarise variant types, locations and quality fields.",
      "Explore an annotation resource and document caveats."
    ],
    outcomes: [
      "A clearly commented Jupyter notebook.",
      "A data dictionary for important VCF fields.",
      "A visual summary of variant categories.",
      "An ethics and interpretation note."
    ]
  }
};

function getProject(key) {
  return projectData[key] ?? null;
}

function createMailtoHref({ recipient, name, email, message }) {
  const subject = encodeURIComponent(`Portfolio enquiry from ${name}`);
  const body = encodeURIComponent(`${message}\n\nFrom: ${name}\nEmail: ${email}`);
  return `mailto:${recipient}?subject=${subject}&body=${body}`;
}

function getWrappedIndex(current, length, delta) {
  if (length <= 0) return 0;
  return (current + delta + length) % length;
}

function activateProjectTrigger(trigger) {
  if (trigger) trigger.disabled = false;
}

function isNonNegativeTabIndex(value) {
  return /^\d+$/.test(String(value));
}

function shouldReduceMotion(prefersReducedMotion, hasExplicitOverride) {
  return Boolean(prefersReducedMotion && !hasExplicitOverride);
}

function resolveMotionPreference(queryPreference, storedPreference, prefersReducedMotion) {
  if (queryPreference === "on" || queryPreference === "off") return queryPreference;
  if (storedPreference === "on" || storedPreference === "off") return storedPreference;
  return prefersReducedMotion ? "off" : "on";
}

const INTRO_TIMING = Object.freeze({
  start: 100,
  resolveEnd: 850,
  holdEnd: 1150,
  splitEnd: 1800,
  heroEnd: 2050,
  hardFinish: 2300
});

function clamp(value, minimum, maximum) {
  return Math.min(maximum, Math.max(minimum, value));
}

function seededUnit(index, seed) {
  let value = Math.imul(index + 1, 0x45d9f3b) ^ seed;
  value ^= value >>> 16;
  value = Math.imul(value, 0x45d9f3b);
  value ^= value >>> 16;
  return (value >>> 0) / 4294967295;
}

function createAsciiFrame(lines, progress, seed = 1729) {
  const resolved = clamp(Number(progress) || 0, 0, 1);
  const dna = "ACGT";

  return lines.map((line, rowIndex) => {
    return [...line].map((character, columnIndex) => {
      if (character === " ") return " ";
      const index = rowIndex * 257 + columnIndex;
      if (resolved >= 1 || seededUnit(index, seed) <= resolved) return character;
      const noiseIndex = Math.floor(seededUnit(index, seed ^ 0x9e3779b9) * dna.length) % dna.length;
      return dna[noiseIndex];
    }).join("");
  }).join("\n");
}

function getAsciiRevealProgress(elapsedMilliseconds) {
  const duration = INTRO_TIMING.resolveEnd - INTRO_TIMING.start;
  return clamp((elapsedMilliseconds - INTRO_TIMING.start) / duration, 0, 1);
}

function createTimedAsciiFrame(lines, elapsedMilliseconds, seed = 1729) {
  if (elapsedMilliseconds < INTRO_TIMING.start) return "";
  return createAsciiFrame(lines, getAsciiRevealProgress(elapsedMilliseconds), seed);
}

function createIntroFinisher({ root, intro, body, cancelAnimationFrame, getFrame }) {
  let finished = false;
  return function finishIntro() {
    if (finished) return false;
    finished = true;
    const frame = getFrame?.();
    if (frame) cancelAnimationFrame?.(frame);
    root?.classList.add("hero-entered");
    root?.classList.remove("intro-pending");
    intro?.classList.add("is-finished");
    body?.classList.remove("intro-active");
    return true;
  };
}

function getIntroPhase(elapsedMilliseconds) {
  if (elapsedMilliseconds < INTRO_TIMING.resolveEnd) return "resolving";
  if (elapsedMilliseconds < INTRO_TIMING.holdEnd) return "holding";
  if (elapsedMilliseconds < INTRO_TIMING.heroEnd) return "splitting";
  return "finished";
}

globalThis.PortfolioCore = Object.freeze({
  getProject,
  createMailtoHref,
  getWrappedIndex,
  activateProjectTrigger,
  isNonNegativeTabIndex,
  shouldReduceMotion,
  resolveMotionPreference,
  createAsciiFrame,
  createTimedAsciiFrame,
  createIntroFinisher,
  getAsciiRevealProgress,
  getIntroPhase,
  INTRO_TIMING
});

if (typeof document !== "undefined" && typeof window !== "undefined") {
  const root = document.documentElement;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const classPreference = root.classList.contains("motion-override")
    ? "on"
    : (root.classList.contains("motion-reduce") ? "off" : null);
  const reduceMotion = resolveMotionPreference(null, classPreference, reducedMotion.matches) === "off";
  const finePointer = window.matchMedia("(pointer: fine)");
  const intro = document.getElementById("intro");
  const asciiPortrait = document.getElementById("ascii-portrait");
  const asciiData = document.getElementById("ascii-portrait-data");
  const menuButton = document.getElementById("menu-button");
  const mobileMenu = document.getElementById("mobile-menu");
  const modal = document.getElementById("project-modal");
  const modalCard = modal?.querySelector(".modal-card");
  const toast = document.getElementById("toast");
  const motionControl = document.querySelector(".motion-control");
  let menuHideTimer;
  let modalTrigger = null;
  let toastTimer;
  let introFrame;

  root.classList.add("js");

  if (motionControl) {
    motionControl.href = reduceMotion ? "?motion=on" : "?motion=off";
    motionControl.textContent = reduceMotion ? "Enable motion" : "Reduce motion";
    motionControl.setAttribute("aria-label", reduceMotion
      ? "Enable portfolio animations"
      : "Reduce portfolio animations");
  }

  const menuIsOpen = () => Boolean(mobileMenu?.classList.contains("open"));
  const modalIsOpen = () => Boolean(modal && !modal.hidden);

  function syncBodyLock() {
    document.body.classList.toggle("modal-open", menuIsOpen() || modalIsOpen());
  }

  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("show");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toast.classList.remove("show"), 2600);
  }

  const finishIntro = createIntroFinisher({
    root,
    intro,
    body: document.body,
    cancelAnimationFrame: frame => window.cancelAnimationFrame(frame),
    getFrame: () => introFrame
  });

  let asciiLines = [];
  try {
    const parsed = JSON.parse(asciiData?.textContent ?? "{}");
    if (parsed.width === 64 && parsed.height === 52 && Array.isArray(parsed.lines)) {
      asciiLines = parsed.lines.filter(line => typeof line === "string" && line.length === 64).slice(0, 52);
    }
  } catch {
    asciiLines = [];
  }

  if (intro) {
    document.body.classList.add("intro-active");
    const targetAscii = asciiLines.join("\n");
    if (asciiPortrait) asciiPortrait.textContent = reduceMotion ? targetAscii : "";

    if (reduceMotion) {
      finishIntro();
    } else {
      const startedAt = window.performance.now();
      const animateIntro = timestamp => {
        const elapsed = timestamp - startedAt;
        if (asciiPortrait && elapsed <= INTRO_TIMING.resolveEnd) {
          asciiPortrait.textContent = createTimedAsciiFrame(asciiLines, elapsed, 1729);
        } else if (asciiPortrait && asciiPortrait.textContent !== targetAscii) {
          asciiPortrait.textContent = targetAscii;
        }
        if (elapsed >= INTRO_TIMING.holdEnd) intro.classList.add("intro-splitting");
        if (elapsed >= INTRO_TIMING.splitEnd) intro.classList.add("intro-revealed");
        if (elapsed >= 1600) root.classList.add("hero-entered");
        if (elapsed >= INTRO_TIMING.heroEnd) {
          finishIntro();
          return;
        }
        introFrame = window.requestAnimationFrame(animateIntro);
      };
      introFrame = window.requestAnimationFrame(animateIntro);
      window.setTimeout(finishIntro, INTRO_TIMING.hardFinish);
    }
  } else {
    root.classList.add("hero-entered");
  }

  const heroPortraitImage = document.querySelector(".hero-portrait img");
  const markPortraitMissing = () => {
    root.classList.add("portrait-missing");
  };
  heroPortraitImage?.addEventListener("error", markPortraitMissing, { once: true });
  if (heroPortraitImage?.complete && heroPortraitImage.naturalWidth === 0) markPortraitMissing();

  function setMenu(open, { returnFocus = false } = {}) {
    if (!menuButton || !mobileMenu) return;
    window.clearTimeout(menuHideTimer);

    if (open) {
      mobileMenu.hidden = false;
      mobileMenu.setAttribute("aria-hidden", "false");
      mobileMenu.classList.add("open");
      menuButton.classList.add("open");
      menuButton.setAttribute("aria-expanded", "true");
      menuButton.setAttribute("aria-label", "Close menu");
    } else {
      mobileMenu.classList.remove("open");
      mobileMenu.setAttribute("aria-hidden", "true");
      menuButton.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "Open menu");
      const hideMenu = () => {
        if (!menuIsOpen()) mobileMenu.hidden = true;
      };
      if (reduceMotion) {
        hideMenu();
      } else {
        menuHideTimer = window.setTimeout(hideMenu, 200);
      }
      if (returnFocus) menuButton.focus();
    }

    syncBodyLock();
  }

  menuButton?.addEventListener("click", () => setMenu(!menuIsOpen()));
  mobileMenu?.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => setMenu(false));
  });

  const revealElements = [...document.querySelectorAll(".reveal")];
  if (reduceMotion || !("IntersectionObserver" in window)) {
    revealElements.forEach(element => element.classList.add("visible"));
  } else {
    const revealObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const delay = Number.parseInt(entry.target.dataset.delay ?? "0", 10) || 0;
        entry.target.style.setProperty("--delay", `${delay}ms`);
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      });
    }, { threshold: 0.12 });
    revealElements.forEach(element => revealObserver.observe(element));
  }

  const sections = [...document.querySelectorAll("main section[id]")];
  const navLinks = [...document.querySelectorAll(".desktop-nav a")];
  if ("IntersectionObserver" in window) {
    const sectionObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        navLinks.forEach(link => {
          link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`);
        });
      });
    }, { rootMargin: "-45% 0px -48% 0px" });
    sections.forEach(section => sectionObserver.observe(section));
  }

  const typed = document.querySelector(".typed-text");
  if (typed && !reduceMotion) {
    let words = [];
    try {
      words = JSON.parse(typed.dataset.words ?? "[]");
    } catch {
      words = [];
    }
    if (words.length > 1) {
      let wordIndex = 0;
      window.setInterval(() => {
        wordIndex = getWrappedIndex(wordIndex, words.length, 1);
        typed.textContent = words[wordIndex];
      }, 2400);
    }
  }

  const hero = document.querySelector(".hero");
  const heroMedia = document.querySelector(".hero-media");
  if (hero && heroMedia && finePointer.matches && !reduceMotion) {
    hero.addEventListener("pointermove", event => {
      const bounds = hero.getBoundingClientRect();
      const x = Math.max(-10, Math.min(10, ((event.clientX - bounds.left) / bounds.width - 0.5) * 20));
      const y = Math.max(-10, Math.min(10, ((event.clientY - bounds.top) / bounds.height - 0.5) * 20));
      heroMedia.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0)`;
    });
    hero.addEventListener("pointerleave", () => {
      heroMedia.style.transform = "translate3d(0, 0, 0)";
    });
  }

  function replaceList(id, items) {
    const list = document.getElementById(id);
    if (!list) return;
    const nodes = items.map(item => {
      const listItem = document.createElement("li");
      listItem.textContent = item;
      return listItem;
    });
    list.replaceChildren(...nodes);
  }

  const focusableSelector = [
    "a[href]",
    "button:not([disabled])",
    "input:not([disabled])",
    "textarea:not([disabled])",
    "select:not([disabled])",
    "[tabindex]"
  ].join(",");

  function getModalFocusables() {
    if (!modal) return [];
    return [...modal.querySelectorAll(focusableSelector)].filter(element => {
      const tabIndex = element.getAttribute("tabindex");
      return !element.hidden
        && element.getAttribute("aria-hidden") !== "true"
        && (tabIndex === null || isNonNegativeTabIndex(tabIndex));
    });
  }

  function trapModalFocus(event) {
    if (event.key !== "Tab" || !modalIsOpen()) return;
    const focusables = getModalFocusables();
    if (focusables.length === 0) {
      event.preventDefault();
      modalCard?.focus();
      return;
    }

    const currentIndex = focusables.indexOf(document.activeElement);
    const delta = event.shiftKey ? -1 : 1;
    if (currentIndex === -1 || (currentIndex === 0 && delta === -1) || (currentIndex === focusables.length - 1 && delta === 1)) {
      event.preventDefault();
      const nextIndex = currentIndex === -1
        ? (delta === -1 ? focusables.length - 1 : 0)
        : getWrappedIndex(currentIndex, focusables.length, delta);
      focusables[nextIndex].focus();
    }
  }

  function openProject(key, trigger) {
    const project = getProject(key);
    if (!project || !modal || !modalCard) return;
    modalTrigger = trigger ?? document.activeElement;
    const title = document.getElementById("modal-title");
    const summary = document.getElementById("modal-summary");
    if (title) title.textContent = project.title;
    if (summary) summary.textContent = project.summary;
    replaceList("modal-steps", project.steps);
    replaceList("modal-outcomes", project.outcomes);
    modal.hidden = false;
    syncBodyLock();
    document.addEventListener("keydown", trapModalFocus);
    modalCard.focus();
  }

  function closeModal() {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.removeEventListener("keydown", trapModalFocus);
    syncBodyLock();
    if (modalTrigger instanceof HTMLElement) modalTrigger.focus();
    modalTrigger = null;
  }

  document.querySelectorAll(".project-card[data-project]").forEach(card => {
    const trigger = card.querySelector(".project-open");
    activateProjectTrigger(trigger);
    trigger?.addEventListener("click", () => openProject(card.dataset.project, trigger));
  });
  document.querySelectorAll("[data-close-modal]").forEach(control => {
    control.addEventListener("click", closeModal);
  });

  window.addEventListener("keydown", event => {
    if (event.key !== "Escape") return;
    if (modalIsOpen()) {
      event.preventDefault();
      closeModal();
    } else if (menuIsOpen()) {
      event.preventDefault();
      setMenu(false, { returnFocus: true });
    }
  });

  document.getElementById("contact-form")?.addEventListener("submit", event => {
    event.preventDefault();
    if (SREYA_EMAIL === "YOUR_EMAIL_HERE") {
      showToast("Add Sreya’s email in script.js before publishing.");
      return;
    }
    const name = document.getElementById("sender-name")?.value.trim() ?? "";
    const email = document.getElementById("sender-email")?.value.trim() ?? "";
    const message = document.getElementById("sender-message")?.value.trim() ?? "";
    window.location.href = createMailtoHref({ recipient: SREYA_EMAIL, name, email, message });
  });

  document.querySelectorAll(".placeholder-link").forEach(link => {
    link.addEventListener("click", event => {
      event.preventDefault();
      showToast(`Add Sreya’s ${link.dataset.platform} link before publishing.`);
    });
  });

  const year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());
}
