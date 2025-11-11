// src/components/LogoMarquee.tsx
import { useMemo } from "react";

const brands = ["Tuskr","Celoxis","HubSpot","Twilio","Zapier","Make","Asana","Notion"];

export default function LogoMarquee(){
  const items = useMemo(()=> [...brands, ...brands], []);
  return (
    <div className="section -mt-6">
      <div className="border-gradient rounded-xl overflow-hidden bg-surface-neon">
        <div className="px-6 py-4 text-center">
          <p className="text-sm text-[var(--text)]/75">Trusted tools we integrate with</p>
        </div>
        <div className="relative overflow-hidden">
          <div className="absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-[#0d1327] to-transparent pointer-events-none" />
          <div className="absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-[#0d1327] to-transparent pointer-events-none" />
          <div className="flex gap-10 py-6 animate-[marquee_22s_linear_infinite]">
            {items.map((b, i)=>(
              <div key={i} className="shrink-0 text-[var(--text)]/70 font-medium">
                {b}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
