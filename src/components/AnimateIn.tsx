// src/components/AnimateIn.tsx
import { motion, useReducedMotion } from "framer-motion";
import type { JSX, PropsWithChildren } from "react";

/**
 * Fade/slide in when the element enters the viewport.
 * - Never leaves content invisible if animation doesn't fire.
 * - Respects prefers-reduced-motion (renders immediately).
 * - Tweak distance/delay/duration via props.
 */
export default function AnimateIn({
  children,
  className,
  distance = 12,
  delay = 0,
  duration = 0.28,
  once = true,
  amount = 0.15,
}: PropsWithChildren<{
  className?: string;
  distance?: number;
  delay?: number;
  duration?: number;
  once?: boolean;
  amount?: number; // fraction of element that must be visible
}>) {
  const reduce = useReducedMotion();

  return (
    <motion.div
      className={className}
      style={{ contain: "paint", willChange: "transform, opacity" }}
      // If reduced motion, render immediately (no initial hidden state)
      initial={reduce ? false : { opacity: 0, y: distance }}
      whileInView={reduce ? {} : { opacity: 1, y: 0 }}
      viewport={{ once, amount }}
      transition={{ duration, delay, ease: [0.2, 0.8, 0.2, 1] }}
    >
      {children}
    </motion.div>
  );
}

/**
 * AnimatedList
 * - Staggered children reveal with safe defaults.
 * - Each item gets its own motion.div wrapper, so your raw JSX can be passed directly.
 */
export function AnimatedList({
  items,
  className,
  itemDelay = 0,
  itemDuration = 0.24,
  stagger = 0.08,
  distance = 8,
  once = true,
  amount = 0.15,
}: {
  items: JSX.Element[];
  className?: string;
  itemDelay?: number;
  itemDuration?: number;
  stagger?: number;
  distance?: number;
  once?: boolean;
  amount?: number;
}) {
  const reduce = useReducedMotion();

  // Container only orchestrates stagger; items own the actual fade/slide.
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once, amount }}
      variants={{
        hidden: {},
        show: { transition: { staggerChildren: reduce ? 0 : stagger } },
      }}
    >
      {items.map((el, i) => (
        <motion.div
          key={i}
          style={{ contain: "paint", willChange: "transform, opacity" }}
          variants={{
            hidden: { opacity: 1, y: 0 }, // keep visible by default if animation doesn't run
            show: reduce
              ? { opacity: 1, y: 0 }
              : {
                  opacity: 1,
                  y: 0,
                  transition: {
                    duration: itemDuration,
                    delay: itemDelay,
                    ease: [0.2, 0.8, 0.2, 1],
                  },
                },
          }}
          // Provide an initial slight offset only when animations are enabled
          initial={reduce ? false : { opacity: 0, y: distance }}
        >
          {el}
        </motion.div>
      ))}
    </motion.div>
  );
}

