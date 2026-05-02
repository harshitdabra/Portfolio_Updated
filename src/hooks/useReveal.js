import { useEffect, useRef, useState } from "react";

/**
 * useReveal — returns a ref and a boolean `visible`.
 * Attach the ref to any DOM element; `visible` flips to true
 * once that element enters the viewport.
 *
 * @param {number} threshold  — 0–1, fraction of element visible before triggering
 */
export function useReveal(threshold = 0.08) {
  const ref     = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          obs.disconnect();
        }
      },
      { threshold }
    );

    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);

  return { ref, visible };
}
