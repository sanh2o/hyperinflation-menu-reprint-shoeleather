import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { halfLifeDays } from '../web/js/model.js';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const data = JSON.parse(fs.readFileSync(path.join(root, 'web/data/study.json'), 'utf8'));
const rows = data.regimes.map(r=>({ ...r, days: halfLifeDays(r.pi_mo) }));
fs.writeFileSync(path.join(root, 'results/results.csv'), ['regime,pi_mo_pct,half_life_days', ...rows.map(r=>`${r.id},${r.pi_mo},${r.days.toFixed(1)}`)].join('\n') + '\n');
fs.writeFileSync(path.join(root, 'results/RESULTS.md'), [
  '# Results — Hyperinflation Shoeleather Clock', '',
  `Cash half-life collapses nonlinearly: **0.3%/mo** gives **${(rows[0].days/365).toFixed(1)} years**; **10%/mo** shrinks it to **${rows[2].days.toFixed(0)} days**; **50%/mo (Cagan hyperinflation)** drops it to **${rows[3].days.toFixed(0)} days**; and **200%/mo** evaporates half your wallet in **${rows[4].days.toFixed(1)} days**.`, '',
  '## What This Calculation Cannot Say',
  '- Households flee to dollars, gold, or instant QR/debit spending to minimize cash-holding exposure.',
  '- Menu-reprinting labor costs multiply steeply once prices shift weekly or hourly.', ''
].join('\n'));
console.log('Wrote hyperinflation clock results');
