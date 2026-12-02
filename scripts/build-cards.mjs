// Generates self-hosted animated SVG cards for the profile README.
// Run: node scripts/build-cards.mjs
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join, dirname } from "node:path";

const root = join(import.meta.dirname, "..");
const out = join(root, "assets", "cards");
mkdirSync(out, { recursive: true });

const readJson = p => JSON.parse(readFileSync(p, "utf8").replace(/^\uFEFF/, ""));
const repos = readJson(join(root, "data-repos.json"));
const langsRaw = readJson(join(root, "data-langs.json"));
const contrib = readJson(join(root, "data-contrib.json")).data.user;

const FONT = "ui-sans-serif,-apple-system,'Segoe UI',Roboto,Helvetica,Arial,sans-serif";
const MONO = "ui-monospace,SFMono-Regular,'SF Mono',Menlo,Consolas,monospace";

// ---------- derived numbers ----------
const publicRepos = repos.filter(r => !r.fork);
const totalStars = repos.reduce((s, r) => s + (r.stars || 0), 0);
const langEntries = Object.entries(langsRaw)
  .filter(([n]) => !["Makefile", "DTrace", "Batchfile", "CMake", "Objective-C"].includes(n))
  .sort((a, b) => b[1] - a[1]);
const langTotal = langEntries.reduce((s, [, v]) => s + v, 0);

const weeks = contrib.contributionsCollection.contributionCalendar.weeks;
const totalContribs = contrib.contributionsCollection.contributionCalendar.totalContributions;
const commits = contrib.contributionsCollection.totalCommitContributions;
const prs = contrib.contributionsCollection.totalPullRequestContributions;

// streak calc
const days = weeks.flatMap(w => w.contributionDays);
let best = 0, run = 0, current = 0;
for (const d of days) {
  if (d.contributionCount > 0) { run++; best = Math.max(best, run); }
  else run = 0;
}
for (let i = days.length - 1; i >= 0; i--) {
  if (days[i].contributionCount > 0) current++;
  else if (i < days.length - 1) break;
}
const activeDays = days.filter(d => d.contributionCount > 0).length;

const LANG_COLORS = {
  TypeScript: "#3178C6", JavaScript: "#F7DF1E", Python: "#3776AB", Dart: "#0175C2",
  PHP: "#777BB4", Kotlin: "#A97BFF", Rust: "#DEA584", HTML: "#E34F26", CSS: "#563D7C",
  "C++": "#F34B7D", "C#": "#178600", Go: "#00ADD8", Lua: "#00008034", Shell: "#89E051",
  PowerShell: "#012456", Swift: "#F05138", C: "#555555", Dockerfile: "#384D54",
};

const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

// ---------- animated gradient defs ----------
const gradientDefs = (id, a, b, c) => `
  <linearGradient id="${id}" x1="0%" y1="0%" x2="100%" y2="100%">
    <stop offset="0%" stop-color="${a}">
      <animate attributeName="stop-color" values="${a};${b};${c};${a}" dur="12s" repeatCount="indefinite" />
    </stop>
    <stop offset="50%" stop-color="${b}">
      <animate attributeName="stop-color" values="${b};${c};${a};${b}" dur="12s" repeatCount="indefinite" />
    </stop>
    <stop offset="100%" stop-color="${c}">
      <animate attributeName="stop-color" values="${c};${a};${b};${c}" dur="12s" repeatCount="indefinite" />
    </stop>
  </linearGradient>`;

// ================= HERO =================
const heroW = 1000, heroH = 250;
const hero = `<svg xmlns="http://www.w3.org/2000/svg" width="${heroW}" height="${heroH}" viewBox="0 0 ${heroW} ${heroH}" role="img" aria-label="Geethu Dino — local-first AI tools and self-hostable systems">
  <defs>
    ${gradientDefs("g1", "#6366f1", "#8b5cf6", "#06b6d4")}
    ${gradientDefs("g2", "#06b6d4", "#8b5cf6", "#6366f1")}
    <filter id="glow"><feGaussianBlur stdDeviation="6" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
    <clipPath id="round"><rect width="${heroW}" height="${heroH}" rx="16"/></clipPath>
    <pattern id="grid" width="32" height="32" patternUnits="userSpaceOnUse">
      <path d="M32 0H0V32" fill="none" stroke="#8b5cf6" stroke-opacity="0.10" stroke-width="1"/>
    </pattern>
  </defs>

  <g clip-path="url(#round)">
    <rect width="${heroW}" height="${heroH}" fill="#0b0d17"/>
    <rect width="${heroW}" height="${heroH}" fill="url(#grid)"/>
    <circle cx="820" cy="40" r="150" fill="#8b5cf6" opacity="0.16">
      <animate attributeName="r" values="150;185;150" dur="9s" repeatCount="indefinite"/>
    </circle>
    <circle cx="150" cy="230" r="120" fill="#06b6d4" opacity="0.14">
      <animate attributeName="r" values="120;160;120" dur="11s" repeatCount="indefinite"/>
    </circle>
    <rect x="0" y="0" width="${heroW}" height="4" fill="url(#g1)"/>
  </g>

  <text x="48" y="68" font-family="${FONT}" font-size="14" fill="#8b5cf6" letter-spacing="3.5" font-weight="600">
    GEETHU DINO
    <animate attributeName="opacity" values="0.55;1;0.55" dur="5s" repeatCount="indefinite"/>
  </text>

  <text x="48" y="124" font-family="${FONT}" font-size="36" font-weight="800" fill="#f8fafc">
    Hey, I'm building <tspan fill="url(#g1)">local-first</tspan> software
  </text>

  <text x="48" y="172" font-family="${MONO}" font-size="16.5" fill="#94a3b8">
    <tspan>› </tspan><tspan fill="#22d3ee">$</tspan>
    <tspan fill="#e2e8f0"> ship --offline --yours</tspan>
  </text>
  <rect x="286" y="155" width="9" height="19" rx="1.5" fill="#8b5cf6">
    <animate attributeName="opacity" values="1;1;0;0;1" keyTimes="0;0.45;0.5;0.95;1" dur="1.1s" repeatCount="indefinite"/>
  </rect>

  <text x="48" y="214" font-family="${FONT}" font-size="14" fill="#64748b">
    TypeScript · Python · Dart · Self-hostable · No cloud required
  </text>

  <g transform="translate(748,164)">
    <rect width="204" height="62" rx="12" fill="#111827" stroke="#1f2937"/>
    <text x="18" y="26" font-family="${FONT}" font-size="10.5" fill="#64748b" letter-spacing="1.4">REPOSITORIES</text>
    <text x="18" y="50" font-family="${MONO}" font-size="21" font-weight="700" fill="#22d3ee">${publicRepos.length}</text>
    <text x="116" y="26" font-family="${FONT}" font-size="10.5" fill="#64748b" letter-spacing="1.4">STARS</text>
    <text x="116" y="50" font-family="${MONO}" font-size="21" font-weight="700" fill="#a78bfa">${totalStars}</text>
  </g>
</svg>`;

// ================= STATS CARD =================
const statsRows = [
  { label: "Public repositories", value: publicRepos.length, color: "#22d3ee" },
  { label: "Total stars earned", value: totalStars, color: "#a78bfa" },
  { label: "Commits (last year)", value: commits, color: "#34d399" },
  { label: "Pull requests", value: prs, color: "#fbbf24" },
  { label: "Languages used", value: langEntries.length, color: "#f472b6" },
  { label: "Active days", value: activeDays, color: "#60a5fa" },
];
const statsW = 460, statsH = 40 + statsRows.length * 34 + 16;
const statsCard = `<svg xmlns="http://www.w3.org/2000/svg" width="${statsW}" height="${statsH}" viewBox="0 0 ${statsW} ${statsH}" role="img" aria-label="GitHub statistics">
  <defs>${gradientDefs("gs", "#6366f1", "#8b5cf6", "#06b6d4")}</defs>
  <rect width="${statsW}" height="${statsH}" rx="12" fill="#0d1117" stroke="#21262d"/>
  <rect x="0" y="0" width="${statsW}" height="3" fill="url(#gs)"/>
  <text x="22" y="34" font-family="${FONT}" font-size="15" font-weight="700" fill="#e6edf3">By the numbers</text>
  <line x1="22" y1="48" x2="${statsW - 22}" y2="48" stroke="#21262d"/>
  ${statsRows.map((r, i) => {
    const y = 74 + i * 34;
    const delay = (i * 0.9).toFixed(1);
    return `
  <circle cx="28" cy="${y - 4}" r="3.5" fill="${r.color}">
    <animate attributeName="opacity" values="0.35;1;0.35" dur="3s" begin="${delay}s" repeatCount="indefinite"/>
  </circle>
  <text x="42" y="${y}" font-family="${FONT}" font-size="13" fill="#8b949e">${esc(r.label)}</text>
  <text x="${statsW - 24}" y="${y}" text-anchor="end" font-family="${MONO}" font-size="14" font-weight="700" fill="${r.color}">${r.value}</text>`;
  }).join("")}
</svg>`;

// ================= LANGUAGES =================
const topLangs = langEntries.slice(0, 8);
const langW = 460;
const barH = 22, gap = 12, topPad = 58;
const langH = topPad + topLangs.length * (barH + gap) + 14;
const langCard = `<svg xmlns="http://www.w3.org/2000/svg" width="${langW}" height="${langH}" viewBox="0 0 ${langW} ${langH}" role="img" aria-label="Most used languages">
  <defs>${gradientDefs("gl", "#6366f1", "#8b5cf6", "#06b6d4")}</defs>
  <rect width="${langW}" height="${langH}" rx="12" fill="#0d1117" stroke="#21262d"/>
  <rect x="0" y="0" width="${langW}" height="3" fill="url(#gl)"/>
  <text x="22" y="34" font-family="${FONT}" font-size="15" font-weight="700" fill="#e6edf3">Most used languages</text>
  <line x1="22" y1="48" x2="${langW - 22}" y2="48" stroke="#21262d"/>
  ${topLangs.map(([name, bytes], i) => {
    const pct = (bytes / langTotal) * 100;
    const y = topPad + i * (barH + gap);
    const w = Math.max(3, ((langW - 150) * pct) / 100);
    const color = LANG_COLORS[name] || "#8b5cf6";
    return `
  <text x="22" y="${y + 15}" font-family="${FONT}" font-size="12.5" fill="#c9d1d9">${esc(name)}</text>
  <rect x="128" y="${y + 4}" width="${langW - 150}" height="12" rx="6" fill="#161b22"/>
  <rect x="128" y="${y + 4}" width="${w.toFixed(1)}" height="12" rx="6" fill="${color}">
    <animate attributeName="opacity" values="0.72;1;0.72" dur="${(3 + i * 0.3).toFixed(1)}s" repeatCount="indefinite"/>
  </rect>
  <text x="${langW - 22}" y="${y + 15}" text-anchor="end" font-family="${MONO}" font-size="11.5" fill="#8b949e">${pct.toFixed(1)}%</text>`;
  }).join("")}
</svg>`;

// ================= HEATMAP =================
const cell = 11, cgap = 3;
const cols = weeks.length;
const mapW = 130 + cols * (cell + cgap) + 20;
const mapH = 78 + 7 * (cell + cgap) + 34;
const shades = ["#161b22", "#0e4429", "#006d32", "#26a641", "#39d353"];
const heatmap = `<svg xmlns="http://www.w3.org/2000/svg" width="${mapW}" height="${mapH}" viewBox="0 0 ${mapW} ${mapH}" role="img" aria-label="Contribution heatmap: ${totalContribs} contributions">
  <defs>${gradientDefs("gh", "#6366f1", "#8b5cf6", "#06b6d4")}</defs>
  <rect width="${mapW}" height="${mapH}" rx="12" fill="#0d1117" stroke="#21262d"/>
  <rect x="0" y="0" width="${mapW}" height="3" fill="url(#gh)"/>
  <text x="22" y="34" font-family="${FONT}" font-size="15" font-weight="700" fill="#e6edf3">${totalContribs} contributions in the last year</text>
  <line x1="22" y1="48" x2="${mapW - 22}" y2="48" stroke="#21262d"/>
  ${weeks.map((w, wi) => w.contributionDays.map((d, di) => {
    const c = d.contributionCount;
    const lvl = c === 0 ? 0 : c < 3 ? 1 : c < 6 ? 2 : c < 10 ? 3 : 4;
    const x = 40 + wi * (cell + cgap);
    const y = 62 + di * (cell + cgap);
    return `<rect x="${x}" y="${y}" width="${cell}" height="${cell}" rx="2.5" fill="${shades[lvl]}"><animate attributeName="opacity" values="0.55;1;0.55" dur="${(4 + (wi % 6) * 0.4).toFixed(1)}s" begin="${(wi * 0.02).toFixed(2)}s" repeatCount="indefinite"/></rect>`;
  }).join("")).join("")}
  <text x="22" y="${mapH - 14}" font-family="${FONT}" font-size="11" fill="#8b949e">Less</text>
  ${shades.map((s, i) => `<rect x="${58 + i * 15}" y="${mapH - 23}" width="10" height="10" rx="2" fill="${s}"/>`).join("")}
  <text x="${58 + 5 * 15 + 4}" y="${mapH - 14}" font-family="${FONT}" font-size="11" fill="#8b949e">More</text>
  <text x="${mapW - 22}" y="${mapH - 14}" text-anchor="end" font-family="${MONO}" font-size="11" fill="#8b949e">${activeDays} active days</text>
</svg>`;

// ================= STREAK =================
const streakW = 380, streakH = 130;
const streakCard = `<svg xmlns="http://www.w3.org/2000/svg" width="${streakW}" height="${streakH}" viewBox="0 0 ${streakW} ${streakH}" role="img" aria-label="Streak: ${current} current, ${best} best">
  <defs>
    ${gradientDefs("gk", "#6366f1", "#8b5cf6", "#06b6d4")}
    <linearGradient id="fire" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#fbbf24"/><stop offset="100%" stop-color="#f97316"/>
    </linearGradient>
  </defs>
  <rect width="${streakW}" height="${streakH}" rx="12" fill="#0d1117" stroke="#21262d"/>
  <rect x="0" y="0" width="${streakW}" height="3" fill="url(#gk)"/>
  <g transform="translate(190,52)">
    <path d="M0,-26 C9,-15 15,-8 15,2 A15,15 0 1,1 -15,2 C-15,-8 -9,-15 0,-26Z" fill="url(#fire)">
      <animate attributeName="opacity" values="0.82;1;0.82" dur="2.2s" repeatCount="indefinite"/>
    </path>
    <text x="0" y="7" text-anchor="middle" font-family="${MONO}" font-size="13" font-weight="700" fill="#1f2937">${current}</text>
  </g>
  <text x="${streakW / 2}" y="94" text-anchor="middle" font-family="${FONT}" font-size="12" fill="#8b949e">CURRENT STREAK</text>
  <line x1="90" y1="106" x2="${streakW - 90}" y2="106" stroke="#21262d"/>
  <text x="90" y="122" font-family="${FONT}" font-size="11" fill="#8b949e">Best: <tspan fill="#22d3ee" font-weight="700">${best} days</tspan></text>
  <text x="${streakW - 90}" y="122" text-anchor="end" font-family="${FONT}" font-size="11" fill="#8b949e">Active: <tspan fill="#a78bfa" font-weight="700">${activeDays}</tspan></text>
</svg>`;

// ================= TYPING =================
const phrases = [
  "ship --on-your-machine --no-cloud",
  "npm run local-first",
  "git commit -m 'your data is yours'"
];
const tW = 640, tH = 56, CYCLE = 12;
const seg = CYCLE / phrases.length;
const typing = `<svg xmlns="http://www.w3.org/2000/svg" width="${tW}" height="${tH}" viewBox="0 0 ${tW} ${tH}" role="img" aria-label="ship on your machine, no cloud">
  <defs>
    <clipPath id="c0"><rect x="0" y="0" width="0" height="${tH}">
      <animate attributeName="width" dur="${CYCLE}s" repeatCount="indefinite" calcMode="discrete"
        keyTimes="0;0.05;0.95;1" values="0;${tW};${tW};0"/>
    </rect></clipPath>
    ${phrases.map((_, i) => {
      const start = (i * seg) / CYCLE;
      const end = ((i + 1) * seg) / CYCLE;
      const steps = 26;
      const widths = Array.from({ length: steps + 1 }, (_, s) => {
        const t = s / steps;
        return Math.round((tW - 40) * t);
      }).join(";");
      const keyTimes = Array.from({ length: steps + 1 }, (_, s) => (start + (end - start - 0.04) * (s / steps)).toFixed(4)).join(";");
      return `<clipPath id="tc${i}"><rect x="0" y="0" width="0" height="${tH}">
        <animate attributeName="width" dur="${CYCLE}s" repeatCount="indefinite" calcMode="discrete"
          keyTimes="${keyTimes};1" values="${widths};0"/>
      </rect></clipPath>`;
    }).join("")}
  </defs>

  <rect width="${tW}" height="${tH}" rx="10" fill="#0b0d17" stroke="#1e293b"/>
  <circle cx="18" cy="18" r="5" fill="#f87171"/><circle cx="34" cy="18" r="5" fill="#fbbf24"/><circle cx="50" cy="18" r="5" fill="#34d399"/>
  <line x1="0" y1="32" x2="${tW}" y2="32" stroke="#1e293b"/>
  <text x="18" y="45" font-family="${MONO}" font-size="13" fill="#475569">›</text>
  ${phrases.map((p, i) => {
    const start = (i * seg) / CYCLE;
    const end = ((i + 1) * seg) / CYCLE;
    return `<g clip-path="url(#tc${i})">
    <text x="34" y="45" font-family="${MONO}" font-size="13.5" fill="#22d3ee">$</text>
    <text x="48" y="45" font-family="${MONO}" font-size="13.5" fill="#e2e8f0">${esc(p)}</text>
    <animate attributeName="opacity" dur="${CYCLE}s" repeatCount="indefinite" calcMode="discrete"
      keyTimes="0;${start.toFixed(4)};${(end - 0.001).toFixed(4)};1" values="0;1;0;0"/>
  </g>`;
  }).join("")}
  <rect x="${tW - 16}" y="38" width="8" height="16" fill="#8b5cf6">
    <animate attributeName="opacity" values="1;1;0;0;1" keyTimes="0;0.45;0.5;0.95;1" dur="1.1s" repeatCount="indefinite"/>
  </rect>
</svg>`;

// ================= WRITE =================
const files = { "hero.svg": hero, "typing.svg": typing, "stats.svg": statsCard, "langs.svg": langCard, "heatmap.svg": heatmap, "streak.svg": streakCard };
for (const [name, content] of Object.entries(files)) {
  writeFileSync(join(out, name), content, "utf8");
  console.log("wrote", name, `${(content.length / 1024).toFixed(1)}KB`);
}
console.log(`\nnumbers → repos:${publicRepos.length} stars:${totalStars} commits:${commits} contribs:${totalContribs} streak:${current}/${best} langs:${langEntries.length}`);
