// src/components/CTA.tsx
import MagneticButton from "@/components/MagneticButton";
import { motion, useReducedMotion } from "framer-motion";

export default function CTA(){
  const reduce = useReducedMotion();

  return (
    <section id="book" className="section">
      <div className="relative overflow-hidden p-10 text-center border-gradient bg-surface-neon rounded-2xl">
        {/* animated background glows (behind content) */}
        {!reduce && (
          <>
            <motion.div
              aria-hidden
              className="pointer-events-none absolute -top-24 -left-24 h-72 w-72 rounded-full blur-3xl"
              style={{ background: "radial-gradient(closest-side, rgba(167,139,250,.18), transparent)" }}
              animate={{ x: [0, 16, 0], y: [0, -12, 0] }}
              transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.div
              aria-hidden
              className="pointer-events-none absolute -bottom-28 -right-20 h-80 w-80 rounded-full blur-3xl"
              style={{ background: "radial-gradient(closest-side, rgba(96,165,250,.16), transparent)" }}
              animate={{ x: [0, -18, 0], y: [0, 10, 0] }}
              transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
            />
            {/* gentle sweep line */}
            <motion.div
              aria-hidden
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "linear-gradient(120deg, transparent 0%, rgba(255,255,255,.05) 45%, transparent 60%)",
                mixBlendMode: "screen",
              }}
              animate={{ x: ["-10%", "10%", "-10%"] }}
              transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
            />
          </>
        )}

        {/* content (on top of glows) */}
        <div className="relative z-10">
          <h2 className="section-title">
            Ready to <span className="text-gradient">automate your busywork</span>?
          </h2>
          <p className="mt-2 mb-6 text-[var(--text)]/80">
            Book a 20-minute free audit. We’ll map quick wins and a build plan.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <MagneticButton
              onClick={() => location.assign("https://calendly.com/your-link")}
              aria-label="Book a free audit on Calendly"
            >
              Book a free audit
            </MagneticButton>
            <a href="/services" className="btn-ghost-dark">
              See services
            </a>
          </div>

          {/* trust row */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
            <span className="chip-dark">No commitment</span>
            <span className="chip-dark">2-week builds</span>
            <span className="chip-dark">Expert-led</span>
          </div>
        </div>
      </div>
    </section>
  );
}
