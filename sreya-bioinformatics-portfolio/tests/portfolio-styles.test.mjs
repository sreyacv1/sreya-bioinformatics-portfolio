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

test("defines the DNA ASCII resolve, scanline, split panels, and hero entrance", () => {
  for (const selector of [
    ".ascii-portrait",
    ".intro-scanline",
    ".intro-panel-top",
    ".intro-panel-bottom",
    ".intro-splitting",
    ".intro-real-portrait",
    ".intro-revealed",
    ".hero-entered"
  ]) {
    assert.match(css, new RegExp(selector.replace(".", "\\.")));
  }
  assert.match(css, /@keyframes\s+intro-scan/);
  assert.match(css, /\.intro-splitting\s+\.intro-panel-top\s*\{[^}]*translateY\(-101%\)/s);
  assert.match(css, /\.intro-splitting\s+\.intro-panel-bottom\s*\{[^}]*translateY\(101%\)/s);
});

test("keeps desktop hero copy and portrait in the first grid row", () => {
  assert.match(css, /\.hero-copy\s*\{[^}]*grid-row:\s*1\s*;/s);
  assert.match(css, /\.hero-media\s*\{[^}]*grid-row:\s*1\s*;/s);
});

test("stacks project cards into one column at the tablet breakpoint", () => {
  const tabletStart = css.indexOf("@media (max-width: 1024px)");
  const mobileStart = css.indexOf("@media (max-width: 720px)");
  const tabletCss = css.slice(tabletStart, mobileStart);
  assert.match(tabletCss, /\.project-card,\s*\.project-featured\s*\{[^}]*grid-column:\s*1\s*\/\s*-1\s*;/s);
});

test("uses a two-tone focus ring and a readable form note", () => {
  assert.match(css, /:focus-visible[^}]*outline:\s*3px solid var\(--ink\)[^}]*box-shadow:\s*0 0 0 6px var\(--paper\)/s);
  assert.match(css, /\.form-note\s*\{[^}]*color:\s*var\(--paper\)[^}]*font-size:\s*0\.78rem/s);
});

test("styles the interactive pointer and portfolio chatbot", () => {
  for (const selector of [
    ".pointer-ring",
    ".pointer-dot",
    ".portfolio-chat",
    ".chat-toggle",
    ".chat-panel",
    ".chat-bubble"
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
  assert.match(css, /@media\s*\(prefers-reduced-motion:\s*reduce\)[\s\S]*\.ascii-portrait/);
  assert.match(css, /@media\s*\(prefers-reduced-motion:\s*reduce\)[\s\S]*\.intro-panel/);
  assert.match(css, /@media\s*\(prefers-reduced-motion:\s*reduce\)[\s\S]*html:not\(\.motion-override\)/);
  assert.match(css, /html\.motion-reduce\s+\.site-intro/);
  assert.match(css, /\.js\.motion-reduce\s+\.reveal/);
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
