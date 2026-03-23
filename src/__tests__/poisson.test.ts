import { describe, expect, it } from "vitest";
import { matchOutcomeProbabilities, poissonPmf } from "../utils/poisson";

describe("poisson", () => {
  it("pmf is non-negative", () => {
    expect(poissonPmf(0, 1.2)).toBeGreaterThanOrEqual(0);
    expect(poissonPmf(3, 1.2)).toBeGreaterThanOrEqual(0);
  });

  it("outcome probabilities sum to ~1", () => {
    const out = matchOutcomeProbabilities({ homeXg: 1.4, awayXg: 1.1, maxGoals: 12 });
    const total = out.home + out.draw + out.away;
    expect(total).toBeCloseTo(1, 6);
  });
});

