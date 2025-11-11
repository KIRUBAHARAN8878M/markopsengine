//src/lib/seo.tsx
import { useLocation } from "react-router-dom";

export function SEO({ title, desc }: { title: string; desc?: string }) {
  const { pathname, search } = useLocation();
  const href =
    typeof window !== "undefined"
      ? `${window.location.origin}${pathname}${search}`
      : pathname + search;

  return (
    <>
      <title>{title} • Markopsengine</title>
      {desc && <meta name="description" content={desc} />}
      <meta name="theme-color" content="#7C3AED" />
      <link rel="canonical" href={href} />
    </>
  );
}
