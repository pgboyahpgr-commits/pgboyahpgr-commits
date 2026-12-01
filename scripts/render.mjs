// Rasterizes the SVG cards to PNG so they can be visually verified.
// Run: node scripts/render.mjs
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";
import { Resvg } from "@resvg/resvg-js";

const root = join(import.meta.dirname, "..");
const dir = join(root, "assets", "cards");
const out = join(root, "assets", "checks");
mkdirSync(out, { recursive: true });

for (const f of ["hero.svg", "stats.svg", "langs.svg", "heatmap.svg", "streak.svg"]) {
  const svg = readFileSync(join(dir, f), "utf8");
  const r = new Resvg(svg, { fitTo: { mode: "width", value: 1000 }, background: "#05060a" });
  const png = r.render().asPng();
  writeFileSync(join(out, f.replace(".svg", ".png")), png);
  console.log("rendered", f, `${(png.length / 1024).toFixed(0)}KB`);
}
