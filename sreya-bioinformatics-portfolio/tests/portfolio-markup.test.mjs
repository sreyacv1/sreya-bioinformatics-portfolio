import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
const readme = fs.readFileSync(path.join(root, "README.md"), "utf8");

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

test("embeds the approved ASCII portrait and split-panel intro", () => {
  for (const token of [
    'id="ascii-portrait"',
    'class="intro-panel intro-panel-top"',
    'class="intro-panel intro-panel-bottom"',
    'class="intro-scanline"',
    'class="intro-real-portrait"',
    'id="ascii-portrait-data"',
    'type="application/json"'
  ]) {
    assert.match(html, new RegExp(token.replace(/[.*+?^$()|[\]\\{}]/g, "\\$&")));
  }
  assert.match(html, /class="intro-real-portrait"[^>]*src="assets\/images\/sreya-hero\.png"/);

  const dataMatch = html.match(/<script id="ascii-portrait-data" type="application\/json">([\s\S]*?)<\/script>/);
  assert.ok(dataMatch, "ASCII portrait JSON must be embedded in index.html");
  const data = JSON.parse(dataMatch[1]);
  assert.deepEqual([data.width, data.height], [64, 52]);
  assert.equal(data.lines.length, 52);
  assert.equal(data.lines.every(line => line.length === 64), true);
});

test("mobile menu and project dialog expose their state", () => {
  assert.match(html, /id="menu-button"[\s\S]*aria-controls="mobile-menu"[\s\S]*aria-expanded="false"/);
  assert.match(html, /id="menu-button"[\s\S]*type="button"/);
  assert.match(html, /id="mobile-menu"[\s\S]*aria-hidden="true"[\s\S]*hidden/);
  assert.match(html, /id="project-modal"[\s\S]*role="dialog"[\s\S]*aria-modal="true"[\s\S]*aria-labelledby="modal-title"[\s\S]*aria-describedby="modal-summary"/);
  assert.match(html, /class="modal-close"[\s\S]*type="button"[\s\S]*aria-label="Close project details"/);
});

test("includes real research projects, resume access, pointer effect, and chatbot", () => {
  assert.equal((html.match(/data-project="/g) || []).length, 6);
  for (const phrase of [
    "Resurrecting Lost Antimicrobial Peptides from Deep Evolutionary Time",
    "Gastric Cancer Multi-Omics",
    "Cracking KRAS G12D",
    "RAG-Based Document Q&amp;A Assistant",
    "SASTRA Deemed University",
    "Malappuram"
  ]) {
    assert.match(html, new RegExp(phrase));
  }
  assert.match(html, /href="resume\.html"/);
  assert.match(html, /id="pointer-ring"/);
  assert.match(html, /id="pointer-dot"/);
  assert.match(html, /id="portfolio-chat"/);
  assert.match(html, /id="chat-toggle"/);
  assert.match(html, /id="chat-panel"/);
  assert.match(html, /id="contact-form"/);
  assert.match(html, /mailto:sreyacv636@gmail\.com/);
  assert.match(html, /href="https:\/\/www\.linkedin\.com\/in\/sreya-cv-680617393\/" target="_blank" rel="noreferrer">LinkedIn/);
  assert.doesNotMatch(html, /class="placeholder-link"/);
  assert.match(html, /href="https:\/\/github\.com\/sreyacv1" target="_blank" rel="noreferrer">GitHub/);
  const projectTriggers = html.match(/class="[^"]*project-open[^"]*"[^>]*>/g) || [];
  assert.equal(projectTriggers.length, 6);
  for (const trigger of projectTriggers) {
    assert.match(trigger, /type="button"/);
    assert.match(trigger, /aria-haspopup="dialog"/);
    assert.match(trigger, /aria-controls="project-modal"/);
    assert.match(trigger, /disabled/);
  }
});

test("provides live role phrases and contact autocomplete metadata", () => {
  assert.match(html, /class="typed-text"[^>]*data-words=/);
  assert.match(html, /id="sender-name"[^>]*autocomplete="name"/);
  assert.match(html, /id="sender-email"[^>]*autocomplete="email"/);
});

test("defaults fresh visitors to motion and exposes a reversible control", () => {
  assert.match(html, /localStorage\.getItem\("portfolio-motion"\)/);
  assert.match(html, /localStorage\.setItem\("portfolio-motion"/);
  assert.match(html, /class="text-action motion-control" href="\?motion=off">Reduce motion<\/a>/);
  assert.doesNotMatch(html, /const systemMotion/);
  assert.match(html, /isMotionChoice\(savedMotion\) \? savedMotion : "on"/);
  assert.match(html, /classList\.add\("motion-override"\)/);
  assert.match(html, /classList\.add\("motion-reduce"\)/);
});

test("deployment guidance excludes source and temporary media", () => {
  assert.doesNotMatch(readme, /deploy (?:this|the) entire folder/i);
  assert.match(readme, /ffprobe/i);
  assert.match(readme, /Python[^\n]*Pillow/i);
  assert.match(readme, /do not upload[^\n]*(?:WhatsApp|source video|tmp)/i);
});

test("all same-page links point to existing IDs", () => {
  const ids = new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((match) => match[1]));
  const targets = [...html.matchAll(/href="#([^"]+)"/g)].map((match) => match[1]);
  assert.ok(targets.length > 0);
  for (const target of targets) {
    assert.equal(ids.has(target), true, "Missing target #" + target);
  }
});

test("loads a deferred direct-file runtime and removes old theme/canvas UI", () => {
  assert.match(html, /<script src="script\.js" defer><\/script>/);
  assert.doesNotMatch(html, /<script[^>]*type="module"[^>]*src="script\.js"/);
  assert.match(html, /<meta name="theme-color" content="#d7192d">/);
  assert.doesNotMatch(html, /id="theme-toggle"/);
  assert.doesNotMatch(html, /id="dna-canvas"/);
  assert.doesNotMatch(html, /class="cursor-glow"/);
});
