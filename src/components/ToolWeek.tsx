import BrandMark, { type BrandName } from "@/components/BrandMark";

/**
 * Monday to Wednesday, all three visible at once.
 *
 * The rotating version of this hid two thirds of itself at any moment, which
 * is the wrong trade in a hero someone skims. Static, it reads in a glance and
 * needs no timer. The brand mark stands in for the tool name, so the name is
 * carried in an sr-only span rather than shown twice.
 */

type Step = {
  day: string;
  tool: string;
  /** What that day leaves behind. */
  noun: string;
  /** Brand mark, drawn ahead of the name in the text colour. */
  mark: BrandName;
};

const STEPS: Step[] = [
  { day: "Mon", tool: "Figma", noun: "file", mark: "figma" },
  { day: "Tue", tool: "Claude", noun: "prompt", mark: "claude" },
  { day: "Wed", tool: "GitHub", noun: "commit", mark: "github" },
];

const ToolWeek = ({ className = "" }: { className?: string }) => (
  <ul
    className={`flex flex-wrap items-baseline gap-x-7 gap-y-2.5 m-0 p-0 list-none ${className}`}
  >
    {STEPS.map(({ day, tool, noun, mark }) => (
      <li key={tool} className="inline-flex items-baseline gap-2.5">
        <span className="text-[11.5px] font-bold uppercase tracking-[0.09em] text-foreground/35">
          {day}
        </span>
        <BrandMark name={mark} className="h-[1.05em] w-auto self-center text-foreground" />
        {/* the mark carries the name; keep it for screen readers */}
        <span className="sr-only">{tool}</span>
        <span className="text-foreground/75">{noun}</span>
      </li>
    ))}
  </ul>
);

export default ToolWeek;
