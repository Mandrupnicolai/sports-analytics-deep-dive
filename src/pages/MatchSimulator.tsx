import { useMemo, useState } from "react";
import { Slider } from "../components/Slider";
import { matchOutcomeProbabilities } from "../utils/poisson";
import { round } from "../utils/math";

function pct(value: number) {
  return `${round(value * 100, 1).toFixed(1)}%`;
}

export function MatchSimulator() {
  const [homeAttack, setHomeAttack] = useState(1.35);
  const [homeDefense, setHomeDefense] = useState(1.05);
  const [awayAttack, setAwayAttack] = useState(1.2);
  const [awayDefense, setAwayDefense] = useState(1.1);
  const [homeAdv, setHomeAdv] = useState(0.18);

  const model = useMemo(() => {
    const baseLeagueXg = 1.35;
    const homeXg = baseLeagueXg * (homeAttack / awayDefense) * (1 + homeAdv);
    const awayXg = baseLeagueXg * (awayAttack / homeDefense);
    const outcome = matchOutcomeProbabilities({ homeXg, awayXg, maxGoals: 10 });
    return { homeXg, awayXg, ...outcome };
  }, [awayAttack, awayDefense, homeAdv, homeAttack, homeDefense]);

  return (
    <div>
      <div className="section-title">
        <h2>Match Simulator</h2>
        <p>
          An explainable, parameterized model (Poisson on xG) that turns team strengths into
          win/draw/loss probabilities. It’s not “AI magic” — it’s auditable.
        </p>
      </div>

      <div className="split">
        <div className="card">
          <h3>Inputs</h3>
          <div className="row">
            <Slider
              label="Home Attack Strength"
              value={homeAttack}
              min={0.7}
              max={1.8}
              onChange={setHomeAttack}
              hint=">1 means creates more than average chances"
            />
            <Slider
              label="Home Defense Strength"
              value={homeDefense}
              min={0.7}
              max={1.8}
              onChange={setHomeDefense}
              hint=">1 means concedes fewer chances"
            />
            <Slider
              label="Away Attack Strength"
              value={awayAttack}
              min={0.7}
              max={1.8}
              onChange={setAwayAttack}
            />
            <Slider
              label="Away Defense Strength"
              value={awayDefense}
              min={0.7}
              max={1.8}
              onChange={setAwayDefense}
            />
            <Slider
              label="Home Advantage"
              value={homeAdv}
              min={0}
              max={0.35}
              step={0.01}
              onChange={setHomeAdv}
              hint="Multiplicative boost to home xG"
            />
          </div>

          <div className="callout" style={{ marginTop: 12 }}>
            Model:{" "}
            <span style={{ fontFamily: "var(--mono)" }}>
              homeXG = base × (homeAttack/awayDefense) × (1+homeAdv) · awayXG = base ×
              (awayAttack/homeDefense)
            </span>
          </div>
        </div>

        <div className="card">
          <h3>Outputs</h3>
          <div className="kpis">
            <div className="card">
              <h3>Home xG</h3>
              <div className="value">
                <strong>{round(model.homeXg, 2).toFixed(2)}</strong>
                <span className="delta neutral">λ</span>
              </div>
            </div>
            <div className="card">
              <h3>Away xG</h3>
              <div className="value">
                <strong>{round(model.awayXg, 2).toFixed(2)}</strong>
                <span className="delta neutral">λ</span>
              </div>
            </div>
            <div className="card">
              <h3>Home Win</h3>
              <div className="value">
                <strong>{pct(model.home)}</strong>
                <span className={`delta ${model.home > model.away ? "good" : "neutral"}`}>W</span>
              </div>
            </div>
            <div className="card">
              <h3>Away Win</h3>
              <div className="value">
                <strong>{pct(model.away)}</strong>
                <span className={`delta ${model.away > model.home ? "bad" : "neutral"}`}>L</span>
              </div>
            </div>
          </div>

          <div className="card" style={{ marginTop: 12 }}>
            <h3>Most Likely Scorelines</h3>
            <table className="table" aria-label="Scoreline probabilities">
              <thead>
                <tr>
                  <th>Score</th>
                  <th>Probability</th>
                </tr>
              </thead>
              <tbody>
                {model.scorelines.map((s) => (
                  <tr key={`${s.h}-${s.a}`}>
                    <td style={{ fontFamily: "var(--mono)" }}>
                      {s.h} - {s.a}
                    </td>
                    <td style={{ fontFamily: "var(--mono)" }}>{pct(s.p)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div className="hint" style={{ marginTop: 8 }}>
              Scorelines shown are the top 8; full distribution is truncated at 10 goals per team.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

