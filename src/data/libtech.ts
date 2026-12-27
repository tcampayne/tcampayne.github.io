// UCF team's final LibTech report, results and scenario exhibits.
export const libtech = {
  // Overall counts supplied by Tristen. The final report documents the modeled subset.
  studyResponses: 300,
  focusGroupSizes: [12, 12],
  modeledResponses: 84,
  relativeImportance: [
    { label: 'Price', value: 31.71 },
    { label: 'Loan duration', value: 25.39 },
    { label: 'Technical support', value: 15.29 },
    { label: 'Damage responsibility', value: 12.89 },
    { label: 'Laptop quality', value: 7.54 },
    { label: 'Eligibility', value: 7.17 },
  ],
  loan: {
    weekIncluded: 44.92,
    semesterIncluded: 57.02,
    semesterWithFee: 44.92,
    fee: 37.08,
  },
  configuration: {
    original: 35.08,
    recommended: 58.58,
  },
} as const;

// Average part-worth utilities (report figures A1a to A1f). `original` and `recommended` index the two designs compared.
export const attributes = [
  { name: 'Price', original: 1, recommended: 0, levels: [['Included in tuition', 85.07], ['$70 per semester', -12.85], ['$20 per week', -72.23]] },
  { name: 'Loan length', original: 0, recommended: 0, levels: [['1 semester', 59.23], ['1 week', -3.94], ['3 days', -55.28]] },
  { name: 'Support', original: 0, recommended: 0, levels: [['Device replacement', 2.8], ['Repair service', 0.95], ['Help desk', -3.75]] },
  { name: 'If it’s damaged', original: 0, recommended: 1, levels: [['Student pays', 1.42], ['Program pays', -0.22], ['Optional waiver', -1.2]] },
  { name: 'Laptop', original: 0, recommended: 0, levels: [['Basic', 0.4], ['High-performance', -0.4]] },
  { name: 'Who qualifies', original: 1, recommended: 0, levels: [['First come, first served', 3.93], ['Financial qualification', -3.93]] },
] as const;

// Simulated shares of preference (report scenario exhibits). Each scenario sums to 100%.
export const shares = [
  { option: 'New semester loan', before: 35.08, after: 58.58 },
  { option: 'UCF’s existing short loans', before: 36.94, after: 17.38 },
  { option: 'Rent-A-Center', before: 15.69, after: 15.73 },
  { option: 'None of these', before: 12.29, after: 8.31 },
] as const;
export const repo = 'https://github.com/tcampayne/libtech-conjoint-analysis';
