// src/routes/ServiceDetail.tsx
import { useParams, Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { SEO } from "@/lib/seo";
import RichCard from "@/components/RichCard";
import { useState } from "react";

const COPY: Record<
  string,
  {
    title: string;
    outcomes: string[];
    stack: string[];
    timeline: string;
    price: string;
    faqs: [string, string][];
  }
> = {
  "voice-agents": {
    title: "Voice Agents",
    outcomes: ["24/7 coverage", "-60–80% missed calls", "+15–30% bookings"],
    stack: ["Twilio", "ASR", "LLM", "Calendars", "CRM"],
    timeline: "2 weeks",
    price: "From $1,500 setup",
    faqs: [
      [
        "Do you support handoff to humans?",
        "Yes—warm transfer or ticket escalation with full context.",
      ],
      [
        "Do you support multiple languages?",
        "Yes—configurable ASR/TTS with fallbacks and routing.",
      ],
    ],
  },
  "ai-assistants": {
    title: "AI Assistants (Support & Ops)",
    outcomes: ["Resolve common tickets", "Faster triage", "Readable summaries"],
    stack: ["Inbox", "RAG", "Ticketing (Zendesk/GHL)", "Slack"],
    timeline: "2–3 weeks",
    price: "From $1,800 setup",
    faqs: [
      [
        "Where does knowledge live?",
        "We connect to your docs/KB or provide a managed vector store.",
      ],
      [
        "How do you ensure safety?",
        "Guardrails, fallbacks, and human review for critical paths.",
      ],
    ],
  },
  "crm-ops": {
    title: "CRM & Ops Automation",
    outcomes: ["0 copy-paste", "Sequenced follow-ups", "Clean data"],
    stack: ["GHL/HubSpot", "Make/Zapier", "Sheets/DB"],
    timeline: "1–2 weeks",
    price: "From $1,200 setup",
    faqs: [
      [
        "Can you migrate our CRM?",
        "Light migrations—yes; larger lifts are scoped separately.",
      ],
      ["Do you handle dedupe?", "Yes—rules + periodic cleanups & alerts."],
    ],
  },
  integrations: {
    title: "Integrations",
    outcomes: ["Tools in sync", "Clear ownership", "Fewer manual steps"],
    stack: ["GHL", "HubSpot", "Asana", "Notion", "Slack", "APIs/Webhooks"],
    timeline: "Scoped",
    price: "Custom",
    faqs: [
      ["Do you build custom APIs?", "Yes, when needed for glue logic."],
      [
        "What about auth/keys?",
        "You keep keys; we use least-privilege access with vaults.",
      ],
    ],
  },
};

export default function ServiceDetail() {
  const { slug } = useParams();
  const data = COPY[slug ?? ""] ?? COPY["voice-agents"];

  return (
    <section className="section max-w-5xl">
      <SEO title={data.title} desc={`${data.title} by Markopsengine`} />

      {/* breadcrumb */}
      <div className="mb-4 text-sm text-[var(--text)]/60">
        <Link
          to="/services"
          className="underline underline-offset-4 decoration-white/10 hover:decoration-white/30"
        >
          Services
        </Link>{" "}
        / <span className="text-[var(--text)]/80">{data.title}</span>
      </div>

      {/* header */}
      <header className="mb-6">
        <h1 className="section-title leading-tight">
          <span className="text-gradient">{data.title}</span>
        </h1>
        <motion.div
          className="mt-3 flex flex-wrap gap-2"
          initial="hidden"
          animate="show"
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.06 } } }}
        >
          {data.outcomes.map((m) => (
            <motion.span
              key={m}
              variants={{
                hidden: { opacity: 0, y: 10 },
                show: { opacity: 1, y: 0, transition: { duration: 0.25 } },
              }}
              className="px-3 py-1.5 text-xs rounded-full bg-surface-neon text-[var(--text)]/90 border border-white/10"
            >
              {m}
            </motion.span>
          ))}
        </motion.div>
      </header>

      {/* main grid */}
      <div className="grid gap-6 md:grid-cols-[1.4fr,1fr]">
        {/* left: copy */}
        <div className="space-y-6">
          <RichCard>
            <h2 className="font-semibold text-lg mb-2">What’s included</h2>
            <ul className="grid gap-2 text-sm text-[var(--text)]/80">
              {data.stack.map((s) => (
                <li key={s} className="flex items-start gap-2">
                  <Dot />
                  <span>{s}</span>
                </li>
              ))}
            </ul>
          </RichCard>

          {/* FAQ */}
          <FAQ items={data.faqs} />
        </div>

        {/* right: highlights */}
        <div className="space-y-6">
          <RichCard>
            <h3 className="font-semibold mb-1">Timeline</h3>
            <p className="text-sm text-[var(--text)]/80">{data.timeline}</p>
          </RichCard>

          <RichCard>
            <h3 className="font-semibold mb-1">Starting from</h3>
            <p className="text-sm text-[var(--text)]/80">{data.price}</p>
          </RichCard>

          <RichCard>
            <h3 className="font-semibold mb-2">Outcomes</h3>
            <ul className="list-disc pl-5 text-sm text-[var(--text)]/80 space-y-1">
              {data.outcomes.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
          </RichCard>

          <div className="border-gradient rounded-xl p-6 text-center bg-surface-neon">
            <p className="text-sm text-[var(--text)]/80">
              Want this for your stack? Let’s map quick wins.
            </p>
            <a href="/#book" className="btn-neon mt-4 inline-flex justify-center">
              Book a free audit
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- helpers ---------- */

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

function FAQ({ items }: { items: [string, string][] }) {
  return (
    <div>
      <h2 className="text-lg font-semibold mb-2">FAQ</h2>
      <div className="space-y-3">
        {items.map(([q, a]) => (
          <FAQItem key={q} q={q} a={a} />
        ))}
      </div>
    </div>
  );
}

function FAQItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <RichCard>
      <button
        className="w-full text-left flex items-center justify-between gap-4"
        onClick={() => setOpen((v) => !v)}
      >
        <span className="font-medium">{q}</span>
        <span className="text-[var(--text)]/70">{open ? "−" : "+"}</span>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden"
          >
            <p className="mt-3 text-sm text-[var(--text)]/75">{a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </RichCard>
  );
}
