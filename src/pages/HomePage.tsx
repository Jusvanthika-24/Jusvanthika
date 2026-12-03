import { HeroSection } from '../sections/HeroSection';
import { AboutSection } from '../sections/AboutSection';
import { SkillsSection } from '../sections/SkillsSection';
import { ProjectsSection } from '../sections/ProjectsSection';
import { ExperienceSection } from '../sections/ExperienceSection';
import { EducationCertificationsSection } from '../sections/EducationCertificationsSection';
import { ContactSection } from '../sections/ContactSection';
import type { SectionId } from '../types/portfolio';

interface HomePageProps {
  onNavigate: (id: SectionId) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  return (
    <main id="main-content">
      <HeroSection onNavigate={onNavigate} />
      <AboutSection />
      <SkillsSection />
      <ProjectsSection />
      <ExperienceSection />
      <EducationCertificationsSection />
      <ContactSection />
    </main>
  );
}
