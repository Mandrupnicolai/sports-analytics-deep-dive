export function clamp(value: number, min: number, max: number) {
  return Math.max(min, Math.min(max, value));
}

export function round(value: number, dp = 2) {
  const p = 10 ** dp;
  return Math.round(value * p) / p;
}

export function sum(values: number[]) {
  return values.reduce((a, b) => a + b, 0);
}

