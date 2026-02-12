export const DIFFICULTY = {
  easy:   { maxScore: 1000, scaleKm: 25, exponent: 1.0 },
  medium: { maxScore: 1000, scaleKm: 10, exponent: 1.5 },
  hard:   { maxScore: 1000, scaleKm: .75,  exponent: 2 },
  insane: { maxScore: 1000, scaleKm: .5,  exponent: 4 },
};

// Exponential falloff: score = maxScore * exp(-(d/scale)^p)
export function scoreFromDistanceKm(distanceKm, cfg = DIFFICULTY.medium) {
  const { maxScore, scaleKm, exponent } = cfg;
  const raw = maxScore * Math.exp(-Math.pow(distanceKm / scaleKm, exponent));
  return Math.max(0, Math.round(raw));
}

// Helper: pick config safely by name
export function getDifficultyConfig(name) {
  return DIFFICULTY[name] ?? DIFFICULTY.medium;
}
