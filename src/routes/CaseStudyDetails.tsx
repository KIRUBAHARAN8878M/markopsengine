// src/routes/CaseStudyDetail.tsx
import { Link, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import data from "@/content/case-studies/example.json";
import { SEO } from "@/lib/seo";
import RichCard from "@/components/RichCard";

type BA = { metric: string; before: string | number; after: string | number };
type CS = {
  slug: string;
  title: string;
  heroMetrics: string[];
  client: { industry: string; size?: string };
  problem: string;
  solution: string[];
  implementation: { stack: string[]; steps: string[] };
  beforeAfter: BA[];
  results: string[];
};

export default function CaseStudyDetail() {
  const { slug } = useParams();
  // For demo we ignore slug and show example.json. Later, map slug -> content file.
  const cs = data as unknown as CS;

  return (
    <article className="section max-w-4xl">
      <SEO title={cs.title} desc="Case study by Markopsengine" />

      {/* Breadcrumb */}
      <div className="mb-4 text-sm text-[var(--text)]/60">
        <Link to="/case-studies" className="underline underline-offset-4 decoration-white/10 hover:decoration-white/30">
          Case Studies
        </Link>{" "}
        / <span className="text-[var(--text)]/80">{cs.client.industry}</span>
      </div>

      {/* Title + Metrics */}
      <header className="mb-6">
        <h1 className="section-title leading-tight">
          <span className="text-gradient">{cs.title}</span>
        </h1>
        <motion.div
          className="mt-4 flex flex-wrap gap-2"
          initial="hidden"
          animate="show"
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.06 } } }}
        >
          {cs.heroMetrics.map((m) => (
            <motion.span
              key={m}
              variants={{ hidden: { opacity: 0, y: 10 }, show: { opacity: 1, y: 0, transition: { duration: 0.25 } } }}
              className="px-3 py-1.5 text-xs rounded-full bg-surface-neon text-[var(--text)]/90 border border-white/10"
            >
              {m}
            </motion.span>
          ))}
        </motion.div>

        <p className="mt-3 text-[var(--text)]/70">
          Client: {cs.client.industry}
          {cs.client.size ? <span> • {cs.client.size}</span> : null}
        </p>
      </header>

      {/* Two-column intro: Problem / Solution summary */}
      <div className="grid gap-6 md:grid-cols-2">
        <RichCard>
          <h2 className="font-semibold text-lg mb-2">Problem</h2>
          <p className="text-[var(--text)]/80">{cs.problem}</p>
        </RichCard>

        <RichCard>
          <h2 className="font-semibold text-lg mb-2">Solution snapshot</h2>
          <ul className="grid gap-2 text-sm text-[var(--text)]/80">
            {cs.solution.slice(0, 3).map((s) => (
              <li key={s} className="flex items-start gap-2">
                <span
                  className="mt-[6px] inline-block h-1.5 w-1.5 rounded-full"
                  style={{
                    background: "linear-gradient(90deg, var(--accent-purple), var(--accent-blue))",
                  }}
                  aria-hidden
                />
                <span>{s}</span>
              </li>
            ))}
          </ul>
        </RichCard>
      </div>

      {/* Implementation */}
      <section className="mt-8 grid gap-6 md:grid-cols-2">
        <RichCard>
          <h2 className="font-semibold text-lg mb-2">Implementation — Stack</h2>
          <p className="text-sm text-[var(--text)]/75">
            {cs.implementation.stack.join(", ")}
          </p>
        </RichCard>

        <RichCard>
          <h2 className="font-semibold text-lg mb-2">Implementation — Steps</h2>
          <ol className="list-decimal pl-6 space-y-1 text-sm text-[var(--text)]/80">
            {cs.implementation.steps.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ol>
        </RichCard>
      </section>

      {/* Before → After table */}
      <section className="mt-8">
        <RichCard className="p-0 overflow-hidden">
          <div className="p-6">
            <h2 className="font-semibold text-lg">Before → After</h2>
            <p className="text-sm text-[var(--text)]/70 mt-1">
              Key metrics impacted by the build.
            </p>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full text-sm">
              <thead>
                <tr className="text-left text-[var(--text)]/85">
                  <th className="py-3 pl-6 pr-6">Metric</th>
                  <th className="py-3 pr-6">Before</th>
                  <th className="py-3 pr-6">After</th>
                </tr>
              </thead>
              <tbody>
                {cs.beforeAfter.map((r, idx) => (
                  <tr key={r.metric} className={idx === 0 ? "border-t border-white/10" : "border-t border-white/10"}>
                    <td className="py-3 pl-6 pr-6">{r.metric}</td>
                    <td className="py-3 pr-6 text-[var(--text)]/80">{r.before}</td>
                    <td className="py-3 pr-6">
                      <span className="px-2 py-1 rounded-full text-xs text-white"
                        style={{
                          background:
                            "linear-gradient(90deg, var(--accent-purple), var(--accent-blue))",
                        }}>
                        {r.after}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </RichCard>
      </section>

      {/* Results */}
      <section className="mt-8">
        <RichCard>
          <h2 className="font-semibold text-lg mb-2">Results</h2>
          <ul className="list-disc pl-6 space-y-1 text-[var(--text)]/80">
            {cs.results.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        </RichCard>
      </section>

      {/* CTA */}
      <div className="mt-10">
        <div className="border-gradient rounded-xl p-8 text-center bg-surface-neon">
          <p className="text-sm text-[var(--text)]/80">
            Want similar results? Let’s map quick wins for your stack.
          </p>
          <a href="/#book" className="btn-neon mt-4 inline-flex justify-center">
            Book a free audit
          </a>
        </div>
      </div>
    </article>
  );
}
