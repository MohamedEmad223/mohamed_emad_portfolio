import { useState, useEffect, useRef } from "react";

/* Returns [ref, inView]. `inView` tracks whether the referenced element is
 * currently on screen — used to pause video and WebGL work when it is not. */
export function useInView(threshold = 0.08) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  return [ref, inView];
}
