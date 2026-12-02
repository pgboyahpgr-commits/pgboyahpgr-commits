// Builds the "Currently building" cards from data-commits.json.
// Ranked by the last REAL commit (README-only commits are ignored).
// Run: node scripts/build-now.mjs
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const root = join(import.meta.dirname, "..");
const out = join(root, "assets", "cards");
mkdirSync(out, { recursive: true });

const readJson = p => JSON.parse(readFileSync(p, "utf8").replace(/^\uFEFF/, ""));
const all = readJson(join(root, "data-commits.json"));

const FONT = "ui-sans-serif,-apple-system,'Segoe UI',Roboto,Helvetica,Arial,sans-serif";
const MONO = "ui-monospace,SFMono-Regular,'SF Mono',Menlo,Consolas,monospace";
const esc = s =>
  String(s ?? "")
    .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const PROFILE_REPO = "pgboyahpgr-commits";

const LANG_COLORS = {
  TypeScript: "#3178C6", JavaScript: "#F7DF1E", Python: "#3776AB", Dart: "#0175C2",
  PHP: "#777BB4", Kotlin: "#A97BFF", Rust: "#DEA584", HTML: "#E34F26", CSS: "#563D7C",
  "C++": "#F34B7D", "C#": "#178600", Go: "#00ADD8", Lua: "#00008034", Shell: "#89E051",
  PowerShell: "#012456", Swift: "#F05138", C: "#555555", Dockerfile: "#384D54",
};

// newest first, profile repo excluded
const ranked = all
  .filter(r => r.name.toLowerCase() !== PROFILE_REPO)
  .sort((a, b) => new Date(b.lastCommit) - new Date(a.lastCommit));

export function relativeDays(iso, now = new Date()) {
  const d = new Date(iso);
  const days = Math.floor((now - d) / 86400000);
  if (days <= 0) return "today";
  if (days === 1) return "yesterday";
  if (days < 7) return `${days} days ago`;
  if (days < 30) return `${Math.floor(days / 7)} week${days < 14 ? "" : "s"} ago`;
  if (days < 365) return `${Math.floor(days / 30)} month${days < 60 ? "" : "s"} ago`;
  return `${Math.floor(days / 365)} year${days < 730 ? "" : "s"} ago`;
}

const gradientDefs = (id) => `
  <linearGradient id="${id}" x1="0%" y1="0%" x2="100%" y2="100%">
    <stop offset="0%" stop-color="#6366f1">
      <animate attributeName="stop-color" values="#6366f1;#8b5cf6;#06b6d4;#6366f1" dur="12s" repeatCount="indefinite"/>
    </stop>
    <stop offset="50%" stop-color="#8b5cf6">
      <animate attributeName="stop-color" values="#8b5cf6;#06b6d4;#6366f1;#8b5cf6" dur="12s" repeatCount="indefinite"/>
    </stop>
    <stop offset="100%" stop-color="#06b6d4">
      <animate attributeName="stop-color" values="#06b6d4;#6366f1;#8b5cf6;#06b6d4" dur="12s" repeatCount="indefinite"/>
    </stop>
  </linearGradient>`;

const wrap = (s, max) => {
  const words = String(s || "").split(/\s+/);
  const lines = [];
  let line = "";
  for (const w of words) {
    if ((line + " " + w).trim().length > max) {
      if (line) lines.push(line.trim());
      line = w;
    } else line += " " + w;
  }
  if (line.trim()) lines.push(line.trim());
  return lines.slice(0, 2);
};

// ============ FEATURED (latest single repo) ============
const top = ranked[0];

const featW = 900;
const featDescLines = wrap(top.desc || "no description yet", 78);
const featH = 232;

const featured = `<svg xmlns="http://www.w3.org/2000/svg" width="${featW}" height="${featH}" viewBox="0 0 ${featW} ${featH}" role="img" aria-label="Latest project: ${esc(top.name)}">
  <defs>
    ${gradientDefs("gf")}
    <clipPath id="cf"><rect width="${featW}" height="${featH}" rx="16"/></clipPath>
    <pattern id="pf" width="28" height="28" patternUnits="userSpaceOnUse">
      <path d="M28 0H0V28" fill="none" stroke="#8b5cf6" stroke-opacity="0.07" stroke-width="1"/>
    </pattern>
  </defs>

  <g clip-path="url(#cf)">
    <rect width="${featW}" height="${featH}" fill="#0b0d17"/>
    <rect width="${featW}" height="${featH}" fill="url(#pf)"/>
    <circle cx="${featW - 90}" cy="40" r="120" fill="#8b5cf6" opacity="0.13">
      <animate attributeName="r" values="120;145;120" dur="10s" repeatCount="indefinite"/>
    </circle>
    <rect x="0" y="0" width="${featW}" height="4" fill="url(#gf)"/>
  </g>

  <g transform="translate(36,40)">
    <circle cx="4" cy="-4" r="4.5" fill="#22c55e">
      <animate attributeName="opacity" values="0.35;1;0.35" dur="2.4s" repeatCount="indefinite"/>
    </circle>
    <text x="18" y="0" font-family="${FONT}" font-size="12" fill="#22c55e" letter-spacing="2" font-weight="700">LATEST PROJECT</text>
    <text x="170" y="0" font-family="${FONT}" font-size="11.5" fill="#64748b">updated ${relativeDays(top.lastCommit)}</text>
  </g>

  <text x="36" y="92" font-family="${FONT}" font-size="32" font-weight="800" fill="#f8fafc">${esc(top.name)}</text>

  ${featDescLines.map((l, i) => `<text x="36" y="${126 + i * 22}" font-family="${FONT}" font-size="14.5" fill="#94a3b8">${esc(l)}</text>`).join("")}

  <g transform="translate(36,${featH - 58})">
    ${top.lang ? `
    <circle cx="6" cy="-4" r="5" fill="${LANG_COLORS[top.lang] || "#8b5cf6"}"/>
    <text x="18" y="0" font-family="${FONT}" font-size="12.5" fill="#c9d1d9">${esc(top.lang)}</text>` : ""}
    <text x="${top.lang ? 118 : 6}" y="0" font-family="${MONO}" font-size="11.5" fill="#64748b">${esc(top.sha)}</text>
    <g transform="translate(${top.lang ? 176 : 64},0)">
      <rect x="0" y="-17" width="${featW - 36 - (top.lang ? 176 : 64) - 200}" height="26" rx="13" fill="#111827" stroke="#1f2937"/>
      <text x="13" y="0" font-family="${MONO}" font-size="11" fill="#7c8aa0">${esc(top.message.slice(0, 62))}${top.message.length > 62 ? "…" : ""}</text>
    </g>
  </g>

  <g transform="translate(${featW - 30},${featH - 48})">
    <rect x="-158" y="-20" width="158" height="34" rx="10" fill="#0f172a" stroke="#1e293b"/>
    <text x="-79" y="3" text-anchor="middle" font-family="${FONT}" font-size="11" fill="#8b949e" letter-spacing="0.5">in progress</text>
    <circle cx="-136" cy="-3" r="3.5" fill="#22c55e">
      <animate attributeName="opacity" values="0.3;1;0.3" dur="2s" repeatCount="indefinite"/>
    </circle>
  </g>
</svg>`;

// ============ NEXT 3 (also auto) ============
const nextThree = ranked.slice(1, 4);
const cw = 288, ch = 126;

const cardSvg = (r) => {
  const desc = wrap(r.desc || "no description yet", 34)[0] || "";
  const age = relativeDays(r.lastCommit);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${cw}" height="${ch}" viewBox="0 0 ${cw} ${ch}" role="img" aria-label="${esc(r.name)} — ${esc(r.desc || "")}">
  <defs>${gradientDefs("gn")}</defs>
  <rect width="${cw}" height="${ch}" rx="12" fill="#0d1117" stroke="#21262d"/>
  <rect width="${cw}" height="3" rx="1.5" fill="${LANG_COLORS[r.lang] || "#8b5cf6"}"/>
  <text x="18" y="32" font-family="${FONT}" font-size="15.5" font-weight="700" fill="#e6edf3">${esc(r.name.slice(0, 22))}</text>
  <text x="18" y="55" font-family="${FONT}" font-size="11.5" fill="#7c8aa0">${esc(desc)}</text>
  <g transform="translate(18,${ch - 26})">
    ${r.lang ? `<circle cx="4" cy="-4" r="4" fill="${LANG_COLORS[r.lang] || "#8b5cf6"}"/>
    <text x="14" y="0" font-family="${FONT}" font-size="11" fill="#8b949e">${esc(r.lang)}</text>` : ""}
  </g>
  <text x="${cw - 18}" y="${ch - 22}" text-anchor="end" font-family="${FONT}" font-size="11" fill="#64748b">${esc(age)}</text>
</svg>`;
};

// ============ WRITE ============
writeFileSync(join(out, "latest.svg"), featured, "utf8");
nextThree.forEach((r, i) => {
  writeFileSync(join(out, `next-${i + 1}.svg`), cardSvg(r), "utf8");
});
console.log("wrote latest.svg", `${(featured.length / 1024).toFixed(1)}KB`);
console.log("wrote next-1..3.svg");

// ---------- keep README links in sync with the ranking ----------
const README = join(root, "README.md");
const START = "<!-- NOW:START -->";
const END = "<!-- NOW:END -->";
const url = r => `https://github.com/${"pgboyahpgr-commits"}/${r.name}`;

const block = `${START}
<p align="center">
  <a href="${url(top)}"><img src="./assets/cards/latest.svg" width="100%" alt="${esc(top.name)} — ${esc(top.desc || "latest project")}" /></a>
</p>

<p align="center">
  <sub>Also in motion</sub>
</p>

<p align="center">
${nextThree.map((r, i) => `  <a href="${url(r)}"><img src="./assets/cards/next-${i + 1}.svg" width="32%" alt="${esc(r.name)} · ${relativeDays(r.lastCommit)}" /></a>`).join("\n")}
</p>

<sub>Rebuilt from the newest commits — the newest project up top, the next three below. README-only commits are ignored, so this always reflects real code work.</sub>
${END}`;

let md = readFileSync(README, "utf8");
if (md.includes(START) && md.includes(END)) {
  md = md.slice(0, md.indexOf(START)) + block + md.slice(md.indexOf(END) + END.length);
  writeFileSync(README, md, "utf8");
  console.log("updated README 'currently building' block");
} else {
  console.log("!! markers missing in README — block not injected");
}

console.log("ranking →", ranked.slice(0, 4).map(r => `${r.name} (${relativeDays(r.lastCommit)})`).join(" · "));
