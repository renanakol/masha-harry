import { cn } from "@/lib/utils";

/**
 * Brand-book "paper" language: masking tape, a coral pin and paper notes.
 * Purely decorative – everything here is aria-hidden.
 */

/** A strip of semi-transparent masking tape. Position it with className (absolute). */
export function Tape({ className }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={cn(
        "pointer-events-none absolute z-10 block h-7 w-24 bg-[hsl(30_45%_88%/0.78)] shadow-[0_1px_2px_hsl(20_20%_20%/0.12)] backdrop-blur-[1px] md:h-8 md:w-28",
        // torn short ends
        "[clip-path:polygon(0_6%,4%_0,10%_8%,16%_0,22%_6%,100%_0,96%_14%,100%_30%,95%_48%,100%_66%,96%_84%,100%_100%,0_100%,4%_80%,0_62%,5%_44%,0_26%)]",
        className,
      )}
    />
  );
}

/** The coral push-pin from the brand book. */
export function Pin({ className }: { className?: string }) {
  return (
    <span aria-hidden className={cn("pointer-events-none absolute z-10 block h-5 w-5", className)}>
      <span className="absolute inset-0 translate-x-[3px] translate-y-[4px] rounded-full bg-foreground/15 blur-[2px]" />
      <span className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_35%_30%,hsl(6_95%_85%),hsl(var(--coral))_55%,hsl(6_60%_58%))]" />
    </span>
  );
}

/** A paper note: soft paper shadow, optional slight tilt. */
export function Note({
  children,
  className,
  tilt = 0,
}: {
  children: React.ReactNode;
  className?: string;
  tilt?: number;
}) {
  return (
    <div
      className={cn(
        "relative rounded-[3px] shadow-[0_1px_1px_hsl(20_20%_20%/0.06),0_14px_30px_-12px_hsl(20_25%_20%/0.28)]",
        className,
      )}
      style={tilt ? { transform: `rotate(${tilt}deg)` } : undefined}
    >
      {children}
    </div>
  );
}
