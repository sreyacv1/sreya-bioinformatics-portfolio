# Sreya Bioinformatics Editorial Redesign

**Date:** 2026-07-10  
**Status:** Approved in conversation; awaiting written-spec review  
**Reference:** The user-provided portfolio reel and portrait photograph

## Objective

Redesign the existing single-page bioinformatics portfolio with the same high-energy editorial character as the reference reel while creating an original identity for Sreya. The result should feel bold, personal, and memorable without copying the reference creator's name, exact layouts, copy, or artwork.

The redesign must keep the portfolio honest: project concepts remain clearly labelled, current learning goals are not presented as professional mastery, and the existing biography, education, and contact intent remain intact.

## Current Project Context

The site is a dependency-free static project made of `index.html`, `styles.css`, and `script.js`. It currently includes anchored navigation, a theme switcher, scroll reveals, a typed-text hero, animated canvas particles, project-plan modals, a contact form that opens an email client, and placeholder LinkedIn/GitHub links.

The redesign will preserve the no-build workflow and use semantic HTML, CSS, and browser JavaScript. No frontend framework or runtime dependency will be introduced.

## Design Direction

### Purpose and Audience

The first viewport must immediately communicate that Sreya is a bioinformatics student interested in genomics, biological data, and computational biology. The primary audience is internship reviewers, research mentors, collaborators, and early-career recruiters who need to understand her direction quickly.

### Tone

The tone is editorial, youthful, technical, and confident. Large typography and deliberate motion provide the energy of the reference; restrained data motifs and honest copy keep the work credible.

### Memorable Detail

The signature composition is a deep-crimson hero containing Sreya's isolated portrait, a large statement about decoding biological data, and fine DNA/sequence annotations. A full-screen `SREYA` wordmark reveal introduces the page, and an oversized `BIOINFORMATICS` band acts as the main scroll transition.

## Visual System

### Palette

- Deep crimson: `#d7192d` for the hero, contact finale, active states, and major accents.
- Signal red: `#ff3347` for non-text highlights and animated lines.
- Near black: `#090909` for editorial sections and primary text on light surfaces.
- Warm white: `#f7f0e8` for page surfaces and readable text on crimson/black.
- Muted stone: `#aaa19b` for secondary copy.
- Data cyan: `#8be0d4` used sparingly for scientific annotations and focus details.

Warm white must be used for normal-sized text on crimson. Signal red is decorative and must not carry small text.

### Typography

- `Space Grotesk` is the display face for the wordmark, hero, section titles, and oversized typography.
- `DM Sans` is the body and interface face.
- A system monospace stack is used only for sequence strings, coordinates, and data labels.
- Headings use balanced wrapping; body copy uses comfortable line lengths and pretty wrapping.

### Surfaces and Shape

The layout relies on full-bleed color fields, thin rules, clipped media, and asymmetric columns rather than card-heavy nesting. Corners are mostly square or subtly rounded. Buttons and small interactive panels use coherent radii, explicit borders, and tactile pressed states.

## Page Structure

### 1. Intro Reveal

A fixed, full-viewport intro displays `SREYA` on near black with a crimson wipe and a small `BIOINFORMATICS PORTFOLIO` label. It exits in approximately 1.1 seconds and never blocks the page when `prefers-reduced-motion` is enabled.

### 2. Header and Navigation

A slim sticky header contains the Sreya wordmark, anchored navigation, and one primary `Let's connect` action. The existing theme switcher is removed so the site keeps one recognizable signature palette. Desktop navigation highlights the current section. Mobile uses an accessible full-screen menu with correct `aria-expanded` state and keyboard behavior.

### 3. Hero

The desktop hero is a two-column deep-crimson composition:

- Left: availability label, `Hi, I'm Sreya` introduction, the statement `I decode biological data`, supporting copy, project/contact actions, and concise location/education metadata.
- Right: Sreya's background-isolated portrait, framed as a large editorial cutout with a neutral outline. DNA arcs, sequence fragments, and small labels (`GENOMICS`, `DATA`, `DISCOVERY`) add subject context without obscuring the face.

The supplied HEIC portrait will be converted to a web format, have its background removed, and be exported as an optimized transparent WebP with a PNG fallback. Facial features, clothing, pose, and identity must remain unchanged.

### 4. Identity Band

A near-black full-width band introduces oversized `BIOINFORMATICS` typography, a moving list of interest areas, and a short statement about combining biology with computation. This replaces generic decoration with a clear identity moment.

### 5. About

The About section uses one large personal statement and three concise principles: learn deeply, work reproducibly, and ask better questions. Typography and rules create hierarchy instead of enclosing every item in a card.

### 6. Skills and Learning Roadmap

Skills are organized into computational foundations, biological foundations, and analysis tools. A vertical milestone rail communicates that these are active learning areas. Scientific labels and sequence/grid motifs provide visual structure.

### 7. Projects

The existing three project concepts remain. The featured DNA Sequence Insight Tool receives the largest panel; the gene-expression and variant-annotation concepts use distinct chart and chromosome artwork. Each item retains an honest `Project concept` label and opens the existing detailed modal.

### 8. Education and Goal

Education becomes an editorial timeline with the degree, university, current status, and focus areas. A contrasting goal statement explains the internship and collaboration opportunities Sreya is seeking.

### 9. Contact Finale

A full-width crimson closing section contains a direct invitation, the contact form, and social links. Existing placeholder protection for email, LinkedIn, and GitHub remains until real values are supplied.

## Motion and Interaction

- The intro uses a one-shot wipe and wordmark reveal.
- Hero text and portrait enter with short staggered opacity, translate, and clip transitions.
- Pointer parallax is limited to fine-pointer desktop devices and uses small transform ranges.
- Sections reveal through `IntersectionObserver`; oversized words and indexes slide only enough to reinforce reading order.
- The interest marquee moves continuously at a calm rate and pauses for reduced-motion users.
- Project panels have explicit hover, focus, and pressed states. The modal closes through its close button, backdrop, or Escape key, traps focus while open, and restores focus to its trigger.
- Navigation scrolling remains native and does not hijack the user's scroll.
- No animation relies on `transition: all`, and no permanent `will-change` declarations are used.

## Responsive Behavior

- Above 1024px: two-column hero, full navigation, asymmetric project and content grids.
- From 721px to 1024px: portrait overlaps the hero field without covering essential text; grids simplify to two columns where appropriate.
- At 720px and below: text and portrait stack, the portrait receives a controlled crop, actions remain reachable, and navigation becomes a full-screen menu.
- At 390px width, headings must remain within the viewport, buttons must not overlap, and every interactive target must be at least 40 by 40 pixels.
- Pointer-only effects are disabled on touch devices.

## Accessibility and Resilience

- Semantic landmarks and existing section anchors remain.
- The portrait has meaningful alt text; decorative sequence graphics are hidden from assistive technology.
- Keyboard focus is highly visible against crimson, black, and warm-white surfaces.
- The menu and modal maintain accurate ARIA state and logical focus order.
- `prefers-reduced-motion: reduce` removes the intro delay, marquee movement, parallax, and nonessential reveal transforms.
- If JavaScript is unavailable, the portfolio content remains visible and anchor navigation still works.
- If the portrait fails to load, the hero text and decorative background remain legible and balanced.

## Implementation Boundaries

### Files to Modify

- `index.html`: new semantic layout, copy arrangement, portrait markup, and accessible navigation/dialog structure.
- `styles.css`: the new design tokens, layout, responsive states, and motion system.
- `script.js`: intro completion, menu/modal accessibility, section observation, typing or rotating role text, and guarded parallax.
- `README.md`: asset and customization instructions matching the redesigned site.

### Files to Add

- `assets/images/sreya-hero.webp`: optimized transparent portrait.
- `assets/images/sreya-hero.png`: fallback transparent portrait.
- `tests/portfolio-contract.test.mjs`: dependency-free structural and accessibility contract tests.

The user-provided reel is a design reference only and will not be embedded or shipped with the website. The original HEIC photograph remains outside the published site.

## Error Handling

- Missing contact values continue to produce a visible toast instead of opening invalid links.
- Missing project data does not open an empty modal.
- Menu and modal state are reset safely on Escape and relevant navigation.
- Browser features such as `IntersectionObserver` and fine-pointer parallax are treated as enhancements; core content must not depend on them.

## Verification Strategy

Implementation will follow a test-first sequence:

1. Add failing contract tests for the required landmarks, section IDs, portrait sources and alt text, menu/dialog ARIA state, reduced-motion stylesheet, image files, and forbidden `transition: all` usage.
2. Implement the smallest HTML/CSS/JavaScript change that satisfies each contract and rerun the tests after every behavior slice.
3. Run JavaScript syntax checks and verify all asset paths and anchor targets.
4. Exercise the page in a real browser at desktop, tablet, and 390-pixel mobile widths.
5. Test keyboard navigation, menu open/close, modal open/close and focus restoration, placeholder-link toasts, and reduced-motion rendering.
6. Capture and inspect desktop and mobile screenshots for text fit, portrait crop, contrast, unintended overflow, and reference-level visual energy.

## Acceptance Criteria

- The first viewport clearly identifies Sreya and bioinformatics within seconds.
- The page reflects the reel's bold red/black editorial energy without copying its branding or exact compositions.
- Sreya's supplied portrait is prominent, recognizable, and cleanly integrated.
- Existing factual content and honest project labels are preserved.
- Navigation, project details, and contact placeholder behavior remain functional.
- The site is usable at 390px mobile width and at common desktop sizes without horizontal overflow.
- Keyboard and reduced-motion users receive a complete, understandable experience.
- The project remains a static no-build site with no framework dependency.
