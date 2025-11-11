// src/routes/Contact.tsx
import { useState, FormEvent } from "react";
import { SEO } from "@/lib/seo";
import RichCard from "@/components/RichCard";
import MagneticButton from "@/components/MagneticButton";
import { motion } from "framer-motion";

export default function Contact() {
  const [status, setStatus] = useState<"idle" | "ok" | "err">("idle");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("idle");
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());

    try {
      // TODO: replace with your endpoint (e.g., /api/contact or Zapier/Make webhook)
      // await fetch("/api/contact", { method: "POST", body: JSON.stringify(data) });
      await new Promise((r) => setTimeout(r, 700)); // demo
      setStatus("ok");
      form.reset();
    } catch {
      setStatus("err");
    }
  }

  const variants = {
    hidden: { opacity: 0, y: 14 },
    show: { opacity: 1, y: 0, transition: { duration: 0.28 } },
  };

  return (
    <section className="section">
      <SEO title="Contact" desc="Contact Markopsengine" />

      <div className="mb-6">
        <h1 className="section-title">Contact</h1>
        <p className="mt-2 text-[var(--text)]/75 max-w-2xl">
          Tell us about your stack and goals—get a quick plan with timelines and
          outcomes.
        </p>
      </div>

      <motion.div
        className="grid gap-6 md:grid-cols-2"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        variants={{ hidden: {}, show: { transition: { staggerChildren: 0.08 } } }}
      >
        {/* Info card */}
        <motion.div variants={variants}>
          <RichCard>
            <h2 className="font-semibold text-lg mb-3">How we can help</h2>
            <ul className="space-y-2 text-sm text-[var(--text)]/80">
              <li className="flex items-start gap-2">
                <Dot /> AI voice agents with warm transfer & calendar booking
              </li>
              <li className="flex items-start gap-2">
                <Dot /> Assistants for support & ops (summaries, triage, routing)
              </li>
              <li className="flex items-start gap-2">
                <Dot /> CRM & workflow automation (nudges, dedupe, hygiene)
              </li>
              <li className="flex items-start gap-2">
                <Dot /> Integrations: GHL, HubSpot, Twilio, Zapier/Make, Slack
              </li>
            </ul>

            <div className="mt-6 grid grid-cols-2 gap-3 text-sm">
              <Info label="Email" value="hello@markopsengine.com" href="mailto:hello@markopsengine.com" />
              <Info label="Book" value="Free audit" href="#book" />
              <Info label="Timezone" value="IST (UTC+5:30)" />
              <Info label="Response" value="< 24 hours" />
            </div>
          </RichCard>
        </motion.div>

        {/* Form */}
        <motion.div variants={variants}>
          <RichCard className="p-0">
            <div className="p-6 border-b border-white/10">
              <h2 className="font-semibold text-lg">Tell us a bit about you</h2>
              <p className="text-sm text-[var(--text)]/70 mt-1">
                We’ll reply with a quick plan & timeline.
              </p>
            </div>

            <form className="p-6 space-y-4" onSubmit={onSubmit}>
              <Field name="name" label="Name" required />
              <Field name="email" label="Email" type="email" required />
              <Select
                name="need"
                label="What do you need?"
                options={[
                  "Voice Agent",
                  "AI Assistant",
                  "CRM & Ops Automation",
                  "Integrations",
                ]}
              />
              <Textarea name="message" label="Message" rows={4} />

              <div className="flex items-center justify-between pt-2">
                <p className="text-xs text-[var(--text)]/60">
                  By sending, you agree to our privacy policy.
                </p>
                <MagneticButton type="submit">Send message</MagneticButton>
              </div>

              {status === "ok" && (
                <p className="text-sm text-accent mt-2">
                  ✅ Thanks! We’ll get back within 24 hours.
                </p>
              )}
              {status === "err" && (
                <p className="text-sm text-red-400 mt-2">
                  Something went wrong. Please try again.
                </p>
              )}
            </form>
          </RichCard>
        </motion.div>
      </motion.div>
    </section>
  );
}

/* ---------- small presentational helpers ---------- */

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

function Info({
  label,
  value,
  href,
}: {
  label: string;
  value: string;
  href?: string;
}) {
  const el = (
    <span className="text-[var(--text)]/85">
      {value}
    </span>
  );
  return (
    <div>
      <p className="text-[10px] uppercase tracking-wide text-[var(--text)]/55">
        {label}
      </p>
      {href ? (
        <a className="underline decoration-white/10 underline-offset-4 hover:decoration-white/30" href={href}>
          {el}
        </a>
      ) : (
        el
      )}
    </div>
  );
}

function Field({
  name,
  label,
  type = "text",
  required,
}: {
  name: string;
  label: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <div className="relative">
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        placeholder=" "
        className="peer w-full rounded-xl border border-white/10 bg-surface-neon px-3 py-3 text-sm text-[var(--text)] placeholder-transparent outline-none focus:ring-2 focus:ring-[rgba(167,139,250,.45)]"
      />
      <label
        htmlFor={name}
        className="pointer-events-none absolute left-3 top-2 text-xs text-[var(--text)]/60
                   transition-all duration-200
                   peer-placeholder-shown:top-3.5 peer-placeholder-shown:text-sm
                   peer-focus:top-2 peer-focus:text-xs"
      >
        {label}
      </label>
    </div>
  );
}

function Select({
  name,
  label,
  options,
}: {
  name: string;
  label: string;
  options: string[];
}) {
  return (
    <div className="relative">
      <select
        id={name}
        name={name}
        className="w-full rounded-xl border border-white/10 bg-surface-neon px-3 py-3 text-sm text-[var(--text)] outline-none focus:ring-2 focus:ring-[rgba(167,139,250,.45)]"
        defaultValue={options[0]}
      >
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
      <label
        htmlFor={name}
        className="absolute left-3 -top-2 px-1 text-[10px] bg-[#0d1327] text-[var(--text)]/60"
        style={{ borderRadius: 6 }}
      >
        {label}
      </label>
    </div>
  );
}

function Textarea({
  name,
  label,
  rows = 4,
}: {
  name: string;
  label: string;
  rows?: number;
}) {
  return (
    <div className="relative">
      <textarea
        id={name}
        name={name}
        rows={rows}
        placeholder=" "
        className="peer w-full rounded-xl border border-white/10 bg-surface-neon px-3 py-3 text-sm text-[var(--text)] placeholder-transparent outline-none focus:ring-2 focus:ring-[rgba(167,139,250,.45)]"
      />
      <label
        htmlFor={name}
        className="pointer-events-none absolute left-3 top-2 text-xs text-[var(--text)]/60
                   transition-all duration-200
                   peer-placeholder-shown:top-3.5 peer-placeholder-shown:text-sm
                   peer-focus:top-2 peer-focus:text-xs"
      >
        {label}
      </label>
    </div>
  );
}
