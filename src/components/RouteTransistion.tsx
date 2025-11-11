// src/components/RouteTransistion.tsx
import { useLocation } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import type { PropsWithChildren } from "react";

const ease = [0.2, 0.8, 0.2, 1] as const;

export default function RouteTransition({ children }: PropsWithChildren) {
  const { pathname, search } = useLocation();
  const reduce = useReducedMotion();

  return (
    <AnimatePresence
      mode="wait"
      initial={false}
      onExitComplete={() => {
        // Scroll to top safely (no-op in SSR or if window is undefined)
        if (typeof window !== "undefined") {
        
          window.scrollTo({ top: 0, behavior: "instant" });
        }
      }}
    >
      <motion.div
        key={`${pathname}${search}`} // remount on path OR query change
        initial={reduce ? false : { opacity: 0, y: 6 }}
        animate={reduce ? {} : { opacity: 1, y: 0, transition: { duration: 0.22, ease } }}
        exit={reduce ? {} : { opacity: 0, y: -6, transition: { duration: 0.18, ease } }}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}
