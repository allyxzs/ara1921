import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { analyze, demoRequest } from "../src/core.ts";
import { graficoSvg } from "../src/grafico.ts";

test("demo board sizing and wedges", () => {
  const res = analyze(demoRequest());
  assert.equal(res.total_g, 270); // 6 guests x 45 g appetizer
  assert.equal(res.grams_per_person, 45);
  assert.equal(res.cheeses.reduce((s, c) => s + c.grams, 0), 270);
  const brie = res.cheeses.find((c) => c.name === "Brie")!;
  const blue = res.cheeses.find((c) => c.name === "Gorgonzola")!;
  assert.ok(brie.grams > blue.grams, "mild cheese gets a bigger wedge than intense blue");
  assert.equal(res.missing.length, 0);
  assert.ok(res.balance_score >= 85, "full texture/milk spread scores high: " + res.balance_score);
  assert.ok(res.total_cost > 0);
});

test("main occasion doubles grams per person", () => {
  const req = demoRequest();
  req.occasion = "main";
  assert.equal(analyze(req).total_g, 540);
});

test("narrow board flags missing pieces", () => {
  const res = analyze({ guests: 4, occasion: "appetizer", cheeses: [
    { name: "Cheddar", texture: "hard", milk: "cow", intensity: 3 },
    { name: "Gouda", texture: "semi", milk: "cow", intensity: 3 },
  ] });
  assert.ok(res.missing.length >= 3);
  assert.ok(res.balance_score < 60);
});

test("example file matches demo", () => {
  const req = JSON.parse(readFileSync("exemplo/tabua.json", "utf8"));
  assert.equal(analyze(req).total_g, 270);
});

test("errors", () => {
  assert.throws(() => analyze({ guests: 0, occasion: "appetizer", cheeses: demoRequest().cheeses }));
  assert.throws(() => analyze({ guests: 2, occasion: "appetizer", cheeses: [] }));
  assert.throws(() => analyze({ guests: 2, occasion: "appetizer", cheeses: [
    { name: "X", texture: "hard", milk: "cow", intensity: 9 }] }));
});

test("grafico deterministic", () => {
  const res = analyze(demoRequest());
  assert.equal(graficoSvg(res), graficoSvg(res));
  assert.ok(graficoSvg(res).includes("grams per cheese"));
});
