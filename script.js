const SREYA_EMAIL = "sreyacv636@gmail.com";

const projectData = {
  amp: {
    title: "Resurrecting Lost Antimicrobial Peptides from Deep Evolutionary Time",
    summary:
      "Computational research (2026) pairing maximum-likelihood ancestral protein reconstruction with an ESM-2 protein language model to mine extinct vertebrate immune sequences — framed with homology-aware controls and honest negative results.",
    steps: [
      "Reconstructed 84 ancestral vertebrate immune proteins (100–350 Mya) across 27 protein families and 291 orthologs using MAFFT, IQ-TREE 2, ModelFinder, and empirical-Bayes ASR.",
      "Scored 1.39M peptide windows with an ESM-2 650M activity predictor against AMPlify and APD3 benchmarks, surfacing 1.13M peptides absent from public databases and 176 leads surviving the full filter cascade.",
      "Evaluated candidate folds with ESMFold and validated novelty against a substitution-matched null model."
    ],
    outcomes: [
      "Prevented train/test sequence leakage with CD-HIT homology clustering: AUROC 0.946 vs an over-optimistic 0.998 on a random split.",
      "Explicitly tested and falsified the motivating 'deeper ancestors are richer in antimicrobials' hypothesis.",
      "All results in silico (no wet-lab validation); packaged as a validated computational resource plus honest negative results."
    ],
    repoUrl: "",
    note: "Computational research (2026) · In silico discovery with built-in homology & null controls."
  },
  gastric: {
    title: "Gastric Cancer Multi-Omics — Prognosis, CAF Programme & Tumour Microbiome",
    summary:
      "Reproducible one-command R 4.3 pipeline integrating host transcriptomics, tumour microbiome, single-cell RNA-seq, and human genetics across multi-cohort gastric cancer datasets.",
    steps: [
      "Integrated TCGA-STAD, GTEx, 5 GEO cohorts, scRNA-seq, 16S microbiome data, and IEU OpenGWAS in a versioned one-command R pipeline.",
      "Trained a 25-gene LASSO-Cox prognostic signature with nested cross-validation and multi-cohort external decision-curve analysis.",
      "Applied WGCNA co-expression analysis, GSEA, immune deconvolution, two-sample Mendelian randomisation, and drug repurposing."
    ],
    outcomes: [
      "Achieved nested-CV C-index 0.61 with external multi-cohort validation and combined clinical + genomic decision-curve analysis.",
      "Identified a WGCNA cancer-associated-fibroblast (CAF) module preserved across 3 independent cohorts (Z-summary 15.9–17.1) and localised it to fibroblasts in scRNA-seq.",
      "Demonstrated that an apparent tumour-microbiome 'dysbiosis' signal was a sequencing-batch artefact, while two-sample Mendelian randomisation returned an honest null."
    ],
    repoUrl: "https://github.com/sreyacv1/GASTRIC-CANCER",
    note: "Open-source R 4.3 pipeline · Reproducible multi-cohort & single-cell validation."
  },
  kras: {
    title: "Cracking KRAS G12D — AI-Guided De Novo Inhibitor Design",
    summary:
      "Boltzmann AI Research Agent Hackathon 2026 (Mendel Agent · Small-Molecule Design track): designed novel non-covalent inhibitors for the KRAS G12D switch II pocket (PDB 7RPZ, 1.3 Å) benchmarked at every stage against the clinical inhibitor MRTX1133.",
    steps: [
      "Pocket validation (Binding_Site_Prediction): confirmed Pocket-1 switch II druggability at 0.4083 (~100× higher than distal pockets ≤ 0.0041) on PDB 7RPZ.",
      "De novo generation (Structure_Based_Generator): produced 46 valid, unique molecules (0 invalid) with QED 0.63–0.94, MW ~310–400, and SA ~2.1–4.0; shortlisted 15 diverse candidates.",
      "Reproducible docking & QSPR/novelty screen: ran two independent blind DiffDock runs carrying MRTX1133 as positive control (filtering 4 off-target binders), plus Lipinski/Veber QSPR and 2D Tanimoto checks vs ChEMBL."
    ],
    outcomes: [
      "8 of 15 candidates beat MRTX1133's in-pocket pose confidence across both independent DiffDock runs (top lead KRAS-SII-042 scored −0.25 vs −1.56 for MRTX1133 with 14 switch II contacts).",
      "All 8 in-pocket leads pass Lipinski's Rule of 5 at roughly half the molecular weight (MW 326–385, QED 0.86–0.93 vs MRTX1133 MW 601, QED 0.32).",
      "Delivered a 3-lead portfolio — Binding (KRAS-SII-042, Tanimoto 0.43), Developability (KRAS-SII-001, QED 0.93), and Novelty (KRAS-SII-014, Tanimoto 0.55) — as computational candidates requiring synthesis & SPR/ITC validation."
    ],
    scorecard: {
      caption: "3-Lead Candidate Portfolio vs MRTX1133 Control (Boltzmann Mendel Agent)",
      headers: ["Molecule", "DiffDock Conf.", "Contacts", "QED", "MW", "Rule of 5", "Tanimoto", "Role"],
      rows: [
        { cells: ["KRAS-SII-042", "-0.25 (best)", "14", "0.92", "350", "Pass", "0.43 (top)", "Binding lead"], kind: "lead" },
        { cells: ["KRAS-SII-001", "-0.88", "11", "0.93", "326", "Pass", "0.67", "Developability"], kind: "lead" },
        { cells: ["KRAS-SII-014", "-0.86", "9", "0.86", "385", "Pass", "0.55", "Novelty lead"], kind: "lead" },
        { cells: ["MRTX1133 (ref)", "-1.56", "14", "0.32", "601", "Fail (MW)", "reference", "Positive control"], kind: "ref" }
      ]
    },
    repoUrl: "",
    image: "assets/images/kras-g12d-results.png",
    imageAlt: "DiffDock confidence and QED drug-likeness comparison against MRTX1133",
    imageLight: true,
    deckUrl: "assets/images/KRAS_G12D_Hackathon.pptx",
    certUrl: "assets/images/Sreya%20C%20V.pdf",
    note: "Boltzmann AI Research Agent Hackathon 2026 · Certificate ID: BZ268001 · In silico prioritization."
  },
  rag: {
    title: "RAG-Based Document Q&A Assistant",
    summary:
      "End-to-end retrieval-augmented generation pipeline in Python & LangChain that turns PDFs and text documents into grounded, citation-backed answers.",
    steps: [
      "Ingests PDF and plain-text files, chunks content cleanly, and embeds passages with sentence-transformers (all-MiniLM-L6-v2) into a vector store.",
      "Retrieves top passages via semantic similarity and streams answers through a provider-agnostic OpenAI-compatible LLM layer (Ollama / vLLM / hosted).",
      "Surfaces interactive results inside a Streamlit UI with relevance-scored source cards."
    ],
    outcomes: [
      "Enforces grounded responses with inline [n] citations mapped directly to retrieved passages.",
      "Decoupled LLM backend allows zero-cost local inference (Ollama / vLLM) or hosted API endpoints without changing pipeline code."
    ],
    repoUrl: "https://github.com/sreyacv1/q-n-a-assistant",
    note: "Open-source Python + LangChain + Streamlit RAG system."
  },
  nlp: {
    title: "NLP Benchmarks — Sentiment & Interpretable Fake News Detection",
    summary:
      "Comparative ML and transformer NLP projects evaluating accuracy, speed, and model interpretability across real-world text datasets.",
    steps: [
      "Sentiment Analyzer: Built a Streamlit app pairing a tweet-tuned RoBERTa transformer (Hugging Face) with a rule-based VADER fallback and batched GPU DataFrame inference.",
      "Fake News Detector: Trained a stratified TF-IDF + Logistic Regression baseline on 6,335 labelled articles and compared it against a fine-tuned DistilBERT model on GPU."
    ],
    outcomes: [
      "RoBERTa reached 72% three-class accuracy versus VADER's 53% on a 2,000-tweet benchmark.",
      "Surfaced top FAKE/REAL signal tokens from the linear model for clear human interpretability alongside transformer benchmarking."
    ],
    repoUrl: "",
    note: "Python · PyTorch · Hugging Face Transformers · scikit-learn · Streamlit."
  },
  products: {
    title: "Unalone & DuoGrow — AI Wellness & Accountability Builds",
    summary:
      "Team-built AI applications shipped under hackathon constraints, combining frontend engineering, voice LLM workflows, and product ownership.",
    steps: [
      "Unalone (Smart India Hackathon): Built the JavaScript/Node.js frontend for a self-help web app featuring a mood-adaptive voice LLM chatbot, anonymous peer connect, and one-click personalised actions.",
      "DuoGrow (OpenAI Hackathon — 'AI in Daily Life' track): Served as Team Lead — owned the product concept, split engineering tasks, and drove a TypeScript accountability app pairing two users to a working build."
    ],
    outcomes: [
      "Unalone cleared Smart India Hackathon internal college selection.",
      "DuoGrow shipped as a complete working TypeScript hackathon prototype with shared goal-tracking."
    ],
    repoUrl: "https://github.com/sreyacv1/Unalone",
    note: "Team & Product Projects · Smart India Hackathon & OpenAI Hackathon."
  },
  loreal: {
    title: "L'Oréal Sustainability Challenge 2026 — CeraVe MOVED",
    summary:
      "Team product & sustainability strategy for Option 02 ('Longevity and Future Aging for GenZ in the Era of Climate Change and Pollution'), designing climate-adaptive skin longevity for Indian Gen Z.",
    steps: [
      "Synthesised market, dermatological, and sustainability evidence (Mintel, Myntra, PMC PM2.5 meta-analysis, and L'Oréal 2025 packaging reports) into a crisp one-slide product pitch.",
      "Designed a 2-step AM Prevent (ectoin, niacinamide 4%, Mexoryl 400 + iron oxides) / PM Reverse (ectoin, ceramides, bifida lysate, centella) regimen paired with a phone-scan Invisible Aging Score.",
      "Built a circular packaging and India-first go-to-market plan (quick-commerce refills, mono-material PP tubes, and regional dermatology/student onboarding)."
    ],
    outcomes: [
      "Targeted −70% packaging per user vs a 7–10 step routine, 50% recycled plastic at launch, and 0 single-use sachets (replaced by a refillable ₹149 travel mini-tube).",
      "Grounded biological rationale in UVA/visible light, >41°C heat, and PM2.5 oxidative-stress & barrier pathways."
    ],
    repoUrl: "",
    image: "assets/images/CeraVe_MOVED_OneSlide.png",
    imageAlt: "CeraVe MOVED one-slide product and sustainability concept for L'Oréal Sustainability Challenge 2026",
    note: "L'Oréal Sustainability Challenge 2026 · Team Entry (Option 02)."
  }
};

const ROLE_FIT_PILLARS = [
  {
    id: "bioinformatics",
    label: "Bioinformatics & Computational Biology",
    keywords: [
      "bioinformatics", "computational biology", "genomics", "proteomics", "evolution",
      "phylogen", "sequence", "peptide", "protein", "esm", "blast", "mafft", "iq-tree",
      "cd-hit", "fasta", "fastq", "galaxy", "biology", "biotech", "scientific", "research", "intern"
    ],
    reason:
      "Built an end-to-end evolutionary genomics pipeline reconstructing 84 ancestral vertebrate proteins (100–350 Mya) across 27 families and scoring 1.39M peptide windows with ESM-2 650M, surfacing 176 validated leads with CD-HIT homology-aware splits (AUROC 0.946 vs 0.998 random).",
    action: { type: "project", project: "amp", label: "Inspect AMP Research" }
  },
  {
    id: "multiomics",
    label: "Multi-Omics, Oncology & Biostatistics",
    keywords: [
      "omics", "multi-omics", "cancer", "oncology", "transcriptomics", "rna", "scrna",
      "single-cell", "microbiome", "16s", "gwas", "mendelian", "biostatistics", "statistics",
      "survival", "cox", "lasso", "wgcna", "gsea", "tcga", "geo", "r ", "clinical", "data analyst", "data science"
    ],
    reason:
      "Engineered a one-command R 4.3 gastric cancer multi-omics pipeline integrating TCGA-STAD, GTEx, 5 GEO cohorts, scRNA-seq, 16S microbiome, and OpenGWAS — deriving a 25-gene LASSO-Cox signature (C-index 0.61), localising a preserved CAF module (Z-summary 15.9–17.1), and catching a sequencing-batch artefact.",
    action: { type: "project", project: "gastric", label: "Inspect Gastric Multi-Omics" }
  },
  {
    id: "drugdesign",
    label: "AI Drug Design & Cheminformatics",
    keywords: [
      "drug", "inhibitor", "docking", "diffdock", "rdkit", "chembl", "molecule", "small-molecule",
      "cheminformatics", "qsar", "qspr", "ligand", "pocket", "kras", "pymol", "structural", "pharma", "therapeutics"
    ],
    reason:
      "Used the Boltzmann Mendel AI agent to design 46 de novo small molecules against the KRAS G12D switch II pocket (PDB 7RPZ, druggability 0.4083) with MRTX1133 as positive control — delivering a 3-lead portfolio (KRAS-SII-042, 001, 014) where 8/15 beat reference DiffDock confidence (−0.25 vs −1.56), QED reached 0.93 vs 0.32, and Tanimoto novelty held at 0.43–0.67 vs ChEMBL.",
    action: { type: "project", project: "kras", label: "Inspect KRAS G12D" }
  },
  {
    id: "aiml",
    label: "AI / ML, NLP & RAG Engineering",
    keywords: [
      "ai", "ml", "machine learning", "deep learning", "nlp", "rag", "llm", "langchain",
      "transformer", "roberta", "distilbert", "pytorch", "scikit", "embedding", "vector",
      "chatbot", "retrieval", "ollama", "vllm", "huggingface", "hugging face", "streamlit", "gen ai", "genai"
    ],
    reason:
      "Shipped a LangChain + all-MiniLM-L6-v2 RAG Document Q&A assistant with inline [n] citations and Ollama/vLLM support, plus NLP benchmarks (tweet-tuned RoBERTa hitting 72% vs VADER 53% on 2,000 tweets, and TF-IDF/DistilBERT fake-news classification on 6,335 articles).",
    action: { type: "project", project: "rag", label: "Inspect RAG & NLP" }
  },
  {
    id: "productdesign",
    label: "AI Product Design, Interactive Demos & Visual Storytelling",
    keywords: [
      "design", "designer", "demo", "storytelling", "visual", "creative", "interactive",
      "ui", "ux", "prototype", "showcase", "claude", "higgsfield", "product design", "ai product"
    ],
    reason:
      "Combines hands-on AI tooling with frontend product craft & visual storytelling — created the L'Oréal Sustainability Challenge 2026 (CeraVe MOVED) product/scientific concept deck, led DuoGrow (OpenAI Hackathon), built the voice-LLM frontend for Unalone (SIH), shipped live Streamlit AI demos (RAG Q&A & Sentiment Analyzer), and showcases interactive storytelling in this custom portfolio.",
    action: { type: "project", project: "products", label: "Inspect AI Product Builds" }
  },
  {
    id: "software",
    label: "Software Engineering & Product Delivery",
    keywords: [
      "software", "developer", "engineer", "frontend", "backend", "full-stack", "fullstack",
      "web", "javascript", "typescript", "node", "python", "c++", "git", "linux", "shell",
      "product", "lead", "hackathon", "team", "ui", "app"
    ],
    reason:
      "Experienced shipping real software across Python, R, C/C++, JavaScript, TypeScript, Linux/shell, and Git — clearing Smart India Hackathon internal college selection (Unalone frontend) and leading a team to ship DuoGrow (TypeScript) at the OpenAI Hackathon.",
    action: { type: "project", project: "products", label: "Inspect Hackathon Builds" }
  }
];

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
  return "on";
}

function evaluateRoleFit(query) {
  const normalized = String(query || "").toLowerCase();
  const scored = ROLE_FIT_PILLARS.map(pillar => {
    let score = 0;
    const matchedKeywords = [];
    for (const kw of pillar.keywords) {
      if (normalized.includes(kw)) {
        score += kw.length > 5 ? 2 : 1;
        matchedKeywords.push(kw.trim());
      }
    }
    return { pillar, score, matchedKeywords };
  }).sort((a, b) => b.score - a.score);

  const topMatches = scored.filter(item => item.score > 0).slice(0, 3);
  const selected = topMatches.length > 0 ? topMatches : scored.slice(0, 3);

  const bullets = selected.map(item => item.pillar.reason);
  bullets.push(
    "Scientific rigour across every role: guards against data leakage, embeds positive & null controls, documents honest negative results, and versions pipelines for one-command reproducibility."
  );

  const actions = selected.map(item => item.pillar.action);
  actions.push({ type: "resume", label: "View Resume" });
  actions.push({ type: "scroll", target: "#contact", label: "Contact Sreya" });

  return {
    headline: topMatches.length > 0
      ? `Why Sreya is a strong fit (${selected.map(item => item.pillar.label).join(" · ")})`
      : "Why Sreya is a strong fit across computational & research roles",
    bullets,
    actions
  };
}

function analyzeChatQuery(rawQuery) {
  const query = String(rawQuery || "").trim();
  const lower = query.toLowerCase();

  if (!query) {
    return {
      text: "Ask me to jump to any section, inspect a project, open Sreya's resume, or paste any role to see why she's a great fit.",
      actions: [
        { type: "scroll", target: "#projects", label: "View Research" },
        { type: "resume", label: "Open Resume" }
      ]
    };
  }

  const projectTriggers = [
    { key: "amp", words: ["antimicrobial", "amp", "peptide", "evolutionary", "esm-2", "ancestor"] },
    { key: "gastric", words: ["gastric", "cancer", "multi-omics", "caf", "microbiome", "wgcna"] },
    { key: "kras", words: ["kras", "g12d", "inhibitor", "diffdock", "boltzmann", "drug design", "certificate", "bz268001"] },
    { key: "rag", words: ["rag", "q&a", "document", "langchain", "ollama"] },
    { key: "nlp", words: ["sentiment", "fake news", "roberta", "vader", "distilbert", "nlp benchmark"] },
    { key: "products", words: ["unalone", "duogrow", "sih", "openai hackathon"] },
    { key: "loreal", words: ["loreal", "l'oreal", "cerave", "moved", "sustainability"] }
  ];

  const wantsNavigation = /\b(go to|jump to|scroll|navigate|show|open|take me|view|visit|where is)\b/.test(lower);
  const isRoleFitQuery = /\b(fit|hire|good for|role|job|intern|position|candidate|recruit|jd|description|why sreya|why am i|why should|match|qualif)\b/.test(lower);

  if (!isRoleFitQuery) {
    for (const item of projectTriggers) {
      if (item.words.some(word => lower.includes(word))) {
        const proj = getProject(item.key);
        return {
          text: `Opening "${proj.title}" — ${proj.summary}`,
          navigate: { type: "project", project: item.key },
          actions: [
            { type: "project", project: item.key, label: "Open Case Study" },
            { type: "scroll", target: "#projects", label: "All Projects" }
          ]
        };
      }
    }
  }

  if (wantsNavigation || /^(about|toolkit|skills|learning|projects|research|education|resume|cv|contact|home|top)$/i.test(lower)) {
    if (/\b(resume|cv|pdf|download)\b/.test(lower)) {
      return {
        text: "Opening Sreya's resume page where you can view her full 1-page CV or save/print it as a PDF.",
        navigate: { type: "resume" },
        actions: [{ type: "resume", label: "Open Resume ↗" }]
      };
    }
    if (/\b(about|bio|background|principles)\b/.test(lower)) {
      return {
        text: "Scrolling to 01 · About Me — Sreya's background and scientific principles.",
        navigate: { type: "scroll", target: "#about" },
        actions: [{ type: "scroll", target: "#about", label: "Go to About" }]
      };
    }
    if (/\b(toolkit|skills|tools|tech|stack|learning|roadmap)\b/.test(lower)) {
      return {
        text: "Scrolling to 02 · Technical Toolkit — Python, R, PyTorch, ESM-2, DiffDock, RDKit, and multi-omics tools.",
        navigate: { type: "scroll", target: "#learning" },
        actions: [{ type: "scroll", target: "#learning", label: "Go to Toolkit" }]
      };
    }
    if (/\b(projects|research|work|portfolio|case)\b/.test(lower)) {
      return {
        text: "Scrolling to 03 · Research & Projects — click any card to inspect methods, controls, and metrics.",
        navigate: { type: "scroll", target: "#projects" },
        actions: [{ type: "scroll", target: "#projects", label: "Go to Projects" }]
      };
    }
    if (/\b(education|university|sastra|degree|college|gpa|cgpa|school)\b/.test(lower)) {
      return {
        text: "Scrolling to 04 · Education — B.Tech in Bioinformatics at SASTRA Deemed University (Expected 2027).",
        navigate: { type: "scroll", target: "#education" },
        actions: [{ type: "scroll", target: "#education", label: "Go to Education" }]
      };
    }
    if (/\b(contact|email|reach|connect|message|phone|hire)\b/.test(lower)) {
      return {
        text: `Scrolling to Contact — you can email Sreya directly at ${SREYA_EMAIL} or send a message via the form.`,
        navigate: { type: "scroll", target: "#contact" },
        actions: [{ type: "scroll", target: "#contact", label: "Go to Contact" }]
      };
    }
    if (/\b(home|top)\b/.test(lower)) {
      return {
        text: "Scrolling back to the top of the portfolio.",
        navigate: { type: "scroll", target: "#home" },
        actions: [{ type: "scroll", target: "#home", label: "Back to Top" }]
      };
    }
  }

  if (/\b(email|phone|number|location|relocate|languages|speak)\b/.test(lower) && !isRoleFitQuery) {
    return {
      text: `Sreya C V is based in Malappuram, Kerala and open to relocation across India. Email: ${SREYA_EMAIL} · Phone: +91 90741 22676 · GitHub: github.com/sreyacv1 · LinkedIn: linkedin.com/in/sreya-cv-680617393 · Languages: English (fluent), Malayalam (native), Tamil, Hindi.`,
      actions: [
        { type: "scroll", target: "#contact", label: "Contact Section" },
        { type: "resume", label: "View Resume" }
      ]
    };
  }

  const fit = evaluateRoleFit(query);
  return {
    text: fit.headline,
    bullets: fit.bullets,
    actions: fit.actions
  };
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
  evaluateRoleFit,
  analyzeChatQuery,
  createAsciiFrame,
  createTimedAsciiFrame,
  createIntroFinisher,
  getAsciiRevealProgress,
  getIntroPhase,
  INTRO_TIMING
});

if (typeof document !== "undefined" && typeof window !== "undefined") {
  const root = document.documentElement;
  const classPreference = root.classList.contains("motion-override")
    ? "on"
    : (root.classList.contains("motion-reduce") ? "off" : null);
  const reduceMotion = resolveMotionPreference(null, classPreference) === "off";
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

  // Interactive custom pointer effect
  const pointerRing = document.getElementById("pointer-ring");
  const pointerDot = document.getElementById("pointer-dot");
  const pointerLabel = document.getElementById("pointer-label");

  if (pointerRing && pointerDot && finePointer.matches && !reduceMotion) {
    let targetX = -100;
    let targetY = -100;
    let ringX = -100;
    let ringY = -100;
    let pointerVisible = false;
    let pointerRaf = 0;

    const renderPointer = () => {
      ringX += (targetX - ringX) * 0.2;
      ringY += (targetY - ringY) * 0.2;
      pointerDot.style.transform = `translate3d(${targetX}px, ${targetY}px, 0)`;
      pointerRing.style.transform = `translate3d(${ringX.toFixed(2)}px, ${ringY.toFixed(2)}px, 0)`;

      if (Math.abs(targetX - ringX) > 0.2 || Math.abs(targetY - ringY) > 0.2) {
        pointerRaf = window.requestAnimationFrame(renderPointer);
      } else {
        pointerRaf = 0;
      }
    };

    const updatePointerState = target => {
      const element = target instanceof Element ? target : null;
      const inDark = Boolean(element?.closest(".identity-band, .section-dark, .site-footer, .chat-header, .roadmap-card"));
      const inCrimson = Boolean(element?.closest(".hero, .contact-finale, .marquee"));
      pointerRing.classList.toggle("on-dark", inDark);
      pointerRing.classList.toggle("on-crimson", inCrimson && !inDark);

      const card = element?.closest(".project-card");
      const portrait = element?.closest(".hero-portrait");
      const interactive = element?.closest("a, button, input, textarea, .chat-chip, .tag-list span, .principle-card");

      if (card) {
        pointerRing.classList.add("is-hovering", "has-label");
        if (pointerLabel) pointerLabel.textContent = "CASE";
      } else if (portrait) {
        pointerRing.classList.add("is-hovering", "has-label");
        if (pointerLabel) pointerLabel.textContent = "SREYA";
      } else {
        pointerRing.classList.remove("has-label");
        pointerRing.classList.toggle("is-hovering", Boolean(interactive));
        if (pointerLabel) pointerLabel.textContent = "";
      }
    };

    window.addEventListener("pointermove", event => {
      if (event.pointerType && event.pointerType !== "mouse") return;
      targetX = event.clientX;
      targetY = event.clientY;
      if (!pointerVisible) {
        pointerVisible = true;
        ringX = targetX;
        ringY = targetY;
        root.classList.add("pointer-enabled");
        pointerRing.classList.add("is-visible");
        pointerDot.classList.add("is-visible");
      }
      updatePointerState(event.target);
      if (!pointerRaf) pointerRaf = window.requestAnimationFrame(renderPointer);
    }, { passive: true });

    window.addEventListener("pointerdown", () => {
      pointerRing.classList.add("is-pressed");
    });

    window.addEventListener("pointerup", () => {
      pointerRing.classList.remove("is-pressed");
    });

    document.addEventListener("mouseleave", () => {
      pointerVisible = false;
      pointerRing.classList.remove("is-visible");
      pointerDot.classList.remove("is-visible");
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
    const modalMedia = document.getElementById("modal-media");
    const modalImage = document.getElementById("modal-image");
    const modalScorecard = document.getElementById("modal-scorecard");
    const repoLink = document.getElementById("modal-repo-link");
    const deckLink = document.getElementById("modal-deck-link");
    const certLink = document.getElementById("modal-cert-link");
    const modalNote = document.getElementById("modal-note");

    if (title) title.textContent = project.title;
    if (summary) summary.textContent = project.summary;
    if (modalMedia && modalImage) {
      if (project.image) {
        modalImage.src = project.image;
        modalImage.alt = project.imageAlt ?? project.title;
        modalMedia.classList.toggle("is-light", Boolean(project.imageLight));
        modalMedia.hidden = false;
      } else {
        modalMedia.hidden = true;
        modalMedia.classList.remove("is-light");
        modalImage.removeAttribute("src");
        modalImage.alt = "";
      }
    }
    if (modalScorecard) {
      if (project.scorecard) {
        const heading = document.createElement("p");
        heading.className = "modal-scorecard-title";
        heading.textContent = project.scorecard.caption;

        const table = document.createElement("table");
        const thead = document.createElement("thead");
        const headRow = document.createElement("tr");
        for (const label of project.scorecard.headers) {
          const th = document.createElement("th");
          th.textContent = label;
          headRow.appendChild(th);
        }
        thead.appendChild(headRow);
        table.appendChild(thead);

        const tbody = document.createElement("tbody");
        for (const row of project.scorecard.rows) {
          const tr = document.createElement("tr");
          if (row.kind === "lead") tr.className = "row-lead";
          if (row.kind === "ref") tr.className = "row-ref";
          for (const val of row.cells) {
            const td = document.createElement("td");
            td.textContent = val;
            tr.appendChild(td);
          }
          tbody.appendChild(tr);
        }
        table.appendChild(tbody);
        modalScorecard.replaceChildren(heading, table);
        modalScorecard.hidden = false;
      } else {
        modalScorecard.replaceChildren();
        modalScorecard.hidden = true;
      }
    }
    replaceList("modal-steps", project.steps);
    replaceList("modal-outcomes", project.outcomes);
    if (modalNote) modalNote.textContent = project.note ?? "";
    if (repoLink) {
      if (project.repoUrl) {
        repoLink.href = project.repoUrl;
        repoLink.hidden = false;
      } else {
        repoLink.href = "#";
        repoLink.hidden = true;
      }
    }
    if (deckLink) {
      if (project.deckUrl) {
        deckLink.href = project.deckUrl;
        deckLink.hidden = false;
      } else {
        deckLink.href = "#";
        deckLink.hidden = true;
      }
    }
    if (certLink) {
      if (project.certUrl) {
        certLink.href = project.certUrl;
        certLink.hidden = false;
      } else {
        certLink.href = "#";
        certLink.hidden = true;
      }
    }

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

  // Portfolio navigation & role-fit chatbot
  const chatToggle = document.getElementById("chat-toggle");
  const chatPanel = document.getElementById("chat-panel");
  const chatClose = document.getElementById("chat-close");
  const chatMessages = document.getElementById("chat-messages");
  const chatForm = document.getElementById("chat-form");
  const chatInput = document.getElementById("chat-input");
  let chatInitialized = false;

  const chatIsOpen = () => Boolean(chatPanel && !chatPanel.hidden);

  function executeChatAction(action) {
    if (!action) return;
    if (action.type === "scroll" && action.target) {
      const targetEl = document.querySelector(action.target);
      targetEl?.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
    } else if (action.type === "project" && action.project) {
      document.getElementById("projects")?.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
      openProject(action.project, chatToggle);
    } else if (action.type === "resume") {
      window.location.href = "resume.html";
    }
  }

  function appendChatMessage(role, payload) {
    if (!chatMessages) return;
    const bubble = document.createElement("div");
    bubble.className = `chat-bubble ${role}`;

    if (typeof payload === "string") {
      const p = document.createElement("p");
      p.textContent = payload;
      bubble.appendChild(p);
    } else {
      if (payload.text) {
        const heading = document.createElement("p");
        const strong = document.createElement("strong");
        strong.textContent = payload.text;
        heading.appendChild(strong);
        bubble.appendChild(heading);
      }

      if (Array.isArray(payload.bullets) && payload.bullets.length > 0) {
        const ul = document.createElement("ul");
        for (const item of payload.bullets) {
          const li = document.createElement("li");
          li.textContent = item;
          ul.appendChild(li);
        }
        bubble.appendChild(ul);
      }

      if (Array.isArray(payload.actions) && payload.actions.length > 0) {
        const row = document.createElement("div");
        row.className = "chat-actions-row";
        for (const action of payload.actions) {
          const btn = document.createElement("button");
          btn.type = "button";
          btn.className = "chat-action-btn";
          btn.textContent = action.label;
          btn.addEventListener("click", () => executeChatAction(action));
          row.appendChild(btn);
        }
        bubble.appendChild(row);
      }
    }

    chatMessages.appendChild(bubble);
    chatMessages.scrollTop = chatMessages.scrollHeight;
  }

  function setChatOpen(open) {
    if (!chatPanel || !chatToggle) return;
    chatPanel.hidden = !open;
    chatToggle.setAttribute("aria-expanded", String(open));
    if (open) {
      if (!chatInitialized) {
        chatInitialized = true;
        appendChatMessage("bot", {
          text: "Hi! I'm Sreya's portfolio guide.",
          bullets: [
            "Ask me to navigate anywhere (e.g. 'Go to projects', 'Open KRAS G12D', 'Open resume').",
            "Ask or paste any role (e.g. 'Bioinformatics Intern', 'Multi-Omics Analyst', 'AI / RAG Engineer', 'Drug Discovery') to see why Sreya is a strong fit."
          ],
          actions: [
            { type: "scroll", target: "#projects", label: "Explore Research" },
            { type: "resume", label: "View Resume" }
          ]
        });
      }
      chatInput?.focus();
    } else {
      chatToggle.focus();
    }
  }

  function handleChatSubmission(promptText) {
    const clean = promptText.trim();
    if (!clean) return;
    appendChatMessage("user", clean);
    const response = analyzeChatQuery(clean);
    appendChatMessage("bot", response);
    if (response.navigate && response.navigate.type !== "resume") {
      executeChatAction(response.navigate);
    }
  }

  chatToggle?.addEventListener("click", () => setChatOpen(!chatIsOpen()));
  chatClose?.addEventListener("click", () => setChatOpen(false));

  document.querySelectorAll("[data-chat-prompt]").forEach(chip => {
    chip.addEventListener("click", () => {
      if (!chatIsOpen()) setChatOpen(true);
      handleChatSubmission(chip.dataset.chatPrompt ?? "");
    });
  });

  chatForm?.addEventListener("submit", event => {
    event.preventDefault();
    if (!chatInput) return;
    const text = chatInput.value;
    chatInput.value = "";
    handleChatSubmission(text);
  });

  window.addEventListener("keydown", event => {
    if (event.key !== "Escape") return;
    if (modalIsOpen()) {
      event.preventDefault();
      closeModal();
    } else if (menuIsOpen()) {
      event.preventDefault();
      setMenu(false, { returnFocus: true });
    } else if (chatIsOpen()) {
      event.preventDefault();
      setChatOpen(false);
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
      showToast(`Add Sreya’s ${link.dataset.platform} profile URL in index.html.`);
    });
  });

  const year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());
}
