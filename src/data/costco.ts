// Projected NPV in $M at the 20% case hurdle, reproduced from the team's workbook.
export const costcoSensitivity = [
  { label: '35 food-court items per warehouse per day', value: 32.034559 },
  { label: '35 food-court items per warehouse per week', value: -71.576869 },
];
export const formatMillions = (value: number) => `${value < 0 ? '−' : '+'}$${Math.abs(value).toFixed(2)}M`;

// One assumption at a time, from its worst to its best scenario value (model.py, one_at_a_time).
export const drivers = [
  { label: 'Multipacks sold', range: '25 to 50 per SKU a week', low: -150.85, high: 153.95 },
  { label: 'Annual volume growth', range: '7% to 17%', low: -53.5, high: 112.98 },
  { label: 'Multipack price', range: '$21.99 to $26.99', low: -26.51, high: 71.06 },
  { label: 'Food-court meals sold', range: '25 to 45 a day', low: -2.49, high: 66.56 },
  { label: 'Multipack cost of goods', range: '33% to 24%', low: -3.82, high: 60.72 },
];
export const repo = 'https://github.com/tcampayne/costco-meal-prep-capital-budgeting';
