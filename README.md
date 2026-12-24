# Hyperinflation Shoeleather Clock

**Question:** At 50% monthly inflation (the textbook hyperinflation line), how many days until your paycheck loses half its value?

> Exact exponential purchasing-power decay t₁/₂ = ln(2) / ln(1 + π_mo) across creeping, severe, and textbook Cagan hyperinflation.

Part of the open-calculation Tier 3 series (`#367`, `Strange money & economic traps`). Parent scaffold: `MoneyAtlas`.

## Live site (once published)
- GitHub Pages: `https://sanh2o.github.io/hyperinflation-menu-reprint-shoeleather/`
- Interactive calculator: `calculator.html`
- Equations, sources & limits: `methods.html`
- Deterministic outputs: `results/RESULTS.md` and `results/results.csv`

## Reproduce locally
```bash
python3 scripts/build_data.py
node --test tests/*.test.mjs
python3 scripts/qa_domain.py
node scripts/results.mjs
```

## What This Calculation Cannot Say
- Assumes constant monthly rate rather than accelerating expectation spirals.

## License
MIT License — see `LICENSE`. Zero LLM calls in the calculation pipeline.
