// src/components/ParallaxBlob.tsx
import { motion, useSpring, useMotionValue, useReducedMotion } from "framer-motion";
import { useEffect, useMemo } from "react";

export default function ParallaxBlob(
  {
    className,
    color = "rgba(167,139,250,.22)",
    size = 360,
    strength = 0.02, // how much the blob follows the pointer
  }: {
    className?: string;
    color?: string;
    size?: number;
    strength?: number;
  }
) {
  const reduce = useReducedMotion();

  // Disable tracking on coarse pointers (touch) and reduced motion
  const coarse = useMemo(
    () => typeof window !== "undefined" && window.matchMedia?.("(pointer: coarse)").matches,
    []
  );
  const trackingEnabled = !reduce && !coarse;

  // motion values (smoothed)
  const mvx = useMotionValue(0);
  const mvy = useMotionValue(0);
  const x = useSpring(mvx, { stiffness: 90, damping: 18 });
  const y = useSpring(mvy, { stiffness: 90, damping: 18 });

  useEffect(() => {
    if (!trackingEnabled) {
      // park it near center so it still looks intentional
      const cx = Math.round((typeof window !== "undefined" ? window.innerWidth : 1200) * 0.5);
      const cy = Math.round((typeof window !== "undefined" ? window.innerHeight : 800) * 0.4);
      mvx.set(0);
      mvy.set(0);
      // no listeners in this mode
      return;
    }

    let raf = 0;
    let active = true; // pause when tab hidden
    const centerX = () => window.innerWidth / 2;
    const centerY = () => window.innerHeight / 2;

    // initialize so there is no jump from (0,0)
    let tx = centerX();
    let ty = centerY();

    const onPointerMove = (e: PointerEvent) => {
      // only respond to mouse/pen
      if (e.pointerType === "touch") return;
      tx = e.clientX;
      ty = e.clientY;
      // batch with RAF
      if (!raf) raf = requestAnimationFrame(update);
    };

    const onVis = () => {
      active = !document.hidden;
      if (active && !raf) raf = requestAnimationFrame(update);
    };

    const update = () => {
      raf = 0;
      if (!active) return;
      const cx = centerX();
      const cy = centerY();
      // offset from center scaled by strength
      mvx.set((tx - cx) * strength);
      mvy.set((ty - cy) * strength);
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("visibilitychange", onVis);

    // kick once in case there is no initial movement
    raf = requestAnimationFrame(update);

    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("visibilitychange", onVis);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [trackingEnabled, strength, mvx, mvy]);

  const style = {
    background: `radial-gradient(closest-side, ${color}, transparent)`,
    width: size,
    height: size,
  } as const;

  return <motion.div className={className} style={{ ...style, x, y }} />;
}
