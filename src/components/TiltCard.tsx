// src/components/TiltCard.tsx
import { useRef, useMemo } from "react";
import { motion, useMotionValue, useSpring, useTransform, useReducedMotion } from "framer-motion";
import clsx from "clsx";

type Props = {
  children: React.ReactNode;
  className?: string;

  /** Max rotation in degrees on X (vertical tilt). Default 8 */
  maxTiltX?: number;
  /** Max rotation in degrees on Y (horizontal tilt). Default 12 */
  maxTiltY?: number;
  /** Adds a small hover lift in Z. Default true */
  lift?: boolean;
};

export default function TiltCard({
  children,
  className,
  maxTiltX = 8,
  maxTiltY = 12,
  lift = true,
}: Props) {
  const reduce = useReducedMotion();
  const coarse = useMemo(
    () => typeof window !== "undefined" && window.matchMedia?.("(pointer: coarse)").matches,
    []
  );
  const enabled = !reduce && !coarse;

  const ref = useRef<HTMLDivElement | null>(null);

  // Motion values for tilt
  const tiltXmv = useMotionValue(0); // rotateX
  const tiltYmv = useMotionValue(0); // rotateY

  // Smooth springs
  const tiltX = useSpring(tiltXmv, { stiffness: 200, damping: 18 }); // up/down
  const tiltY = useSpring(tiltYmv, { stiffness: 200, damping: 18 }); // left/right

  // Optional subtle lift / scale on hover (only when enabled)
  const hoverLift = enabled && lift ? { y: -3, boxShadow: "0 12px 40px rgba(96,165,250,.18)" } : undefined;

  function handlePointerMove(e: React.PointerEvent<HTMLDivElement>) {
    if (!enabled || !ref.current) return;
    const r = ref.current.getBoundingClientRect();

    const px = (e.clientX - r.left) / r.width - 0.5;  // -0.5 .. 0.5
    const py = (e.clientY - r.top) / r.height - 0.5;  // -0.5 .. 0.5

    // Map to degrees and clamp
    const rotX = clamp(-py * maxTiltX * 2, -maxTiltX, maxTiltX);
    const rotY = clamp(px * maxTiltY * 2, -maxTiltY, maxTiltY);

    tiltXmv.set(rotX);
    tiltYmv.set(rotY);
  }

  function handlePointerLeave() {
    tiltXmv.set(0);
    tiltYmv.set(0);
  }

  return (
    <motion.div
      ref={ref}
      className={clsx("relative border-neon bg-surface-neon p-4 rounded-xl", className)}
      style={{
        transformStyle: "preserve-3d",
        transformPerspective: 1000, // proper depth
        rotateX: enabled ? (tiltX as unknown as number) : 0,
        rotateY: enabled ? (tiltY as unknown as number) : 0,
        willChange: enabled ? "transform" : undefined,
      }}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      whileHover={hoverLift}
      transition={hoverLift ? { duration: 0.22 } : undefined}
    >
      {/* glare sheen (below content) */}
      <Glare />

      {/* content */}
      <div className="relative z-[1]">
        {children}
      </div>
    </motion.div>
  );
}

/* ---------- helpers ---------- */
function clamp(n: number, min: number, max: number) {
  return Math.min(Math.max(n, min), max);
}

/* subtle neon glare that follows the global cursor spotlight (uses --mx/--my) */
function Glare() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 rounded-xl z-0"
      style={{
        background:
          "radial-gradient(260px 160px at var(--mx) var(--my), rgba(167,139,250,.10), transparent 70%)",
        mixBlendMode: "screen",
      }}
    />
  );
}
