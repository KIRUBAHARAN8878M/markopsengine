//src/components/Footer.tsx
import { Link } from "react-router-dom";

export default function Footer() {
  const base =
    "relative inline-block text-sm text-[var(--text)]/80 hover:text-[var(--text)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[rgba(167,139,250,.45)] rounded-[6px] px-0.5";
  const link = `${base} link-neon`; // uses your global gradient-underline helper

  return (
    <footer className="mt-16" role="contentinfo">
      {/* subtle top glow */}
      <div
        aria-hidden
        className="h-[2px] w-full"
        style={{
          background:
            "linear-gradient(90deg, transparent, rgba(167,139,250,.5), rgba(96,165,250,.5), transparent)",
        }}
      />

      <div className="border-t border-white/10 bg-[rgba(13,19,39,0.45)] backdrop-blur">
        <div className="section py-12">
          <div className="grid gap-10 md:grid-cols-4">
            {/* Brand */}
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div
                  className="h-9 w-9 rounded-xl"
                  style={{
                    background:
                      "linear-gradient(45deg, var(--accent-purple), var(--accent-blue))",
                    boxShadow: "var(--glow-1)",
                  }}
                  aria-hidden="true"
                />
                <span className="font-display text-lg font-semibold text-accent">
                  Markopsengine
                </span>
              </div>
              <p className="text-sm text-[var(--text)]/70 max-w-xs">
                Marketing Operations Engine — AI agents, workflows, and
                integrations that erase busywork.
              </p>
            </div>

            {/* Quick Links */}
            <div className="space-y-3">
              <h4 className="text-sm font-semibold text-[var(--text)]/90">
                Quick links
              </h4>
              <nav className="flex flex-col gap-2">
                <Link to="/services" className={link}>
                  Services
                </Link>
                <Link to="/case-studies" className={link}>
                  Case studies
                </Link>
                <Link to="/pricing" className={link}>
                  Pricing
                </Link>
                <Link to="/about" className={link}>
                  About
                </Link>
                <Link to="/contact" className={link}>
                  Contact
                </Link>
              </nav>
            </div>

            {/* Services */}
            <div className="space-y-3">
              <h4 className="text-sm font-semibold text-[var(--text)]/90">
                Services
              </h4>
              <nav className="flex flex-col gap-2">
                <Link to="/services/voice-agents" className={link}>
                  Voice Agents
                </Link>
                <Link to="/services/ai-assistants" className={link}>
                  AI Assistants
                </Link>
                <Link to="/services/crm-ops" className={link}>
                  CRM &amp; Ops Automation
                </Link>
                <Link to="/services/integrations" className={link}>
                  Integrations
                </Link>
              </nav>
            </div>

            {/* Contact */}
            <div className="space-y-3">
              <h4 className="text-sm font-semibold text-[var(--text)]/90">
                Get in touch
              </h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <a
                    href="mailto:hello@markopsengine.com"
                    className={link}
                    rel="noopener noreferrer"
                  >
                    hello@markopsengine.com
                  </a>
                </li>
                <li>
                  <a href="#book" className={link}>
                    Book a free audit
                  </a>
                </li>
              </ul>

              {/* Social row (text-only) */}
              <div className="mt-4 flex gap-4 text-sm">
                <a
                  href="#"
                  className={link}
                  aria-label="LinkedIn"
                  rel="noopener noreferrer"
                >
                  LinkedIn
                </a>
                <a
                  href="#"
                  className={link}
                  aria-label="Twitter/X"
                  rel="noopener noreferrer"
                >
                  X
                </a>
                <a
                  href="#"
                  className={link}
                  aria-label="YouTube"
                  rel="noopener noreferrer"
                >
                  YouTube
                </a>
              </div>
            </div>
          </div>

          {/* bottom bar */}
          <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 md:flex-row">
            <p className="text-xs text-[var(--text)]/60">
              © {new Date().getFullYear()} Markopsengine — All rights reserved.
            </p>
            <div className="flex items-center gap-4 text-xs">
              <a href="#" className={link}>
                Privacy
              </a>
              <a href="#" className={link}>
                Terms
              </a>
              <button
                onClick={() =>
                  window.scrollTo({ top: 0, behavior: "smooth" })
                }
                className="btn-neon px-4 py-2 text-xs"
                aria-label="Back to top"
              >
                Back to top
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
