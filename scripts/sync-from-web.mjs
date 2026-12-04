#!/usr/bin/env node
/**
 * Syncs structured 2D tennis tactic definitions and verified EN / zh-Hans / zh-Hant
 * copy from the sibling `SpherelyWeb` static distribution into CC-BY-4.0-safe JSON
 * under `data/` (no proprietary server code or MoCap skeleton tracks).
 */
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const repoRoot = path.resolve(import.meta.url.replace("file://", ""), "..", "..");
const webRoot = path.resolve(repoRoot, "..", "SpherelyWeb");

const indexPath = path.join(webRoot, "tactics", "data", "index.json");
const i18nPath = path.join(webRoot, "src", "tactics", "i18n.js");

if (!fs.existsSync(indexPath) || !fs.existsSync(i18nPath)) {
  console.error("Sibling SpherelyWeb repository not found; skipping resync.");
  process.exit(1);
}

const CATEGORY_MAP = {
  "serve-volley": "singles-construction",
  alcaraz: "singles-construction",
  nadal: "singles-construction",
  djokovic: "singles-construction",
  sinner: "singles-construction",
  swiatek: "singles-construction",
  "wide-poach": "doubles-serving",
  "body-poach": "doubles-serving",
  "i-formation": "doubles-serving",
  australian: "doubles-serving",
  "fake-poach": "doubles-serving",
  "low-return": "doubles-returning",
  "return-line": "doubles-returning",
  "return-lob": "doubles-returning",
  "two-up": "doubles-net-defense",
  "middle-pressure": "doubles-net-defense",
  "two-back": "doubles-net-defense",
  "lob-switch": "doubles-net-defense",
  "beat-i": "doubles-net-defense",
  "lob-cover": "doubles-net-defense",
};

const indexData = JSON.parse(fs.readFileSync(indexPath, "utf8"));
const { getLocalizedTactic } = require(i18nPath);

function formatLocaleBlock(loc) {
  return {
    title: loc.title,
    summary: loc.summary,
    whenToUse: loc.whenToUse,
    cautions: loc.cautions,
    steps: loc.steps.map((s, idx) => ({
      shot: idx + 1,
      title: s.title,
      description: s.description,
    })),
  };
}

const tactics = indexData.items.map((item) => {
  const category = CATEGORY_MAP[item.slug];
  if (!category) {
    throw new Error(`Missing category mapping for slug: ${item.slug}`);
  }
  const en = getLocalizedTactic(item, "en");
  const zhHans = getLocalizedTactic(item, "zh-Hans");
  const zhHant = getLocalizedTactic(item, "zh-Hant");

  const def = item.definition || {};
  const record = {
    id: item.id,
    slug: item.slug,
    sport: "tennis",
    mode: item.mode,
    category,
    shotsCount: item.shotsCount,
    durationSec: Number(item.duration),
    diagramSvg: `assets/diagrams/${item.slug}.svg`,
    webUrl: {
      en: `https://www.playspherely.com/tactics/tennis/${item.slug}/`,
      "zh-Hans": `https://www.playspherely.com/zh-hans/tactics/tennis/${item.slug}/`,
      "zh-Hant": `https://www.playspherely.com/zh-hant/tactics/tennis/${item.slug}/`,
    },
    locales: {
      en: formatLocaleBlock(en),
      "zh-Hans": formatLocaleBlock(zhHans),
      "zh-Hant": formatLocaleBlock(zhHant),
    },
    court2d: {
      players: (def.players || []).map((p) => ({
        id: p.id,
        team: p.id === "A" || p.id === "C" ? "blue" : "red",
        initial: p.initial,
      })),
      shots: (def.shots || []).map((s, idx) => ({
        shot: idx + 1,
        hitter: s.hitter,
        receiver: s.receiver,
        stroke: s.stroke,
        target: s.target,
        recovery: s.recovery || {},
      })),
    },
  };

  fs.writeFileSync(
    path.join(repoRoot, "data", "tactics", `${item.slug}.json`),
    JSON.stringify(record, null, 2) + "\n",
    "utf8"
  );
  return record;
});

const catalog = {
  schemaVersion: 1,
  license: "CC-BY-4.0",
  sourceWebHub: "https://www.playspherely.com/tactics/",
  total: tactics.length,
  tactics,
};

fs.writeFileSync(
  path.join(repoRoot, "data", "tactics.json"),
  JSON.stringify(catalog, null, 2) + "\n",
  "utf8"
);

console.log(`Synced ${tactics.length} open tennis tactics into data/tactics.json`);
