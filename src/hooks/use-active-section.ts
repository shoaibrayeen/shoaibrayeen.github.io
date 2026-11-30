import { useEffect, useState } from 'react';

// Scroll-spy: reports which section id is currently the "current" one, so the
// header nav can highlight it. Uses IntersectionObserver against a band across
// the middle of the viewport, which is steadier than measuring offsets on
// every scroll event.
export const useActiveSection = (ids: readonly string[], fallback = ids[0]) => {
  const [activeId, setActiveId] = useState<string>(fallback);

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;

    const visible = new Map<string, number>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) visible.set(entry.target.id, entry.intersectionRatio);
          else visible.delete(entry.target.id);
        }
        if (visible.size === 0) return;
        // Whichever observed section shows the most of itself wins; ties go to
        // the one earliest in the page, matching reading order.
        const best = ids
          .filter((id) => visible.has(id))
          .reduce((a, b) => ((visible.get(b) ?? 0) > (visible.get(a) ?? 0) ? b : a));
        setActiveId(best);
      },
      { rootMargin: '-45% 0px -45% 0px', threshold: [0, 0.25, 0.5, 1] }
    );

    const observed = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    observed.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, [ids]);

  return activeId;
};
