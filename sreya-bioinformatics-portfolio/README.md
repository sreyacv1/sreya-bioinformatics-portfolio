# Sreya — Bioinformatics Portfolio

A responsive, portrait-led portfolio for a B.Tech Bioinformatics student interested in bioinformatics, genomics, and biological data analysis.

## What is included

- Two-second DNA/ASCII portrait reveal with crimson split panels
- Responsive desktop navigation and full-screen mobile menu
- Bioinformatics identity band, learning roadmap, and education section
- Progressive scroll reveals with reduced-motion support
- Three honestly labelled project concepts with keyboard-managed dialogs
- Contact form that prepares an email after a real address is configured
- Protective toasts for email and LinkedIn placeholders, plus Sreya's live GitHub profile link
- Versioned 1200×1600 PNG and WebP portrait assets with transparent backgrounds
- Dependency-free Node tests for markup, styling, interactions, and image assets

The site uses plain HTML, CSS, and a deferred classic JavaScript runtime, so it works when `index.html` is opened directly with `file://`. The 64×52 ASCII portrait is embedded in the page and makes no runtime request. The site remains readable when JavaScript is unavailable, and the intro, parallax, and delays are skipped when the visitor requests reduced motion.

## Important edits before publishing

### 1. Add Sreya's email

Open `script.js` and replace:

```js
const SREYA_EMAIL = "YOUR_EMAIL_HERE";
```

with the real email address. Until then, the form displays a reminder instead of opening an invalid message.

### 2. Add LinkedIn

Open `index.html`, find the LinkedIn link with class `placeholder-link`, replace `href="#"` with the real URL, and remove `class="placeholder-link"` plus the `data-platform` attribute. The GitHub link is already configured for `sreyacv1`.

Example:

```html
<a href="https://www.linkedin.com/in/USERNAME/" target="_blank" rel="noreferrer">LinkedIn</a>
```

### 3. Replace project concepts with completed work

The current projects are honestly labelled **Project concept**. After Sreya completes one:

- Change the badge to `Completed project`
- Add screenshots or charts
- Link the card to GitHub
- Add the dataset source
- Include findings and limitations
- Never claim results that were not actually produced

## Run locally

Double-click `index.html`, or use a local server for the most accurate result:

```bash
python -m http.server 8000
```

Then open `http://localhost:8000`.

## Run verification

There are no npm package dependencies. The complete test suite requires Node.js, `ffprobe`, and Python 3 with Pillow because it decodes and inspects both portrait formats.

```bash
npm test
npm run check
```

## Publish for free

### GitHub Pages

1. Create a new GitHub repository.
2. Upload `index.html`, `styles.css`, `script.js`, and the complete `assets/images` folder.
3. Open **Settings → Pages**.
4. Select the main branch and root folder.
5. Save and use the generated link.

The original HEIC photograph is not required for deployment; the optimized PNG and WebP files are the published assets.

### Netlify

Create a clean publish folder containing only `index.html`, `styles.css`, `script.js`, and `assets/images`, then drag that publish folder into Netlify's deploy page. Do not upload the WhatsApp source video, `tmp`, `.superpowers`, tests, or planning files. Complete the placeholder edits before sharing the deployed URL.

## Suggested next real project

Start with **DNA Sequence Insight Tool**. It is small enough to finish, demonstrates Python and biology together, and creates a genuine portfolio item without overstating experience.
