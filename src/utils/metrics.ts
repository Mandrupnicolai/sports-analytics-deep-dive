import { clamp, round, sum } from "./math";

export function rollingAverage(values: number[], windowSize: number) {
  if (windowSize <= 0) return [];
  const out: number[] = [];
  for (let i = 0; i < values.length; i++) {
    const start = Math.max(0, i - windowSize + 1);
    const slice = values.slice(start, i + 1);
    out.push(sum(slice) / slice.length);
  }
  return out;
}

export function zScore(value: number, values: number[]) {
  const mean = sum(values) / Math.max(1, values.length);
  const variance =
    sum(values.map((v) => (v - mean) ** 2)) / Math.max(1, values.length);
  const sd = Math.sqrt(variance) || 1;
  return (value - mean) / sd;
}

export function normalize01(value: number, min: number, max: number) {
  const denom = max - min || 1;
  return clamp((value - min) / denom, 0, 1);
}

export function percentileRank(value: number, values: number[]) {
  const sorted = [...values].sort((a, b) => a - b);
  const idx = sorted.findIndex((v) => v >= value);
  const effective = idx === -1 ? sorted.length - 1 : idx;
  return round((effective / Math.max(1, sorted.length - 1)) * 100, 1);
}

export function formIndex(points: number[], expectedPoints: number[]) {
  const diff = points.map((p, i) => p - (expectedPoints[i] ?? 0));
  const recent = diff.slice(-6);
  const score = sum(recent) / Math.max(1, recent.length);
  return round(score, 2);
}

