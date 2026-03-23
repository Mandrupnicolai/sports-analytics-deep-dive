# Sports Analytics Deep Dive

An interactive, explainable sports analytics website that demonstrates how to blend **UI** (charts, tables, controls) with **UX** (narrative flow, shareable routes, export, and transparency).

## What’s inside

- **Overview**: KPIs + rolling trend chart + exportable match log.
- **Team Trends**: multi-team rolling comparisons with a quick “last 6” board.
- **Player Lab**: per-90 normalization, percentiles, and a scout-friendly “one-number” shorthand.
- **Match Simulator**: explainable Poisson-on-xG model with adjustable strengths and scoreline probabilities.
- **Methodology**: glossary + pitfalls (what not to over-interpret).

All data is sample data you can replace in one place: `src/data/sampleData.ts`.

## Getting started

### Requirements
- Node.js **20+**

### Install & run
```bash
npm install
npm run dev
```

Open the URL printed by Vite (typically `http://localhost:5173`).

### Tests
```bash
npm test
```

CI mode with coverage:
```bash
npm run test:ci
```

### Lint
```bash
npm run lint
```

### Production build
```bash
npm run build
npm run preview
```

## CI/CD

GitHub Actions workflow: `.github/workflows/ci.yml`

It runs on every push/PR:
- install (`npm ci`)
- lint
- tests (`vitest` + coverage)
- build

## Project structure

- `src/pages/*`: UX-focused sections (tabs are hash-routed for shareable links).
- `src/components/*`: reusable UI building blocks.
- `src/utils/*`: metrics + Poisson model + CSV export.
- `src/__tests__/*`: unit + lightweight UI tests (Vitest + Testing Library).

## Customizing for real teams

1. Replace `src/data/sampleData.ts` with your league/team/player source.
2. Keep the same UI; update labels/units as needed.
3. (Optional) Add strength estimation by fitting attack/defense to historical xG.

