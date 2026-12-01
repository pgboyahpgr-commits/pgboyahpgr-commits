// Renders a preview sheet of the generated SVGs so they can be eyeballed.
// Run: node scripts/preview.mjs  → writes assets/preview.html
import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const root = join(import.meta.dirname, "..");
const cards = ["hero.svg", "stats.svg", "langs.svg", "heatmap.svg", "streak.svg"];
const body = cards
  .map(c => `<div class="row"><div class="label">${c}</div>${readFileSync(join(root, "assets/cards", c), "utf8")}</div>`)
  .join("\n");

writeFileSync(
  join(root, "assets", "preview.html"),
  `<!doctype html><meta charset="utf-8"><title>Card preview</title>
<style>
  body{background:#05060a;color:#e2e8f0;font-family:ui-sans-serif,system-ui,sans-serif;padding:24px;margin:0}
  .row{margin-bottom:28px}
  .label{font-size:11px;letter-spacing:2px;text-transform:uppercase;color:#64748b;margin-bottom:8px}
  svg{display:block;max-width:100%;height:auto}
</style>
${body}`,
  "utf8"
);
console.log("wrote assets/preview.html");
