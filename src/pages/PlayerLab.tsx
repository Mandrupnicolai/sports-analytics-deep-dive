import { useMemo, useState } from "react";
import { PLAYERS, TEAMS, type PlayerId } from "../data/sampleData";
import { normalize01, percentileRank, zScore } from "../utils/metrics";
import { round } from "../utils/math";

type StatKey =
  | "goals"
  | "assists"
  | "xg"
  | "xa"
  | "shots"
  | "pressures"
  | "progressivePasses"
  | "tackles";

const STATS: Array<{ id: StatKey; label: string; better: "high" | "low" }> = [
  { id: "xg", label: "xG", better: "high" },
  { id: "xa", label: "xA", better: "high" },
  { id: "shots", label: "Shots", better: "high" },
  { id: "pressures", label: "Pressures", better: "high" },
  { id: "progressivePasses", label: "Prog Passes", better: "high" },
  { id: "tackles", label: "Tackles", better: "high" }
];

function per90(value: number, minutes: number) {
  return (value / Math.max(1, minutes)) * 90;
}

function statColor(value: number) {
  if (value >= 70) return "good";
  if (value >= 45) return "warn";
  return "bad";
}

export function PlayerLab() {
  const [a, setA] = useState<PlayerId>("p1");
  const [b, setB] = useState<PlayerId>("p3");

  const playerA = PLAYERS.find((p) => p.id === a)!;
  const playerB = PLAYERS.find((p) => p.id === b)!;

  const derived = useMemo(() => {
    const pools = Object.fromEntries(
      STATS.map((s) => {
        const values = PLAYERS.map((p) => per90(p[s.id], p.minutes));
        return [s.id, { values, min: Math.min(...values), max: Math.max(...values) }] as const;
      })
    ) as Record<StatKey, { values: number[]; min: number; max: number }>;

    const rows = STATS.map((s) => {
      const pool = pools[s.id];
      const a90 = per90(playerA[s.id], playerA.minutes);
      const b90 = per90(playerB[s.id], playerB.minutes);
      const aPct = percentileRank(a90, pool.values);
      const bPct = percentileRank(b90, pool.values);
      return {
        id: s.id,
        label: s.label,
        a: a90,
        b: b90,
        aPct,
        bPct,
        aScore: round(normalize01(a90, pool.min, pool.max) * 100, 1),
        bScore: round(normalize01(b90, pool.min, pool.max) * 100, 1)
      };
    });

    const poolValue = PLAYERS.map((p) => per90(p.xg + p.xa, p.minutes));
    const aValue = round(zScore(per90(playerA.xg + playerA.xa, playerA.minutes), poolValue) * 10 + 50, 1);
    const bValue = round(zScore(per90(playerB.xg + playerB.xa, playerB.minutes), poolValue) * 10 + 50, 1);

    return { rows, aValue, bValue };
  }, [playerA, playerB]);

  return (
    <div>
      <div className="section-title">
        <h2>Player Lab</h2>
        <p>
          Compare two players with per-90 normalization and percentile context. Built for scouting
          discussions: transparent and quick to explain.
        </p>
      </div>

      <div className="card" style={{ marginBottom: 14 }}>
        <h3>Compare</h3>
        <div className="row">
          <div className="select">
            <label htmlFor="a">Player A</label>
            <select id="a" value={a} onChange={(e) => setA(e.target.value as PlayerId)}>
              {PLAYERS.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name} · {TEAMS.find((t) => t.id === p.team)!.name} · {p.position}
                </option>
              ))}
            </select>
          </div>
          <div className="select">
            <label htmlFor="b">Player B</label>
            <select id="b" value={b} onChange={(e) => setB(e.target.value as PlayerId)}>
              {PLAYERS.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name} · {TEAMS.find((t) => t.id === p.team)!.name} · {p.position}
                </option>
              ))}
            </select>
          </div>

          <div className="callout" style={{ flex: 1 }}>
            <strong style={{ color: "var(--text)" }}>One-number shorthand:</strong>{" "}
            <span className={`pill ${statColor(derived.aValue)}`}>{playerA.name} {derived.aValue}</span>{" "}
            <span className={`pill ${statColor(derived.bValue)}`} style={{ marginLeft: 8 }}>
              {playerB.name} {derived.bValue}
            </span>{" "}
            <span className="hint" style={{ marginLeft: 8 }}>
              (xG+xA per 90 z-score scaled to ~50 baseline)
            </span>
          </div>
        </div>
      </div>

      <div className="card">
        <h3>Per 90 + Percentiles</h3>
        <table className="table" aria-label="Player comparison">
          <thead>
            <tr>
              <th>Stat</th>
              <th>{playerA.name}</th>
              <th>{playerB.name}</th>
              <th>Context</th>
            </tr>
          </thead>
          <tbody>
            {derived.rows.map((r) => (
              <tr key={r.id}>
                <td>{r.label}</td>
                <td style={{ fontFamily: "var(--mono)" }}>
                  {round(r.a, 2).toFixed(2)}{" "}
                  <span className={`pill ${statColor(r.aPct)}`} style={{ marginLeft: 8 }}>
                    {r.aPct}p
                  </span>
                </td>
                <td style={{ fontFamily: "var(--mono)" }}>
                  {round(r.b, 2).toFixed(2)}{" "}
                  <span className={`pill ${statColor(r.bPct)}`} style={{ marginLeft: 8 }}>
                    {r.bPct}p
                  </span>
                </td>
                <td className="hint">
                  Normalized score: {r.aScore} vs {r.bScore}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="callout" style={{ marginTop: 12 }}>
          Interpretation guide: percentiles answer “how rare is this output in the current league
          sample?”, while per-90 outputs answer “how much value per playing time?”.
        </div>
      </div>
    </div>
  );
}

