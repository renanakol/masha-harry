import { useEffect, useState } from "react";
import { noOrphan } from "@/lib/typography";
import { cn } from "@/lib/utils";

type Step = { title: string; text: string };

/**
 * The treatment process as a cycle. Desktop: the steps sit on a ring and the chosen
 * one is explained in the middle (it moves on by itself until someone picks a step).
 * Mobile: a numbered list with every explanation open.
 */
export function ProcessCycle({ steps }: { steps: readonly Step[] }) {
  const [active, setActive] = useState(0);
  const [auto, setAuto] = useState(true);

  useEffect(() => {
    if (!auto || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = window.setInterval(() => setActive((a) => (a + 1) % steps.length), 5000);
    return () => window.clearInterval(t);
  }, [auto, steps.length]);

  const pick = (i: number) => {
    setAuto(false);
    setActive(i);
  };

  return (
    <>
      {/* mobile / tablet: list */}
      <ol className="relative mx-auto max-w-xl space-y-7 md:hidden">
        <span aria-hidden className="absolute bottom-4 right-[1.375rem] top-4 w-0.5 border-r-2 border-dashed border-primary/30" />
        {steps.map((s, i) => (
          <li key={s.title} className="reveal relative flex gap-5">
            <span className="z-10 flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary text-lg font-bold text-primary-foreground shadow-md">
              {i + 1}
            </span>
            <div className="pt-1.5">
              <h3 className="text-xl font-semibold">{s.title}</h3>
              <p className="mt-1.5 text-pretty text-[17px] leading-relaxed text-foreground/80">{noOrphan(s.text)}</p>
            </div>
          </li>
        ))}
      </ol>

      {/* desktop: the cycle */}
      <div className="reveal relative mx-auto hidden aspect-square w-full max-w-[40rem] md:block">
        <svg aria-hidden viewBox="0 0 100 100" className="absolute inset-0 h-full w-full -rotate-90 overflow-visible">
          <circle cx="50" cy="50" r="40" fill="none" stroke="hsl(var(--primary) / 0.28)" strokeWidth="0.5" strokeDasharray="1.6 1.6" />
          {/* small arrowheads between the steps, pointing along the cycle */}
          {steps.map((_, i) => {
            const a = ((i + 0.5) / steps.length) * 2 * Math.PI;
            const x = 50 + 40 * Math.cos(a);
            const y = 50 + 40 * Math.sin(a);
            const deg = (a * 180) / Math.PI + 90;
            return <path key={i} d="M -1.4 -1.2 L 0.6 0 L -1.4 1.2" transform={`translate(${x} ${y}) rotate(${deg})`} fill="none" stroke="hsl(var(--primary) / 0.6)" strokeWidth="0.55" strokeLinecap="round" strokeLinejoin="round" />;
          })}
        </svg>

        {steps.map((s, i) => {
          const a = (i / steps.length) * 2 * Math.PI - Math.PI / 2;
          const left = 50 + 40 * Math.cos(a);
          const top = 50 + 40 * Math.sin(a);
          const on = i === active;
          return (
            <button
              key={s.title}
              type="button"
              onClick={() => pick(i)}
              onMouseEnter={() => pick(i)}
              onFocus={() => pick(i)}
              aria-pressed={on}
              aria-controls="cycle-detail"
              className={cn(
                "absolute flex w-[11rem] -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-2 text-center transition-transform duration-300 focus-visible:outline-none",
                on && "scale-105",
              )}
              style={{ left: `${left}%`, top: `${top}%` }}
            >
              <span
                className={cn(
                  "flex h-14 w-14 items-center justify-center rounded-full text-xl font-bold shadow-md ring-4 ring-background transition-colors duration-300",
                  on ? "bg-primary text-primary-foreground" : "bg-blush/60 text-foreground",
                )}
              >
                {i + 1}
              </span>
              <span className={cn("rounded-full bg-background/90 px-3 py-1 text-[0.95rem] font-semibold leading-snug shadow-sm", on && "text-rose-deep")}>
                {s.title}
              </span>
            </button>
          );
        })}

        <div id="cycle-detail" aria-live="polite" className="absolute left-1/2 top-1/2 w-[46%] -translate-x-1/2 -translate-y-1/2 text-center">
          <p key={active} className="animate-fade-up">
            <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-2xl font-bold text-rose-deep">{active + 1}</span>
            <span className="mt-2 block text-xl font-semibold">{steps[active].title}</span>
            <span className="mt-3 block text-pretty text-[1.0625rem] leading-relaxed text-foreground/80">{noOrphan(steps[active].text)}</span>
          </p>
        </div>
      </div>
    </>
  );
}
