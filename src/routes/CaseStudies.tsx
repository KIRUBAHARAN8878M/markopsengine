import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { SEO } from "@/lib/seo";
import RichCard from "@/components/RichCard";
import { motion } from "framer-motion";

type Item = {
  slug: string;
  title: string;
  result: string;
  tags: string[];
  excerpt: string;
};

export default function CaseStudies() {
  // You can add more items later; we keep the existing one wired to your detail page.
  const items: Item[] = useMemo(
    () => [
      {
        slug: "voice-agent-home-services",
        title: "Voice Agent cut missed calls by 63% (Home services)",
        result: "-63% missed calls • +28% bookings • 2-week build",
        tags: ["Voice Agent", "Twilio", "GHL", "Home Services"],
        excerpt:
          "24/7 AI call handling with warm transfer, calendar booking, and CRM auto-logging.",
      },
    ],
    []
  );

  const allTags = useMemo<string[]>(
    () =>
      Array.from(
        new Set(items.flatMap((i) => i.tags))
      ).sort((a, b) => a.localeCompare(b)),
    [items]
  );

  const [q, setQ] = useState("");
  const [tag, setTag] = useState<string | null>(null);

  const filtered = items.filter((i) => {
    const matchQ =
      !q ||
      i.title.toLowerCase().includes(q.toLowerCase()) ||
      i.excerpt.toLowerCase().includes(q.toLowerCase());
    const matchTag = !tag || i.tags.includes(tag);
    return matchQ && matchTag;
  });

  return (
    <section className="section">
      <SEO
        title="Case Studies"
        desc="Real automations and AI agents delivered by Markopsengine."
      />

      {/* Header */}
      <div className="mb-6">
        <h1 className="section-title">Case Studies</h1>
        <p className="mt-2 text-[var(--text)]/75 max-w-2xl">
          Playbooks from real builds. Voice agents, assistants, and CRM
          automations that erase busywork.
        </p>
      </div>

      {/* Controls */}
      <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        {/* Search */}
        <div className="relative md:w-[420px]">
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search by title, tool, or outcome…"
            className="w-full rounded-xl border border-white/10 bg-surface-neon px-4 py-3 text-sm text-[var(--text)] placeholder:text-[var(--text)]/45 focus:outline-none focus:ring-2 focus:ring-[rgba(167,139,250,.45)]"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 rounded-full"
            style={{
              background:
                "radial-gradient(closest-side, rgba(167,139,250,.8), rgba(96,165,250,.8))",
              filter: "blur(6px)",
              opacity: 0.6,
            }}
          />
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setTag(null)}
            className={
              "px-3 py-1.5 text-xs rounded-full transition " +
              (tag === null
                ? "text-white btn-gradient"
                : "bg-surface-neon text-[var(--text)]/80 hover:text-[var(--text)]")
            }
          >
            All
          </button>
          {allTags.map((t) => (
            <button
              key={t}
              onClick={() => setTag((prev) => (prev === t ? null : t))}
              className={
                "px-3 py-1.5 text-xs rounded-full transition " +
                (tag === t
                  ? "text-white btn-gradient"
                  : "bg-surface-neon text-[var(--text)]/80 hover:text-[var(--text)]")
              }
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      {/* Grid */}
      <motion.div
        className="grid md:grid-cols-2 gap-6"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.15 }}
        variants={{ hidden: {}, show: { transition: { staggerChildren: 0.08 } } }}
      >
        {filtered.map((i) => (
          <motion.div
            key={i.slug}
            variants={{
              hidden: { opacity: 0, y: 14 },
              show: { opacity: 1, y: 0, transition: { duration: 0.28 } },
            }}
          >
            <Link to={`/case-studies/${i.slug}`} className="block group">
              <RichCard className="p-6">
                {/* Top row: title + result */}
                <div className="flex items-start justify-between gap-4">
                  <h3 className="font-semibold text-[var(--text)] leading-snug group-hover:text-accent transition">
                    {i.title}
                  </h3>
                  <span className="chip bg-surface-neon text-[var(--text)]/80">
                    Read
                  </span>
                </div>

                <p className="mt-2 text-sm text-[var(--text)]/70">{i.result}</p>
                <p className="mt-3 text-sm text-[var(--text)]/70">{i.excerpt}</p>

                {/* Tags */}
                <div className="mt-4 flex flex-wrap gap-2">
                  {i.tags.map((t) => (
                    <span
                      key={t}
                      className="px-2.5 py-1 text-[11px] rounded-full bg-surface-neon text-[var(--text)]/75"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </RichCard>
            </Link>
          </motion.div>
        ))}
      </motion.div>

      {/* Empty state */}
      {filtered.length === 0 && (
        <div className="mt-10">
          <div className="border-gradient rounded-xl p-8 text-center bg-surface-neon">
            <p className="text-sm text-[var(--text)]/80">
              No matches found. Try a different keyword or clear the filter.
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
