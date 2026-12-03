import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDown, ArrowRight, Github, Linkedin, MapPin } from 'lucide-react';
import { EditorialPortraitFrame } from '../components/EditorialPortraitFrame';
import { PROFILE_DATA } from '../data/profile';
import type { SectionId } from '../types/portfolio';

interface HeroSectionProps {
  onNavigate: (id: SectionId) => void;
}

export function HeroSection({ onNavigate }: HeroSectionProps) {
  const prefersReducedMotion = useReducedMotion();
  const github = PROFILE_DATA.socials.find((s) => s.id === 'github');
  const linkedin = PROFILE_DATA.socials.find((s) => s.id === 'linkedin');

  const fadeUp = (delay: number) =>
    prefersReducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: 20 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] },
        };

  return (
    <section
      id="home"
      aria-label="Hero"
      className="relative overflow-hidden border-b border-theme-ink/10 bg-theme-deep pt-12 pb-20 sm:pt-16 sm:pb-24 lg:pt-20 lg:pb-28 transition-colors duration-300"
    >
      {/* Subtle architectural grid backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 editorial-grid-bg opacity-60"
      />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Editorial Copy Column */}
          <div className="min-w-0 lg:col-span-7 space-y-8">
            <motion.div
              {...fadeUp(0.05)}
              className="inline-flex flex-wrap items-center gap-3 rounded-full border border-theme-ink/15 bg-theme-soft px-4 py-1.5 text-xs text-theme-muted"
            >
              <span className="inline-flex items-center gap-1.5 font-medium text-theme-ink">
                <span className="h-2 w-2 rounded-full bg-theme-accent" aria-hidden="true" />
                {PROFILE_DATA.displayName}
              </span>
              <span aria-hidden="true" className="text-theme-ink/25">
                |
              </span>
              <span className="inline-flex items-center gap-1">
                <MapPin className="h-3.5 w-3.5 text-theme-accent" aria-hidden="true" />
                {PROFILE_DATA.location}
              </span>
            </motion.div>

            <motion.div {...fadeUp(0.12)} className="space-y-5">
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-theme-accent">
                {PROFILE_DATA.subtitle}
              </p>

              <h1 className="font-display text-[2.35rem] leading-[1.05] font-semibold tracking-tight text-theme-ink sm:text-5xl md:text-6xl lg:text-[4.4rem]">
                Turning ideas into{' '}
                <span className="italic font-medium text-theme-accent">
                  meaningful
                </span>{' '}
                digital experiences.
              </h1>
            </motion.div>

            {/* Primary Actions */}
            <motion.div
              {...fadeUp(0.22)}
              className="flex flex-wrap items-center gap-4 pt-1"
            >
              <button
                type="button"
                onClick={() => onNavigate('projects')}
                className="group inline-flex items-center gap-2.5 rounded-full bg-theme-accent px-6 py-3.5 text-sm font-semibold text-theme-accent-ink transition-all duration-200 hover:bg-theme-accent-hover active:scale-[0.98]"
              >
                <span>Explore My Work</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('about')}
                className="inline-flex items-center gap-2 rounded-full border border-theme-ink/20 bg-theme-soft/80 px-6 py-3.5 text-sm font-medium text-theme-ink transition-colors duration-200 hover:border-theme-accent hover:text-theme-accent active:scale-[0.98]"
              >
                <span>About Me</span>
              </button>
            </motion.div>

            {/* Social Links */}
            <motion.div
              {...fadeUp(0.3)}
              className="flex flex-wrap items-center gap-6 border-t border-theme-ink/10 pt-6"
            >
              {github && (
                <a
                  href={github.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2.5 text-sm text-theme-muted transition-colors hover:text-theme-ink"
                >
                  <span className="flex h-9 w-9 items-center justify-center rounded-full border border-theme-ink/15 bg-theme-soft text-theme-ink transition-colors group-hover:border-theme-accent group-hover:text-theme-accent">
                    <Github className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block text-[11px] font-mono uppercase tracking-wider text-theme-muted/85">
                      GitHub
                    </span>
                    <span className="font-medium text-theme-ink group-hover:text-theme-accent">
                      {github.handle}
                    </span>
                  </span>
                </a>
              )}

              {linkedin && (
                <a
                  href={linkedin.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2.5 text-sm text-theme-muted transition-colors hover:text-theme-ink"
                >
                  <span className="flex h-9 w-9 items-center justify-center rounded-full border border-theme-ink/15 bg-theme-soft text-theme-ink transition-colors group-hover:border-theme-accent group-hover:text-theme-accent">
                    <Linkedin className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block text-[11px] font-mono uppercase tracking-wider text-theme-muted/85">
                      LinkedIn
                    </span>
                    <span className="font-medium text-theme-ink group-hover:text-theme-accent">
                      {linkedin.handle}
                    </span>
                  </span>
                </a>
              )}
            </motion.div>
          </div>

          {/* Editorial Portrait Column */}
          <div className="min-w-0 lg:col-span-5">
            <EditorialPortraitFrame
              portraitUrl={PROFILE_DATA.portraitUrl}
              alt={PROFILE_DATA.portraitAlt}
            />
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="mt-14 flex justify-center lg:mt-16">
          <button
            type="button"
            onClick={() => onNavigate('about')}
            aria-label="Scroll to About section"
            className="group inline-flex flex-col items-center gap-2 text-xs font-mono uppercase tracking-[0.22em] text-theme-muted transition-colors hover:text-theme-accent"
          >
            <span>Scroll</span>
            <motion.span
              animate={prefersReducedMotion ? undefined : { y: [0, 5, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
              className="flex h-8 w-8 items-center justify-center rounded-full border border-theme-ink/15 bg-theme-soft/80 group-hover:border-theme-accent/60"
            >
              <ArrowDown className="h-3.5 w-3.5 text-theme-accent" aria-hidden="true" />
            </motion.span>
          </button>
        </div>
      </div>
    </section>
  );
}
