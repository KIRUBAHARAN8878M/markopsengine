// src/components/RichCard.tsx
import { motion, useReducedMotion } from "framer-motion";
import clsx from "clsx";
import { useMemo } from "react";

type Props = {
  className?: string;
  children: React.ReactNode;

  /** Make the card act like a button (Space/Enter activate). */
  interactive?: boolean;

  /** Optional click handler (works with keyboard when `interactive` is true). */
  onClick?: (e: React.MouseEvent<HTMLDivElement, MouseEvent>) => void;

  /** Optional URL to navigate to when activated. Uses window.location.assign. */
  href?: string;

  /** Disable hover lift even on fine pointers. */
  noLift?: boolean;
};

export default function RichCard({
  className,
  children,
  interactive = false,
  onClick,
  href,
  noLift = false,
}: Props) {
  const reduce = useReducedMotion();
  const coarse = useMemo(
    () => typeof window !== "undefined" && window.matchMedia?.("(pointer: coarse)").matches,
    []
  );

  const liftEnabled = !reduce && !coarse && !noLift;

  function handleKeyDown(e: React.KeyboardEvent<HTMLDivElement>) {
    if (!interactive && !href) return;
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      if (href) {
        window.location.assign(href);
      } else {
        // Call the click handler if present
        (onClick as any)?.(e as unknown as React.MouseEvent<HTMLDivElement, MouseEvent>);
      }
    }
  }

  function handleClick(e: React.MouseEvent<HTMLDivElement, MouseEvent>) {
    if (href) {
      e.preventDefault();
      window.location.assign(href);
      return;
    }
    onClick?.(e);
  }

  return (
    <motion.div
      whileHover={liftEnabled ? { y: -3, boxShadow: "0 12px 40px rgba(96,165,250,.18)" } : undefined}
      transition={liftEnabled ? { duration: 0.22 } : undefined}
      className={clsx(
        "card-neo p-6",
        (interactive || href) && "cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[rgba(167,139,250,.45)] rounded-xl",
        className
      )}
      role={interactive || href ? "button" : undefined}
      tabIndex={interactive || href ? 0 : undefined}
      onKeyDown={handleKeyDown}
      onClick={interactive || href ? handleClick : undefined}
    >
      {/* sheen sits UNDER content; uses --mx/--my for spotlight follow */}
      <div
        aria-hidden
        className="shine pointer-events-none absolute inset-0 rounded-xl"
        style={{
          background:
            "radial-gradient(240px 140px at var(--mx) var(--my), rgba(167,139,250,.10), transparent 70%)",
          mixBlendMode: "screen",
        }}
      />
      <div className="content relative z-[1]">{children}</div>
    </motion.div>
  );
}
