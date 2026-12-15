import { cn } from "@/lib/utils";
import { Pin } from "./Paper";
import { noOrphan } from "@/lib/typography";

/**
 * An arched door in the brand palette with a pinned paper sign.
 * Behind it you see that service's illustration (calm lake / steps with a flag). `state`: closed / ajar (hover) / open.
 * Visual only – the parent decides what clicking does.
 */
export function Door({
  title,
  latin,
  tagline,
  tone,
  open = false,
  className,
  titleAs: TitleTag = "span",
}: {
  title: string;
  latin?: string;
  tagline?: string;
  tone: "therapy" | "coaching";
  open?: boolean;
  className?: string;
  titleAs?: "span" | "h3" | "h1";
}) {
  return (
    <div className={cn("door relative mx-auto w-full max-w-[17rem]", open && "is-open", className)}>
      {/* floor shadow */}
      <span aria-hidden className="absolute -bottom-3 left-1/2 h-6 w-[115%] -translate-x-1/2 rounded-[50%] bg-foreground/15 blur-md" />
      {/* frame */}
      <div className="relative aspect-[5/8] rounded-t-full bg-background p-3 shadow-[0_24px_50px_-24px_hsl(20_30%_20%/0.45)] [perspective:1400px]">
        {/* what's behind the door */}
        <div aria-hidden className="door-room absolute inset-3 overflow-hidden rounded-t-full">
          <img src={tone === "therapy" ? "/img/illus-therapy.webp" : "/img/illus-coaching.webp"} alt="" loading="lazy" width={900} height={1200} className="h-full w-full object-cover" />
          <span className="door-glow absolute inset-0 bg-[radial-gradient(circle_at_50%_70%,hsl(40_100%_96%/0.9),transparent_65%)]" />
        </div>
        {/* the door leaf, hinged on the right */}
        <div
          className={cn(
            "door-leaf absolute inset-3 rounded-t-full [backface-visibility:hidden] [transform-origin:100%_50%]",
            tone === "therapy" ? "bg-blush" : "bg-sage",
          )}
        >
          {/* panels */}
          <span aria-hidden className="absolute inset-x-[14%] top-[9%] h-[40%] rounded-t-full border-2 border-foreground/10" />
          <span aria-hidden className="absolute inset-x-[14%] bottom-[7%] h-[36%] rounded-[6px] border-2 border-foreground/10" />
          {/* an invitation on the lower panel */}
          <span aria-hidden className="absolute inset-x-[14%] bottom-[7%] grid h-[36%] place-items-center font-hand text-[2.25rem] leading-none text-white drop-shadow-[0_1px_2px_hsl(20_30%_20%/0.25)]">
            הכנסו
          </span>
          {/* knob */}
          <span aria-hidden className="absolute left-[10%] top-[56%] h-4 w-4 rounded-full bg-[radial-gradient(circle_at_35%_30%,hsl(40_80%_92%),hsl(30_35%_62%))] shadow-[0_2px_3px_hsl(20_30%_20%/0.35)]" />
          {/* pinned paper sign */}
          <div className="absolute inset-x-[9%] top-[24%] -rotate-3 rounded-[3px] bg-background px-3 pb-4 pt-6 text-center shadow-[0_10px_20px_-10px_hsl(20_30%_20%/0.5)]">
            <Pin className="left-1/2 top-1.5 h-4 w-4 -translate-x-1/2" />
            <TitleTag className="block font-hand text-[2rem] leading-none text-foreground">{title}</TitleTag>
            {latin && (
              <bdi dir="ltr" className="mt-1.5 block text-[0.8125rem] font-semibold tracking-[0.08em] text-foreground/70">
                {latin}
              </bdi>
            )}
            {tagline && <span className="mt-3 block border-t border-dashed border-foreground/15 pt-3 text-[0.9375rem] font-semibold leading-snug text-foreground/85">{noOrphan(tagline)}</span>}
          </div>
        </div>
      </div>
    </div>
  );
}
