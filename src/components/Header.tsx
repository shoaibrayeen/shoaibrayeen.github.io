
import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import ThemeToggle from './ThemeToggle';
import { NAV_SECTIONS, SECTION_IDS } from '@/lib/sections';
import { useActiveSection } from '@/hooks/use-active-section';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const activeId = useActiveSection(SECTION_IDS);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    element?.scrollIntoView({ behavior: 'smooth' });
    setIsMenuOpen(false);
  };

  // Solid once scrolled, and whenever the mobile menu is open — an open menu
  // over a transparent header reads as text on top of the hero.
  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled || isMenuOpen ? 'bg-white/90 dark:bg-slate-900/90 backdrop-blur-md shadow-lg' : 'bg-transparent'
    }`}>
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between gap-4">
          <h1 className="text-xl xl:text-2xl font-bold bg-gradient-to-r from-stone-700 to-amber-700 dark:from-stone-200 dark:to-amber-400 bg-clip-text text-transparent whitespace-nowrap">
            Mohd Shoaib Rayeen
          </h1>

          <div className="flex items-center gap-2 md:gap-5">
            {/* Desktop Navigation — the item for the section in view is marked
                current and underlined, so the nav doubles as a position
                indicator on a long page. */}
            <nav className="hidden xl:flex items-center gap-4">
              {NAV_SECTIONS.map((item) => {
                const isActive = item.id === activeId;
                return (
                  <button
                    key={item.id}
                    onClick={() => scrollToSection(item.id)}
                    aria-current={isActive ? 'true' : undefined}
                    className={`relative text-[13px] font-medium transition-colors duration-200 py-1 ${
                      isActive
                        ? 'text-amber-700 dark:text-amber-400'
                        : 'text-gray-700 hover:text-amber-700 dark:text-gray-300 dark:hover:text-amber-400'
                    }`}
                  >
                    {item.label}
                    <span
                      aria-hidden="true"
                      className={`absolute left-0 -bottom-0.5 h-0.5 rounded-full bg-gradient-to-r from-stone-600 to-amber-600 dark:from-stone-300 dark:to-amber-400 transition-all duration-300 ${
                        isActive ? 'w-full opacity-100' : 'w-0 opacity-0'
                      }`}
                    />
                  </button>
                );
              })}
            </nav>

            <ThemeToggle />

            {/* Mobile Menu Button */}
            <button
              className="xl:hidden p-2"
              aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="xl:hidden mt-4 pb-4">
            {NAV_SECTIONS.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                aria-current={item.id === activeId ? 'true' : undefined}
                className={`block w-full text-left py-2 text-sm font-medium transition-colors duration-200 ${
                  item.id === activeId
                    ? 'text-amber-700 dark:text-amber-400'
                    : 'text-gray-700 hover:text-amber-700 dark:text-gray-300 dark:hover:text-amber-400'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>
        )}
      </div>
    </header>
  );
};

export default Header;
