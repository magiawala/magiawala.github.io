import { useEffect, useState } from "react";

/**
 * One sentence that rewrites itself through the loop:
 * Monday a Figma file, Tuesday a Claude prompt, Wednesday a GitHub commit.
 *
 * The phrases are stacked in a single grid cell, so the cell is always as wide
 * as the longest of them and nothing reflows as they swap. Drop a logo into a
 * step's `logo` and it renders ahead of the name.
 */

type Step = {
  /** Everything before the tool name. */
  lead: string;
  tool: string;
  /** What the tool leaves behind, after the name. */
  noun: string;
  /** Monochrome mark, sized by the caller via `className="h-[1em] w-auto"`. */
  logo?: string;
};

// The days carry the argument: an idea moving this fast never needs a handoff.
const STEPS: Step[] = [
  { lead: "Monday it's a", tool: "Figma", noun: "file" },
  { lead: "Tuesday it's a", tool: "Claude", noun: "prompt" },
  { lead: "Wednesday it's a", tool: "GitHub", noun: "commit" },
];

const HOLD = 2600;

const ToolCycle = ({ className = "" }: { className?: string }) => {
  const [active, setActive] = useState(0);
  const [animate, setAnimate] = useState(true);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setAnimate(!mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    const t = window.setInterval(
      () => setActive((i) => (i + 1) % STEPS.length),
      HOLD,
    );
    return () => window.clearInterval(t);
  }, []);

  return (
    <p className={className} aria-label="Monday it's a Figma file, Tuesday a Claude prompt, Wednesday a GitHub commit.">
      <span className="inline-grid align-bottom" aria-hidden="true">
        {STEPS.map(({ lead, tool, noun, logo }, i) => {
          const on = i === active;
          return (
            <span
              key={tool}
              className={[
                "col-start-1 row-start-1 inline-flex items-baseline whitespace-nowrap",
                animate ? "transition-[opacity,transform] duration-500 ease-out" : "",
                on ? "opacity-100 translate-y-0" : "opacity-0",
                on ? "" : animate ? "translate-y-[0.3em]" : "",
              ].join(" ")}
            >
              <span>{lead}&nbsp;</span>
              {logo && (
                <img
                  src={logo}
                  alt=""
                  className="h-[0.95em] w-auto mr-[0.35em] self-center"
                />
              )}
              <span className="font-bold text-foreground">{tool}</span>
              <span>&nbsp;{noun}.</span>
            </span>
          );
        })}
      </span>
    </p>
  );
};

export default ToolCycle;
