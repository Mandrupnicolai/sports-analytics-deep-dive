import { round } from "../utils/math";

export function Slider({
  label,
  value,
  min,
  max,
  step = 0.05,
  onChange,
  hint
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  onChange: (value: number) => void;
  hint?: string;
}) {
  return (
    <div className="slider">
      <div className="meta">
        <div>
          <div style={{ fontSize: 13, fontWeight: 650 }}>{label}</div>
          {hint ? <div className="hint">{hint}</div> : null}
        </div>
        <strong>{round(value, 2)}</strong>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        aria-label={label}
      />
    </div>
  );
}

