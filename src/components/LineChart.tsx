import { clamp, round } from "../utils/math";

export type LineSeries = {
  id: string;
  name: string;
  color: string;
  points: number[];
};

function buildPath(
  values: number[],
  width: number,
  height: number,
  padding: number,
  min: number,
  max: number
) {
  if (values.length === 0) return "";
  const innerW = width - padding * 2;
  const innerH = height - padding * 2;
  const denom = max - min || 1;

  return values
    .map((v, i) => {
      const x = padding + (i / Math.max(1, values.length - 1)) * innerW;
      const t = (v - min) / denom;
      const y = padding + (1 - clamp(t, 0, 1)) * innerH;
      return `${i === 0 ? "M" : "L"} ${round(x, 2)} ${round(y, 2)}`;
    })
    .join(" ");
}

export function LineChart({
  width = 680,
  height = 220,
  series,
  yLabel
}: {
  width?: number;
  height?: number;
  series: LineSeries[];
  yLabel: string;
}) {
  const all = series.flatMap((s) => s.points);
  const min = Math.min(...all);
  const max = Math.max(...all);
  const padding = 18;

  const gridLines = 4;
  const ticks = Array.from({ length: gridLines + 1 }, (_, i) => i);
  return (
    <svg className="chart" viewBox={`0 0 ${width} ${height}`} role="img" aria-label={yLabel}>
      <rect x="0" y="0" width={width} height={height} fill="transparent" />
      {ticks.map((i) => {
        const y = padding + (i / gridLines) * (height - padding * 2);
        const value = max - (i / gridLines) * (max - min);
        return (
          <g key={i}>
            <line
              x1={padding}
              x2={width - padding}
              y1={y}
              y2={y}
              stroke="rgba(255,255,255,0.10)"
              strokeWidth="1"
            />
            <text x={padding} y={y - 6} fontSize="10" fill="rgba(255,255,255,0.6)">
              {round(value, 2)}
            </text>
          </g>
        );
      })}
      {series.map((s) => (
        <path
          key={s.id}
          d={buildPath(s.points, width, height, padding, min, max)}
          fill="none"
          stroke={s.color}
          strokeWidth="2.2"
        />
      ))}
    </svg>
  );
}

