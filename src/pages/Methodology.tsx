export function Methodology() {
  return (
    <div>
      <div className="section-title">
        <h2>Methodology</h2>
        <p>How to read the dashboard — and what not to over-interpret.</p>
      </div>

      <div className="card">
        <h3>Principles</h3>
        <div className="callout" style={{ marginBottom: 12 }}>
          This site intentionally favors{" "}
          <strong style={{ color: "var(--text)" }}>explainable metrics</strong> over black-box
          predictions. The UX goal is to support better questions, not claim certainty.
        </div>

        <table className="table" aria-label="Metric glossary">
          <thead>
            <tr>
              <th>Thing</th>
              <th>What it answers</th>
              <th>Common pitfall</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style={{ fontFamily: "var(--mono)" }}>xG</td>
              <td>How many goals the shots “should” produce on average.</td>
              <td>Treating xG as a guarantee for next match.</td>
            </tr>
            <tr>
              <td style={{ fontFamily: "var(--mono)" }}>Rolling windows</td>
              <td>Is the trend improving or regressing?</td>
              <td>Ignoring opponent strength and game-state effects.</td>
            </tr>
            <tr>
              <td style={{ fontFamily: "var(--mono)" }}>Per 90</td>
              <td>Comparable rate stats for different minutes.</td>
              <td>Overrating tiny sample sizes (e.g., 150 minutes).</td>
            </tr>
            <tr>
              <td style={{ fontFamily: "var(--mono)" }}>Poisson simulator</td>
              <td>Turn xG into probabilities for outcomes/scorelines.</td>
              <td>Assuming independence captures red cards, tactics, or momentum.</td>
            </tr>
          </tbody>
        </table>

        <div className="callout" style={{ marginTop: 12 }}>
          Next steps if you want real data: swap `src/data/sampleData.ts` for a feed (StatsBomb,
          Opta, Wyscout, FBref exports) and keep the same UI/UX layer.
        </div>
      </div>
    </div>
  );
}

