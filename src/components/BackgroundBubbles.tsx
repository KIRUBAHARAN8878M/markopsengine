// src/components/BackgroundBubbles.tsx
import { useEffect, useMemo, useState } from "react";
import { useReducedMotion } from "framer-motion";

type Bubble = {
  left: string;
  size: number;
  duration: number; // seconds
  delay: number;    // seconds
  drift: number;    // px
  scale: number;
};

// tiny deterministic PRNG so the pattern is stable across route changes
function mulberry32(seed: number) {
  return function () {
    let t = (seed += 0x6D2B79F5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export default function BackgroundBubbles() {
  const reduce = useReducedMotion();
  const isMobile = typeof window !== "undefined" && window.matchMedia?.("(max-width: 768px)").matches;
  const [paused, setPaused] = useState(false);

  // pause while tab is hidden (perf)
  useEffect(() => {
    const onVis = () => setPaused(document.hidden);
    document.addEventListener("visibilitychange", onVis);
    onVis(); // set initial
    return () => document.removeEventListener("visibilitychange", onVis);
  }, []);

  // deterministic set of bubbles (stable across navigations)
  const bubbles = useMemo<Bubble[]>(() => {
    const seed = 1337; // tweak if you want a different layout
    const rnd = mulberry32(seed);
    const count = isMobile ? 10 : 18;

    const arr: Bubble[] = [];
    for (let i = 0; i < count; i++) {
      const leftPct = Math.round(rnd() * 100);
      const size = 12 + Math.round(rnd() * 28); // px
      const duration = 18 + Math.round(rnd() * 22); // s
      const delay = Math.round(rnd() * 12); // s
      const drift = (rnd() - 0.5) * 160; // px
      const scale = 0.8 + rnd() * 1.2;
      arr.push({
        left: `${leftPct}%`,
        size,
        duration,
        delay,
        drift,
        scale,
      });
    }
    return arr;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isMobile]); // recompute if layout breakpoint changes

  if (reduce) return null;

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10">
      {bubbles.map((b, i) => (
        <BubbleDot key={i} paused={paused} {...b} />
      ))}
    </div>
  );
}

function BubbleDot({
  left,
  size,
  duration,
  delay,
  drift,
  scale,
  paused,
}: Bubble & { paused: boolean }) {
  // Typed style with CSS vars (no ts-ignore)
  const style = {
    left,
    width: size,
    height: size,
    animationDuration: `${duration}s`,
    animationDelay: `${delay}s`,
    animationPlayState: paused ? ("paused" as const) : ("running" as const),
    ["--drift" as any]: `${drift}px`,
    ["--scale" as any]: scale,
  } as React.CSSProperties;

  return <div className="bubble" style={style} />;
}
