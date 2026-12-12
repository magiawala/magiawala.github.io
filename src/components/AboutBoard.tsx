import { useRef, useState } from "react";
import BrandMark, { type BrandName } from "@/components/BrandMark";
import beach1 from "@/assets/beach-1.jpg";
import beach2 from "@/assets/beach-2.jpg";
import beach3 from "@/assets/beach-3.jpg";
import beach4 from "@/assets/beach-4.jpg";
import beach5 from "@/assets/beach-5.jpg";
import beach6 from "@/assets/beach-6.jpg";

/**
 * A pinboard for the About section.
 *
 * The board stays in the site's neutral palette rather than going cork brown,
 * which would be the only warm surface on an all-white site. The tack does the
 * work instead.
 *
 * Desktop lays the pieces out absolutely and lets you drag them. Below md the
 * absolute positions would collide, so the same pieces fall back to a plain
 * wrapped row, still tilted and still pinned.
 */

type Piece = {
  id: string;
  src: string;
  alt: string;
  /** percentages of the board, desktop only */
  x: number;
  y: number;
  w: number;
  rot: number;
};

const PIECES: Piece[] = [
  { id: "p1", src: beach1, alt: "", x: 3, y: 9, w: 23, rot: -3.5 },
  { id: "p2", src: beach2, alt: "", x: 29, y: 4, w: 19, rot: 2.5 },
  { id: "p3", src: beach4, alt: "", x: 52, y: 10, w: 14, rot: -2 },
  { id: "p4", src: beach3, alt: "", x: 9, y: 48, w: 21, rot: 3 },
  { id: "p5", src: beach5, alt: "", x: 36, y: 44, w: 15, rot: -4.5 },
  { id: "p6", src: beach6, alt: "", x: 63, y: 55, w: 12, rot: 4 },
];

/** `does` is deliberately one word: the folder is a glance, not a paragraph. */
const TOOLS: { name: BrandName; label: string; does: string }[] = [
  { name: "figma", label: "Figma", does: "Design" },
  { name: "claude", label: "Claude", does: "Build" },
  { name: "github", label: "GitHub", does: "Ship" },
];

/** A pushed-in tack: head, a bit of shine, and the shadow it throws. */
const Tack = () => (
  <span
    aria-hidden="true"
    className="absolute left-1/2 -top-2 -translate-x-1/2 w-[14px] h-[14px] rounded-full
               bg-[radial-gradient(circle_at_32%_28%,#fff_0%,#d7d7d9_42%,#8e8e93_100%)]
               shadow-[0_2px_3px_rgba(0,0,0,0.28)] ring-1 ring-black/10"
  />
);

const Frame = ({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) => (
  <div
    className={`relative bg-white p-2 pb-2 rounded-[3px] shadow-[0_6px_18px_-6px_rgba(0,0,0,0.3)] ring-1 ring-black/5 ${className}`}
  >
    <Tack />
    {children}
  </div>
);

/**
 * Three cards tucked into a pocket, in the manner of a folder on a desk.
 * Shut, only the marks show above the lip. Open, each card stands clear and
 * says what that tool is for, in a word.
 */
const ToolPocket = ({
  className = "",
  open,
  onToggle,
}: {
  className?: string;
  open: boolean;
  onToggle: () => void;
}) => (
  <div className={`relative ${className}`}>
    <div className="relative flex justify-center">
      {TOOLS.map(({ name, label, does }, i) => (
        <div
          key={name}
          className="w-[34%] aspect-square bg-white rounded-[6px] ring-1 ring-black/10
                     shadow-[0_4px_12px_-4px_rgba(0,0,0,0.3)] flex flex-col items-center
                     justify-center gap-[7%] transition-transform duration-300 ease-out
                     motion-reduce:transition-none"
          style={{
            transform: open
              ? `rotate(0deg) translateY(-34%)`
              : `rotate(${(i - 1) * 9}deg) translateY(${i === 1 ? -6 : 0}px)`,
            marginLeft: i === 0 ? 0 : open ? "4%" : "-5%",
            zIndex: i === 1 ? 3 : 2,
          }}
        >
          <BrandMark
            name={name}
            className={`h-auto text-foreground transition-all duration-300 motion-reduce:transition-none ${
              open ? "w-[34%]" : "w-[46%]"
            }`}
          />
          <span
            className={`text-[9px] font-bold uppercase tracking-[0.1em] text-foreground/45
                        transition-opacity duration-200 motion-reduce:transition-none ${
                          open ? "opacity-100" : "opacity-0"
                        }`}
            aria-hidden={!open}
          >
            {does}
          </span>
          <span className="sr-only">
            {label}: {does}
          </span>
        </div>
      ))}
    </div>

    {/* the pocket, overlapping the cards so they read as tucked in */}
    <button
      type="button"
      onClick={onToggle}
      aria-expanded={open}
      className="relative -mt-[11%] z-10 w-full block rounded-[8px] bg-[hsl(0_0%_99%)]
                 ring-1 ring-black/10 shadow-[0_8px_20px_-8px_rgba(0,0,0,0.35)]
                 pt-[17%] pb-3 px-3 text-center cursor-pointer
                 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2
                 focus-visible:outline-foreground/40"
    >
      <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-foreground/40">
        Tools
      </span>
    </button>
  </div>
);

const AboutBoard = ({ className = "" }: { className?: string }) => {
  const [drag, setDrag] = useState<Record<string, { dx: number; dy: number }>>({});
  const [top, setTop] = useState<string | null>(null);
  const [toolsOpen, setToolsOpen] = useState(false);
  const from = useRef<{ id: string; px: number; py: number; dx: number; dy: number } | null>(null);
  /** A drag that ends on the pocket must not also count as a click on it. */
  const moved = useRef(false);

  const onDown = (id: string) => (e: React.PointerEvent) => {
    const cur = drag[id] ?? { dx: 0, dy: 0 };
    from.current = { id, px: e.clientX, py: e.clientY, dx: cur.dx, dy: cur.dy };
    moved.current = false;
    setTop(id);
  };

  const onMove = (e: React.PointerEvent) => {
    const f = from.current;
    if (!f) return;
    const dx = e.clientX - f.px;
    const dy = e.clientY - f.py;
    if (!moved.current) {
      if (Math.hypot(dx, dy) <= 4) return;
      moved.current = true;
      // Capture only once this is really a drag, so a plain click still
      // reaches the pocket's button.
      (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    }
    setDrag((d) => ({ ...d, [f.id]: { dx: f.dx + dx, dy: f.dy + dy } }));
  };

  const onUp = (e: React.PointerEvent) => {
    const el = e.currentTarget as HTMLElement;
    if (el.hasPointerCapture?.(e.pointerId)) el.releasePointerCapture(e.pointerId);
    from.current = null;
  };

  return (
    <div className={className}>
      {/* ---------- desktop: a real board you can rearrange ---------- */}
      <div
        className="hidden md:block relative aspect-[16/9] rounded-[18px] bg-[hsl(0_0%_97.5%)]
                   ring-1 ring-black/[0.06] shadow-[inset_0_1px_2px_rgba(0,0,0,0.04)] overflow-hidden"
      >
        {PIECES.map((p) => {
          const d = drag[p.id] ?? { dx: 0, dy: 0 };
          return (
            <div
              key={p.id}
              onPointerDown={onDown(p.id)}
              onPointerMove={onMove}
              onPointerUp={onUp}
              onPointerCancel={onUp}
              className="absolute cursor-grab active:cursor-grabbing touch-none select-none"
              style={{
                left: `${p.x}%`,
                top: `${p.y}%`,
                width: `${p.w}%`,
                zIndex: top === p.id ? 50 : 10,
                transform: `translate(${d.dx}px, ${d.dy}px) rotate(${p.rot}deg)`,
              }}
            >
              <Frame>
                <img
                  src={p.src}
                  alt={p.alt}
                  loading="lazy"
                  draggable={false}
                  className="w-full h-auto block rounded-[1px]"
                />
              </Frame>
            </div>
          );
        })}

        <div
          onPointerDown={onDown("tools")}
          onPointerMove={onMove}
          onPointerUp={onUp}
          onPointerCancel={onUp}
          className="absolute cursor-grab active:cursor-grabbing touch-none select-none"
          style={{
            left: "72%",
            top: "20%",
            width: "22%",
            zIndex: top === "tools" ? 50 : 10,
            transform: `translate(${(drag.tools ?? { dx: 0 }).dx}px, ${(drag.tools ?? { dy: 0 }).dy}px) rotate(-1.5deg)`,
          }}
        >
          <ToolPocket
            open={toolsOpen}
            onToggle={() => {
              if (!moved.current) setToolsOpen((o) => !o);
            }}
          />
        </div>
      </div>

      <p className="hidden md:block text-center text-sm text-foreground/40 mt-4">
        Try moving things. The folder opens.
      </p>

      {/* ---------- mobile: same pieces, no absolute positions to collide ---------- */}
      <div className="md:hidden flex flex-wrap justify-center items-start gap-x-5 gap-y-7 pt-3">
        {PIECES.slice(0, 4).map((p) => (
          <div
            key={p.id}
            className="w-[42%]"
            style={{ transform: `rotate(${p.rot}deg)` }}
          >
            <Frame>
              <img
                src={p.src}
                alt={p.alt}
                loading="lazy"
                className="w-full h-auto block"
              />
            </Frame>
          </div>
        ))}
        <ToolPocket
          className="w-[42%] self-center"
          open={toolsOpen}
          onToggle={() => setToolsOpen((o) => !o)}
        />
      </div>
    </div>
  );
};

export default AboutBoard;
