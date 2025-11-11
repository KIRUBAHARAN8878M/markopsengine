// src/lib/motion.ts
import type { Variants } from "framer-motion";
export const ease = [0.2, 0.8, 0.2, 1] as const;

export const fadeLift: Variants = {
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.22, ease } },
  exit: { opacity: 0, y: -8, transition: { duration: 0.18, ease } }
};

export const staggerContainer = (stagger = 0.06): Variants => ({
  initial: {},
  animate: { transition: { staggerChildren: stagger } }
});

export const item: Variants = {
  initial: { opacity: 0, y: 8 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.24, ease } }
};
