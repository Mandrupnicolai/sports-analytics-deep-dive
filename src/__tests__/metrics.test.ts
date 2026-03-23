import { describe, expect, it } from "vitest";
import { formIndex, percentileRank, rollingAverage } from "../utils/metrics";

describe("metrics", () => {
  it("rollingAverage returns same length and smooths", () => {
    const values = [1, 3, 5, 7, 9];
    const out = rollingAverage(values, 3);
    expect(out).toHaveLength(values.length);
    expect(out[0]).toBe(1);
    expect(out[2]).toBeCloseTo((1 + 3 + 5) / 3, 6);
  });

  it("percentileRank is within 0..100", () => {
    const values = [10, 20, 30, 40, 50];
    expect(percentileRank(10, values)).toBe(0);
    expect(percentileRank(50, values)).toBe(100);
  });

  it("formIndex is positive when outperforming expected points", () => {
    const points = [3, 3, 1, 3, 1, 3];
    const expected = [2, 2, 2, 2, 2, 2];
    expect(formIndex(points, expected)).toBeGreaterThan(0);
  });
});

