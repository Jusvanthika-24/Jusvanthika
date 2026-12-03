import { useEffect } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  X,
} from 'lucide-react';
import { ProjectMockupFrame } from '../components/ProjectMockupFrame';
import { PROJECTS_DATA } from '../data/projects';
import { useBodyScrollLock } from '../hooks/useBodyScrollLock';
import type { ProjectItem } from '../types/portfolio';

interface ProjectDetailPageProps {
  project: ProjectItem;
  onClose: () => void;
  onSelectProject: (project: ProjectItem) => void;
}

export function ProjectDetailPage({
  project,
  onClose,
  onSelectProject,
}: ProjectDetailPageProps) {
  const prefersReducedMotion = useReducedMotion();
  useBodyScrollLock(true);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  const currentIndex = PROJECTS_DATA.findIndex((p) => p.slug === project.slug);
  const prevProject =
    PROJECTS_DATA[(currentIndex - 1 + PROJECTS_DATA.length) % PROJECTS_DATA.length];
  const nextProject = PROJECTS_DATA[(currentIndex + 1) % PROJECTS_DATA.length];

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-detail-title"
      initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0 }}
      transition={{ duration: 0.25 }}
      className="fixed inset-0 z-50 overflow-y-auto bg-theme-deep/95 backdrop-blur-md"
    >
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        exit={prefersReducedMotion ? undefined : { opacity: 0, y: 16 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className="mx-auto min-h-screen max-w-5xl px-5 py-8 sm:px-8 sm:py-12"
      >
        {/* Top Bar */}
        <div className="flex items-center justify-between border-b border-theme-ink/10 pb-5">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-2 rounded-full border border-theme-ink/15 bg-theme-soft px-4 py-2 text-xs font-medium text-theme-ink transition-colors hover:border-theme-accent hover:text-theme-accent"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to Portfolio</span>
          </button>

          <span className="hidden sm:inline font-mono text-xs uppercase tracking-[0.2em] text-theme-muted">
            Project {project.indexLabel}
          </span>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-theme-ink/15 bg-theme-soft text-theme-ink transition-colors hover:border-theme-accent hover:text-theme-accent"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Main Project Content */}
        <div className="mt-8 space-y-10">
          <div className="space-y-3">
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-theme-accent">
              {project.category}
            </p>
            <h1
              id="project-detail-title"
              className="font-display text-4xl sm:text-5xl font-semibold tracking-tight text-theme-ink"
            >
              {project.title}
            </h1>
            <p className="text-lg text-theme-muted">{project.tagline}</p>
          </div>

          <ProjectMockupFrame
            slug={project.slug}
            indexLabel={project.indexLabel}
            title={project.title}
            category={project.category}
            mockupUrl={project.mockupUrl}
            mockupAlt={project.mockupAlt}
          />

          <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
            {/* Problem & Solution */}
            <div className="md:col-span-7 space-y-6">
              <div className="rounded-2xl border border-theme-ink/10 bg-theme-soft p-6 sm:p-7 shadow-card">
                <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-theme-accent">
                  The Problem
                </span>
                <p className="mt-3 text-[15px] leading-relaxed text-theme-muted">
                  {project.problem}
                </p>
              </div>

              <div className="rounded-2xl border border-theme-ink/10 bg-theme-soft p-6 sm:p-7 shadow-card">
                <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-theme-accent">
                  The Solution
                </span>
                <p className="mt-3 text-[15px] leading-relaxed text-theme-muted">
                  {project.solution}
                </p>
              </div>
            </div>

            {/* Sidebar: Contribution, Outcome & Tags */}
            <aside className="md:col-span-5">
              <div className="rounded-2xl border border-theme-ink/10 bg-theme-soft p-6 shadow-card space-y-4">
                <div>
                  <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-theme-accent">
                    Contribution
                  </span>
                  <p className="mt-2 text-sm leading-relaxed text-theme-muted">
                    {project.contribution}
                  </p>
                </div>

                <div className="border-t border-theme-ink/10 pt-4">
                  <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-theme-accent">
                    Status &amp; Outcome
                  </span>
                  <p className="mt-2 text-sm leading-relaxed text-theme-muted">
                    {project.outcome}
                  </p>
                </div>

                <div className="border-t border-theme-ink/10 pt-4">
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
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
            </aside>
          </div>

          {/* Prev / Next Project Navigation */}
          <div className="flex flex-col gap-3 border-t border-theme-ink/10 pt-8 sm:flex-row sm:items-center sm:justify-between">
            <button
              type="button"
              onClick={() => onSelectProject(prevProject)}
              className="group flex items-center gap-3 rounded-2xl border border-theme-ink/12 bg-theme-soft px-5 py-3.5 text-left transition-colors hover:border-theme-accent"
            >
              <ArrowLeft
                className="h-4 w-4 text-theme-accent transition-transform group-hover:-translate-x-1"
                aria-hidden="true"
              />
              <div>
                <p className="font-mono text-[10px] uppercase tracking-widest text-theme-muted">
                  Previous Project
                </p>
                <p className="text-sm font-semibold text-theme-ink">
                  {prevProject.title}
                </p>
              </div>
            </button>

            <button
              type="button"
              onClick={() => onSelectProject(nextProject)}
              className="group flex items-center justify-end gap-3 rounded-2xl border border-theme-ink/12 bg-theme-soft px-5 py-3.5 text-right transition-colors hover:border-theme-accent"
            >
              <div>
                <p className="font-mono text-[10px] uppercase tracking-widest text-theme-muted">
                  Next Project
                </p>
                <p className="text-sm font-semibold text-theme-ink">
                  {nextProject.title}
                </p>
              </div>
              <ArrowRight
                className="h-4 w-4 text-theme-accent transition-transform group-hover:translate-x-1"
                aria-hidden="true"
              />
            </button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
