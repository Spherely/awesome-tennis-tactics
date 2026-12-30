#!/usr/bin/env node
/**
 * Validates data integrity, SVG diagrams, local file links, native ja/es/ko featured
 * translations, and llms.txt parity.
 */
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { README_META } from "./translations-i18n.mjs";
import { FEATURED_FULL_LOCALES } from "./translations-featured-i18n.mjs";

const repoRoot = path.resolve(import.meta.url.replace("file://", ""), "..", "..");
const catalog = JSON.parse(fs.readFileSync(path.join(repoRoot, "data", "tactics.json"), "utf8"));

assert.equal(catalog.total, 20, "Expected exactly 20 tennis tactics in data/tactics.json");
assert.equal(catalog.tactics.length, 20, "Tactics array must have 20 items");

const seenSlugs = new Set();
for (const item of catalog.tactics) {
  assert.ok(/^library-[a-z0-9-]+$/.test(item.id), `Invalid id: ${item.id}`);
  assert.ok(/^[a-z0-9-]+$/.test(item.slug), `Invalid slug: ${item.slug}`);
  assert.equal(seenSlugs.has(item.slug), false, `Duplicate slug: ${item.slug}`);
  seenSlugs.add(item.slug);

  const singleFile = path.join(repoRoot, "data", "tactics", `${item.slug}.json`);
  assert.ok(fs.existsSync(singleFile), `Missing split JSON: ${singleFile}`);

  const svgFile = path.join(repoRoot, item.diagramSvg);
  assert.ok(fs.existsSync(svgFile), `Missing SVG diagram: ${item.diagramSvg}`);
  const svgText = fs.readFileSync(svgFile, "utf8");
  assert.ok(svgText.includes("<svg") && !svgText.includes("<script"), `Unsafe/invalid SVG: ${item.diagramSvg}`);

  for (const lang of ["en", "zh-Hans", "zh-Hant"]) {
    const loc = item.locales[lang];
    assert.ok(loc && loc.title && loc.summary, `Missing ${lang} copy for ${item.slug}`);
    assert.ok(Array.isArray(loc.whenToUse) && loc.whenToUse.length >= 1, `Missing whenToUse for ${item.slug}`);
    assert.ok(Array.isArray(loc.cautions) && loc.cautions.length >= 1, `Missing cautions for ${item.slug}`);
    assert.ok(Array.isArray(loc.steps) && loc.steps.length >= 1, `Missing steps for ${item.slug}`);
  }
}

assert.ok(fs.existsSync(path.join(repoRoot, "assets", "banner.png")), "Missing assets/banner.png");
assert.ok(fs.existsSync(path.join(repoRoot, "assets", "demo-3d-tactics.gif")), "Missing assets/demo-3d-tactics.gif");

// Verify all 12 featured tactics have full native translations in ja, es, ko
for (const [slug, localesObj] of Object.entries(FEATURED_FULL_LOCALES)) {
  const item = catalog.tactics.find((t) => t.slug === slug);
  assert.ok(item, `Unknown featured slug: ${slug}`);
  for (const lang of ["ja", "es", "ko"]) {
    const tLoc = localesObj[lang];
    assert.ok(tLoc, `Missing ${lang} full translation for ${slug}`);
    assert.equal(tLoc.whenToUse.length, item.locales.en.whenToUse.length, `${slug}.${lang}.whenToUse count mismatch`);
    assert.equal(tLoc.cautions.length, item.locales.en.cautions.length, `${slug}.${lang}.cautions count mismatch`);
    assert.equal(tLoc.steps.length, item.locales.en.steps.length, `${slug}.${lang}.steps count mismatch`);
    assert.notEqual(tLoc.steps[0].title, item.locales.en.steps[0].title, `${slug}.${lang} leaked English step title`);
  }
}

for (const meta of README_META) {
  const readmePath = path.join(repoRoot, meta.file);
  assert.ok(fs.existsSync(readmePath), `Missing README: ${meta.file}`);
  const text = fs.readFileSync(readmePath, "utf8");
  assert.ok(text.includes("playspherely.com"), `${meta.file} missing playspherely.com deep link`);
  assert.ok(text.includes("assets/banner.png"), `${meta.file} missing hero banner`);
  assert.ok(text.includes("assets/demo-3d-tactics.gif"), `${meta.file} missing 3D tactics demo GIF`);

  if (meta.lang === "ja" || meta.lang === "es" || meta.lang === "ko") {
    for (const [slug, localesObj] of Object.entries(FEATURED_FULL_LOCALES)) {
      const expectedStepTitle = localesObj[meta.lang].steps[0].title;
      assert.ok(text.includes(expectedStepTitle), `${meta.file} missing native ${meta.lang} step title for ${slug}`);
    }
  }

  const localMatches = [...text.matchAll(/(?:href|src)="([^"#?]+)"|\]\(([^)#?]+)\)/g)]
    .map((m) => m[1] || m[2])
    .filter((target) => target && !/^https?:\/\//.test(target) && !target.startsWith("#"));
  for (const rel of localMatches) {
    assert.ok(
      fs.existsSync(path.join(repoRoot, rel)),
      `${meta.file} references missing local path: ${rel}`
    );
  }
}

const llmsPath = path.join(repoRoot, "llms.txt");
assert.ok(fs.existsSync(llmsPath), "Missing llms.txt");
const llmsTxt = fs.readFileSync(llmsPath, "utf8");
assert.ok(llmsTxt.includes("https://www.playspherely.com/tactics/"), "llms.txt missing 3D tactics hub link");
for (const item of catalog.tactics) {
  assert.ok(llmsTxt.includes(item.slug), `llms.txt missing tactic slug: ${item.slug}`);
}

console.log(`Validated ${catalog.tactics.length} tactics, 20 SVGs, ${README_META.length} native READMEs, llms.txt, and all internal links.`);
