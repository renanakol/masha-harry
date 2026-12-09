import { useLayoutEffect } from "react";
import { useLocation } from "react-router-dom";

/**
 * On a page change, start at the top (or at #hash) – instantly and before the
 * new page is painted, so there's no visible scroll (the site otherwise scrolls smoothly).
 */
export function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useLayoutEffect(() => {
    if (hash) {
      const el = document.getElementById(decodeURIComponent(hash.slice(1)));
      if (el) {
        el.scrollIntoView({ behavior: "instant" as ScrollBehavior });
        return;
      }
    }
    window.scrollTo({ top: 0, left: 0, behavior: "instant" as ScrollBehavior });
  }, [pathname, hash]);
  return null;
}
