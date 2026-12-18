import { chartRows, type Result } from "./core.ts";

export function graficoSvg(res: Result): string {
  const rows = chartRows(res);
  const max = Math.max(...rows.map((r) => r.value), 1);
  const h = 90 + rows.length * 54;
  let body = "";
  rows.forEach((r, i) => {
    const y = 72 + i * 54;
    const w = (r.value / max) * 360;
    body += `<text x="32" y="${y + 20}" fill="#c8d6e4" font-size="16">${r.label}</text>`;
    body += `<rect x="300" y="${y}" width="${w.toFixed(1)}" height="26" rx="13" fill="${r.color}"/>`;
    body += `<text x="${(312 + w).toFixed(1)}" y="${y + 20}" fill="#eef4fb" font-size="16" font-weight="bold">${r.text}</text>`;
  });
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 760 ${h}" font-family="sans-serif"><rect width="760" height="${h}" fill="#0b1220"/><text x="32" y="44" fill="#eef4fb" font-size="24" font-weight="bold">ARA 1921 · grams per cheese on the board</text>${body}</svg>\n`;
}
