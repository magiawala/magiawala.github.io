/**
 * Monday to Wednesday, all three visible at once.
 *
 * The rotating version of this hid two thirds of itself at any moment, which
 * is the wrong trade in a hero someone skims. Static, it reads in a glance and
 * needs no timer. Each step takes an optional `logo`, rendered before the name.
 */

type Step = {
  day: string;
  tool: string;
  /** What that day leaves behind. */
  noun: string;
  /** Monochrome mark; sized here to the cap height of the line. */
  logo?: string;
};

const STEPS: Step[] = [
  { day: "Mon", tool: "Figma", noun: "file" },
  { day: "Tue", tool: "Claude", noun: "prompt" },
  { day: "Wed", tool: "GitHub", noun: "commit" },
];

const ToolWeek = ({ className = "" }: { className?: string }) => (
  <ul
    className={`flex flex-wrap items-baseline gap-x-7 gap-y-2.5 m-0 p-0 list-none ${className}`}
  >
    {STEPS.map(({ day, tool, noun, logo }) => (
      <li key={tool} className="inline-flex items-baseline gap-2">
        <span className="text-[11.5px] font-bold uppercase tracking-[0.09em] text-foreground/35">
          {day}
        </span>
        {logo && (
          <img
            src={logo}
            alt=""
            className="h-[0.9em] w-auto self-center -mr-0.5"
          />
        )}
        <span className="font-bold text-foreground">{tool}</span>
        <span className="text-foreground/65">{noun}</span>
      </li>
    ))}
  </ul>
);

export default ToolWeek;
