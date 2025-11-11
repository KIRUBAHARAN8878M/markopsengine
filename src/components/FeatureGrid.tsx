// src/components/FeatureGrid.tsx
import RichCard from "@/components/RichCard";
import { motion, useReducedMotion, type Variants } from "framer-motion";

type Feature = {
  title: string;
  desc: string;
  glyph: string;
  tag?: string;
};

export default function FeatureGrid() {
  const reduce = useReducedMotion();

  const items: Feature[] = [
    {
      title: "Missed follow-ups → 32% more replies",
      desc: "Sequenced CRM nudges + SMS/WhatsApp with clean opt-outs and retries.",
      glyph: "✉️",
      tag: "+32% replies",
    },
    {
      title: "Manual data entry → 0 copy-paste",
      desc: "Two-way sync: GHL ↔ HubSpot ↔ Sheets with dedupe & hygiene tasks.",
      glyph: "🔄",
      tag: "0 copy-paste",
    },
    {
      title: "Slow support → 24/7 voice agent",
      desc: "Twilio + speech + RAG with warm handoff to humans and full context.",
      glyph: "🎙️",
      tag: "24/7",
    },
  ];

  // Typed variants; pass undefined when reduced motion is on
  const container: Variants | undefined = reduce
    ? undefined
    : { hidden: {}, show: { transition: { staggerChildren: 0.08 } } };

  const item: Variants | undefined = reduce
    ? undefined
    : {
        hidden: { opacity: 0, y: 12 },
        show: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.28, ease: [0.2, 0.8, 0.2, 1] },
        },
      };

  return (
    <section className="section section-divider">
      <h2 className="section-title mb-8">Outcomes we deliver</h2>

      <motion.div
        className="grid md:grid-cols-3 gap-6"
        initial={reduce ? undefined : "hidden"}
        whileInView={reduce ? undefined : "show"}
        viewport={{ once: true, amount: 0.2 }}
        variants={container}
      >
        {items.map((f) => (
          <motion.div key={f.title} variants={item}>
            <RichCard>
              {/* top row: glyph chip + optional tag */}
              <div className="flex items-start justify-between gap-3">
                <div
                  className="h-10 w-10 rounded-xl grid place-items-center shrink-0"
                  style={{
                    background:
                      "linear-gradient(135deg, rgba(167,139,250,.22), rgba(96,165,250,.22))",
                    boxShadow: "var(--glow-1)",
                  }}
                  aria-hidden="true"
                >
                  <span className="text-base">{f.glyph}</span>
                </div>

                {f.tag && (
                  <span
                    className="px-2.5 py-1 text-[11px] rounded-full"
                    style={{
                      color: "white",
                      background:
                        "linear-gradient(90deg, var(--accent-purple), var(--accent-blue))",
                      boxShadow: "0 0 24px rgba(167,139,250,.35)",
                    }}
                  >
                    {f.tag}
                  </span>
                )}
              </div>

              {/* content */}
              <h3 className="font-semibold text-[var(--text)] mt-3">{f.title}</h3>
              <p className="text-sm text-[var(--text)]/75 mt-1">{f.desc}</p>

              {/* micro bullet row */}
              <ul className="mt-4 grid gap-1.5 text-xs text-[var(--text)]/70">
                <li className="flex items-start gap-2">
                  <Dot /> Alerting & retries
                </li>
                <li className="flex items-start gap-2">
                  <Dot /> Ownership & fallbacks
                </li>
                <li className="flex items-start gap-2">
                  <Dot /> Clear metrics
                </li>
              </ul>
            </RichCard>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}

/* tiny gradient dot */
function Dot() {
  return (
    <span
      className="mt-[6px] inline-block h-1.5 w-1.5 rounded-full"
      style={{
        background:
          "linear-gradient(90deg, var(--accent-purple), var(--accent-blue))",
      }}
      aria-hidden
    />
  );
}
