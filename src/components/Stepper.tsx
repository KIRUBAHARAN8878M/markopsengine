// src/components/Stepper.tsx

import { motion, useReducedMotion, type Variants } from "framer-motion";
import RichCard from "@/components/RichCard";

export default function Stepper() {
  const steps = [
    { title: "Discover", desc: "Understand goals, tools, constraints." },
    { title: "Design",   desc: "Map workflows, data, prompts." },
    { title: "Build",    desc: "Implement agents, routes, integrations." },
    { title: "Train",    desc: "Iterate on real conversations & data." },
  ];

  const reduce = useReducedMotion();

  // Typed container variants; undefined when reduced motion is on
  const container: Variants | undefined = reduce
    ? undefined
    : { hidden: {}, show: { transition: { staggerChildren: 0.08 } } };

  return (
    <section className="section">
      <h2 className="section-title mb-10">How we work</h2>

      {/* connector glow */}
      <div className="relative">
        {/* horizontal connector on md+ */}
        <div
          aria-hidden
          className="hidden md:block absolute left-0 right-0 top-1/2 -translate-y-1/2 h-[2px]"
          style={{
            background:
              "linear-gradient(90deg, transparent, rgba(167,139,250,.5), rgba(96,165,250,.5), transparent)",
            filter: "blur(0.5px)",
          }}
        />
        {/* vertical connector on mobile */}
        <div
          aria-hidden
          className="md:hidden absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-[2px]"
          style={{
            background:
              "linear-gradient(180deg, transparent, rgba(167,139,250,.5), rgba(96,165,250,.5), transparent)",
            filter: "blur(0.5px)",
          }}
        />

        <motion.ol
          className="grid md:grid-cols-4 gap-5 relative"
          initial={reduce ? undefined : "hidden"}
          whileInView={reduce ? undefined : "show"}
          viewport={{ once: true, amount: 0.2 }}
          variants={container}
        >
          {steps.map((s, i) => (
            <StepItem
              key={s.title}
              index={i + 1}
              title={s.title}
              desc={s.desc}
              isLast={i === steps.length - 1}
            />
          ))}
        </motion.ol>
      </div>
    </section>
  );
}

function StepItem({
  index,
  title,
  desc,
  isLast,
}: {
  index: number;
  title: string;
  desc: string;
  isLast: boolean;
}) {
  const reduce = useReducedMotion();

  const initial = reduce ? undefined : { opacity: 0, y: 16, scale: 0.98 };
  const animate = reduce ? undefined : { opacity: 1, y: 0, scale: 1 };

  return (
    <motion.li
      className="relative"
      initial={initial}
      whileInView={animate}
      viewport={{ once: true, amount: 0.25 }}
      transition={reduce ? undefined : { duration: 0.28, ease: [0.2, 0.8, 0.2, 1] }}
    >
      {/* connector dot on desktop (between cards) */}
      {!isLast && (
        <div
          aria-hidden
          className="hidden md:block absolute top-1/2 -right-2 h-2 w-2 -translate-y-1/2 rounded-full"
          style={{
            background:
              "linear-gradient(90deg, var(--accent-purple), var(--accent-blue))",
            boxShadow: "0 0 18px rgba(167,139,250,.5)",
          }}
        />
      )}

      <RichCard className="p-6 relative">
        <div className="relative">
          {/* floating gradient number badge */}
          <div className="absolute -top-3 -left-3 md:-top-4 md:-left-4">
            <div
              className="h-9 w-9 md:h-10 md:w-10 rounded-xl grid place-items-center font-semibold text-white shadow-lg select-none"
              style={{
                background:
                  "linear-gradient(135deg, var(--accent-purple), var(--accent-blue))",
                boxShadow: "var(--glow-1)",
              }}
              aria-hidden="true"
            >
              {index}
            </div>
          </div>

          {/* content — reserve space so badge never overlaps text */}
          <div className="relative z-10 pl-12">
            <h3 className="font-semibold mb-1">{title}</h3>
            <p className="text-sm text-[var(--text)]/75 pr-2">{desc}</p>
          </div>

          {/* subtle hover glow accent (behind content) */}
          <div
            aria-hidden
            className="pointer-events-none absolute -inset-0.5 rounded-[14px] transition-opacity opacity-0 hover:opacity-100 z-0"
            style={{
              background:
                "radial-gradient(240px 120px at var(--mx) var(--my), rgba(167,139,250,.15), transparent 70%)",
              mixBlendMode: "screen",
            }}
          />
        </div>
      </RichCard>
    </motion.li>
  );
}
