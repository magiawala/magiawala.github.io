/**
 * The design-to-dev loop, drawn rather than described.
 * Monochrome and inherits colour, so it works on any background.
 */

const CX = 160;
const CY = 150;
const RING = 95; // radius the nodes sit on
const NODE = 40; // node circle radius
const GAP = 32; // degrees trimmed off each arc so it clears the node

const rad = (deg: number) => (deg * Math.PI) / 180;
const pt = (deg: number, r: number) =>
  [CX + r * Math.cos(rad(deg)), CY + r * Math.sin(rad(deg))] as const;
const f = (n: number) => Math.round(n * 10) / 10;

const NODES = [
  { label: "Figma", at: -90 },
  { label: "Claude", at: 30 },
  { label: "GitHub", at: 150 },
];

const ARCS = [
  { from: -90, to: 30, verb: "prototype" },
  { from: 30, to: 150, verb: "ship" },
  { from: 150, to: 270, verb: "refine" },
];

const BuildLoop = ({ className = "" }: { className?: string }) => (
  <svg
    viewBox="0 0 320 300"
    className={className}
    role="img"
    aria-label="A loop: prototype in Figma, ship with Claude, refine on GitHub, and round again."
  >
    <defs>
      <marker
        id="loop-arrow"
        viewBox="0 0 10 10"
        refX="8"
        refY="5"
        markerWidth="5"
        markerHeight="5"
        orient="auto-start-reverse"
      >
        <path d="M 0 1 L 9 5 L 0 9 z" fill="currentColor" />
      </marker>
    </defs>

    {/* arcs, drawn first so the node circles sit on top */}
    <g fill="none" stroke="currentColor" strokeWidth="1.5" opacity="0.45">
      {ARCS.map(({ from, to }) => {
        const [x1, y1] = pt(from + GAP, RING);
        const [x2, y2] = pt(to - GAP, RING);
        return (
          <path
            key={from}
            d={`M ${f(x1)} ${f(y1)} A ${RING} ${RING} 0 0 1 ${f(x2)} ${f(y2)}`}
            markerEnd="url(#loop-arrow)"
          />
        );
      })}
    </g>

    {/* the verb riding outside each arc */}
    <g
      fill="currentColor"
      opacity="0.55"
      fontSize="12.5"
      fontStyle="italic"
      textAnchor="middle"
    >
      {ARCS.map(({ from, to, verb }) => {
        const [x, y] = pt((from + to) / 2, RING + 28);
        return (
          <text key={verb} x={f(x)} y={f(y)} dominantBaseline="middle">
            {verb}
          </text>
        );
      })}
    </g>

    {/* nodes */}
    <g>
      {NODES.map(({ label, at }) => {
        const [x, y] = pt(at, RING);
        return (
          <g key={label}>
            <circle
              cx={f(x)}
              cy={f(y)}
              r={NODE}
              fill="hsl(var(--background))"
              stroke="currentColor"
              strokeWidth="1.5"
            />
            <text
              x={f(x)}
              y={f(y)}
              fill="currentColor"
              fontSize="14.5"
              fontWeight="700"
              textAnchor="middle"
              dominantBaseline="middle"
            >
              {label}
            </text>
          </g>
        );
      })}
    </g>
  </svg>
);

export default BuildLoop;
