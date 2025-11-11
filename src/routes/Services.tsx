// src/routes/Services.tsx
import { Link } from "react-router-dom";
import { SEO } from "@/lib/seo";
import { motion } from "framer-motion";
import RichCard from "@/components/RichCard";

type Service = {
  slug: string;
  title: string;
  desc: string;
  bullets: string[];
  glyph: string; // simple emoji glyph for a clean, dependency-free icon
};

const services: Service[] = [
  {
    slug: "voice-agents",
    title: "Voice Agents",
    desc: "Answer, qualify, and book appointments 24/7.",
    bullets: ["Warm transfer", "Calendar booking", "Transcripts to CRM"],
    glyph: "☎️",
  },
  {
    slug: "ai-assistants",
    title: "AI Assistants",
    desc: "Summarize, route, and resolve common tickets.",
    bullets: ["RAG knowledge", "Triage & handoff", "Readable summaries"],
    glyph: "🤖",
  },
  {
    slug: "crm-ops",
    title: "CRM & Ops Automation",
    desc: "Follow-ups, dedupe, lifecycle nudges.",
    bullets: ["Sequenced nudges", "Dedupe & hygiene", "Sheets/DB sync"],
    glyph: "📊",
  },
  {
    slug: "integrations",
    title: "Integrations",
    desc: "GHL, HubSpot, Zapier/Make, Slack, Asana, Notion.",
    bullets: ["API/Webhooks", "Two-way sync", "Ownership & alerts"],
    glyph: "🧩",
  },
];

export default function Services() {
  return (
    <section className="section">
      <SEO
        title="Services"
        desc="Automation, AI agents, CRM workflows, and integrations."
      />

      {/* Header */}
      <div className="mb-6">
        <h1 className="section-title">Services</h1>
        <p className="mt-2 text-[var(--text)]/75 max-w-2xl">
          We design, build, and maintain voice agents, assistants, and CRM
          workflows—focused on measurable outcomes and reliability.
        </p>
      </div>

      {/* Grid */}
      <motion.div
        className="grid md:grid-cols-2 gap-6"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        variants={{ hidden: {}, show: { transition: { staggerChildren: 0.08 } } }}
      >
        {services.map((s) => (
          <motion.div
            key={s.slug}
            variants={{
              hidden: { opacity: 0, y: 14 },
              show: { opacity: 1, y: 0, transition: { duration: 0.28 } },
            }}
          >
            <Link to={`/services/${s.slug}`} className="block group">
              <RichCard className="p-6">
                {/* Top row: icon + title */}
                <div className="flex items-start gap-4">
                  <div
                    className="h-11 w-11 shrink-0 rounded-xl grid place-items-center"
                    style={{
                      background:
                        "linear-gradient(135deg, rgba(167,139,250,.22), rgba(96,165,250,.22))",
                      boxShadow: "var(--glow-1)",
                    }}
                  >
                    <span className="text-lg">{s.glyph}</span>
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold leading-tight group-hover:text-accent transition">
                      {s.title}
                    </h3>
                    <p className="mt-1 text-sm text-[var(--text)]/75">{s.desc}</p>
                  </div>
                  <span className="chip bg-surface-neon text-[var(--text)]/80">
                    Explore →
                  </span>
                </div>

                {/* Bullets */}
                <ul className="mt-4 grid gap-2 text-sm text-[var(--text)]/80">
                  {s.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-2">
                      <span
                        className="mt-1 inline-block h-1.5 w-1.5 rounded-full"
                        style={{
                          background:
                            "linear-gradient(90deg, var(--accent-purple), var(--accent-blue))",
                        }}
                        aria-hidden
                      />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>

                {/* Bottom CTA row */}
                <div className="mt-5 flex items-center justify-between">
                  <p className="text-xs text-[var(--text)]/60">
                    Typical start: 1–2 weeks
                  </p>
                  <span className="text-xs text-accent">Learn more</span>
                </div>
              </RichCard>
            </Link>
          </motion.div>
        ))}
      </motion.div>

      {/* CTA */}
      <div className="mt-10">
        <div className="border-gradient rounded-xl p-8 text-center bg-surface-neon">
          <p className="text-sm text-[var(--text)]/80">
            Not sure which service fits? Let’s map quick wins for your stack.
          </p>
          <a href="/#book" className="btn-neon mt-4 inline-flex justify-center">
            Book a free audit
          </a>
        </div>
      </div>
    </section>
  );
}
