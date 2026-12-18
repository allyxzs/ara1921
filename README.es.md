<p align="center"><img src="assets/demo.gif" alt="ARA 1921 demo" width="720"></p>

<p align="center"><img src="assets/logo.svg" alt="ARA 1921 logo" width="120"></p>

# ARA 1921 — Cheese Board Builder

**Una tabla equilibrada para tus invitados: gramos, cuñas, maridajes y lo que falta.**

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![CI](https://github.com/allyxzs/ara1921/actions/workflows/ci.yml/badge.svg)

## Qué hace

ARA 1921 planifica una tabla de quesos desde tus invitados y tu selección: dimensiona los gramos por persona para entrante o plato principal, reparte las cuñas (los suaves llevan más, los azules intensos menos), puntúa el equilibrio entre texturas, leches e intensidad, sugiere maridajes por textura, señala lo que falta y estima el coste de la compra.

- Tabla en cuñas dimensionada por la parte de cada queso
- Gramos por persona por ocasión (45 g entrante, 90 g principal)
- Puntuación de equilibrio por textura, leche e intensidad
- Maridajes por textura y pistas de lo que falta
- Interfaz trilingüe EN (predeterminado) / PT / ES con preferencia guardada
- CLI + API JSON local, demo determinista sin conexión, gráfico SVG del propio código

## Interfaz

![ARA 1921](assets/print.png)

## Gráfico generado por el propio código

![chart](assets/grafico.svg)

## Ejecutar localmente

Sin dependencias externas. Solo biblioteca estándar. (TypeScript)

```bash
./bin/ara1921 demo
./bin/ara1921 board exemplo/tabua.json
./bin/ara1921 grafico assets/grafico.svg
./bin/ara1921 serve   # http://127.0.0.1:19210
make check
```

## Demo determinista

```text
ARA 1921 — Cheese Board Builder (demo, 2026-12-18)
6 guests · appetizer · 45 g/person · total 270 g · balance 90/100
Brie            70 g (25.9%) · soft · cow · intensity 2/5 · pairs with honey, fig jam, baguette
Manchego        55 g (20.4%) · hard · sheep · intensity 3/5 · pairs with quince paste, grapes, almonds
Gorgonzola      20 g (7.4%) · blue · cow · intensity 5/5 · pairs with honey, pear, walnuts
Goat log        70 g (25.9%) · fresh · goat · intensity 2/5 · pairs with olive oil, tomato, cucumber, herbs
Comté           55 g (20.4%) · semi · cow · intensity 3/5 · pairs with apple slices, walnuts, sourdough
serve at 18-20 C, out of the fridge 45-60 min before · accompaniments: honey, quince paste, walnuts, grapes, sourdough · est. cost 27.17
```

## Entrada de ejemplo

[`exemplo/tabua.json`](exemplo/tabua.json) — datos ficticios y fijos (fecha de referencia 2026-12-18), totalmente sin conexión.

## API local

| Method | Route | Description |
|---|---|---|
| GET | `/api/health` | `{"ok":true,"agente":"ara1921","porta":19210}` — comprobación de salud |
| GET | `/api/demo` | resumen de la demo determinista |
| POST | `/api/board` | análisis principal (cuerpo JSON) |

## Pruebas

```bash
make check
```

## Privacidad

Local y privado: el servidor escucha solo en `127.0.0.1:19210`, sin red externa, sin CDN, sin telemetría. Tus datos nunca salen de tu máquina.

## Límites honestos

Límites honestos: porciones y maridajes son puntos de partida, no reglas — el apetito varía. Revisa alérgenos (leche, frutos secos) y la guía en el embarazo para quesos blandos/no pasteurizados con tus invitados; mantén refrigerado y no dejes la tabla horas fuera.

## Licencia

MIT — Copyright (c) 2026 allyxzs. Ver [LICENSE](LICENSE).
