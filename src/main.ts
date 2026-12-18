import { readFileSync, writeFileSync } from "node:fs";
import { analyze, demoRequest, type Request, type Result } from "./core.ts";
import { graficoSvg } from "./grafico.ts";
import { serve } from "./servidor.ts";

function printResult(res: Result): void {
  console.log(res.guests + " guests · " + res.occasion + " · " + res.grams_per_person +
    " g/person · total " + res.total_g + " g · balance " + res.balance_score + "/100");
  for (const c of res.cheeses) {
    console.log(c.name.padEnd(14) + String(c.grams).padStart(4) + " g (" + c.share_pct + "%) · " +
      c.texture + " · " + c.milk + " · intensity " + c.intensity + "/5 · pairs with " + c.pairings.join(", "));
  }
  for (const m of res.missing) console.log("missing: " + m);
  console.log("serve at 18-20 C, out of the fridge 45-60 min before · accompaniments: " +
    res.accompaniments.join(", ") + " · est. cost " + res.total_cost.toFixed(2));
}

const cmd = process.argv[2] ?? "demo";
try {
  if (cmd === "--version" || cmd === "version") console.log("ara1921 1.0.0");
  else if (cmd === "demo") {
    console.log("ARA 1921 — Cheese Board Builder (demo, 2026-12-18)");
    printResult(analyze(demoRequest()));
  } else if (cmd === "board") {
    const file = process.argv[3];
    if (!file) { console.error("usage: ara1921 board exemplo/tabua.json"); process.exit(2); }
    printResult(analyze(JSON.parse(readFileSync(file, "utf8")) as Request));
  } else if (cmd === "grafico") {
    const svg = graficoSvg(analyze(demoRequest()));
    if (process.argv[3]) { writeFileSync(process.argv[3], svg); console.log("grafico written to " + process.argv[3]); }
    else process.stdout.write(svg);
  } else if (cmd === "serve") serve();
  else { console.error("usage: ara1921 [demo|board <file>|grafico [path]|serve|--version]"); process.exit(2); }
} catch (e) {
  console.error(e instanceof Error ? e.message : String(e));
  process.exit(1);
}
