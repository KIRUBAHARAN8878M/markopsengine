// src/components/Navbar.tsx
import { Link, NavLink } from "react-router-dom";
import clsx from "clsx";

export default function Navbar() {
  const base =
    "relative inline-block px-0.5 py-1 text-sm transition focus:outline-none " +
    "focus-visible:ring-2 focus-visible:ring-[rgba(167,139,250,.45)] rounded-[6px] " +
    "text-[var(--text)]/85 hover:text-[var(--text)]";

  const underline =
    "after:absolute after:left-0 after:-bottom-1 after:h-[2px] after:w-0 " +
    "after:bg-gradient-to-r after:from-[var(--accent-purple)] after:to-[var(--accent-blue)] " +
    "after:transition-all after:duration-300 hover:after:w-full";

  // active state: gradient text + full underline
  const active =
    "text-transparent bg-clip-text bg-gradient-to-r from-[var(--accent-purple)] to-[var(--accent-blue)] " +
    "after:w-full";

  return (
    <header className="sticky top-0 z-50 backdrop-blur bg-[rgba(13,19,39,0.45)] border-b border-white/10">
      <div className="container-px flex h-16 items-center justify-between">
        {/* Brand */}
        <Link
          to="/"
          className="flex items-center gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-[rgba(167,139,250,.45)] rounded-xl"
        >
          <div
            className="h-8 w-8 rounded-xl"
            style={{
              background:
                "linear-gradient(45deg, var(--accent-purple), var(--accent-blue))",
              boxShadow: "var(--glow-1)",
            }}
            aria-hidden="true"
          />
          <span className="font-display font-semibold text-accent">
            Markopsengine
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8">
          {[
            ["Services", "/services"],
            ["Case Studies", "/case-studies"],
            ["Pricing", "/pricing"],
            ["About", "/about"],
            ["Contact", "/contact"],
          ].map(([label, href]) => (
            <NavLink
              key={href}
              to={href}
              className={({ isActive }: { isActive: boolean }) =>
                clsx(base, underline, isActive && active)
              }
              // NOTE: NavLink sets aria-current="page" automatically when active.
            >
              {label}
            </NavLink>
          ))}
        </nav>

        {/* CTA */}
        <div className="hidden sm:flex items-center gap-3">
          <a href="#book" className="btn-neon">
            Book a free audit
          </a>
        </div>
      </div>
    </header>
  );
}
