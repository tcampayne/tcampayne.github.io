// Port of model.py in the costco-meal-prep-capital-budgeting repo, base-case assumptions.
// Projections from a UCF team workbook; not Costco data.
const WAREHOUSES = [350, 450, 550, 643, 643, 643, 643];
const SITE_COST = 195_325.4 + 9_750;
const WORKING_CAPITAL = 5_000_000;
const HURDLE = 0.2;

export const base = { packs: 40, meals: 35 };

export function cashFlows(packsPerSkuWeek: number, mealsPerDay: number): number[] {
  const flows = [-(SITE_COST * 643 + 3_800_000 + 1_200_000 + 1_000_000 + WORKING_CAPITAL)];
  WAREHOUSES.forEach((n, i) => {
    const volume = 1.125 ** i;
    const packs = n * 8 * packsPerSkuWeek * 24.99 * 52 * volume;
    const meals = n * mealsPerDay * 8.99 * 365 * volume;
    const costs = packs * 0.28 + meals * 0.35 + (packs + meals) * 0.04 + n * 3 * 32 * 8 * 365 * 1.3 + n * 5_000 + (i < 2 ? 1_000_000 : 400_000);
    const depreciation = (n * SITE_COST) / 7;
    flows.push((packs + meals - costs - depreciation) * 0.65 + depreciation + (i === 6 ? WORKING_CAPITAL : 0));
  });
  return flows;
}
export const npv = (flows: number[]) => flows.reduce((sum, f, t) => sum + f / (1 + HURDLE) ** t, 0);
export const millions = (v: number, digits = 2) => `${v < 0 ? '−' : '+'}$${(Math.abs(v) / 1e6).toFixed(digits)}M`;
