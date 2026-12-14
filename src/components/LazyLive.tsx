import { lazy, Suspense, useEffect, useRef, useState } from "react";

// The news feed (and with it supabase-js) and the webring load when they near the viewport.
const Live = lazy(() => import("./WesternWebring"));

const LazyLive = () => {
  const ref = useRef<HTMLElement>(null);
  const [load, setLoad] = useState(() => window.location.hash === "#live");

  useEffect(() => {
    const node = ref.current;
    if (load || !node) return;
    const observer = new IntersectionObserver(([entry]) => entry.isIntersecting && setLoad(true), {
      rootMargin: "600px 0px",
    });
    observer.observe(node);
    return () => observer.disconnect();
  }, [load]);

  const placeholder = <section ref={ref} id="live" aria-label="Around the league" className="min-h-[36rem]" />;

  return load ? (
    <Suspense fallback={placeholder}>
      <Live />
    </Suspense>
  ) : (
    placeholder
  );
};

export default LazyLive;
