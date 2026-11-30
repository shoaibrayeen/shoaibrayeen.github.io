import { useEffect, useState } from 'react';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import SkillBand from '@/components/SkillBand';
import ScrollProgress from '@/components/ScrollProgress';
import SectionTabs from '@/components/SectionTabs';
import About from '@/components/About';
import Experience from '@/components/Experience';
import Projects from '@/components/Projects';
import Skills from '@/components/Skills';
import Education from '@/components/Education';
import Achievements from '@/components/Achievements';
import Hobbies from '@/components/Hobbies';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import { useRevealOnScroll } from '@/hooks/use-reveal-on-scroll';
import { useScrollToHash } from '@/hooks/use-scroll-to-hash';

// One scrolling page. Order is deliberate: the story runs intro → who →
// where → what → how → background → recognition → human, and Contact closes
// it, so the page ends once instead of twice.
const Index = () => {
  const [isLoaded, setIsLoaded] = useState(false);
  // Hero and the key-skills band are above the fold on load — animating
  // them in would just delay the first paint.
  useRevealOnScroll('main section[id]:not(#home):not(#key-skills)');
  useScrollToHash();

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  return (
    <div className={`min-h-screen transition-opacity duration-1000 ${isLoaded ? 'opacity-100' : 'opacity-0'}`}>
      <ScrollProgress />
      <Header />
      <main className="pb-14">
        <Hero />
        <SkillBand />
        <SectionTabs />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Education />
        <Achievements />
        <Hobbies />
        <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
