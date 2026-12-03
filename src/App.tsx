import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig } from 'framer-motion';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { PROJECTS_DATA } from './data/projects';
import { useActiveSection } from './hooks/useActiveSection';
import { useTheme } from './hooks/useTheme';
import { HomePage } from './pages/HomePage';
import { ProjectDetailPage } from './pages/ProjectDetailPage';
import type { ProjectItem, SectionId } from './types/portfolio';

function getProjectFromHash(): ProjectItem | null {
  const hash = window.location.hash;
  if (!hash.startsWith('#project/')) return null;
  const slug = hash.replace('#project/', '');
  return PROJECTS_DATA.find((p) => p.slug === slug) ?? null;
}

export function App() {
  const activeSection = useActiveSection();
  const { theme, toggleTheme } = useTheme();
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(() =>
    getProjectFromHash()
  );

  useEffect(() => {
    const onHashChange = () => {
      setSelectedProject(getProjectFromHash());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleNavigate = useCallback((id: SectionId) => {
    setSelectedProject(null);
    if (window.location.hash.startsWith('#project/')) {
      window.history.replaceState(null, '', `#${id}`);
    }
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleSelectProject = useCallback((project: ProjectItem) => {
    setSelectedProject(project);
    window.history.pushState(null, '', `#project/${project.slug}`);
  }, []);

  const handleCloseProject = useCallback(() => {
    setSelectedProject(null);
    window.history.replaceState(null, '', '#projects');
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen w-full overflow-x-clip bg-theme-deep text-theme-ink flex flex-col transition-colors duration-300">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-full focus:bg-theme-accent focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-theme-accent-ink"
        >
          Skip to main content
        </a>

        <Navbar
          activeSection={activeSection}
          onNavigate={handleNavigate}
          theme={theme}
          onToggleTheme={toggleTheme}
        />

        <div className="flex-1 min-w-0 w-full">
          <HomePage onNavigate={handleNavigate} />
        </div>

        <Footer onNavigate={handleNavigate} />

        <AnimatePresence>
          {selectedProject && (
            <ProjectDetailPage
              key={selectedProject.slug}
              project={selectedProject}
              onClose={handleCloseProject}
              onSelectProject={handleSelectProject}
            />
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}

export default App;
