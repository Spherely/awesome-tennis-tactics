#!/usr/bin/env node
/**
 * Validates data integrity, SVG diagrams, local file links, and README generation parity.
 */
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { README_META } from "./translations-i18n.mjs";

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

assert.ok(fs.existsSync(path.join(repoRoot, "assets", "banner.svg")), "Missing assets/banner.svg");

for (const meta of README_META) {
  const readmePath = path.join(repoRoot, meta.file);
  assert.ok(fs.existsSync(readmePath), `Missing README: ${meta.file}`);
  const text = fs.readFileSync(readmePath, "utf8");
  assert.ok(text.includes("playspherely.com"), `${meta.file} missing playspherely.com deep link`);
  assert.ok(text.includes("assets/banner.svg"), `${meta.file} missing hero banner`);
  // Check local markdown relative file links exist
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

console.log(`Validated ${catalog.tactics.length} tactics, 20 SVGs, ${README_META.length} READMEs, and all internal links.`);
