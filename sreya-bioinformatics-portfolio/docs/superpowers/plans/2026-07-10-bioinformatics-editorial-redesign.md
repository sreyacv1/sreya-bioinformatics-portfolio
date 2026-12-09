# Bioinformatics Editorial Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (<code>- [ ]</code>) syntax for tracking.

**Goal:** Transform Sreya's existing static bioinformatics portfolio into the approved crimson, black, and warm-white editorial experience, using her portrait and preserving honest project and contact behavior.

**Architecture:** Keep the site dependency-free and no-build: semantic HTML supplies all content, one CSS file owns the design system and responsive motion, and one progressively enhanced ES module owns interactions. Dependency-free Node contract tests validate HTML, CSS, assets, and pure JavaScript helpers; real-browser checks validate focus, animation, portrait crop, and responsive layout.

**Tech Stack:** HTML5, CSS3, vanilla JavaScript ES modules, Node.js 24 built-in test runner, FFmpeg for media conversion, and the image-generation editor for background isolation.

## Global Constraints

- Preserve <code>#home</code>, <code>#about</code>, <code>#learning</code>, <code>#projects</code>, <code>#education</code>, and <code>#contact</code>.
- Preserve the biography, location, education, career direction, learning caveats, three project concepts, project-plan content, and contact placeholder protections.
- Use <code>#d7192d</code>, <code>#ff3347</code>, <code>#090909</code>, <code>#f7f0e8</code>, <code>#aaa19b</code>, and <code>#8be0d4</code> as the approved palette.
- Remove the theme switcher, animated canvas, cursor glow, orbital hero, and green/blue theme tokens.
- Keep the project a static no-build website with no framework or runtime dependency.
- Preserve Sreya's facial features, clothing, pose, proportions, and identity in the portrait edit.
- Support a complete 390-pixel mobile layout, keyboard navigation, visible focus, no-JavaScript reading, and <code>prefers-reduced-motion</code>.
- Never use <code>transition: all</code>, permanent <code>will-change</code>, scroll hijacking, or inaccessible hover-only controls.
- The source reel is reference-only and must not ship. The source HEIC remains outside the published site.
- The current directory is not a Git worktree. Do not initialize Git or claim commits were made.

---

## File Map

- Modify <code>index.html</code>: semantic editorial layout, intro, portrait picture, full-screen mobile navigation, preserved content, and accessible dialog hooks.
- Replace <code>styles.css</code>: approved tokens, full-bleed/asymmetric layouts, portrait treatment, responsive rules, focus states, and reduced-motion overrides.
- Modify <code>script.js</code>: progressive enhancement, intro, menu, observers, role text, guarded parallax, accessible modal, contact behavior, and exported pure helpers.
- Modify <code>README.md</code>: feature list, portrait asset notes, local verification, and customization instructions.
- Create <code>package.json</code>: private ES-module metadata and dependency-free test/check scripts.
- Create <code>assets/images/sreya-hero.webp</code> and <code>assets/images/sreya-hero.png</code>: transparent portrait assets.
- Create <code>tests/portrait-assets.test.mjs</code>, <code>tests/portfolio-markup.test.mjs</code>, <code>tests/portfolio-styles.test.mjs</code>, and <code>tests/portfolio-interactions.test.mjs</code>.

---

### Task 1: Produce and Verify the Portrait Assets

**Files:**
- Create: <code>tests/portrait-assets.test.mjs</code>
- Create: <code>assets/images/sreya-hero.webp</code>
- Create: <code>assets/images/sreya-hero.png</code>
- Source only: <code>C:\Users\ssai0\Downloads\IMG20251004142707.heic</code>

**Interfaces:**
- Consumes: the supplied 3072 by 4096, 48-tile HEIC portrait.
- Produces: a 1200 by 1600 transparent PNG and transparent WebP with the same visible subject.

- [ ] **Step 1: Write the failing portrait contract**

Create <code>tests/portrait-assets.test.mjs</code>:

~~~js
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const webpPath = path.join(root, "assets", "images", "sreya-hero.webp");
const pngPath = path.join(root, "assets", "images", "sreya-hero.png");

test("publishes both portrait formats at useful file sizes", () => {
  assert.equal(fs.existsSync(webpPath), true, "sreya-hero.webp must exist");
  assert.equal(fs.existsSync(pngPath), true, "sreya-hero.png must exist");
  assert.ok(fs.statSync(webpPath).size > 30_000, "WebP must contain a real portrait");
  assert.ok(fs.statSync(pngPath).size > 50_000, "PNG must contain a real portrait");
});

test("portrait files have valid WebP and PNG signatures", () => {
  assert.ok(
    fs.existsSync(webpPath) && fs.existsSync(pngPath),
    "portrait assets must exist before signature checks"
  );
  const webp = fs.readFileSync(webpPath);
  const png = fs.readFileSync(pngPath);
  assert.equal(webp.subarray(0, 4).toString("ascii"), "RIFF");
  assert.equal(webp.subarray(8, 12).toString("ascii"), "WEBP");
  assert.deepEqual([...png.subarray(0, 8)], [137, 80, 78, 71, 13, 10, 26, 10]);
  const pngColorType = png[25];
  const hasAlpha = [4, 6].includes(pngColorType) || png.includes(Buffer.from("tRNS", "ascii"));
  assert.equal(hasAlpha, true, "PNG must carry transparency");
});
~~~

- [ ] **Step 2: Run the test and verify RED**

Run:

~~~powershell
& 'C:\Users\ssai0\.cache\codex-runtimes\codex-primary-runtime\dependencies\node\bin\node.exe' --test .\tests\portrait-assets.test.mjs
~~~

Expected: FAIL with <code>sreya-hero.webp must exist</code>. A missing-test-file error is not acceptable.

- [ ] **Step 3: Reconstruct the full portrait from the tiled HEIC**

Use the tested FFmpeg compositor rather than a normal single-stream decode:

~~~powershell
New-Item -ItemType Directory -Force -Path '.\assets\images' | Out-Null
$inputs = (0..47 | ForEach-Object { "[0:v:$_]" }) -join ''
$layout = (0..47 | ForEach-Object { "$(($_ % 6) * 512)_$([math]::Floor($_ / 6) * 512)" }) -join '|'
$filter = $inputs + 'xstack=inputs=48:layout=' + $layout + ':fill=black'
ffmpeg -y -i 'C:\Users\ssai0\Downloads\IMG20251004142707.heic' -filter_complex $filter -frames:v 1 -update 1 "$env:TEMP\sreya-portrait-source.png"
ffprobe -v error -show_entries stream=width,height -of default=noprint_wrappers=1 "$env:TEMP\sreya-portrait-source.png"
~~~

Expected: <code>width=3072</code> and <code>height=4096</code>. Stop if the result is a 512-pixel tile.

- [ ] **Step 4: Isolate the portrait without changing identity**

Use the built-in image-generation editor with <code>$env:TEMP\sreya-portrait-source.png</code> as the edit target and this exact prompt:

> Use case: background-extraction. Asset type: portfolio hero portrait. Input image: Image 1 is the edit target. Replace only the physical background with a perfectly flat solid #00ff00 chroma-key background for local background removal. The background must be one uniform color with no shadows, gradients, texture, reflections, floor plane, or lighting variation. Preserve the woman's exact face, skin tone, hair, expression, jewelry, black clothing, hand position, pose, body proportions, camera perspective, subject lighting, and photographic identity. Keep the entire hair, hand, shoulders, and clothing inside the frame with generous padding and crisp natural edges. Do not beautify, smooth, retouch, restyle, redraw, add objects, change clothing, or alter facial features. Do not use #00ff00 anywhere in the subject. No cast shadow, contact shadow, reflection, text, or watermark.

Copy the generated chroma-key source to <code>tmp/imagegen/sreya-portrait-chroma.png</code>. Inspect it and reject any result that alters identity or clips hair, hand, shoulders, or clothing.

- [ ] **Step 5: Normalize and encode the portrait**

Remove the chroma key with the installed helper, then use FFmpeg to produce exact 1200 by 1600 deliverables while preserving alpha:

~~~powershell
New-Item -ItemType Directory -Force -Path '.\assets\images' | Out-Null
& 'C:\Users\ssai0\.cache\codex-runtimes\codex-primary-runtime\dependencies\python\python.exe' 'C:\Users\ssai0\.codex\skills\.system\imagegen\scripts\remove_chroma_key.py' --input '.\tmp\imagegen\sreya-portrait-chroma.png' --out '.\assets\images\sreya-hero.png' --auto-key border --soft-matte --transparent-threshold 12 --opaque-threshold 220 --despill
ffmpeg -y -i '.\assets\images\sreya-hero.png' -vf "scale=1120:1520:force_original_aspect_ratio=decrease,pad=1200:1600:(ow-iw)/2:oh-ih:color=0x00000000" -frames:v 1 -update 1 "$env:TEMP\sreya-hero-sized.png"
Move-Item -Force -LiteralPath "$env:TEMP\sreya-hero-sized.png" -Destination '.\assets\images\sreya-hero.png'
ffmpeg -y -i '.\assets\images\sreya-hero.png' -c:v libwebp -lossless 0 -quality 88 -compression_level 6 '.\assets\images\sreya-hero.webp'
~~~

Inspect transparent corners and hair edges over white, near black, and <code>#d7192d</code>. If a thin green fringe remains, rerun the helper once with <code>--edge-contract 1</code>. If the built-in chroma-key path cannot preserve complex hair cleanly, stop and ask before using any CLI true-transparency fallback.

Validate both:

~~~powershell
ffprobe -v error -show_entries stream=codec_name,width,height,pix_fmt -of default=noprint_wrappers=1 '.\assets\images\sreya-hero.png'
ffprobe -v error -show_entries stream=codec_name,width,height,pix_fmt -of default=noprint_wrappers=1 '.\assets\images\sreya-hero.webp'
~~~

Expected: 1200 by 1600; PNG and WebP must retain alpha-capable pixel formats.

- [ ] **Step 6: Run the portrait test and verify GREEN**

Run the Step 2 command again.

Expected: 2 tests pass, 0 fail.

- [ ] **Step 7: Record the checkpoint**

Run <code>Get-ChildItem '.\assets\images\sreya-hero.*' | Select-Object Name,Length</code>. Expect exactly the PNG and WebP. Do not attempt a Git commit.

---

### Task 2: Rebuild the Semantic Editorial Markup

**Files:**
- Create: <code>tests/portfolio-markup.test.mjs</code>
- Modify: <code>index.html:1-420</code>

**Interfaces:**
- Consumes: the portrait assets from Task 1.
- Produces: stable IDs and classes consumed by <code>styles.css</code> and <code>script.js</code>.

- [ ] **Step 1: Write the failing markup contracts**

Create <code>tests/portfolio-markup.test.mjs</code>:

~~~js
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const html = fs.readFileSync(path.join(root, "index.html"), "utf8");

test("contains the approved editorial page anatomy", () => {
  for (const token of [
    'class="site-intro"',
    'class="hero-portrait"',
    'class="identity-band"',
    'id="home"',
    'id="about"',
    'id="learning"',
    'id="projects"',
    'id="education"',
    'id="contact"'
  ]) {
    assert.match(html, new RegExp(token.replace(/[.*+?^$()|[\]\\{}]/g, "\\$&")));
  }
  assert.match(html, />BIOINFORMATICS</);
  assert.match(html, />I decode <span>biological data<\/span>/);
});

test("uses an accessible responsive portrait", () => {
  assert.match(html, /<picture class="hero-portrait"/);
  assert.match(html, /srcset="assets\/images\/sreya-hero\.webp"/);
  assert.match(html, /src="assets\/images\/sreya-hero\.png"/);
  assert.match(html, /alt="Portrait of Sreya, a bioinformatics student"/);
});

test("mobile menu and project dialog expose their state", () => {
  assert.match(html, /id="menu-button"[\s\S]*aria-controls="mobile-menu"[\s\S]*aria-expanded="false"/);
  assert.match(html, /id="menu-button"[\s\S]*type="button"/);
  assert.match(html, /id="mobile-menu"[\s\S]*aria-hidden="true"[\s\S]*hidden/);
  assert.match(html, /id="project-modal"[\s\S]*role="dialog"[\s\S]*aria-modal="true"[\s\S]*aria-labelledby="modal-title"[\s\S]*aria-describedby="modal-summary"/);
  assert.match(html, /class="modal-close"[\s\S]*type="button"[\s\S]*aria-label="Close project details"/);
});

test("preserves honest project and contact content", () => {
  assert.equal((html.match(/Project concept/g) || []).length, 3);
  for (const phrase of [
    "DNA Sequence Insight Tool",
    "Gene Expression Explorer",
    "Variant Annotation Notebook",
    "SASTRA",
    "Malappuram"
  ]) {
    assert.match(html, new RegExp(phrase));
  }
  assert.match(html, /id="contact-form"/);
  assert.match(html, /class="placeholder-link" data-platform="LinkedIn"/);
  assert.match(html, /class="placeholder-link" data-platform="GitHub"/);
  const projectTriggers = html.match(/class="[^"]*project-open[^"]*"[^>]*>/g) || [];
  assert.equal(projectTriggers.length, 3);
  for (const trigger of projectTriggers) {
    assert.match(trigger, /type="button"/);
    assert.match(trigger, /aria-haspopup="dialog"/);
    assert.match(trigger, /aria-controls="project-modal"/);
  }
});

test("all same-page links point to existing IDs", () => {
  const ids = new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((match) => match[1]));
  const targets = [...html.matchAll(/href="#([^"]+)"/g)].map((match) => match[1]);
  assert.ok(targets.length > 0);
  for (const target of targets) {
    assert.equal(ids.has(target), true, "Missing target #" + target);
  }
});

test("loads an ES module and removes old theme/canvas UI", () => {
  assert.match(html, /<script type="module" src="script\.js"><\/script>/);
  assert.doesNotMatch(html, /id="theme-toggle"/);
  assert.doesNotMatch(html, /id="dna-canvas"/);
  assert.doesNotMatch(html, /class="cursor-glow"/);
});
~~~

- [ ] **Step 2: Run the markup tests and verify RED**

Run:

~~~powershell
& 'C:\Users\ssai0\.cache\codex-runtimes\codex-primary-runtime\dependencies\node\bin\node.exe' --test .\tests\portfolio-markup.test.mjs
~~~

Expected: editorial anatomy, portrait, menu state, ES-module, and old-theme-removal assertions fail. Preserved-content assertions may pass.

- [ ] **Step 3: Replace the document shell and first viewport**

Keep the existing meta description, Google font connections, stylesheet path, and factual copy. Implement this exact first-viewport contract:

~~~html
<body>
  <div class="site-intro" id="intro" aria-hidden="true">
    <div class="intro-wipe"></div>
    <p>BIOINFORMATICS PORTFOLIO</p>
    <strong>SREYA</strong>
  </div>

  <header class="site-header">
    <a class="brand" href="#home" aria-label="Sreya home">SREYA<span>.</span></a>
    <nav class="desktop-nav" aria-label="Primary navigation">
      <a href="#about">About</a>
      <a href="#learning">Learning</a>
      <a href="#projects">Projects</a>
      <a href="#education">Education</a>
    </nav>
    <a class="header-cta" href="#contact">Let's connect</a>
    <button class="menu-button" id="menu-button" type="button" aria-label="Open menu"
      aria-controls="mobile-menu" aria-expanded="false">
      <span></span><span></span>
    </button>
  </header>

  <nav class="mobile-menu" id="mobile-menu" aria-label="Mobile navigation"
    aria-hidden="true" hidden>
    <a href="#about">About</a>
    <a href="#learning">Learning</a>
    <a href="#projects">Projects</a>
    <a href="#education">Education</a>
    <a href="#contact">Contact</a>
  </nav>

  <main>
    <section class="hero" id="home">
      <div class="hero-copy reveal">
        <p class="eyebrow"><span class="status-dot"></span> Open to internships &amp; learning opportunities</p>
        <p class="hero-intro">Hi, I'm Sreya.</p>
        <h1>I decode <span>biological data</span></h1>
        <p class="hero-summary">A B.Tech Bioinformatics student exploring genomics,
          computational biology, and the stories hidden inside complex datasets.</p>
        <div class="hero-actions">
          <a class="button button-dark" href="#projects">Explore my work <span aria-hidden="true">↘</span></a>
          <a class="text-action" href="#contact">Let's connect</a>
        </div>
      </div>
      <div class="hero-media reveal" data-delay="120">
        <picture class="hero-portrait">
          <source type="image/webp" srcset="assets/images/sreya-hero.webp">
          <img src="assets/images/sreya-hero.png"
            alt="Portrait of Sreya, a bioinformatics student"
            width="1200" height="1600" fetchpriority="high">
        </picture>
        <div class="hero-annotations" aria-hidden="true">
          <span class="data-label label-genomics">GENOMICS</span>
          <span class="data-label label-data">DATA / 01</span>
          <span class="data-label label-discovery">DISCOVERY</span>
          <div class="sequence-orbit">ATG · CGT · GCA · TAA</div>
        </div>
      </div>
      <div class="hero-meta">
        <p><span>Based in</span>Malappuram, Kerala</p>
        <p><span>Studying at</span>SASTRA, Thanjavur</p>
        <p><span>Direction</span>Bioinformatics / Genomics</p>
      </div>
    </section>
  </main>
</body>
~~~

- [ ] **Step 4: Add the remaining editorial sections**

Within the same <code>main</code>, implement this exact order while moving current factual copy into the new structure:

1. <code>.identity-band</code> with oversized <code>BIOINFORMATICS</code>, “Biology gives me the questions. Data gives me a way to investigate them.”, and a duplicated interest marquee.
2. <code>#about.editorial-section</code> with the current About copy and three principles.
3. <code>#learning.editorial-section.section-dark</code> with all three skill groups and four roadmap milestones.
4. <code>#projects.editorial-section</code> with the same three <code>data-project</code> keys, exactly three <code>Project concept</code> labels, and existing <code>.project-open</code> buttons.
5. <code>#education.editorial-section.section-cream</code> with the degree, university, focus labels, and internship goal.
6. <code>#contact.contact-finale</code> with the existing form IDs, placeholder social links, and footer.

Retain <code>#project-modal</code>, <code>#modal-title</code>, <code>#modal-summary</code>, <code>#modal-steps</code>, <code>#modal-outcomes</code>, and <code>#toast</code>. Add <code>aria-describedby="modal-summary"</code> to the dialog, <code>tabindex="-1"</code> to <code>.modal-card</code>, and <code>type="button"</code> plus the tested label to the close button. Each <code>.project-open</code> trigger uses <code>type="button"</code>, <code>aria-haspopup="dialog"</code>, and <code>aria-controls="project-modal"</code>.

- [ ] **Step 5: Preserve no-JavaScript readability**

Do not add <code>class="js"</code> in HTML. JavaScript adds it at runtime, and CSS hides unrevealed elements only under <code>.js .reveal</code>.

- [ ] **Step 6: Run markup and portrait tests and verify GREEN**

Run:

~~~powershell
& 'C:\Users\ssai0\.cache\codex-runtimes\codex-primary-runtime\dependencies\node\bin\node.exe' --test .\tests\portrait-assets.test.mjs .\tests\portfolio-markup.test.mjs
~~~

Expected: all tests pass.

- [ ] **Step 7: Record the checkpoint**

Run <code>Get-Item .\index.html | Select-Object Name,Length,LastWriteTime</code>. Do not attempt a Git commit.

---

### Task 3: Implement the Crimson Editorial Visual and Responsive System

**Files:**
- Create: <code>tests/portfolio-styles.test.mjs</code>
- Modify: <code>styles.css:1-963</code>

**Interfaces:**
- Consumes: the class contract established in Task 2.
- Produces: stable desktop, tablet, mobile, focus, and reduced-motion presentation.

- [ ] **Step 1: Write the failing style contracts**

Create <code>tests/portfolio-styles.test.mjs</code>:

~~~js
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const css = fs.readFileSync(path.join(root, "styles.css"), "utf8");

test("defines the approved palette", () => {
  for (const value of ["#d7192d", "#ff3347", "#090909", "#f7f0e8", "#aaa19b", "#8be0d4"]) {
    assert.match(css, new RegExp(value, "i"));
  }
});

test("styles the editorial signature components", () => {
  for (const selector of [
    ".site-intro",
    ".intro-wipe",
    ".hero-portrait",
    ".identity-band",
    ".contact-finale",
    ".mobile-menu",
    ".modal-card"
  ]) {
    assert.match(css, new RegExp(selector.replace(".", "\\.")));
  }
});

test("contains explicit responsive and reduced-motion handling", () => {
  assert.match(css, /@media\s*\(max-width:\s*1024px\)/);
  assert.match(css, /@media\s*\(max-width:\s*720px\)/);
  assert.match(css, /@media\s*\(max-width:\s*390px\)/);
  assert.match(css, /@media\s*\(pointer:\s*fine\)/);
  assert.match(css, /@media\s*\(prefers-reduced-motion:\s*reduce\)/);
});

test("includes visible focus and usable hit-area contracts", () => {
  assert.match(css, /:focus-visible/);
  assert.match(css, /min-height:\s*(40|4[1-9]|[5-9][0-9])px/);
  assert.match(css, /text-wrap:\s*balance/);
  assert.match(css, /text-wrap:\s*pretty/);
});

test("avoids unsafe transition and rendering hints", () => {
  assert.doesNotMatch(css, /transition\s*:\s*all/i);
  assert.doesNotMatch(css, /will-change\s*:/i);
});

test("keeps no-JavaScript content visible", () => {
  assert.doesNotMatch(css, /(^|\})\s*\.reveal\s*\{[^}]*opacity\s*:\s*0/s);
  assert.match(css, /\.js\s+\.reveal/);
});
~~~

- [ ] **Step 2: Run the style tests and verify RED**

Run:

~~~powershell
& 'C:\Users\ssai0\.cache\codex-runtimes\codex-primary-runtime\dependencies\node\bin\node.exe' --test .\tests\portfolio-styles.test.mjs
~~~

Expected: palette, signature component, 1024/390 breakpoint, fine-pointer, and progressive-enhancement assertions fail.

- [ ] **Step 3: Replace tokens and global rules**

Start <code>styles.css</code> with:

~~~css
:root {
  --crimson: #d7192d;
  --signal-red: #ff3347;
  --ink: #090909;
  --paper: #f7f0e8;
  --stone: #aaa19b;
  --data-cyan: #8be0d4;
  --line-dark: rgba(9, 9, 9, 0.18);
  --line-light: rgba(247, 240, 232, 0.24);
  --display: "Space Grotesk", sans-serif;
  --body: "DM Sans", sans-serif;
  --max-width: 1440px;
}

* { box-sizing: border-box; }
html { scroll-behavior: smooth; -webkit-font-smoothing: antialiased; }
body {
  margin: 0;
  color: var(--ink);
  background: var(--paper);
  font-family: var(--body);
  overflow-x: clip;
}
img { display: block; max-width: 100%; }
h1, h2, h3 { font-family: var(--display); text-wrap: balance; }
p, li { text-wrap: pretty; }
a { color: inherit; text-decoration: none; }
button, input, textarea { font: inherit; }
a:focus-visible, button:focus-visible, input:focus-visible, textarea:focus-visible {
  outline: 3px solid var(--data-cyan);
  outline-offset: 4px;
}
~~~

- [ ] **Step 4: Implement component styles in reading order**

Organize the remainder of the file in this order:

1. Intro overlay: fixed inset, near-black surface, crimson wipe, 1.1-second exit, and <code>.site-intro.is-finished</code>.
2. Sticky header: uppercase wordmark, navigation, CTA, and 44-pixel controls.
3. Hero: full-bleed crimson, two-column grid, <code>clamp()</code> display scale, warm-white text, black primary action, data labels, neutral image outline, and metadata rail.
4. Identity band and marquee: near-black field, oversized clipped word, data-cyan micro-labels, and one transform-based marquee.
5. About, learning, projects, education, contact, footer: full-width fields, thin rules, asymmetric grids, limited radii, and the existing project artworks translated to the new palette.
6. Menu, modal, toast: fixed layers with explicit enter/exit transitions.
7. Reveals: only <code>.js .reveal</code> starts hidden; <code>.js .reveal.is-visible</code> restores opacity and transform.

Use explicit interactive transitions:

~~~css
.button,
.project-open,
.menu-button,
.modal-close {
  min-height: 44px;
  transition-property: transform, color, background-color, border-color, box-shadow;
  transition-duration: 180ms;
  transition-timing-function: ease-out;
}
.button:active,
.project-open:active,
.menu-button:active,
.modal-close:active { transform: scale(0.96); }
~~~

Use this portrait contract:

~~~css
.hero-portrait {
  display: block;
  width: min(100%, 37.5rem);
  aspect-ratio: 3 / 4;
  overflow: hidden;
}
.hero-portrait img {
  width: 100%;
  height: 100%;
  object-fit: contain;
  object-position: 50% 100%;
  outline: 1px solid rgba(255, 255, 255, 0.12);
  outline-offset: -1px;
}
~~~

- [ ] **Step 5: Implement responsive behavior**

- At <code>max-width: 1024px</code>, hide desktop navigation and show the menu button only under the <code>.js</code> enhancement class, limit portrait overlap to the right, and reduce asymmetric grids. Without JavaScript, keep the ordinary anchor navigation visible and allow it to wrap.
- At <code>max-width: 720px</code>, stack hero copy/media/meta, position the portrait after the statement, use the full-screen menu, make project grids single-column, stack contact fields, and use a 4:5 portrait frame. Use <code>object-position: 50% 15%</code>, but revert to <code>contain</code> if the face or hair clips during verification.
- At <code>max-width: 390px</code>, reduce display sizes and gutters so headings, controls, portrait labels, and fields remain inside the viewport.
- Under <code>pointer: fine</code>, enable hover lift and parallax-ready transforms; touch layouts must never require hover.

- [ ] **Step 6: Implement reduced motion**

Use:

~~~css
@media (prefers-reduced-motion: reduce) {
  html { scroll-behavior: auto; }
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
  .site-intro { display: none; }
  .marquee-track { transform: none !important; }
  .js .reveal { opacity: 1; transform: none; filter: none; }
}
~~~

- [ ] **Step 7: Run style and markup tests and verify GREEN**

Run:

~~~powershell
& 'C:\Users\ssai0\.cache\codex-runtimes\codex-primary-runtime\dependencies\node\bin\node.exe' --test .\tests\portfolio-markup.test.mjs .\tests\portfolio-styles.test.mjs
~~~

Expected: all tests pass.

- [ ] **Step 8: Run the direct forbidden-pattern check**

Run:

~~~powershell
$matches = rg -n 'transition:\s*all|will-change\s*:' .\styles.css
if ($LASTEXITCODE -eq 0) { $matches; exit 1 }
if ($LASTEXITCODE -gt 1) { exit $LASTEXITCODE }
~~~

Expected: exit 0 with no matches.

---

### Task 4: Rebuild Interactions as Progressive Enhancement

**Files:**
- Create: <code>tests/portfolio-interactions.test.mjs</code>
- Create: <code>package.json</code>
- Modify: <code>script.js:1-258</code>

**Interfaces:**
- Consumes: Task 2 IDs/classes and existing <code>projectData</code>/<code>SREYA_EMAIL</code>.
- Produces: exported <code>getProject</code>, <code>createMailtoHref</code>, and <code>getWrappedIndex</code> plus DOM behavior.

- [ ] **Step 1: Write the failing interaction tests**

Create <code>tests/portfolio-interactions.test.mjs</code>:

~~~js
import test from "node:test";
import assert from "node:assert/strict";

let portfolio;
let importFailure;
try {
  portfolio = await import("../script.js?test=" + Date.now());
} catch (error) {
  importFailure = error;
}

test("script imports safely without a browser DOM", () => {
  assert.equal(importFailure, undefined);
});

test("returns known projects and rejects unknown keys", () => {
  assert.equal(portfolio?.getProject("sequence")?.title, "DNA Sequence Insight Tool");
  assert.equal(portfolio?.getProject("unknown"), null);
});

test("builds an encoded portfolio mailto URL", () => {
  const href = portfolio?.createMailtoHref({
    recipient: "sreya@example.com",
    name: "Ada",
    email: "ada@example.com",
    message: "Internship & research"
  });
  assert.equal(
    href,
    "mailto:sreya@example.com?subject=Portfolio%20enquiry%20from%20Ada&body=Internship%20%26%20research%0A%0AFrom%3A%20Ada%0AEmail%3A%20ada%40example.com"
  );
});

test("wraps indices for role text and focus loops", () => {
  assert.equal(portfolio?.getWrappedIndex(0, 4, -1), 3);
  assert.equal(portfolio?.getWrappedIndex(3, 4, 1), 0);
  assert.equal(portfolio?.getWrappedIndex(1, 4, 1), 2);
});
~~~

- [ ] **Step 2: Run interaction tests and verify RED**

Run:

~~~powershell
& 'C:\Users\ssai0\.cache\codex-runtimes\codex-primary-runtime\dependencies\node\bin\node.exe' --test .\tests\portfolio-interactions.test.mjs
~~~

Expected: FAIL because the current script touches <code>document</code> during import and exports none of the required helpers.

- [ ] **Step 3: Add ES-module project metadata**

Create <code>package.json</code>:

~~~json
{
  "name": "sreya-bioinformatics-portfolio",
  "private": true,
  "type": "module",
  "scripts": {
    "test": "node --test tests",
    "check": "node --check script.js"
  }
}
~~~

Do not add dependencies.

- [ ] **Step 4: Preserve project data and add tested helpers**

Keep every current <code>projectData</code> value and the <code>SREYA_EMAIL</code> sentinel. Add:

~~~js
export function getProject(key) {
  return projectData[key] ?? null;
}

export function createMailtoHref({ recipient, name, email, message }) {
  const subject = encodeURIComponent("Portfolio enquiry from " + name);
  const body = encodeURIComponent(message + "\n\nFrom: " + name + "\nEmail: " + email);
  return "mailto:" + recipient + "?subject=" + subject + "&body=" + body;
}

export function getWrappedIndex(current, length, delta) {
  if (length <= 0) return 0;
  return (current + delta + length) % length;
}
~~~

Place all browser wiring inside:

~~~js
if (typeof document !== "undefined" && typeof window !== "undefined") {
  document.documentElement.classList.add("js");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const finePointer = window.matchMedia("(pointer: fine)");
}
~~~

Keep these two media-query objects in the same browser-only block and reuse them for the intro, role text, reveals, and parallax rather than querying the same preferences in multiple handlers.

- [ ] **Step 5: Implement intro, navigation, observers, and role text**

Within the browser-only block:

- Add <code>is-finished</code> to the intro after its exit animation and after a 1600ms fallback.
- If reduced motion is active, finish the intro immediately and do not start typing or parallax.
- Toggle menu <code>hidden</code>, <code>open</code>, <code>aria-expanded</code>, <code>aria-hidden</code>, body scroll lock, and button label together. Remove <code>hidden</code> before opening; restore it after closing.
- Close the menu on navigation and Escape; Escape returns focus to the menu button.
- Use <code>IntersectionObserver</code> for reveals and active links; when unsupported, immediately show every reveal element.
- Rotate the existing role phrases only when reduced motion is not requested.

- [ ] **Step 6: Implement guarded portrait parallax**

Attach pointer motion only when <code>(pointer: fine)</code> and <code>(prefers-reduced-motion: no-preference)</code> both match. Clamp portrait translation to 10 pixels per axis and reset it on pointer leave. Do not add global cursor effects or animation-frame loops.

- [ ] **Step 7: Upgrade the project modal**

Preserve all project contents and the missing-key guard. On open, store the trigger, populate content, unhide the modal, lock body scroll, and focus <code>.modal-card</code>. Trap Tab and Shift+Tab within visible links, buttons, inputs, textareas, selects, and nonnegative tabindex elements. Use <code>getWrappedIndex</code> for focus wrapping.

On button, backdrop, or Escape close, hide the modal, release scroll lock unless the mobile menu remains open, remove the trap, and restore focus to the stored trigger.

- [ ] **Step 8: Preserve contact and placeholder behavior**

Use <code>createMailtoHref</code> in the form submit handler. Keep the current toast when the email sentinel is unchanged, keep LinkedIn/GitHub placeholder toasts, and retain the dynamic year.

- [ ] **Step 9: Run interaction tests and syntax checks and verify GREEN**

Run:

~~~powershell
& 'C:\Users\ssai0\.cache\codex-runtimes\codex-primary-runtime\dependencies\node\bin\node.exe' --test .\tests\portfolio-interactions.test.mjs
& 'C:\Users\ssai0\.cache\codex-runtimes\codex-primary-runtime\dependencies\node\bin\node.exe' --check .\script.js
~~~

Expected: 4 tests pass; syntax check exits 0 with no warnings.

- [ ] **Step 10: Run the complete automated suite**

Run:

~~~powershell
& 'C:\Users\ssai0\.cache\codex-runtimes\codex-primary-runtime\dependencies\node\bin\node.exe' --test .\tests
~~~

Expected: all tests pass with 0 failures.

---

### Task 5: Update Documentation and Perform Full Browser Verification

**Files:**
- Modify: <code>README.md:1-75</code>
- Verify: all production and test files

**Interfaces:**
- Consumes: the completed static site.
- Produces: accurate documentation and final test/visual evidence.

- [ ] **Step 1: Update README**

Document these shipped features: crimson intro, portrait-led hero, full-screen mobile navigation, bioinformatics identity band, reduced-motion reveals, keyboard-managed project modal, contact placeholder protection, and dependency-free Node tests. Remove dark/light switcher, canvas background, and “photo intentionally not included” claims.

Preserve email, LinkedIn, GitHub, project-honesty, local-server, GitHub Pages, and Netlify instructions. State that deployment requires <code>assets/images</code> but not the original HEIC.

- [ ] **Step 2: Run all automated verification fresh**

Run:

~~~powershell
& 'C:\Users\ssai0\.cache\codex-runtimes\codex-primary-runtime\dependencies\node\bin\node.exe' --test .\tests
& 'C:\Users\ssai0\.cache\codex-runtimes\codex-primary-runtime\dependencies\node\bin\node.exe' --check .\script.js
~~~

Expected: every test passes and syntax check exits 0.

- [ ] **Step 3: Start the local site**

Run:

~~~powershell
& 'C:\Users\ssai0\.cache\codex-runtimes\codex-primary-runtime\dependencies\python\python.exe' -m http.server 8000
~~~

Keep the server running and open <code>http://localhost:8000</code> in the in-app browser.

- [ ] **Step 4: Verify desktop at 1440 by 900**

Confirm intro exit, clear first-viewport identity, unchanged portrait identity, intact hair/hand/shoulders, correct anchored navigation, active links, all three project dialogs, modal focus trap/restoration, placeholder toasts, and zero console errors.

- [ ] **Step 5: Verify tablet and mobile**

Test 768 by 1024 and 390 by 844. At each viewport evaluate:

~~~js
document.documentElement.scrollWidth <= document.documentElement.clientWidth
~~~

Expected: <code>true</code>. Confirm portrait crop, heading fit, 40-pixel hit areas, menu Escape/focus return, single-column projects, and usable form controls.

- [ ] **Step 6: Verify reduced motion, no JavaScript, and missing portrait resilience**

- Reduced motion: no intro delay, marquee/parallax/typing stops, and all content stays visible.
- JavaScript disabled: all content and anchor navigation remain readable.
- Both portrait URLs blocked: hero text, actions, and decorative field remain legible without overflow.

- [ ] **Step 7: Capture and inspect final screenshots**

Capture full-page desktop and 390-pixel screenshots. Inspect text overlap, awkward wrapping, clipped portrait edges, low contrast, overflow, and excessive empty space. Correct each observed issue, rerun its relevant test, and recapture.

- [ ] **Step 8: Final evidence gate**

Rerun Step 2 after all visual corrections. Record total tests, syntax status, desktop/tablet/mobile overflow, console error count, and remaining placeholder email/social values. Only fresh evidence permits a completion claim.

---

## Plan Self-Review

- Every acceptance criterion maps to an implementation or verification step.
- Portrait paths, section IDs, classes, helper names, palette values, and breakpoints are consistent.
- No runtime packages, build commands, theme remnants, canvas dependencies, or reference-reel assets ship.
- No step defers an unspecified implementation.
- The plan covers no-Git state, progressive enhancement, focus management, reduced motion, missing-image fallback, and 390-pixel overflow.
