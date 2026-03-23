import { useMemo, useState } from "react";
import { LineChart } from "../components/LineChart";
import { MATCHES, TEAMS, type TeamId } from "../data/sampleData";
import { rollingAverage } from "../utils/metrics";
import { round, sum } from "../utils/math";

type Metric = "xgFor" | "xgAgainst" | "shotDiff" | "points";

const METRICS: Array<{ id: Metric; label: string; hint: string }> = [
  { id: "points", label: "Points", hint: "Results; can be noisy over small samples." },
  { id: "xgFor", label: "xG For", hint: "Chance creation; more stable signal than goals." },
  { id: "xgAgainst", label: "xG Against", hint: "Chance prevention; lower is better." },
  { id: "shotDiff", label: "Shot Diff", hint: "Territory proxy; sensitive to game-state." }
];

function metricValue(m: Metric, matches: { points: number; xgFor: number; xgAgainst: number; shotsFor: number; shotsAgainst: number }[]) {
  if (m === "points") return matches.map((x) => x.points);
  if (m === "xgFor") return matches.map((x) => x.xgFor);
  if (m === "xgAgainst") return matches.map((x) => x.xgAgainst);
  return matches.map((x) => x.shotsFor - x.shotsAgainst);
}

export function TeamTrends() {
  const [metric, setMetric] = useState<Metric>("xgFor");
  const [windowSize, setWindowSize] = useState(5);
  const [selected, setSelected] = useState<TeamId[]>(["AUR", "BLA"]);

  const series = useMemo(() => {
    return selected.map((id) => {
      const t = TEAMS.find((x) => x.id === id)!;
      const matches = MATCHES.filter((m) => m.team === id);
      const values = metricValue(metric, matches);
      return {
        id,
        name: t.name,
        color: t.primary,
        points: rollingAverage(values, windowSize)
      };
    });
  }, [metric, selected, windowSize]);

  const scoreboard = useMemo(() => {
    return TEAMS.map((t) => {
      const matches = MATCHES.filter((m) => m.team === t.id);
      const values = metricValue(metric, matches);
      const last6 = values.slice(-6);
      const mean = sum(last6) / Math.max(1, last6.length);
      return { id: t.id, name: t.name, value: round(mean, 2), color: t.primary };
    }).sort((a, b) => b.value - a.value);
  }, [metric]);

  const metricMeta = METRICS.find((m) => m.id === metric)!;

  return (
    <div>
      <div className="section-title">
        <h2>Team Trends</h2>
        <p>
          Compare teams on rolling performance. This view is built for decision-making: consistent
          signals + simple controls.
        </p>
      </div>

      <div className="card" style={{ marginBottom: 14 }}>
        <h3>Controls</h3>
        <div className="row" style={{ justifyContent: "space-between" }}>
          <div className="row">
            <div className="select">
              <label htmlFor="metric">Metric</label>
              <select
                id="metric"
                value={metric}
                onChange={(e) => setMetric(e.target.value as Metric)}
              >
                {METRICS.map((m) => (
                  <option key={m.id} value={m.id}>
                    {m.label}
                  </option>
                ))}
              </select>
            </div>
            <div className="select">
              <label htmlFor="window">Window</label>
              <select
                id="window"
                value={windowSize}
                onChange={(e) => setWindowSize(Number(e.target.value))}
              >
                {[3, 5, 7].map((w) => (
                  <option key={w} value={w}>
                    {w} matches
                  </option>
                ))}
              </select>
            </div>
          </div>
          <div className="hint">{metricMeta.hint}</div>
        </div>

        <div className="row" style={{ marginTop: 10 }}>
          {TEAMS.map((t) => {
            const isOn = selected.includes(t.id);
            return (
              <button
                key={t.id}
                type="button"
                className="tab"
                aria-selected={isOn}
                onClick={() => {
                  setSelected((prev) => {
                    if (prev.includes(t.id)) return prev.filter((x) => x !== t.id);
                    return [...prev, t.id];
                  });
                }}
              >
                {t.name}
              </button>
            );
          })}
        </div>
      </div>

      <div className="split">
        <div className="card">
          <h3>Rolling Chart</h3>
          <LineChart yLabel={`Rolling ${metricMeta.label}`} series={series} />
          <div className="legend">
            {series.map((s) => (
              <span key={s.id}>
                <span className="dot" style={{ background: s.color }} />
                {s.name}
              </span>
            ))}
          </div>
        </div>

        <div className="card">
          <h3>Last 6 Matches (Avg)</h3>
          <table className="table" aria-label="Scoreboard">
            <thead>
              <tr>
                <th>Team</th>
                <th>{metricMeta.label}</th>
              </tr>
            </thead>
            <tbody>
              {scoreboard.map((s) => (
                <tr key={s.id}>
                  <td>
                    <span className="dot" style={{ background: s.color, marginRight: 10 }} />
                    {s.name}
                  </td>
                  <td style={{ fontFamily: "var(--mono)" }}>{s.value}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="callout" style={{ marginTop: 10 }}>
            Use this board for fast screening; confirm with context (opponents, injuries, tactical
            changes) before acting.
          </div>
        </div>
      </div>
    </div>
  );
}

