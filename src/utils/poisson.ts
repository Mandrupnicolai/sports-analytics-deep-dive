import { clamp } from "./math";

const factorialCache = new Map<number, number>([
  [0, 1],
  [1, 1]
]);

function factorial(n: number): number {
  const cached = factorialCache.get(n);
  if (cached !== undefined) return cached;
  let v = 1;
  for (let i = 2; i <= n; i++) v *= i;
  factorialCache.set(n, v);
  return v;
}

export function poissonPmf(k: number, lambda: number) {
  const lk = clamp(lambda, 0, 20);
  return Math.exp(-lk) * lk ** k / factorial(k);
}

export function matchOutcomeProbabilities({
  homeXg,
  awayXg,
  maxGoals = 10
}: {
  homeXg: number;
  awayXg: number;
  maxGoals?: number;
}) {
  const cap = Math.max(1, maxGoals);
  let home = 0;
  let draw = 0;
  let away = 0;
  const scorelines: Array<{ h: number; a: number; p: number }> = [];

  for (let h = 0; h <= cap; h++) {
    for (let a = 0; a <= cap; a++) {
      const p = poissonPmf(h, homeXg) * poissonPmf(a, awayXg);
      scorelines.push({ h, a, p });
      if (h > a) home += p;
      else if (h === a) draw += p;
      else away += p;
    }
  }

  const total = home + draw + away;
  return {
    home: home / total,
    draw: draw / total,
    away: away / total,
    scorelines: scorelines
      .sort((x, y) => y.p - x.p)
      .slice(0, 8)
      .map((s) => ({ ...s, p: s.p / total }))
  };
}

