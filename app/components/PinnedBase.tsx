"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/** Pins its content so the next section can slide over it. Content taller than the screen pins at its bottom edge, so nothing is covered before it was seen. */
export default function PinnedBase({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [top, setTop] = useState(0);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const measure = () => setTop(Math.min(0, window.innerHeight - node.offsetHeight));
    const observer = new ResizeObserver(measure);
    observer.observe(node);
    window.addEventListener("resize", measure);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  return (
    <div ref={ref} className="sticky z-10" style={{ top }}>
      {children}
    </div>
  );
}
