#!/usr/bin/env node
/**
 * Generates GitHub-safe vector assets:
 *  - assets/banner.svg (1280x360 hero banner)
 *  - assets/diagrams/<slug>.svg for each tactic in data/tactics.json
 */
import fs from "node:fs";
import path from "node:path";

const repoRoot = path.resolve(import.meta.url.replace("file://", ""), "..", "..");
const catalog = JSON.parse(fs.readFileSync(path.join(repoRoot, "data", "tactics.json"), "utf8"));

const COURT = {
  halfDoublesW: 5.485,
  halfSinglesW: 4.115,
  halfLen: 11.885,
  serviceY: 6.4,
};

const PLAYER_COLORS = {
  A: "#38bdf8",
  B: "#fb7185",
  C: "#2dd4bf",
  D: "#fb923c",
};

function escapeXml(str) {
  return String(str).replace(/[&<>"']/g, (c) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]
  );
}

function renderBannerSvg() {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 360" width="1280" height="360" role="img" aria-label="Awesome Tennis Tactics by Spherely">
  <defs>
    <linearGradient id="bgGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#071529" />
      <stop offset="55%" stop-color="#0c2648" />
      <stop offset="100%" stop-color="#113c6e" />
    </linearGradient>
    <linearGradient id="courtGrad" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#175a8a" />
      <stop offset="100%" stop-color="#11466d" />
    </linearGradient>
    <marker id="bannerArrowY" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
      <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill="#facc15" />
    </marker>
    <marker id="bannerArrowR" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
      <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill="#fb7185" />
    </marker>
  </defs>
  <rect width="1280" height="360" rx="20" fill="url(#bgGrad)" />
  <circle cx="1060" cy="40" r="240" fill="#2563eb" opacity="0.14" />
  <circle cx="200" cy="340" r="190" fill="#38bdf8" opacity="0.08" />

  <!-- Left copy -->
  <g transform="translate(64, 64)">
    <rect x="0" y="0" width="236" height="30" rx="15" fill="#1e3a5f" stroke="#38bdf8" stroke-opacity="0.45" />
    <text x="118" y="19.5" text-anchor="middle" font-family="-apple-system, BlinkMacSystemFont, Segoe UI, Helvetica, Arial, sans-serif" font-size="13" font-weight="700" fill="#7dd3fc" letter-spacing="0.6">OPEN TENNIS TACTICS · CC BY 4.0</text>
    <text x="0" y="84" font-family="-apple-system, BlinkMacSystemFont, Segoe UI, Helvetica, Arial, sans-serif" font-size="44" font-weight="800" fill="#ffffff" letter-spacing="-0.8">Awesome Tennis Tactics</text>
    <text x="0" y="128" font-family="-apple-system, BlinkMacSystemFont, Segoe UI, Helvetica, Arial, sans-serif" font-size="21" font-weight="500" fill="#cbd5e1">20 Singles &amp; Doubles Patterns · Vector Maps · AI Coach Skill · 3D Replay</text>
    <g transform="translate(0, 166)">
      <rect x="0" y="0" width="276" height="48" rx="12" fill="#2563eb" />
      <text x="138" y="29.5" text-anchor="middle" font-family="-apple-system, BlinkMacSystemFont, Segoe UI, Helvetica, Arial, sans-serif" font-size="16" font-weight="700" fill="#ffffff">Launch 3D Tactics Board →</text>
      <rect x="292" y="0" width="228" height="48" rx="12" fill="#0f294a" stroke="#60a5fa" stroke-opacity="0.5" />
      <text x="406" y="29.5" text-anchor="middle" font-family="-apple-system, BlinkMacSystemFont, Segoe UI, Helvetica, Arial, sans-serif" font-size="15" font-weight="600" fill="#bfdbfe">playspherely.com/tactics</text>
    </g>
  </g>

  <!-- Right isometric-styled tactical court diagram -->
  <g transform="translate(860, 28)">
    <rect x="0" y="0" width="356" height="304" rx="18" fill="#0b223d" stroke="#38bdf8" stroke-opacity="0.3" stroke-width="1.5" />
    <rect x="48" y="24" width="260" height="256" fill="url(#courtGrad)" stroke="#e2f1ff" stroke-width="2" />
    <line x1="78" y1="24" x2="78" y2="280" stroke="#e2f1ff" stroke-width="1.5" />
    <line x1="278" y1="24" x2="278" y2="280" stroke="#e2f1ff" stroke-width="1.5" />
    <line x1="78" y1="88" x2="278" y2="88" stroke="#e2f1ff" stroke-width="1.5" />
    <line x1="78" y1="216" x2="278" y2="216" stroke="#e2f1ff" stroke-width="1.5" />
    <line x1="178" y1="88" x2="178" y2="216" stroke="#e2f1ff" stroke-width="1.5" />
    <line x1="34" y1="152" x2="322" y2="152" stroke="#ffffff" stroke-width="2.5" stroke-dasharray="6 4" />
    <!-- Sample I-formation trajectories -->
    <line x1="205" y1="274" x2="170" y2="105" stroke="#facc15" stroke-width="2.6" marker-end="url(#bannerArrowY)" />
    <line x1="115" y1="30" x2="164" y2="178" stroke="#fb7185" stroke-width="2.2" stroke-dasharray="5 3" marker-end="url(#bannerArrowR)" />
    <line x1="150" y1="172" x2="255" y2="96" stroke="#facc15" stroke-width="2.6" marker-end="url(#bannerArrowY)" />
    <!-- Players -->
    <circle cx="205" cy="274" r="10" fill="#38bdf8" stroke="#071529" stroke-width="2" />
    <text x="205" y="278" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="800" fill="#071529">A</text>
    <circle cx="178" cy="182" r="10" fill="#2dd4bf" stroke="#071529" stroke-width="2" />
    <text x="178" y="186" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="800" fill="#071529">C</text>
    <circle cx="115" cy="30" r="10" fill="#fb7185" stroke="#071529" stroke-width="2" />
    <text x="115" y="34" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="800" fill="#071529">B</text>
    <circle cx="220" cy="108" r="10" fill="#fb923c" stroke="#071529" stroke-width="2" />
    <text x="220" y="112" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="800" fill="#071529">D</text>
  </g>
</svg>
`;
}

function renderCourtDiagramSvg(item) {
  const players = item.court2d?.players || [];
  const shots = item.court2d?.shots || [];
  const safeId = item.slug.replace(/[^a-zA-Z0-9_-]/g, "-");
  const blueMarkerId = `arrow-blue-${safeId}`;
  const redMarkerId = `arrow-red-${safeId}`;

  const minX = -7.2;
  const maxX = 7.2;
  const minY = -17.4;
  const maxY = 17.4;
  const width = 320;
  const height = 520;
  const sx = (x) => (((x - minX) / (maxX - minX)) * width).toFixed(1);
  const sy = (y) => (((y - minY) / (maxY - minY)) * height).toFixed(1);

  const playerPos = new Map();
  for (const p of players) {
    playerPos.set(p.id, { ...p.initial });
  }

  const paths = [];
  const markers = [];

  shots.forEach((shot, idx) => {
    const hitterPos = playerPos.get(shot.hitter) || { x: 0, y: 0 };
    const x1 = sx(hitterPos.x);
    const y1 = sy(hitterPos.y);
    const x2 = sx(shot.target.x);
    const y2 = sy(shot.target.y);
    const isBlue = shot.hitter === "A" || shot.hitter === "C";
    const strokeColor = isBlue ? "#facc15" : "#fda4af";
    const dash = isBlue ? "" : ' stroke-dasharray="4 3"';
    const mx = ((Number(x1) + Number(x2)) / 2).toFixed(1);
    const my = ((Number(y1) + Number(y2)) / 2).toFixed(1);

    paths.push(
      `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${strokeColor}" stroke-width="2.5" stroke-linecap="round"${dash} marker-end="url(#${isBlue ? blueMarkerId : redMarkerId})" />`
    );

    markers.push(
      `<g transform="translate(${mx},${my})">` +
        `<circle r="9.5" fill="${isBlue ? "#0b1b34" : "#7f1d1d"}" stroke="${strokeColor}" stroke-width="1.5" />` +
        `<text x="0" y="3.5" text-anchor="middle" font-family="sans-serif" font-size="10" font-weight="700" fill="#ffffff">${idx + 1}</text>` +
        `</g>`
    );

    if (shot.recovery && typeof shot.recovery === "object") {
      for (const [pid, pos] of Object.entries(shot.recovery)) {
        if (pos && Number.isFinite(pos.x) && Number.isFinite(pos.y)) {
          playerPos.set(pid, { ...pos });
        }
      }
    }
    if (shot.receiver && shot.target) {
      playerPos.set(shot.receiver, { ...shot.target });
    }
  });

  const playerDots = players
    .map((p) => {
      const px = sx(p.initial.x);
      const py = sy(p.initial.y);
      const fill = PLAYER_COLORS[p.id] || "#ffffff";
      return `<g transform="translate(${px},${py})">
    <circle r="10.5" fill="${fill}" stroke="#0b1b34" stroke-width="2" />
    <text x="0" y="3.8" text-anchor="middle" font-family="sans-serif" font-size="10.5" font-weight="800" fill="#0b1b34">${escapeXml(p.id)}</text>
  </g>`;
    })
    .join("\n  ");

  const courtLeft = sx(-COURT.halfDoublesW);
  const courtRight = sx(COURT.halfDoublesW);
  const courtTop = sy(-COURT.halfLen);
  const courtBottom = sy(COURT.halfLen);
  const courtW = (Number(courtRight) - Number(courtLeft)).toFixed(1);
  const courtH = (Number(courtBottom) - Number(courtTop)).toFixed(1);
  const singlesLeft = sx(-COURT.halfSinglesW);
  const singlesRight = sx(COURT.halfSinglesW);
  const svcTop = sy(-COURT.serviceY);
  const svcBottom = sy(COURT.serviceY);
  const netY = sy(0);
  const centerX = sx(0);

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" role="img" aria-label="${escapeXml(item.locales.en.title)}">
  <defs>
    <marker id="${blueMarkerId}" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse">
      <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill="#facc15" />
    </marker>
    <marker id="${redMarkerId}" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse">
      <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill="#fda4af" />
    </marker>
  </defs>
  <rect x="0" y="0" width="${width}" height="${height}" rx="18" fill="#134e73" />
  <rect x="${courtLeft}" y="${courtTop}" width="${courtW}" height="${courtH}" fill="#1b6b99" stroke="#e2f1ff" stroke-width="2" />
  <line x1="${singlesLeft}" y1="${courtTop}" x2="${singlesLeft}" y2="${courtBottom}" stroke="#e2f1ff" stroke-width="1.6" />
  <line x1="${singlesRight}" y1="${courtTop}" x2="${singlesRight}" y2="${courtBottom}" stroke="#e2f1ff" stroke-width="1.6" />
  <line x1="${singlesLeft}" y1="${svcTop}" x2="${singlesRight}" y2="${svcTop}" stroke="#e2f1ff" stroke-width="1.6" />
  <line x1="${singlesLeft}" y1="${svcBottom}" x2="${singlesRight}" y2="${svcBottom}" stroke="#e2f1ff" stroke-width="1.6" />
  <line x1="${centerX}" y1="${svcTop}" x2="${centerX}" y2="${svcBottom}" stroke="#e2f1ff" stroke-width="1.6" />
  <line x1="${sx(-6.2)}" y1="${netY}" x2="${sx(6.2)}" y2="${netY}" stroke="#ffffff" stroke-width="2.6" stroke-dasharray="5 3" />
  ${paths.join("\n  ")}
  ${markers.join("\n  ")}
  ${playerDots}
  <text x="16" y="504" font-family="sans-serif" font-size="10.5" fill="#dbeafe">Blue (A/C) = Solid Yellow · Red (B/D) = Dashed Coral</text>
</svg>
`;
}

fs.mkdirSync(path.join(repoRoot, "assets", "diagrams"), { recursive: true });
fs.writeFileSync(path.join(repoRoot, "assets", "banner.svg"), renderBannerSvg(), "utf8");

for (const tactic of catalog.tactics) {
  fs.writeFileSync(
    path.join(repoRoot, "assets", "diagrams", `${tactic.slug}.svg`),
    renderCourtDiagramSvg(tactic),
    "utf8"
  );
}

console.log(`Generated banner.svg and ${catalog.tactics.length} court SVG diagrams.`);
