<p align="center"><img src="assets/demo.gif" alt="ARA 1921 demo" width="720"></p>

<p align="center"><img src="assets/logo.svg" alt="ARA 1921 logo" width="120"></p>

# ARA 1921 — Cheese Board Builder

**Uma tábua equilibrada para seus convidados: gramas, fatias, harmonizações e o que falta.**

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![CI](https://github.com/allyxzs/ara1921/actions/workflows/ci.yml/badge.svg)

## O que faz

O ARA 1921 planeja uma tábua de queijos a partir dos convidados e da seleção: dimensiona os gramas por pessoa para entrada ou prato principal, divide as fatias (queijos suaves levam mais, azuis intensos menos), pontua o equilíbrio entre texturas, leites e intensidade, sugere harmonizações por textura, aponta o que falta e estima o custo da compra.

- Tábua em fatias dimensionada pela parte de cada queijo
- Gramas por pessoa por ocasião (45 g entrada, 90 g principal)
- Pontuação de equilíbrio por textura, leite e intensidade
- Harmonizações por textura e dicas do que falta
- Interface trilíngue EN (padrão) / PT / ES com preferência salva
- CLI + API JSON local, demo determinística offline, gráfico SVG do próprio código

## Interface

![ARA 1921](assets/print.png)

## Gráfico gerado pelo próprio código

![chart](assets/grafico.svg)

## Rodar localmente

Sem dependências externas. Só biblioteca padrão. (TypeScript)

```bash
./bin/ara1921 demo
./bin/ara1921 board exemplo/tabua.json
./bin/ara1921 grafico assets/grafico.svg
./bin/ara1921 serve   # http://127.0.0.1:19210
make check
```

## Demo determinística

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

## Entrada de exemplo

[`exemplo/tabua.json`](exemplo/tabua.json) — dados fictícios e fixos (data de referência 2026-12-18), totalmente offline.

## API local

| Method | Route | Description |
|---|---|---|
| GET | `/api/health` | `{"ok":true,"agente":"ara1921","porta":19210}` — verificação de saúde |
| GET | `/api/demo` | resumo da demo determinística |
| POST | `/api/board` | análise principal (corpo JSON) |

## Testes

```bash
make check
```

## Privacidade

Local e privado: o servidor escuta só em `127.0.0.1:19210`, sem rede externa, sem CDN, sem telemetria. Seus dados nunca saem da sua máquina.

## Limites honestos

Limites honestos: porções e harmonizações são pontos de partida, não regras — apetites variam. Confira alérgenos (leite, castanhas) e orientações na gravidez para queijos moles/não pasteurizados com seus convidados; mantenha refrigerado e não deixe a tábua horas fora da geladeira.

## Licença

MIT — Copyright (c) 2026 allyxzs. Veja [LICENSE](LICENSE).
