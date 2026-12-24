export function halfLifeDays(piMoPct) {
  const r = piMoPct / 100;
  if (r <= 0) return Infinity;
  const months = Math.LN2 / Math.log(1 + r);
  return months * 30.4375;
}
export function remainingValue(startCash, months, piMoPct) {
  return startCash / Math.pow(1 + piMoPct / 100, months);
}
