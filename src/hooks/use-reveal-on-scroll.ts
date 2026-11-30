import { useEffect } from 'react';

// Sections rise into place as they enter the viewport. The hidden state is
// added by this hook at runtime, never in the markup, so without JS, without
// IntersectionObserver, or under prefers-reduced-motion the page simply
// renders fully visible.
export const useRevealOnScroll = (selector = 'main section[id]') => {
  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches) return;

    const sections = Array.from(document.querySelectorAll<HTMLElement>(selector));
    if (sections.length === 0) return;

    sections.forEach((section) => section.classList.add('will-reveal'));

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add('is-revealed');
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: '0px 0px -10% 0px', threshold: 0.05 }
    );
    sections.forEach((section) => observer.observe(section));

    return () => {
      observer.disconnect();
      sections.forEach((section) => section.classList.remove('will-reveal', 'is-revealed'));
    };
  }, [selector]);
};
