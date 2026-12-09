import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const scriptSource = fs.readFileSync(path.join(root, "script.js"), "utf8");

delete globalThis.PortfolioCore;
let importFailure;
try {
  await import("../script.js?test=" + Date.now());
} catch (error) {
  importFailure = error;
}

const portfolio = globalThis.PortfolioCore;

test("script imports safely without a browser DOM", () => {
  assert.equal(importFailure, undefined);
});

test("publishes one frozen direct-file-compatible core interface", () => {
  assert.ok(portfolio);
  assert.equal(Object.isFrozen(portfolio), true);
  assert.doesNotMatch(scriptSource, /^\s*export\s/m);
  assert.doesNotMatch(scriptSource, /\bfetch\s*\(/);
});

test("returns known projects and rejects unknown keys", () => {
  assert.equal(
    portfolio?.getProject("amp")?.title,
    "Resurrecting Lost Antimicrobial Peptides from Deep Evolutionary Time"
  );
  assert.equal(portfolio?.getProject("gastric")?.repoUrl, "https://github.com/sreyacv1/GASTRIC-CANCER");
  assert.equal(portfolio?.getProject("unknown"), null);
});

test("evaluates role fit and routes navigation prompts in the chatbot core", () => {
  const nav = portfolio?.analyzeChatQuery("Go to projects");
  assert.equal(nav?.navigate?.target, "#projects");

  const resumeNav = portfolio?.analyzeChatQuery("Open resume");
  assert.equal(resumeNav?.navigate?.type, "resume");

  const bioFit = portfolio?.evaluateRoleFit("Bioinformatics and Genomics Intern with ESM-2");
  assert.match(bioFit?.headline ?? "", /Bioinformatics/);
  assert.ok((bioFit?.bullets?.length ?? 0) >= 2);

  const mlFit = portfolio?.analyzeChatQuery("Why is Sreya a good fit for a RAG LLM Engineer?");
  assert.match(mlFit?.text ?? "", /AI \/ ML/);
  assert.ok((mlFit?.bullets?.length ?? 0) >= 2);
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

test("enables project controls only after JavaScript loads", () => {
  const trigger = { disabled: true };
  portfolio?.activateProjectTrigger(trigger);
  assert.equal(trigger.disabled, false);
});

test("accepts only nonnegative tabindex values in focus loops", () => {
  assert.equal(portfolio?.isNonNegativeTabIndex("0"), true);
  assert.equal(portfolio?.isNonNegativeTabIndex("3"), true);
  assert.equal(portfolio?.isNonNegativeTabIndex("-1"), false);
  assert.equal(portfolio?.isNonNegativeTabIndex("-2"), false);
});

test("an explicit replay request overrides the system reduced-motion branch", () => {
  assert.equal(portfolio?.shouldReduceMotion(true, false), true);
  assert.equal(portfolio?.shouldReduceMotion(true, true), false);
  assert.equal(portfolio?.shouldReduceMotion(false, false), false);
});

test("a fresh browser defaults to motion while explicit choices persist", () => {
  assert.equal(portfolio?.resolveMotionPreference("on", null, true), "on");
  assert.equal(portfolio?.resolveMotionPreference(null, "on", true), "on");
  assert.equal(portfolio?.resolveMotionPreference("off", "on", false), "off");
  assert.equal(portfolio?.resolveMotionPreference(null, "off", false), "off");
  assert.equal(portfolio?.resolveMotionPreference(null, null, true), "on");
  assert.equal(portfolio?.resolveMotionPreference(null, null, false), "on");
});

test("builds deterministic DNA noise and resolves to the ASCII portrait", () => {
  const lines = ["@#%", " +*"];
  const first = portfolio?.createAsciiFrame(lines, 0.25, 1729);
  const repeated = portfolio?.createAsciiFrame(lines, 0.25, 1729);
  const later = portfolio?.createAsciiFrame(lines, 0.75, 1729);

  assert.equal(first, repeated);
  assert.match(first, /^[ACGT@#% ]+\n[ ACGT+*]+$/);
  assert.ok((later.match(/[@#%+*]/g) || []).length > (first.match(/[@#%+*]/g) || []).length);
  assert.equal(portfolio?.createAsciiFrame(lines, 1, 1729), lines.join("\n"));
});

test("maps elapsed time to the approved reveal and hard-finish timeline", () => {
  assert.deepEqual(portfolio?.INTRO_TIMING, {
    start: 100,
    resolveEnd: 850,
    holdEnd: 1150,
    splitEnd: 1800,
    heroEnd: 2050,
    hardFinish: 2300
  });
  assert.equal(portfolio?.getAsciiRevealProgress(0), 0);
  assert.equal(portfolio?.getAsciiRevealProgress(100), 0);
  assert.equal(portfolio?.getAsciiRevealProgress(475), 0.5);
  assert.equal(portfolio?.getAsciiRevealProgress(850), 1);
  assert.equal(portfolio?.createTimedAsciiFrame(["@#"], 99, 1729), "");
  assert.match(portfolio?.createTimedAsciiFrame(["@#"], 100, 1729), /^[ACGT]{2}$/);
  assert.equal(portfolio?.createTimedAsciiFrame(["@#"], 850, 1729), "@#");
  assert.equal(portfolio?.getIntroPhase(849), "resolving");
  assert.equal(portfolio?.getIntroPhase(900), "holding");
  assert.equal(portfolio?.getIntroPhase(1150), "splitting");
  assert.equal(portfolio?.getIntroPhase(2050), "finished");
  assert.equal(portfolio?.getIntroPhase(2300), "finished");
});

test("hard-finish cleanup is idempotent and cannot leave scroll locked", () => {
  const classList = initial => {
    const values = new Set(initial);
    return {
      add: value => values.add(value),
      remove: value => values.delete(value),
      has: value => values.has(value)
    };
  };
  const rootClasses = classList([]);
  const introClasses = classList([]);
  const bodyClasses = classList(["intro-active"]);
  const cancelled = [];
  const finish = portfolio?.createIntroFinisher({
    root: { classList: rootClasses },
    intro: { classList: introClasses },
    body: { classList: bodyClasses },
    cancelAnimationFrame: frame => cancelled.push(frame),
    getFrame: () => 42
  });

  assert.equal(finish?.(), true);
  assert.equal(finish?.(), false);
  assert.equal(rootClasses.has("hero-entered"), true);
  assert.equal(introClasses.has("is-finished"), true);
  assert.equal(bodyClasses.has("intro-active"), false);
  assert.deepEqual(cancelled, [42]);
  assert.match(scriptSource, /setTimeout\(finishIntro,\s*INTRO_TIMING\.hardFinish\)/);
});
