// src/components/BackgroundDecor.tsx
import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useMemo, useState } from "react";

type BlobDef = {
  className: string;
  color: string;
  size: number;
  dx: number; // horizontal drift
  dy: number; // vertical drift
  duration: number;
  delay?: number;
};

export default function BackgroundDecor() {
  const reduce = useReducedMotion();

  // Pause heavy animation when the tab is hidden (perf)
  const [active, setActive] = useState(true);
  useEffect(() => {
    const onVis = () => setActive(!document.hidden);
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, []);

  const isMobile =
    typeof window !== "undefined" &&
    window.matchMedia?.("(max-width: 768px)").matches;

  // Deterministic blob layout (stable across navigations)
  const blobs = useMemo<BlobDef[]>(() => {
    if (isMobile) {
      return [
        {
          className: "absolute -top-24 -left-20 rounded-full blur-3xl",
          color: "rgba(167,139,250,.18)", // soft purple
          size: 320,
          dx: 14,
          dy: 10,
          duration: 18,
        },
        {
          className: "absolute -bottom-28 -right-16 rounded-full blur-3xl",
          color: "rgba(96,165,250,.16)", // neon blue
          size: 340,
          dx: -16,
          dy: 10,
          duration: 20,
          delay: 0.4,
        },
      ];
    }
    return [
      {
        className: "absolute -top-24 -left-24 rounded-full blur-3xl",
        color: "rgba(167,139,250,.18)",
        size: 460,
        dx: 18,
        dy: 14,
        duration: 20,
      },
      {
        className: "absolute -bottom-32 -right-16 rounded-full blur-3xl",
        color: "rgba(96,165,250,.16)",
        size: 520,
        dx: -20,
        dy: 12,
        duration: 22,
        delay: 0.6,
      },
      {
        className: "absolute top-1/3 -left-10 rounded-full blur-3xl",
        color: "rgba(167,139,250,.12)",
        size: 380,
        dx: 12,
        dy: -10,
        duration: 24,
        delay: 0.2,
      },
    ];
  }, [isMobile]);

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 -z-10 bg-neon-field"
      style={{ willChange: "transform, opacity" }}
    >
      {/* Only render animated blobs when motion is allowed and tab is active */}
      {!reduce && active &&
        blobs.map((b, i) => (
          <motion.div
            key={i}
            className={b.className}
            style={{
              background: `radial-gradient(closest-side, ${b.color}, transparent)`,
              width: b.size,
              height: b.size,
            }}
            initial={{ x: 0, y: 0, opacity: 1 }}
            animate={{ x: [0, b.dx, 0], y: [0, b.dy, 0] }}
            transition={{
              duration: b.duration,
              delay: b.delay ?? 0,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}
    </div>
  );
}
