import { useMemo } from "react";

export type Stop = { short: string; years: string };

/**
 * The journey as a shot arc: stops ride a rising curve, the ball is in the
 * air at the near end, and a scale underneath carries the years.
 *
 * Stops sit at even intervals rather than at true dates. Seven of the eight
 * fall between 2023 and 2026, so a true scale would pile them into one
 * illegible knot at the right. The scale under the curve prints each stop's
 * real years instead, which is the part worth reading.
 */
const W = 1000;
const H = 300;
const X0 = 46;
const X1 = 838;
const BASE = 212;
const RISE = 152;
const WAVE = 17;
const SCALE_Y = 254;

/** Rising, with enough roll in it to read as a thrown ball and not a graph. */
const yAt = (u: number) =>
  BASE - RISE * (u * u * (3 - 2 * u)) + WAVE * Math.sin(Math.PI * u * 2);

const JourneyArc = ({ stops, className = "" }: { stops: Stop[]; className?: string }) => {
  const { path, nodes } = useMemo(() => {
    const x = (u: number) => X0 + (X1 - X0) * u;
    const pts: string[] = [];
    for (let i = 0; i <= 90; i++) {
      const u = i / 90;
      pts.push(`${i === 0 ? "M" : "L"}${x(u).toFixed(1)},${yAt(u).toFixed(1)}`);
    }
    const n = stops.length;
    return {
      path: pts.join(" "),
      nodes: stops.map((s, i) => {
        const u = n === 1 ? 0.5 : i / (n - 1);
        return { ...s, x: x(u), y: yAt(u) };
      }),
    };
  }, [stops]);

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className={`w-full h-auto ${className}`}
      aria-hidden="true"
      focusable="false"
    >
      {/* the shot */}
      <path
        d={path}
        fill="none"
        stroke="currentColor"
        strokeOpacity="0.3"
        strokeWidth="1.5"
        strokeDasharray="5 6"
        strokeLinecap="round"
      />

      {/* the hoop */}
      <g stroke="currentColor" fill="none" strokeLinecap="round">
        <path d="M958 232 V104" strokeWidth="3" strokeOpacity="0.75" />
        <path d="M940 232 H976" strokeWidth="3" strokeOpacity="0.75" />
        <path d="M958 12 V104" strokeWidth="3" strokeOpacity="0.75" />
        <path d="M934 18 h22 v74 h-22 z" strokeWidth="2" strokeOpacity="0.55" />
        <path d="M938 48 h14 v22 h-14 z" strokeWidth="1.5" strokeOpacity="0.4" />
        <path d="M912 74 H934" strokeWidth="3" strokeOpacity="0.8" />
        {/* net */}
        <g strokeWidth="1.2" strokeOpacity="0.4">
          <path d="M913 75 L920 97" />
          <path d="M922 75 L924 97" />
          <path d="M932 75 L928 97" />
          <path d="M916 86 H930" />
        </g>
      </g>

      {/* the ball, still in the air */}
      <g transform="translate(884 44)">
        <circle r="14" fill="none" stroke="currentColor" strokeWidth="2" strokeOpacity="0.85" />
        <g stroke="currentColor" strokeWidth="1.2" strokeOpacity="0.55" fill="none">
          <path d="M-14 0 H14" />
          <path d="M0 -14 V14" />
          <path d="M-10 -10 A 14 14 0 0 0 -10 10" />
          <path d="M10 -10 A 14 14 0 0 1 10 10" />
        </g>
      </g>

      {/* the stops */}
      {nodes.map((n) => (
        <g key={`${n.short}-${n.years}`}>
          <line
            x1={n.x}
            y1={n.y + 7}
            x2={n.x}
            y2={SCALE_Y - 7}
            stroke="currentColor"
            strokeOpacity="0.12"
            strokeWidth="1"
          />
          <circle cx={n.x} cy={n.y} r="4.5" fill="currentColor" fillOpacity="0.85" />
          <text
            x={n.x}
            y={n.y - 15}
            textAnchor="middle"
            className="fill-current"
            fontSize="12.5"
            fontWeight="600"
            opacity="0.8"
          >
            {n.short}
          </text>
          <text
            x={n.x}
            y={SCALE_Y + 20}
            textAnchor="middle"
            className="fill-current"
            fontSize="11"
            fontWeight="700"
            letterSpacing="0.06em"
            opacity="0.42"
          >
            {n.years}
          </text>
        </g>
      ))}

      {/* the scale */}
      <line
        x1={X0 - 16}
        y1={SCALE_Y}
        x2={976}
        y2={SCALE_Y}
        stroke="currentColor"
        strokeOpacity="0.18"
        strokeWidth="1"
      />
      {nodes.map((n) => (
        <line
          key={`tick-${n.short}-${n.years}`}
          x1={n.x}
          y1={SCALE_Y - 4}
          x2={n.x}
          y2={SCALE_Y + 4}
          stroke="currentColor"
          strokeOpacity="0.3"
          strokeWidth="1"
        />
      ))}
    </svg>
  );
};

export default JourneyArc;
