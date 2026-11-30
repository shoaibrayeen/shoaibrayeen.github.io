import { useEffect, useRef } from 'react';
import { NAV_SECTIONS, SECTION_IDS } from '@/lib/sections';
import { useActiveSection } from '@/hooks/use-active-section';

// The section index: a sticky tab bar directly under the hero. It is a jump
// bar, not a pane switcher — every section is on the page, so a tab scrolls to
// its section and the bar keeps marking where you are as you read on.
const SectionTabs = () => {
  const activeId = useActiveSection(SECTION_IDS);
  const navRef = useRef<HTMLElement>(null);

  // Keep the current tab in view inside the bar itself (matters on phones,
  // where the row scrolls horizontally). This scrolls the bar's own overflow
  // only — scrollIntoView would also drag the page toward the bar, which on a
  // fresh load pulled the viewport 250px down past the hero.
  useEffect(() => {
    const nav = navRef.current;
    const current = nav?.querySelector<HTMLElement>(`[data-tab="${activeId}"]`);
    if (!nav || !current) return;
    const left = Math.max(0, current.offsetLeft - (nav.clientWidth - current.offsetWidth) / 2);
    if (typeof nav.scrollTo === 'function') nav.scrollTo({ left, behavior: 'smooth' });
    else nav.scrollLeft = left;
  }, [activeId]);

  const goTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div
      id="section-tabs"
      className="sticky top-[60px] md:top-[68px] z-40 bg-white/85 dark:bg-slate-900/85 backdrop-blur-md border-b border-gray-200 dark:border-slate-800"
    >
      <div className="container mx-auto px-6">
        <nav
          ref={navRef}
          aria-label="Sections"
          className="flex gap-1.5 overflow-x-auto py-2.5 -mx-1 px-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {NAV_SECTIONS.map((section) => {
            const isActive = section.id === activeId;
            return (
              <button
                key={section.id}
                type="button"
                data-tab={section.id}
                onClick={() => goTo(section.id)}
                aria-current={isActive ? 'true' : undefined}
                className={`shrink-0 px-3.5 py-1.5 rounded-full text-[13px] font-semibold transition-colors duration-200 ${
                  isActive
                    ? 'bg-gradient-to-r from-stone-700 to-amber-700 text-white shadow-sm'
                    : 'text-gray-600 hover:text-amber-700 hover:bg-stone-100 dark:text-gray-300 dark:hover:text-amber-400 dark:hover:bg-slate-800'
                }`}
              >
                {section.label}
              </button>
            );
          })}
        </nav>
      </div>
    </div>
  );
};

export default SectionTabs;
