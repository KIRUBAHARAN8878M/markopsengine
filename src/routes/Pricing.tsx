// src/routes/Pricing.tsx
import { SEO } from "@/lib/seo";
import RichCard from "@/components/RichCard";

export default function Pricing(){
  const tiers = [
    { name:"Starter", price:"$1,500 setup", bullets:["Implementation pack","Video walkthrough","14-day support"] },
    { name:"Growth",  price:"from $1,200/mo", bullets:["Automation ops","Alerting","Weekly improvements"], featured:true },
    { name:"Custom",  price:"scoped",        bullets:["Complex builds","SLAs","Priority support"] },
  ];

  return (
    <section className="section">
      <SEO title="Pricing" desc="Simple pricing for automation and AI builds." />
      <h1 className="section-title mb-8">Pricing</h1>

      <div className="grid md:grid-cols-3 gap-6">
        {tiers.map(t=>(
          <RichCard
            key={t.name}
            className={t.featured ? "ring-1 ring-[rgba(167,139,250,.35)]" : ""}
          >
            {/* neon pill (not using .chip) */}
            <div className="mb-3 flex justify-center">
              <span
                className={
                  "relative z-10 inline-flex items-center rounded-full px-3 py-1 text-xs " +
                  (t.featured
                    ? "text-white"
                    : "text-[var(--text)]/85")
                }
                style={{
                  background: t.featured
                    ? "linear-gradient(90deg, var(--accent-purple), var(--accent-blue))"
                    : "rgba(255,255,255,0.06)",
                  boxShadow: t.featured
                    ? "0 0 24px rgba(167,139,250,.35)"
                    : "inset 0 0 0 1px rgba(255,255,255,0.08)",
                  border: t.featured ? "1px solid transparent" : "1px solid rgba(255,255,255,0.12)"
                }}
              >
                {t.featured ? "Most popular" : "Plan"}
              </span>
            </div>

            <h3 className="font-semibold text-lg">{t.name}</h3>
            <p className="mt-1 text-[var(--text)]/85">{t.price}</p>

            <ul className="mt-4 space-y-1">
              {t.bullets.map(b=>(
                <li key={b} className="text-sm text-[var(--text)]/75">• {b}</li>
              ))}
            </ul>

            <a href="/#book" className="btn-neon mt-6 inline-flex justify-center">
              {t.featured ? "Choose Growth" : "Get started"}
            </a>
          </RichCard>
        ))}
      </div>
    </section>
  );
}
