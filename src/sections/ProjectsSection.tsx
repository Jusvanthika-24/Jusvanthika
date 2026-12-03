import { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  Sparkles,
} from 'lucide-react';
import { ProjectMockupFrame } from '../components/ProjectMockupFrame';
import { Reveal } from '../components/Reveal';
import { SectionHeading } from '../components/SectionHeading';
import { PROJECTS_DATA } from '../data/projects';

export function ProjectsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const prefersReducedMotion = useReducedMotion();

  const total = PROJECTS_DATA.length;
  const activeProject = PROJECTS_DATA[activeIndex];

  const goToIndex = (nextIdx: number) => {
    const normalized = (nextIdx + total) % total;
    setDirection(nextIdx >= activeIndex ? 1 : -1);
    setActiveIndex(normalized);
  };

  const slideVariants = prefersReducedMotion
    ? {
        enter: { opacity: 1 },
        center: { opacity: 1 },
        exit: { opacity: 1 },
      }
    : {
        enter: (dir: number) => ({
          x: dir > 0 ? 48 : -48,
          opacity: 0,
        }),
        center: {
          x: 0,
          opacity: 1,
        },
        exit: (dir: number) => ({
          x: dir > 0 ? -48 : 48,
          opacity: 0,
        }),
      };

  return (
    <section
      id="projects"
      aria-label="Project Showcase"
      className="border-b border-theme-ink/10 bg-theme-deep py-20 sm:py-24 lg:py-28 transition-colors duration-300"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Header + Carousel Controls */}
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            index="03"
            eyebrow="Projects"
            title="Selected builds."
          />

          <Reveal className="flex items-center gap-3 self-start md:self-auto">
            <span className="mr-2 font-mono text-xs tracking-widest text-theme-muted">
              <span className="text-theme-ink font-medium">
                {activeProject.indexLabel}
              </span>{' '}
              / 0{total}
            </span>
            <button
              type="button"
              onClick={() => goToIndex(activeIndex - 1)}
              aria-label="Previous project"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-theme-ink/15 bg-theme-soft text-theme-ink transition-colors hover:border-theme-accent hover:text-theme-accent"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => goToIndex(activeIndex + 1)}
              aria-label="Next project"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-theme-ink/15 bg-theme-soft text-theme-ink transition-colors hover:border-theme-accent hover:text-theme-accent"
            >
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </Reveal>
        </div>

        {/* Horizontal Project Selector Strip */}
        <div
          role="tablist"
          aria-label="Project selector"
          className="mt-10 flex gap-2.5 overflow-x-auto pb-2"
        >
          {PROJECTS_DATA.map((project, idx) => {
            const isSelected = idx === activeIndex;
            return (
              <button
                key={project.slug}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => goToIndex(idx)}
                className={`group relative shrink-0 rounded-full border px-4 py-2 text-left text-xs font-medium transition-all ${
                  isSelected
                    ? 'border-theme-accent bg-theme-accent text-theme-accent-ink'
                    : 'border-theme-ink/12 bg-theme-soft/80 text-theme-muted hover:border-theme-accent/50 hover:text-theme-ink'
                }`}
              >
                <span
                  className={`mr-2 font-mono ${
                    isSelected ? 'text-theme-accent-ink/75' : 'text-theme-accent'
                  }`}
                >
                  {project.indexLabel}
                </span>
                <span>{project.title}</span>
              </button>
            );
          })}
        </div>

        {/* Interactive Horizontal Carousel Stage */}
        <div
          className="mt-6 overflow-hidden rounded-3xl border border-theme-ink/12 bg-theme-soft shadow-editorial"
          onKeyDown={(e) => {
            if (e.key === 'ArrowRight') goToIndex(activeIndex + 1);
            if (e.key === 'ArrowLeft') goToIndex(activeIndex - 1);
          }}
        >
          <AnimatePresence mode="wait" custom={direction}>
            <motion.article
              key={activeProject.slug}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
              drag={prefersReducedMotion ? false : 'x'}
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.15}
              onDragEnd={(_, info) => {
                if (info.offset.x < -60) goToIndex(activeIndex + 1);
                else if (info.offset.x > 60) goToIndex(activeIndex - 1);
              }}
              className="group grid grid-cols-1 gap-8 p-6 sm:p-8 lg:grid-cols-12 lg:items-center lg:gap-10 lg:p-10"
            >
              {/* Mockup Column */}
              <div className="min-w-0 lg:col-span-6">
                <ProjectMockupFrame
                  slug={activeProject.slug}
                  indexLabel={activeProject.indexLabel}
                  title={activeProject.title}
                  category={activeProject.category}
                  mockupUrl={activeProject.mockupUrl}
                  mockupAlt={activeProject.mockupAlt}
                />
              </div>

              {/* Project Narrative Column */}
              <div className="min-w-0 lg:col-span-6">
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.18em] text-theme-accent">
                      <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                      {activeProject.category}
                    </span>
                    <span className="font-mono text-xs text-theme-muted">
                      Project {activeProject.indexLabel}
                    </span>
                  </div>

                  <div>
                    <h3 className="font-display text-3xl sm:text-4xl font-semibold text-theme-ink">
                      {activeProject.title}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-theme-accent">
                      {activeProject.tagline}
                    </p>
                  </div>

                  <p className="text-[15px] leading-relaxed text-theme-muted">
                    {activeProject.cardSummary}
                  </p>

                  {/* Scope Tags */}
                  <div className="flex flex-wrap gap-2 pt-1">
                    {activeProject.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-theme-ink/15 bg-theme-deep px-3 py-1 text-xs font-medium text-theme-ink"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.article>
          </AnimatePresence>

          {/* Bottom Carousel Progress & Dots */}
          <div className="flex items-center justify-between border-t border-theme-ink/10 bg-theme-elevated px-6 py-4 sm:px-10">
            <div className="flex items-center gap-2">
              {PROJECTS_DATA.map((project, idx) => (
                <button
                  key={project.slug}
                  type="button"
                  onClick={() => goToIndex(idx)}
                  aria-label={`Show project ${project.title}`}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    idx === activeIndex
                      ? 'w-8 bg-theme-accent'
                      : 'w-2 bg-theme-ink/20 hover:bg-theme-ink/45'
                  }`}
                />
              ))}
            </div>
            <p className="hidden sm:block font-mono text-[11px] text-theme-muted">
              Swipe, use arrow keys, or select a project above
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}
