import { useEffect } from 'react';

// A deep link (/#achievements) arriving from another page: the browser tries
// to scroll to the fragment while the document is still empty — React has not
// rendered the section yet — and gives up. Once the page has mounted, do the
// scroll ourselves. Instant, not smooth: the visitor asked for that section,
// not a tour of the page. scroll-margin-top keeps it clear of the sticky bars.
export const useScrollToHash = () => {
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (!id) return;
    const target = document.getElementById(id);
    if (!target) return;
    const frame = window.requestAnimationFrame(() => target.scrollIntoView());
    return () => window.cancelAnimationFrame(frame);
  }, []);
};
