import { useEffect, useState } from "react";
import logoSvg from "@/assets/logo-animated.svg?raw";

const MIN_MS = 3100;

/**
 * Logo preloader: the signature is drawn like a pen stroke and fills with ink,
 * the flame lights up and the tagline rises in, then the screen fades into
 * the site. The animated SVG (src/assets/logo-animated.svg) is built from a
 * vector trace of the original logo.
 */
export function Preloader() {
  const [phase, setPhase] = useState<"in" | "out" | "done">("in");

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const started = performance.now();
    document.documentElement.style.overflow = "hidden";

    const finish = () => {
      const wait = Math.max(0, (reduced ? 300 : MIN_MS) - (performance.now() - started));
      window.setTimeout(() => {
        setPhase("out");
        // lets the hero title start its letter-by-letter opening
        document.documentElement.dataset.loaded = "1";
        document.documentElement.style.overflow = "";
        window.setTimeout(() => setPhase("done"), 600);
      }, wait);
    };
    if (document.readyState === "complete") finish();
    else window.addEventListener("load", finish, { once: true });
    // never block the site for long, even if an asset is slow
    const failSafe = window.setTimeout(finish, 4500);
    return () => {
      window.removeEventListener("load", finish);
      window.clearTimeout(failSafe);
      document.documentElement.style.overflow = "";
    };
  }, []);

  if (phase === "done") return null;
  return (
    <div
      aria-hidden
      className={`fixed inset-0 z-[100] flex items-center justify-center bg-peach transition-opacity duration-500 ${phase === "out" ? "pointer-events-none opacity-0" : "opacity-100"}`}
    >
      <div className="w-[min(78vw,340px)] text-foreground [&>svg]:block [&>svg]:h-auto [&>svg]:w-full" dangerouslySetInnerHTML={{ __html: logoSvg }} />
    </div>
  );
}
