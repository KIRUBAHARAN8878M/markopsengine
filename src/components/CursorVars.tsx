// src/components/CursorVars.tsx
import { useEffect } from "react";
import { useReducedMotion } from "framer-motion";

export default function CursorVars() {
  const reduce = useReducedMotion();

  useEffect(() => {
    // Respect reduced-motion and coarse pointers (touch devices)
    const coarse = typeof window !== "undefined" && window.matchMedia?.("(pointer: coarse)").matches;
    if (reduce || coarse) {
      // put the spotlight near center so gradients look fine without tracking
      const cx = Math.round(window.innerWidth * 0.5);
      const cy = Math.round(window.innerHeight * 0.4);
      document.documentElement.style.setProperty("--mx", `${cx}px`);
      document.documentElement.style.setProperty("--my", `${cy}px`);
      return;
    }

    let raf = 0;
    let active = true;            // pause when tab is hidden
    let ticking = false;          // only run RAF while needed
    let idleTimer: number | null = null;

    // target and smoothed positions
    let tx = window.innerWidth * 0.5;
    let ty = window.innerHeight * 0.4;
    let x = tx;
    let y = ty;

    // write first values to avoid flash
    setVars(x, y);

    const onPointerMove = (e: PointerEvent) => {
      tx = e.clientX;
      ty = e.clientY;

      // (re)start the RAF loop when we get input
      if (!ticking && active) {
        ticking = true;
        raf = requestAnimationFrame(tick);
      }

      // stop the loop a little after movement stops (saves GPU/CPU)
      if (idleTimer) cancelAnimationFrame(raf), clearTimeout(idleTimer as unknown as number);
      idleTimer = window.setTimeout(() => {
        ticking = false;
      }, 1200);
    };

    const onVis = () => {
      active = !document.hidden;
      if (active && !ticking) {
        ticking = true;
        raf = requestAnimationFrame(tick);
      }
    };

    const tick = () => {
      if (!active) { ticking = false; return; }
      // smooth follow (lerp)
      x += (tx - x) * 0.15;
      y += (ty - y) * 0.15;
      setVars(x, y);

      if (ticking) raf = requestAnimationFrame(tick);
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("visibilitychange", onVis);

    // kick once in case there’s no movement initially
    ticking = true;
    raf = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("visibilitychange", onVis);
      if (idleTimer) clearTimeout(idleTimer as unknown as number);
      cancelAnimationFrame(raf);
    };
  }, [reduce]);

  return null;
}

/* ---------------- helpers ---------------- */
function setVars(x: number, y: number) {
  const r = document.documentElement;
  r.style.setProperty("--mx", `${x}px`);
  r.style.setProperty("--my", `${y}px`);
}
