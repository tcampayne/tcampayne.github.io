// Values reproduced independently from the Promotion repo's data/processed/panel_df.csv at commit 7643b73.
// Cost is held fixed for the net interval.
export const promotion = {
  cohortUsers: 55_102,
  control: 27_605,
  treated: 27_497,
  panelUsers: 61_863,
  controlMean: 349.37,
  treatedMean: 377.87,
  lift: 28.5,
  liftPct: 8.2,
  ciLow: 23.9,
  ciHigh: 33.11,
  trueEffect: 27.99,
  injectedPct: 8,
  cost: 37.79,
  net: -9.29,
  netCiLow: -13.89,
  netCiHigh: -4.68,
  ittLift: 25.36,
  ittCiLow: 20.89,
  ittCiHigh: 29.84,
  ittCost: 33.66,
  ittNet: -8.29,
  ittNetCiLow: -12.77,
  ittNetCiHigh: -3.82,
  noPostUsers: 6_761,
  activeShare: 89.07, // share of users with any post-period activity, identical in both arms
  preBalanceSmd: -0.0025,
  repo: 'https://github.com/tcampayne/targeted-promotion-incrementality-experiment',
  demo: 'https://targeted-promotion-incrementality-experiment-ltfx4qbfgnsn5ey2x.streamlit.app',
  commit: '7643b73',
} as const;

// Weekly mean revenue per active user-week, by arm. Weeks are on each user's own order timeline;
// week 0 contains each user's first order. Computed from panel_df.csv @ 7643b73.
export const weekly = {
  postStart: 6,
  control: [132.99, 110.74, 111.70, 110.67, 113.94, 109.62, 107.60, 106.67, 106.83, 105.75, 105.78, 105.68],
  treated: [132.25, 110.54, 111.62, 109.92, 114.43, 109.69, 116.33, 115.74, 114.80, 114.27, 114.23, 113.88],
} as const;

export const usd = (v: number, digits = 2) =>
  `${v < 0 ? '−' : ''}$${Math.abs(v).toLocaleString('en-US', { minimumFractionDigits: digits, maximumFractionDigits: digits })}`;
export const signedUsd = (v: number) => `${v < 0 ? '−' : '+'}${usd(Math.abs(v))}`;
