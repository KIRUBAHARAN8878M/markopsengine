// src/components/MagneticButton.tsx
import {
  motion,
  useMotionValue,
  useSpring,
  useReducedMotion,
  type HTMLMotionProps,
} from "framer-motion";
import { useMemo, useRef } from "react";
import clsx from "clsx";

type Props = HTMLMotionProps<"button"> & {
  children: React.ReactNode;
  /** Strength multiplier for the magnetic pull (default 0.18) */
  strength?: number;
  /** Maximum pixel offset from center (default 12) */
  radius?: number;
};

export default function MagneticButton({
  className,
  children,
  strength = 0.18,
  radius = 12,
  type = "button",
  disabled,
  ...rest
}: Props) {
  const ref = useRef<HTMLButtonElement | null>(null);
  const reduce = useReducedMotion();

  // disable magnet on touch / coarse pointers or when reduced motion is preferred
  const coarse = useMemo(
    () => typeof window !== "undefined" && window.matchMedia?.("(pointer: coarse)").matches,
    []
  );
  const magnetEnabled = !reduce && !coarse && !disabled;

  // motion values
  const mvx = useMotionValue(0);
  const mvy = useMotionValue(0);
  const x = useSpring(mvx, { stiffness: 300, damping: 24, mass: 0.3 });
  const y = useSpring(mvy, { stiffness: 300, damping: 24, mass: 0.3 });

  function handlePointerMove(e: React.PointerEvent<HTMLButtonElement>) {
    if (!magnetEnabled || !ref.current) return;

    const rect = ref.current.getBoundingClientRect();
    const relX = e.clientX - rect.left - rect.width / 2;
    const relY = e.clientY - rect.top - rect.height / 2;

    // apply strength and clamp to radius
    const nextX = clamp(relX * strength, -radius, radius);
    const nextY = clamp(relY * strength, -radius, radius);

    mvx.set(nextX);
    mvy.set(nextY);
  }

  function handlePointerLeave() {
    // snap back smoothly
    mvx.set(0);
    mvy.set(0);
  }

  return (
    <motion.button
      ref={ref}
      type={type as any} // allow "button" | "submit" | "reset"
      disabled={disabled}
      className={clsx(
        "btn-neon select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[rgba(167,139,250,.45)] rounded-pill",
        disabled && "opacity-60 cursor-not-allowed",
        className
      )}
      style={magnetEnabled ? { x, y, willChange: "transform" } : undefined}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      whileTap={disabled ? undefined : { scale: 0.98 }}
      {...rest}
    >
      {children}
    </motion.button>
  );
}

/* ---------------- helpers ---------------- */
function clamp(n: number, min: number, max: number) {
  return Math.min(Math.max(n, min), max);
}
