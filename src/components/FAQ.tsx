// src/components/FAQ.tsx
import { useId, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import RichCard from "@/components/RichCard";

type QA = [q: string, a: string];

export default function FAQ({
  items = [
    ["How fast can we start?","Discovery same week; first build usually within 10–14 days."],
    ["What tools do you support?","GoHighLevel, HubSpot, Twilio, Zapier/Make, Asana, Notion, Slack and more."],
    ["Do you handle handoff to humans?","Yes—warm transfer routes or ticket escalation with context."],
  ],
  title = "FAQ",
}: { items?: QA[]; title?: string }) {
  return (
    <section className="section">
      <h2 className="section-title mb-6">{title}</h2>
      <div className="space-y-3">
        {items.map(([q, a], i) => (
          <Item key={q} q={q} a={a} index={i} />
        ))}
      </div>
    </section>
  );
}

function Item({ q, a, index }: { q: string; a: string; index: number }) {
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion();
  const contentId = useId();

  return (
    <RichCard>
      <button
        type="button"
        className="w-full text-left flex items-center justify-between gap-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-[rgba(167,139,250,.45)] rounded-md"
        onClick={() => setOpen(v => !v)}
        aria-expanded={open}
        aria-controls={contentId}
      >
        <span className="font-medium">{q}</span>
        <motion.span
          aria-hidden
          className="text-[var(--text)]/70 select-none"
          initial={false}
          animate={{ rotate: open ? 90 : 0 }}
          transition={{ duration: 0.18 }}
        >
          ▸
        </motion.span>
      </button>

      {/* Content: animate height only if motion allowed.
         Fallback renders instantly so nothing is ever "stuck invisible". */}
      <AnimatePresence initial={false}>
        {open && (
          reduce ? (
            <div id={contentId} className="mt-3">
              <p className="text-sm text-[var(--text)]/75">{a}</p>
            </div>
          ) : (
            <motion.div
              id={contentId}
              key="content"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25, ease: [0.2, 0.8, 0.2, 1] }}
              className="overflow-hidden"
            >
              <div className="mt-3">
                <p className="text-sm text-[var(--text)]/75">{a}</p>
              </div>
            </motion.div>
          )
        )}
      </AnimatePresence>
    </RichCard>
  );
}

