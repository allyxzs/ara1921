// Cheese board balance, wedge sizing and pairing planner. Zero dependencies.
export type Texture = "soft" | "semi" | "hard" | "blue" | "fresh";
export type Milk = "cow" | "goat" | "sheep" | "buffalo";

export interface CheeseIn {
  name: string;
  texture: Texture;
  milk: Milk;
  intensity: number; // 1..5
  price_per_100g?: number;
}
export interface Request {
  guests: number;
  occasion: "appetizer" | "main";
  cheeses: CheeseIn[];
  accompaniments?: string[];
}
export interface CheeseOut extends CheeseIn {
  grams: number;
  share_pct: number;
  color: string;
  pairings: string[];
}
export interface Result {
  guests: number;
  occasion: string;
  grams_per_person: number;
  total_g: number;
  cheeses: CheeseOut[];
  balance_score: number;
  missing: string[];
  total_cost: number;
  accompaniments: string[];
}

const COLORS = ["#38bdf8", "#fbbf24", "#f472b6", "#4ade80", "#a78bfa", "#fb923c", "#2dd4bf", "#f87171"];
const PAIRINGS: Record<Texture, string[]> = {
  soft: ["honey", "fig jam", "baguette"],
  semi: ["apple slices", "walnuts", "sourdough"],
  hard: ["quince paste", "grapes", "almonds"],
  blue: ["honey", "pear", "walnuts"],
  fresh: ["olive oil", "tomato", "cucumber", "herbs"],
};
const TEXTURES: Texture[] = ["soft", "semi", "hard", "blue", "fresh"];

export function analyze(req: Request): Result {
  if (!req || !Number.isInteger(req.guests) || req.guests < 1) throw new Error("guests must be a positive integer");
  if (req.occasion !== "appetizer" && req.occasion !== "main") throw new Error("occasion must be appetizer or main");
  if (!Array.isArray(req.cheeses) || req.cheeses.length === 0) throw new Error("cheeses must not be empty");
  for (const c of req.cheeses) {
    if (!c.name || !TEXTURES.includes(c.texture)) throw new Error("each cheese needs a name and a valid texture");
    if (!["cow", "goat", "sheep", "buffalo"].includes(c.milk)) throw new Error("invalid milk for " + c.name);
    if (!(c.intensity >= 1 && c.intensity <= 5)) throw new Error("intensity must be 1..5 for " + c.name);
  }
  const perPerson = req.occasion === "main" ? 90 : 45;
  const total = perPerson * req.guests;
  // milder cheeses get bigger wedges; intense ones are accents
  const weights = req.cheeses.map((c) => 6 - c.intensity);
  const wsum = weights.reduce((a, b) => a + b, 0);
  let assigned = 0;
  const cheeses: CheeseOut[] = req.cheeses.map((c, i) => {
    const grams = i === req.cheeses.length - 1
      ? total - assigned
      : Math.round((total * weights[i]) / wsum / 5) * 5;
    assigned += grams;
    return { ...c, grams, share_pct: Math.round((grams / total) * 1000) / 10,
             color: COLORS[i % COLORS.length], pairings: PAIRINGS[c.texture] };
  });
  const textures = new Set(req.cheeses.map((c) => c.texture));
  const milks = new Set(req.cheeses.map((c) => c.milk));
  const intensities = req.cheeses.map((c) => c.intensity);
  const spread = Math.max(...intensities) - Math.min(...intensities);
  const countScore = req.cheeses.length >= 3 && req.cheeses.length <= 5 ? 20
    : req.cheeses.length === 2 || req.cheeses.length === 6 ? 12 : 5;
  const balance = Math.min(100, Math.round(
    (textures.size / 5) * 40 + (milks.size / 4) * 20 + (spread / 4) * 20 + countScore));
  const missing: string[] = [];
  for (const t of TEXTURES) if (!textures.has(t)) missing.push("no " + t + " cheese on the board");
  if (milks.size === 1) missing.push("only " + [...milks][0] + " milk — add goat or sheep for contrast");
  if (spread < 2) missing.push("intensity range is narrow — add a mild or a bold cheese");
  const totalCost = Math.round(cheeses.reduce(
    (sum, c) => sum + (c.grams / 100) * (c.price_per_100g ?? 0), 0) * 100) / 100;
  return { guests: req.guests, occasion: req.occasion, grams_per_person: perPerson,
           total_g: total, cheeses, balance_score: balance, missing,
           total_cost: totalCost, accompaniments: req.accompaniments ?? [] };
}

export function chartRows(res: Result) {
  return res.cheeses.map((c) => ({ label: c.name, value: c.grams, color: c.color, text: c.grams + " g" }));
}

export function demoRequest(): Request {
  return {
    guests: 6, occasion: "appetizer",
    cheeses: [
      { name: "Brie", texture: "soft", milk: "cow", intensity: 2, price_per_100g: 9.5 },
      { name: "Manchego", texture: "hard", milk: "sheep", intensity: 3, price_per_100g: 11.0 },
      { name: "Gorgonzola", texture: "blue", milk: "cow", intensity: 5, price_per_100g: 10.0 },
      { name: "Goat log", texture: "fresh", milk: "goat", intensity: 2, price_per_100g: 8.0 },
      { name: "Comté", texture: "semi", milk: "cow", intensity: 3, price_per_100g: 12.5 },
    ],
    accompaniments: ["honey", "quince paste", "walnuts", "grapes", "sourdough"],
  };
}
