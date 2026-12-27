// Aggregate counts from the UCF team's Winter Park shopper survey, Table 1.
export const parkingTimes = [
  { label: 'Under 2 min', tick: '<2', count: 5, left: 1 },
  { label: '2–5 min', tick: '2–5', count: 20, left: 8 },
  { label: '6–10 min', tick: '6–10', count: 39, left: 22 },
  { label: '11–15 min', tick: '11–15', count: 11, left: 4 },
  { label: 'Over 15 min', tick: '>15', count: 3, left: 3 },
] as const;

export const parkingSample = parkingTimes.reduce((sum, row) => sum + row.count, 0);
