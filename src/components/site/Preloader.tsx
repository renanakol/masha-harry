import { useEffect, useState } from "react";

const MIN_MS = 1700;

/**
 * Logo preloader: the handwritten logo "writes itself" left-to-right like a
 * signature, then the screen fades into the site. Shown once per page load.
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
        document.documentElement.style.overflow = "";
        window.setTimeout(() => setPhase("done"), 600);
      }, wait);
    };
    if (document.readyState === "complete") finish();
    else window.addEventListener("load", finish, { once: true });
    // never block the site for long, even if an asset is slow
    const failSafe = window.setTimeout(finish, 4000);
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
      <img src="/img/logo.png" alt="" width={700} height={375} className="preloader-logo w-[min(70vw,300px)] h-auto" />
    </div>
  );
}
