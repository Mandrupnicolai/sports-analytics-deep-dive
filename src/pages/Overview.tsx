import { useMemo, useState } from "react";
import { MATCHES, TEAMS, type TeamId } from "../data/sampleData";
import { rollingAverage, formIndex } from "../utils/metrics";
import { round, sum } from "../utils/math";
import { LineChart } from "../components/LineChart";
import { downloadCsv } from "../utils/download";

function formatDelta(value: number) {
  const sign = value > 0 ? "+" : "";
  return `${sign}${round(value, 2)}`;
}

function deltaClass(value: number) {
  if (value > 0.05) return "good";
  if (value < -0.05) return "bad";
  return "neutral";
}

export function Overview() {
  const [teamId, setTeamId] = useState<TeamId>("AUR");
  const team = TEAMS.find((t) => t.id === teamId)!;

  const matches = useMemo(() => MATCHES.filter((m) => m.team === teamId), [teamId]);
  const points = useMemo(() => matches.map((m) => m.points), [matches]);
  const xg = useMemo(() => matches.map((m) => m.xgFor), [matches]);
  const xga = useMemo(() => matches.map((m) => m.xgAgainst), [matches]);

  const pointsRolling = useMemo(() => rollingAverage(points, 5), [points]);
  const xgRolling = useMemo(() => rollingAverage(xg, 5), [xg]);
  const xgaRolling = useMemo(() => rollingAverage(xga, 5), [xga]);

  const expectedPoints = useMemo(
    () => xg.map((v, i) => round(v - (xga[i] ?? 0) + 1.2, 2)),
    [xg, xga]
  );
  const form = useMemo(() => formIndex(points, expectedPoints), [points, expectedPoints]);

  const last5 = useMemo(() => points.slice(-5), [points]);
  const prev5 = useMemo(() => points.slice(-10, -5), [points]);

  const kpis = useMemo(() => {
    const avgXg = sum(xg) / Math.max(1, xg.length);
    const avgXga = sum(xga) / Math.max(1, xga.length);
    const shotDiff =
      sum(matches.map((m) => m.shotsFor - m.shotsAgainst)) / Math.max(1, matches.length);
    const ppg = sum(points) / Math.max(1, points.length);
    const last5Ppg = sum(last5) / Math.max(1, last5.length);
    const prev5Ppg = sum(prev5) / Math.max(1, prev5.length);
    const trend = last5Ppg - prev5Ppg;

    const safe = (arr: number[], idx: number) => arr.at(idx) ?? arr.at(-1) ?? 0;

    return [
      { label: "Points / Match", value: round(ppg, 2), delta: trend },
      { label: "xG For", value: round(avgXg, 2), delta: round(safe(xgRolling, -1) - safe(xgRolling, -6), 2) },
      { label: "xG Against", value: round(avgXga, 2), delta: round(safe(xgaRolling, -1) - safe(xgaRolling, -6), 2) },
      { label: "Shot Diff", value: round(shotDiff, 1), delta: round(shotDiff / 10, 2) }
    ];
  }, [last5, matches, points, prev5, xg, xgRolling, xga, xgaRolling]);

  const chartSeries = useMemo(() => {
    return [
      { id: "points", name: "Points (rolling)", color: team.primary, points: pointsRolling },
      { id: "xg", name: "xG For (rolling)", color: team.secondary, points: xgRolling }
    ];
  }, [pointsRolling, team.primary, team.secondary, xgRolling]);

  const tableRows = useMemo(() => {
    return matches.map((m) => ({
      Round: String(m.round),
      Opponent: TEAMS.find((t) => t.id === m.opponent)!.name,
      Points: String(m.points),
      xG: round(m.xgFor, 2).toFixed(2),
      xGA: round(m.xgAgainst, 2).toFixed(2),
      "Shot Diff": String(m.shotsFor - m.shotsAgainst)
    }));
  }, [matches]);

  return (
    <div className="grid">
      <section>
        <div className="section-title">
          <h2>Executive Summary</h2>
          <p>
            A compact read of performance: underlying chance creation (xG), results (points), and
            how sustainable the current run looks.
          </p>
        </div>

        <div className="row" style={{ marginBottom: 12 }}>
          <div className="select">
            <label htmlFor="team">Team</label>
            <select id="team" value={teamId} onChange={(e) => setTeamId(e.target.value as TeamId)}>
              {TEAMS.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.name}
                </option>
              ))}
            </select>
          </div>
          <div className="callout" style={{ flex: 1 }}>
            <strong style={{ color: "var(--text)" }}>Form signal:</strong>{" "}
            <span>
              last 6 matches outperform expected points by{" "}
              <span className="pill" style={{ marginLeft: 6 }}>
                {form}
              </span>{" "}
              points per match (positive = finishing/goalkeeping or tactical edge).
            </span>
          </div>
        </div>

        <div className="kpis">
          {kpis.map((k) => (
            <div className="card" key={k.label}>
              <h3>{k.label}</h3>
              <div className="value">
                <strong>{k.value}</strong>
                <span className={`delta ${deltaClass(k.delta)}`}>{formatDelta(k.delta)}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="card" style={{ marginTop: 14 }}>
          <h3>Rolling Trends</h3>
          <LineChart series={chartSeries} yLabel="Rolling points and xG" />
          <div className="legend">
            {chartSeries.map((s) => (
              <span key={s.id}>
                <span className="dot" style={{ background: s.color }} />
                {s.name}
              </span>
            ))}
          </div>
        </div>
      </section>

      <aside>
        <div className="section-title">
          <h2>Match Log</h2>
          <p>Exportable table to keep analysis shareable and reproducible.</p>
        </div>

        <div className="row" style={{ marginBottom: 10 }}>
          <button
            type="button"
            className="icon-btn"
            onClick={() => downloadCsv(`${team.name}-match-log.csv`, tableRows)}
          >
            <svg className="icon" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d="M12 3v10m0 0 4-4m-4 4-4-4"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M4 15v4a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-4"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
            </svg>
            Export CSV
          </button>
          <span className="hint">No backend required — download is generated in-browser.</span>
        </div>

        <table className="table" aria-label="Match log">
          <thead>
            <tr>
              <th>R</th>
              <th>Opponent</th>
              <th>Pts</th>
              <th>xG</th>
              <th>xGA</th>
            </tr>
          </thead>
          <tbody>
            {matches.slice(-8).map((m) => (
              <tr key={m.round}>
                <td>{m.round}</td>
                <td>{TEAMS.find((t) => t.id === m.opponent)!.name}</td>
                <td>{m.points}</td>
                <td>{round(m.xgFor, 2).toFixed(2)}</td>
                <td>{round(m.xgAgainst, 2).toFixed(2)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </aside>
    </div>
  );
}

