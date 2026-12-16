import { Play } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Video slot. Until Masha films the video it shows her photo with a play
 * button (a mock-up). When the file is ready, pass `src` (and optionally a
 * `poster`) and it becomes a real video player.
 */
export function VideoPlaceholder({
  src,
  poster = "/img/includes.webp",
  label,
  className,
  fill = false,
  compact = false,
}: {
  src?: string;
  poster?: string;
  label: string;
  className?: string;
  /** on desktop, stretch to the height of the column beside it */
  fill?: boolean;
  /** a small thumbnail (phones): smaller play button */
  compact?: boolean;
}) {
  return (
    <div className={cn("relative mx-auto w-full max-w-[18rem]", className)}>
      <div className={cn("border-[3px] border-foreground/75", fill && "md:h-full")}>
        <div className={cn("relative aspect-[9/16] overflow-hidden bg-foreground/10", fill && "md:aspect-auto md:h-full")}>
          {src ? (
            <video src={src} poster={poster} controls playsInline preload="none" aria-label={label} className="h-full w-full object-cover" />
          ) : (
            <>
              <img src={poster} alt="" loading="lazy" className="h-full w-full object-cover" />
              <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-foreground/45 via-foreground/5 to-transparent" />
              <span
                role="img"
                aria-label={label}
                className={cn("absolute left-1/2 top-[64%] flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-primary/95 text-primary-foreground shadow-[0_10px_30px_-8px_hsl(6_60%_40%/0.6)]", compact ? "h-10 w-10 ring-4 ring-background/35" : "h-16 w-16 ring-8 ring-background/35")}
              >
                <Play className={cn("translate-x-[-2px] fill-current", compact ? "h-4 w-4" : "h-7 w-7")} />
              </span>
              {/* fake progress bar, so it reads as a video */}
              <span aria-hidden className="absolute inset-x-3 bottom-3 h-1 overflow-hidden rounded-full bg-background/40">
                <span className="block h-full w-1/4 bg-background" />
              </span>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
