import { Play } from "lucide-react";
import { cn } from "@/lib/utils";
import { Note, Tape } from "./Paper";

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
}: {
  src?: string;
  poster?: string;
  label: string;
  className?: string;
}) {
  return (
    <div className={cn("relative mx-auto w-full max-w-[18rem]", className)}>
      <Note tilt={2} className="bg-background p-2.5">
        <div className="relative aspect-[9/16] overflow-hidden rounded-[2px] bg-foreground/10">
          {src ? (
            <video src={src} poster={poster} controls playsInline preload="none" aria-label={label} className="h-full w-full object-cover" />
          ) : (
            <>
              <img src={poster} alt="" loading="lazy" className="h-full w-full object-cover" />
              <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-foreground/45 via-foreground/5 to-transparent" />
              <span
                role="img"
                aria-label={label}
                className="absolute left-1/2 top-[64%] flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-primary/95 text-primary-foreground shadow-[0_10px_30px_-8px_hsl(6_60%_40%/0.6)] ring-8 ring-background/35"
              >
                <Play className="h-7 w-7 translate-x-[-2px] fill-current" />
              </span>
              {/* fake progress bar, so it reads as a video */}
              <span aria-hidden className="absolute inset-x-4 bottom-4 h-1 overflow-hidden rounded-full bg-background/40">
                <span className="block h-full w-1/4 bg-background" />
              </span>
            </>
          )}
        </div>
      </Note>
      <Tape className="-top-3 left-1/2 -translate-x-1/2 rotate-[-3deg]" />
    </div>
  );
}
