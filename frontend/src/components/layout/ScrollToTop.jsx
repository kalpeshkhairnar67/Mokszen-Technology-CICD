

import { useEffect } from "react";
import { useLocation } from "react-router-dom";

export default function ScrollToTop() {
  const { pathname } = useLocation();

  // Let the browser handle scroll position itself only for actual
  // back/forward navigation — for every other case we want to force
  // top-of-page ourselves, so this stops it from fighting our reset below.
  useEffect(() => {
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }
  }, []);

  useEffect(() => {
    // A single scrollTo right on pathname change can fire before the old
    // page's exit animation finishes and the new page's layout settles —
    // once that layout shifts, the browser can silently re-adjust scroll
    // position on its own, undoing the reset. Waiting two animation frames
    // ensures this runs after the browser has actually painted the new
    // layout, so the reset sticks.
    const id = requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        window.scrollTo({ top: 0, left: 0, behavior: "auto" });
      });
    });

    return () => cancelAnimationFrame(id);
  }, [pathname]);

  return null;
}