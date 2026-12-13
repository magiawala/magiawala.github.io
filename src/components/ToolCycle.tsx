import { useRef, useState } from "react";
import { PATHS, FIGMA_COLOR } from "@/components/BrandMark";

/**
 * The loop the work actually runs on: design in Figma, build with Claude, ship
 * through GitHub, and what ships comes back to the file — which is the edge
 * that earns Figma the word "consistency".
 *
 * Drawn in pencil, like the sketch it came from: every stroke is gone over
 * twice with a little wander, then roughened by a displacement filter, so no
 * two lines are quite the same. The marks and the stickers stay crisp — the
 * drawing is the paper, they are what is sitting on it.
 *
 * Nothing is written on the arrows. Each mark carries its own two words and
 * hands them over on hover, lighting the arrow leaving it at the same time, so
 * the verb and the edge it belongs to arrive together.
 */

type Key = "figma" | "claude" | "github";

const W = 520;
const VH = 500;
const CLEAR = 40; // how far a stroke stops short of a mark's centre
const BOW = 58; // how far each arc bows away from the centre

type Sticker = { text: string; colour: string; x: number; y: number; rot: number };

const NODES: Record<Key, {
    x: number; y: number; name: string; mw: number; mh: number; stickers: Sticker[];
}> = {
    github: {
        x: 260, y: 116, name: "GitHub", mw: 28, mh: 28,
        stickers: [
            { text: "ship", colour: "#181717", x: 344, y: 54, rot: 5 },
            { text: "iterate", colour: "#4a4a4a", x: 176, y: 60, rot: -5 },
        ],
    },
    figma: {
        x: 104, y: 340, name: "Figma", mw: 21, mh: 31,
        stickers: [
            { text: "consistency", colour: "#A259FF", x: 104, y: 412, rot: -4 },
            { text: "design", colour: "#F24E1E", x: 148, y: 448, rot: 4 },
        ],
    },
    claude: {
        x: 416, y: 340, name: "Claude", mw: 28, mh: 28,
        stickers: [
            { text: "visualize", colour: "#D97757", x: 416, y: 412, rot: 4 },
            { text: "build", colour: "#B3543A", x: 372, y: 448, rot: -4 },
        ],
    },
};

const EDGES: Array<[Key, Key]> = [
    ["figma", "claude"],
    ["claude", "github"],
    ["github", "figma"],
];

/** The arrow leaving each node — the one its second sticker names. */
const OUTGOING: Record<Key, string> = EDGES.reduce(
    (acc, [a, b]) => ({ ...acc, [a]: `${a}-${b}` }),
    {} as Record<Key, string>,
);

const KEYS = Object.keys(NODES) as Key[];
const CX = KEYS.reduce((s, k) => s + NODES[k].x, 0) / 3;
const CY = KEYS.reduce((s, k) => s + NODES[k].y, 0) / 3;

/* A hand never repeats itself, but a component must: the wander is pseudo-random
   from a fixed seed, so every render draws exactly the same imperfect line. */
const noise = (seed: number) => {
    const x = Math.sin(seed * 12.9898) * 43758.5453;
    return x - Math.floor(x);
};
const jit = (seed: number, amount: number) => (noise(seed) - 0.5) * 2 * amount;

/** The arc from a to b, bowed outward and stopped clear of both marks. */
const geom = (a: Key, b: Key) => {
    const { x: ax, y: ay } = NODES[a];
    const { x: bx, y: by } = NODES[b];
    const mx = (ax + bx) / 2;
    const my = (ay + by) / 2;
    const on = Math.hypot(mx - CX, my - CY) || 1;
    const cx = mx + ((mx - CX) / on) * BOW;
    const cy = my + ((my - CY) / on) * BOW;

    const stop = (px: number, py: number) => {
        const d = Math.hypot(cx - px, cy - py) || 1;
        return [px + ((cx - px) / d) * CLEAR, py + ((cy - py) / d) * CLEAR] as const;
    };

    const [sx, sy] = stop(ax, ay);
    const [ex, ey] = stop(bx, by);
    return {
        key: `${a}-${b}`, sx, sy, cx, cy, ex, ey,
        ang: (Math.atan2(ey - cy, ex - cx) * 180) / Math.PI,
    };
};

const ARCS = EDGES.map(([a, b], i) => {
    const g = geom(a, b);
    const s = i * 97 + 13;
    // Two passes over the same arc. They meet at the ends and wander
    // in the middle, which is what retracing a line by hand looks like.
    const pass = (n: number) =>
        `M ${(g.sx + jit(s + n, 1.5)).toFixed(2)} ${(g.sy + jit(s + n + 1, 1.5)).toFixed(2)}` +
        ` Q ${(g.cx + jit(s + n + 2, 7)).toFixed(2)} ${(g.cy + jit(s + n + 3, 7)).toFixed(2)}` +
        ` ${(g.ex + jit(s + n + 4, 1.5)).toFixed(2)} ${(g.ey + jit(s + n + 5, 1.5)).toFixed(2)}`;
    return { ...g, strokes: [pass(0), pass(31)] };
});

const SPRING = "cubic-bezier(.34,1.7,.5,1)";

const ToolCycle = () => {
    const [active, setActive] = useState<Key | null>(null);
    const dim = active !== null;

    /* What kind of pointer began the current press. A click event does not
       carry that reliably across browsers, so it is remembered on the way in. */
    const pressedWith = useRef<string>("mouse");

    return (
        <div
            className="w-full max-w-[520px] mx-auto text-foreground"
            /* Mouse only. On touch, pointerleave fires the moment the finger
               lifts, which would wipe out the tap that just happened. */
            onPointerLeave={(e) => {
                if (e.pointerType === "mouse") setActive(null);
            }}
        >
            <svg viewBox={`0 0 ${W} ${VH}`} className="w-full h-auto" role="group"
                 aria-label="How the work moves between Figma, Claude and GitHub">
                <defs>
                    <symbol id="tc-figma" viewBox="0 0 38 57">
                        {FIGMA_COLOR.map(([c, d]) => <path key={c} fill={c} d={d} />)}
                    </symbol>
                    <symbol id="tc-claude" viewBox="0 0 24 24">
                        <path fill="#D97757" d={PATHS.claude} />
                    </symbol>
                    <symbol id="tc-github" viewBox="0 0 24 24">
                        <path fill="#181717" d={PATHS.github} />
                    </symbol>
                    {/* Roughens the edge of every stroke it touches, which is
                        what separates pencil on paper from a vector curve. */}
                    <filter id="tc-pencil" x="-12%" y="-12%" width="124%" height="124%">
                        <feTurbulence type="fractalNoise" baseFrequency="1.3"
                                      numOctaves={2} seed={11} result="grain" />
                        <feDisplacementMap in="SourceGraphic" in2="grain" scale={1.0}
                                           xChannelSelector="R" yChannelSelector="G" />
                    </filter>
                    <filter id="tc-shadow" x="-30%" y="-40%" width="160%" height="190%">
                        <feDropShadow dx="0" dy="1.5" stdDeviation="1.8"
                                      floodColor="#000" floodOpacity="0.16" />
                    </filter>
                </defs>

                {/* One filter over all the graphite, rather than one per stroke. */}
                <g filter="url(#tc-pencil)" fill="none" stroke="currentColor"
                   strokeLinecap="round" strokeLinejoin="round">
                    {ARCS.map((g, i) => {
                        const live = active !== null && OUTGOING[active] === g.key;
                        const base = live ? 0.78 : dim ? 0.16 : 0.56;
                        return (
                            <g key={g.key} className="transition-opacity duration-300"
                               opacity={live ? 1 : dim ? 0.5 : 0.9}>
                                {g.strokes.map((d, j) => (
                                    <path key={j} d={d} strokeWidth={j ? 1 : 1.5}
                                          strokeOpacity={j ? base * 0.62 : base} />
                                ))}
                                {/* The head, drawn twice like everything else. */}
                                <g transform={`translate(${g.ex.toFixed(2)} ${g.ey.toFixed(2)}) rotate(${g.ang.toFixed(2)})`}>
                                    <path d="M -10 -6 L 0 0 L -9.4 5.6" strokeWidth={1.5}
                                          strokeOpacity={base} />
                                    <path d={`M ${-8.4 + jit(i + 5, 1.6)} ${-6.6 + jit(i + 6, 1.6)} L 1 0.6 L -10.6 4.4`}
                                          strokeWidth={1} strokeOpacity={base * 0.62} />
                                </g>
                            </g>
                        );
                    })}
                </g>

                {KEYS.map((k) => {
                    const n = NODES[k];
                    const live = active === k;
                    const toggle = () => setActive((cur) => (cur === k ? null : k));
                    return (
                        <g key={k}>
                            <use
                                href={`#tc-${k}`} x={n.x - n.mw / 2} y={n.y - n.mh / 2}
                                width={n.mw} height={n.mh}
                                className="transition-opacity duration-300"
                                opacity={live ? 1 : dim ? 0.3 : 0.95}
                            />
                            <text
                                x={n.x} y={n.y + 40} textAnchor="middle" fontSize={14}
                                fontWeight={700} fill="currentColor"
                                className="transition-opacity duration-300"
                                fillOpacity={live ? 0.9 : dim ? 0.3 : 0.6}
                            >
                                {n.name}
                            </text>

                            {/* Centred on their own origin, so rotate and scale
                                turn about the middle with no transform-box. */}
                            {n.stickers.map((s, i) => {
                                const w = s.text.length * 7.6 + 26;
                                return (
                                    <g key={s.text} transform={`translate(${s.x} ${s.y})`}>
                                        <g
                                            className="motion-reduce:transition-none"
                                            style={{
                                                opacity: live ? 1 : 0,
                                                transform: `rotate(${s.rot}deg) scale(${live ? 1 : 0.55})`,
                                                transition: `opacity .2s ease, transform .36s ${SPRING}`,
                                                transitionDelay: live ? `${i * 0.07}s` : "0s",
                                            }}
                                        >
                                            <rect
                                                x={-w / 2} y={-14.5} width={w} height={29} rx={9.5}
                                                fill={s.colour} fillOpacity={0.13}
                                                stroke={s.colour} strokeOpacity={0.42} strokeWidth={1.2}
                                                filter="url(#tc-shadow)"
                                            />
                                            <text x={0} y={4.6} textAnchor="middle" fontSize={13}
                                                  fontWeight={800} fill={s.colour}>
                                                {s.text}
                                            </text>
                                        </g>
                                    </g>
                                );
                            })}

                            {/* Drawn last so it sits above everything it controls.
                                Focusable and tappable, since the hero gets read
                                on phones where there is no pointer at all. */}
                            <circle
                                cx={n.x} cy={n.y} r={34} fill="transparent"
                                tabIndex={0} role="button"
                                aria-label={`${n.name}: ${n.stickers.map((s) => s.text).join(", ")}`}
                                aria-pressed={live}
                                className="cursor-pointer outline-none focus-visible:stroke-foreground"
                                strokeWidth={1.5} strokeDasharray="4 4"
                                /* Mouse only. A tap fires enter and click in one
                                   go, so letting both through would open the
                                   node and immediately close it again. */
                                onPointerEnter={(e) => {
                                    if (e.pointerType === "mouse") setActive(k);
                                }}
                                onFocus={() => setActive(k)}
                                onBlur={() => setActive(null)}
                                onPointerDown={(e) => {
                                    pressedWith.current = e.pointerType;
                                }}
                                /* A mouse has already opened this node by hovering
                                   it, so clicking would only shut it again under
                                   the cursor. Finger and pen have no hover, so for
                                   them the tap is the whole interaction. */
                                onClick={() => {
                                    if (pressedWith.current !== "mouse") toggle();
                                }}
                                onKeyDown={(e) => {
                                    if (e.key === "Enter" || e.key === " ") {
                                        e.preventDefault();
                                        toggle();
                                    }
                                }}
                            />
                        </g>
                    );
                })}
            </svg>
        </div>
    );
};

export default ToolCycle;
