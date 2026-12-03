import { useEffect, useState } from 'react';
import type { SectionId } from '../types/portfolio';

const SECTION_IDS: SectionId[] = [
  'home',
  'about',
  'skills',
  'projects',
  'experience',
  'contact',
];

/**
 * Tracks the currently visible top-level section for active navigation highlighting.
 */
export function useActiveSection(): SectionId {
  const [activeSection, setActiveSection] = useState<SectionId>('home');

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const offset = 140;

      if (scrollY < 100) {
        setActiveSection('home');
        return;
      }

      let current: SectionId = 'home';
      for (const id of SECTION_IDS) {
        const element = document.getElementById(id);
        if (!element) continue;
        const top = element.offsetTop - offset;
        if (scrollY >= top) {
          current = id;
        }
      }

      // Ensure bottom of page highlights Contact cleanly
      if (
        window.innerHeight + scrollY >=
        document.documentElement.scrollHeight - 40
      ) {
        current = 'contact';
      }

      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  return activeSection;
}
