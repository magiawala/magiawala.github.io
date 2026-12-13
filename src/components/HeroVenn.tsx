import { useState } from "react";

/**
 * The hero, as two circles you can open up.
 *
 * Geometry is computed from the three constants below rather than written out,
 * so the hit areas are the arcs themselves and can never drift from the drawing.
 * Every region boundary is an arc of one of the two circles:
 *   - the lens is each circle's minor arc toward the other
 *   - a crescent is one circle's major arc plus the other's minor arc
 *
 * Hovering a region washes it in and pins its evidence inside it: a photograph
 * and a couple of phrases, laid on the board like things dropped there. The
 * headline never moves, because it is the claim all three are answering to.
 *
 * The pictures are greyscale on purpose. They are three different kinds of
 * thing — a product screen, a working document, a photograph of a shop floor —
 * and colour would make them read as a collage rather than one argument.
 */

const W = 1080;
const VH = 600;
const R = 276;
const CY = 300;
const D = 387; // distance between centres; 2R - D is the width of the overlap

const CX1 = W / 2 - D / 2;
const CX2 = W / 2 + D / 2;
const MX = W / 2;
const H = Math.sqrt(R * R - (D / 2) * (D / 2));
const TOP = CY - H;
const BOT = CY + H;

const arc = (large: 0 | 1, sweep: 0 | 1, y: number) =>
  `A ${R} ${R} 0 ${large} ${sweep} ${MX} ${y.toFixed(3)}`;

/** Inside both circles. */
const LENS = `M ${MX} ${TOP.toFixed(3)} ${arc(0, 1, BOT)} ${arc(0, 1, TOP)} Z`;
/** Inside the left circle only. */
const LEFT = `M ${MX} ${BOT.toFixed(3)} ${arc(1, 1, TOP)} ${arc(0, 0, BOT)} Z`;
/** Inside the right circle only. */
const RIGHT = `M ${MX} ${TOP.toFixed(3)} ${arc(1, 1, BOT)} ${arc(0, 0, TOP)} Z`;

type Key = "model" | "trust" | "person";

/** Positions are viewBox units, turned into percentages so every pinned piece
 *  keeps its place inside the arcs at any width. */
const pct = (x: number, y: number) => ({
  left: `${(x / W) * 100}%`,
  top: `${(y / VH) * 100}%`,
});

interface Chip {
  x: number;
  y: number;
  rot: number;
  text: string;
}

interface Region {
  key: Key;
  path: string;
  labelX: number;
  label: [string, string];
  /** Picture card: centre point, width as a share of the board, tilt. */
  card: { x: number; y: number; w: number; rot: number };
  caption: string;
  chips: Chip[];
  /** Read out instead of the card and chips on narrow screens. */
  title: string;
  body: string;
}

const REGIONS: Region[] = [
  {
    key: "model",
    path: LEFT,
    labelX: (CX1 - R + (CX2 - R)) / 2,
    label: ["what the model", "guesses"],
    card: { x: 240, y: 400, w: 15, rot: -3 },
    caption: "a ranked guess",
    chips: [
      { x: 235, y: 165, rot: -7, text: "ranked, not reasoned" },
      { x: 205, y: 242, rot: 3, text: "confident either way" },
    ],
    title: "What the model guesses",
    body:
      "A ranked list and a confidence score. Right often enough to be useful, wrong often enough to be dangerous, and on its own it tells a rep nothing about whether to say it out loud.",
  },
  {
    key: "trust",
    path: LENS,
    labelX: MX,
    label: ["and the trust", "in between"],
    card: { x: MX, y: 390, w: 8, rot: 2 },
    caption: "the reason",
    chips: [{ x: MX, y: 200, rot: -3, text: "why this one?" }],
    title: "And the trust in between",
    body:
      "This is the design work. Why this recommendation, what the customer actually said, what the rep added — shown plainly enough that a person will put their name to it in front of a customer.",
  },
  {
    key: "person",
    path: RIGHT,
    labelX: (CX1 + R + (CX2 + R)) / 2,
    label: ["what the person", "believes"],
    card: { x: 860, y: 395, w: 15, rot: 3 },
    caption: "the room it lands in",
    chips: [
      { x: 884, y: 168, rot: 5, text: "ninety seconds" },
      { x: 846, y: 244, rot: -4, text: "a customer watching" },
    ],
    title: "What the person believes",
    body:
      "A rep with ninety seconds, a customer watching, and a quota. They will not read a probability. Whatever the model knows has to survive this room or it may as well not exist.",
  },
];


/**
 * Three drawings rather than three screenshots. Someone meeting this hero has
 * no idea what a Verizon sales screen is, so a real screen would be a picture
 * of nothing to them; these say the same thing cold, in the hairline language
 * the Journey arc already uses.
 */
const VIGNETTES: Record<Key, JSX.Element> = {
  // A ranked output: one answer on top, the rest trailing off behind it.
  model: (
    <>
      <line x1="20" y1="18" x2="20" y2="94" strokeOpacity={0.25} />
      <rect x="24" y="26" width="116" height="12" rx="2" fill="currentColor" fillOpacity={0.75} stroke="none" />
      <rect x="24" y="48" width="84" height="12" rx="2" strokeOpacity={0.3} />
      <rect x="24" y="70" width="56" height="12" rx="2" strokeOpacity={0.3} />
      <line x1="20" y1="94" x2="158" y2="94" strokeOpacity={0.18} />
    </>
  ),
  // The reason, set down beside the thing it is a reason for.
  trust: (
    <>
      <rect x="18" y="16" width="84" height="80" rx="3" strokeOpacity={0.32} />
      {[34, 48, 62, 76].map((y, i) => (
        <line key={y} x1="28" y1={y} x2={28 + [60, 64, 44, 52][i]} y2={y} strokeWidth="3" strokeLinecap="round" strokeOpacity={0.2} />
      ))}
      <path d="M106 56 h12 m0 0 l-5 -4 m5 4 l-5 4" strokeOpacity={0.45} fill="none" />
      <rect x="126" y="34" width="36" height="44" rx="3" strokeOpacity={0.32} />
      <circle cx="144" cy="48" r="5" strokeOpacity={0.45} />
      {[62, 70].map((y) => (
        <line key={y} x1="134" y1={y} x2="154" y2={y} strokeWidth="3" strokeLinecap="round" strokeOpacity={0.2} />
      ))}
    </>
  ),
  // Two people and a table: the room the answer has to survive.
  person: (
    <>
      <rect x="70" y="8" width="44" height="22" rx="10" strokeOpacity={0.4} />
      <path d="M88 30 l0 7 l7 -7" strokeOpacity={0.4} fill="none" />
      <circle cx="62" cy="54" r="12" strokeOpacity={0.45} />
      <path d="M43 88 Q62 65 81 88" strokeOpacity={0.45} fill="none" />
      <circle cx="120" cy="54" r="12" strokeOpacity={0.45} />
      <path d="M101 88 Q120 65 139 88" strokeOpacity={0.45} fill="none" />
      <line x1="26" y1="88" x2="156" y2="88" strokeOpacity={0.3} />
    </>
  ),
};

/** The card that holds a vignette, so the board and the list share one. */
const Vignette = ({ k }: { k: Key }) => (
  <svg
    viewBox="0 0 180 112"
    className="block w-full h-auto rounded-[1px] text-foreground"
    style={{ backgroundColor: "hsl(0 0% 96%)" }}
    stroke="currentColor"
    fill="none"
    strokeWidth="1"
    aria-hidden="true"
  >
    {VIGNETTES[k]}
  </svg>
);

const HeroVenn = ({ className = "" }: { className?: string }) => {
  const [active, setActive] = useState<Key | null>(null);
  const open = (k: Key) => () => setActive(k);
  const close = () => setActive(null);
  const toggle = (k: Key) => setActive((a) => (a === k ? null : k));

  return (
    // A <div>, not a <section>: original-home.css, which Home still imports,
    // caps every bare `section` at 1100px and centres it, which would stop
    // the board from running full bleed.
    <div
      className={`w-full ${className}`}
      style={{
        backgroundColor: "hsl(0 0% 97.5%)",
        backgroundImage: "radial-gradient(hsl(0 0% 88%) 1px, transparent 1px)",
        backgroundSize: "30px 30px",
      }}
    >
      <div className="max-w-[1080px] mx-auto px-6 pt-28 md:pt-36 pb-14 md:pb-20">
        <div className="relative" onPointerLeave={close}>
          <svg
            viewBox={`0 0 ${W} ${VH}`}
            className="w-full h-auto"
            role="img"
            aria-label="Two overlapping circles: what the model guesses, what the person believes, and the trust in between."
          >
            <defs>
              {/* A wash rather than a flat tint, so a filled region reads as
                  something settling into it. */}
              <radialGradient id="venn-wash">
                <stop offset="0%" stopColor="hsl(var(--foreground))" stopOpacity={0.13} />
                <stop offset="100%" stopColor="hsl(var(--foreground))" stopOpacity={0.03} />
              </radialGradient>
            </defs>

            {/* Washes sit under the rings, so a filled region never hides its edge. */}
            {REGIONS.map((r) => (
              <path
                key={`fill-${r.key}`}
                d={r.path}
                fill="url(#venn-wash)"
                className="transition-opacity duration-500 pointer-events-none"
                opacity={active === r.key ? 1 : 0}
              />
            ))}

            {[CX1, CX2].map((cx) => (
              <circle
                key={`ring-${cx}`}
                cx={cx}
                cy={CY}
                r={R}
                fill="none"
                stroke="hsl(var(--foreground))"
                strokeWidth={1}
                className="transition-opacity duration-300"
                opacity={active ? 0.18 : 0.3}
              />
            ))}

            {/* Below md these would render at about five pixels. The list
                under the board says the same thing, legibly. */}
            <g className="hidden md:block">
            {REGIONS.map((r) => (
              <text
                key={`label-${r.key}`}
                x={r.labelX}
                textAnchor="middle"
                fill="hsl(var(--foreground))"
                fontSize={17}
                className="transition-opacity duration-300 pointer-events-none select-none"
                opacity={active && active !== r.key ? 0.2 : 0.45}
              >
                <tspan x={r.labelX} y={CY - 6}>
                  {r.label[0]}
                </tspan>
                <tspan x={r.labelX} y={CY + 18}>
                  {r.label[1]}
                </tspan>
              </text>
            ))}
            </g>

            {/* Hit areas last, so they sit above everything they control.
                Hidden from pointers below md, where they are too small to aim at. */}
            {REGIONS.map((r) => (
              <path
                key={`hit-${r.key}`}
                d={r.path}
                fill="transparent"
                tabIndex={0}
                role="button"
                aria-label={r.title}
                aria-pressed={active === r.key}
                className="hidden md:block cursor-pointer outline-none focus-visible:stroke-foreground"
                strokeWidth={1.5}
                strokeDasharray="4 4"
                onPointerEnter={open(r.key)}
                onFocus={open(r.key)}
                onBlur={close}
                onClick={() => toggle(r.key)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    toggle(r.key);
                  }
                }}
              />
            ))}
          </svg>

          {/* The evidence, pinned inside the arcs. Never takes the pointer:
              the shapes underneath own it. */}
          <div className="hidden md:block absolute inset-0 pointer-events-none">
            {REGIONS.map((r) => {
              const on = active === r.key;
              return (
                <div
                  key={`stuff-${r.key}`}
                  aria-hidden="true"
                  className={`absolute inset-0 transition-opacity ${
                    on ? "opacity-100 duration-500" : "opacity-0 duration-200"
                  }`}
                >
                  {r.chips.map((c) => (
                    <span
                      key={c.text}
                      style={{
                        ...pct(c.x, c.y),
                        transform: `translate(-50%,-50%) rotate(${c.rot}deg) translateY(${
                          on ? 0 : 6
                        }px)`,
                      }}
                      className="absolute whitespace-nowrap rounded-full bg-background/90 border border-border px-3 py-1.5 text-[12px] font-semibold tracking-wide text-foreground/70 shadow-sm transition-transform duration-500"
                    >
                      {c.text}
                    </span>
                  ))}

                  <figure
                    style={{
                      ...pct(r.card.x, r.card.y),
                      width: `${r.card.w}%`,
                      transform: `translate(-50%,-50%) rotate(${r.card.rot}deg) translateY(${
                        on ? 0 : 10
                      }px)`,
                    }}
                    className="absolute m-0 rounded-[3px] bg-background p-[5px] pb-1.5 shadow-[0_6px_22px_rgba(0,0,0,0.13)] transition-transform duration-500"
                  >
                    <Vignette k={r.key} />
                    <figcaption className="pt-1.5 text-center text-[10px] font-semibold tracking-wide text-foreground/50">
                      {r.caption}
                    </figcaption>
                  </figure>
                </div>
              );
            })}
          </div>
        </div>

        {/* Fixed at the bottom left, through every state. */}
        <h1 className="mt-8 md:mt-10 text-[2rem] md:text-[3.25rem] font-black text-foreground leading-[1.03] tracking-[-0.035em]">
          design is a discipline of trust
        </h1>

        {/* Below md the circles are about 90px across — too small to aim at,
            and there is no hover to aim with. The three readings are listed out. */}
        <ul className="md:hidden mt-9 space-y-7">
          {REGIONS.map((r) => (
            <li key={`m-${r.key}`}>
              <div className="rounded-md border border-border overflow-hidden mb-3 max-w-[260px]">
                <Vignette k={r.key} />
              </div>
              <p className="text-lg font-black tracking-[-0.02em] text-foreground mb-1.5">
                {r.title}
              </p>
              <p className="text-[15px] leading-relaxed text-foreground/70">{r.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default HeroVenn;
