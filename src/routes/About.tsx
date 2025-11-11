// src/routes/About.tsx
import { SEO } from "@/lib/seo";
import { motion } from "framer-motion";
import RichCard from "@/components/RichCard";
import MagneticButton from "@/components/MagneticButton";

export default function About(){
  const chips = ["AI agents", "CRM workflows", "Integrations"];
  const principles: { title: string; desc: string; emoji: string }[] = [
    { title: "Speed over ceremony", desc: "Ship small, iterate fast, measure weekly.", emoji: "⚡" },
    { title: "Reliability first",   desc: "Clear ownership, alerts, and fallbacks.", emoji: "🛡️" },
    { title: "Outcomes > output",   desc: "Tie work to booked calls or saved time.", emoji: "📈" },
  ];

  const timeline: { when: string; title: string; detail: string }[] = [
    { when: "Week 0",  title: "Discover", detail: "Stack review, goals, constraints, and success metrics." },
    { when: "Week 1",  title: "Design",   detail: "Flow maps, prompts/knowledge, error & handoff paths." },
    { when: "Weeks 1–2", title: "Build", detail: "Voice/assistant routes, CRM sync, alerts, dashboards." },
    { when: "Week 2+", title: "Train",    detail: "Tweak on real data, expand coverage, harden failures." }
  ];

  return (
    <section className="section">
      <SEO title="About" desc="Markopsengine — Marketing Operations Engine" />

      {/* Header */}
      <header className="max-w-3xl">
        <h1 className="section-title leading-tight">
          <span className="text-gradient">About Markopsengine</span>
        </h1>
        <p className="mt-3 text-[var(--text)]/80">
          We design, build, and maintain AI voice agents, assistants, and CRM automations for
          marketing & sales teams. The goal: fewer bottlenecks, more booked work.
        </p>

        {/* animated chips */}
        <motion.div
          className="mt-4 flex flex-wrap gap-2"
          initial="hidden"
          animate="show"
          variants={{ hidden:{}, show:{ transition:{ staggerChildren:.06 }}}}
        >
          {chips.map((c)=>(
            <motion.span
              key={c}
              variants={{ hidden:{ opacity:0, y:8 }, show:{ opacity:1, y:0, transition:{ duration:.25 }}}}
              className="px-3 py-1.5 text-xs rounded-full bg-surface-neon text-[var(--text)]/90 border border-white/10"
            >
              {c}
            </motion.span>
          ))}
        </motion.div>
      </header>

      {/* Principles */}
      <section className="mt-10">
        <h2 className="text-xl font-semibold mb-4">Principles</h2>
        <motion.div
          className="grid md:grid-cols-3 gap-5"
          initial="hidden"
          whileInView="show"
          viewport={{ once:true, amount:.2 }}
          variants={{ hidden:{}, show:{ transition:{ staggerChildren:.08 }}}}
        >
          {principles.map(p=>(
            <motion.div
              key={p.title}
              variants={{ hidden:{ opacity:0, y:12 }, show:{ opacity:1, y:0, transition:{ duration:.28 }}}}
            >
              <RichCard className="p-6">
                <div className="flex items-start gap-3">
                  <div
                    className="h-10 w-10 rounded-xl grid place-items-center shrink-0"
                    style={{ background:"linear-gradient(135deg, rgba(167,139,250,.22), rgba(96,165,250,.22))", boxShadow:"var(--glow-1)" }}
                  >
                    <span aria-hidden>{p.emoji}</span>
                  </div>
                  <div>
                    <h3 className="font-semibold">{p.title}</h3>
                    <p className="text-sm text-[var(--text)]/75 mt-1">{p.desc}</p>
                  </div>
                </div>
              </RichCard>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Timeline */}
      <section className="mt-10 max-w-3xl">
        <h2 className="text-xl font-semibold mb-4">How we work</h2>
        <div className="relative pl-6">
          {/* vertical glow line */}
          <div
            aria-hidden
            className="absolute left-[14px] top-0 bottom-0 w-[2px]"
            style={{ background:"linear-gradient(180deg, rgba(167,139,250,.5), rgba(96,165,250,.5))", filter:"blur(.3px)" }}
          />
          <ul className="space-y-5">
            {timeline.map((t, idx)=>(
              <li key={t.title} className="relative">
                {/* node */}
                <div
                  aria-hidden
                  className="absolute -left-[3px] top-2 h-4 w-4 rounded-full"
                  style={{ background:"linear-gradient(90deg, var(--accent-purple), var(--accent-blue))", boxShadow:"var(--glow-1)" }}
                />
                <RichCard>
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="font-semibold">{t.title}</h3>
                    <span className="text-xs text-[var(--text)]/60">{t.when}</span>
                  </div>
                  <p className="mt-1 text-sm text-[var(--text)]/75">{t.detail}</p>
                </RichCard>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Tech & CTA */}
      <section className="mt-10 grid gap-6 md:grid-cols-[1.2fr,1fr]">
        <RichCard>
          <h2 className="font-semibold mb-2">Tech we love</h2>
          <p className="text-sm text-[var(--text)]/75">
            Twilio • GoHighLevel • HubSpot • Zapier/Make • Slack • Asana • Notion •
            Postgres/Sheets • modern LLM tooling
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {["Twilio","HubSpot","Zapier","Make","Slack","Asana","Notion"].map(x=>(
              <span key={x} className="px-2.5 py-1 text-[11px] rounded-full bg-surface-neon text-[var(--text)]/75">
                {x}
              </span>
            ))}
          </div>
        </RichCard>

        <div className="border-gradient rounded-xl p-6 text-center bg-surface-neon">
          <h3 className="font-semibold">Want to work together?</h3>
          <p className="text-sm text-[var(--text)]/75 mt-1">
            Book a free 20-minute audit—get a plan, timeline, and quick wins.
          </p>
          <MagneticButton onClick={()=>location.assign("#book")} className="mt-4">
            Book a free audit
          </MagneticButton>
        </div>
      </section>
    </section>
  );
}
