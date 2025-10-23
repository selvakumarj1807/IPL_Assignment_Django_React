export const API_BASE = process.env.REACT_APP_API_BASE || 'http://127.0.0.1:8000/api/';

export const endpoints = {
  matchesPerYear: () => `${API_BASE}matches-per-year/`,
  winsPerSeason: () => `${API_BASE}wins-per-season/`,
  extraRuns: (year) => `${API_BASE}extra-runs/${year}/`,
  topEconomy: (year) => `${API_BASE}top-economy/${year}/`,
  playedVsWon: (year) => `${API_BASE}played-vs-won/${year}/`,
};