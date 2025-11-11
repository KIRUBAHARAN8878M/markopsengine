// src/components/Hero.tsx
import { motion, useReducedMotion } from "framer-motion";
import MagneticButton from "@/components/MagneticButton";
import TiltCard from "@/components/TiltCard";
import ParallaxBlob from "@/components/ParallaxBlob";
import { useMemo } from "react";

const ease = [0.2, 0.8, 0.2, 1] as const;

export default function Hero() {
  const reduce = useReducedMotion();

  const tiles: Array<[title: string, sub: string]> = useMemo(
    () => [
      ["Voice Agent", "Answers, qualifies, books"],
      ["CRM Workflows", "Follow-up until reply"],
      ["Integrations", "GHL, HubSpot, Zapier, Make"],
      ["AI Assistants", "Ops & support automations"],
    ],
    []
  );

  const stats = useMemo(
    () => ["−72% manual work", "+28% bookings", "2-week builds"],
    []
  );

  return (
    <section className="section pt-20">
      <div className="relative overflow-hidden rounded-2xl border-neon p-8 md:p-12 bg-surface-neon">
        {/* Parallax blobs behind content */}
        {!reduce && (
          <>
            <ParallaxBlob
              className="absolute -top-24 -right-24 rounded-full blur-3xl"
              color="rgba(96,165,250,.22)" // neon blue
              size={420}
              strength={0.03}
            />
            <ParallaxBlob
              className="absolute -bottom-28 -left-20 rounded-full blur-3xl"
              color="rgba(167,139,250,.24)" // soft purple
              size={460}
              strength={0.025}
            />
          </>
        )}

        {/* cursor-follow sheen (behind content) */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(220px 120px at var(--mx) var(--my), rgba(167,139,250,.12), transparent 70%)",
            mixBlendMode: "screen",
          }}
        />

        <div className="relative grid items-center gap-10 md:grid-cols-2">
          {/* Left: copy + actions */}
          <motion.div
            className="space-y-6"
            initial={reduce ? undefined : { opacity: 0, y: 12 }}
            whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.28, ease }}
          >
            <span className="chip-dark bg-surface-neon">
              Marketing Operations Engine
            </span>

            {/* Animated headline (word-by-word reveal) */}
            <h1 className="section-title leading-tight">
              <AnimatedGradientWords
                words={["Automate", "Anything"]}
                className="text-gradient"
              />{" "}
              <motion.span
                initial={reduce ? undefined : { opacity: 0, y: 12 }}
                whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.8 }}
                transition={{ duration: 0.28, ease }}
                className="inline-block"
              >
                That Slows You Down
              </motion.span>
            </h1>

            <motion.p
              initial={reduce ? undefined : { opacity: 0, y: 12 }}
              whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.8 }}
              transition={{ duration: 0.28, ease }}
              className="text-lg max-w-prose"
              style={{ color: "var(--text)" }}
            >
              Markopsengine designs AI agents and workflows for leads, ops, and
              support—so your team can focus on the work that matters.
            </motion.p>

            <motion.div
              initial={reduce ? undefined : { opacity: 0, y: 12 }}
              whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.8 }}
              transition={{ duration: 0.28, ease }}
              className="flex flex-wrap gap-3"
            >
              <MagneticButton onClick={() => location.assign("#book")}>
                Book a free audit
              </MagneticButton>
              <a href="/case-studies" className="btn-ghost-dark">
                See case studies
              </a>
            </motion.div>

            {/* Floating stat badges */}
            <motion.div
              initial={reduce ? undefined : { opacity: 0, y: 12 }}
              whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.8 }}
              transition={{ duration: 0.28, ease }}
              className="flex flex-wrap gap-2 pt-1"
            >
              {stats.map((s, i) => (
                <motion.span
                  key={s}
                  className="px-3 py-1.5 text-xs rounded-full bg-surface-neon text-[var(--text)]/90 border border-white/10"
                  initial={{ y: 0 }}
                  animate={
                    reduce
                      ? {}
                      : {
                          y: [0, -2, 0],
                          transition: {
                            duration: 3 + i * 0.4,
                            repeat: Infinity,
                            ease: "easeInOut",
                          },
                        }
                  }
                >
                  {s}
                </motion.span>
              ))}
            </motion.div>
          </motion.div>

          {/* Right: interactive tiles (staggered in one container) */}
          <motion.div
            className="grid grid-cols-2 gap-4"
            initial={reduce ? undefined : { opacity: 0, y: 14 }}
            whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.3, ease }}
            whileHover={reduce ? undefined : { y: -3, transition: { duration: 0.18 } }}
          >
            {tiles.map(([t, s], idx) => (
              <motion.div
                key={t}
                initial={reduce ? undefined : { opacity: 0, y: 12 }}
                whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.28, ease, delay: reduce ? 0 : idx * 0.04 }}
              >
                <TiltCard className="p-4">
                  <p className="text-sm font-medium text-accent">{t}</p>
                  <p className="text-sm opacity-80">{s}</p>
                </TiltCard>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* ---------- small helpers ---------- */

function AnimatedGradientWords({
  words,
  className,
}: {
  words: string[];
  className?: string;
}) {
  const reduce = useReducedMotion();
  return (
    <span className="inline-flex gap-2">
      {words.map((w, i) => (
        <motion.span
          key={w}
          className={className}
          initial={reduce ? undefined : { opacity: 0, y: 14, filter: "blur(4px)" }}
          whileInView={reduce ? undefined : { opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: true, amount: 0.9 }}
          transition={{ duration: 0.5, delay: reduce ? 0 : 0.05 + i * 0.12, ease }}
        >
          {w}
        </motion.span>
      ))}
    </span>
  );
}
