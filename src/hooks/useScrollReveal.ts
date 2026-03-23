import { useEffect, useRef } from 'react';

export function useScrollReveal(staggerDelay = 100) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const fadeEls = el.querySelectorAll('.fade-up');
            fadeEls.forEach((child, i) => {
              setTimeout(() => child.classList.add('visible'), i * staggerDelay);
            });
            // Also handle the container itself
            if (el.classList.contains('fade-up')) {
              el.classList.add('visible');
            }
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [staggerDelay]);

  return ref;
}
