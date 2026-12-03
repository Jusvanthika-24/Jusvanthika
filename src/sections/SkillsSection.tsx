import { motion, useReducedMotion } from 'framer-motion';
import { Bot, Database, Layout, Network, Terminal, Users, Wrench } from 'lucide-react';
import { Reveal } from '../components/Reveal';
import { SectionHeading } from '../components/SectionHeading';
import { SKILL_CATEGORIES } from '../data/skills';

const SKILL_ICON_MAP = {
  Terminal,
  Layout,
  Database,
  Wrench,
  Network,
  Bot,
  Users,
} as const;

export function SkillsSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="skills"
      aria-label="Technical Skills"
      className="border-b border-theme-ink/10 bg-theme-surface py-20 sm:py-24 lg:py-28 transition-colors duration-300"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          index="02"
          eyebrow="Skills"
          title="Technologies & tools."
        />

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SKILL_CATEGORIES.map((category, idx) => {
            const Icon = SKILL_ICON_MAP[category.iconName];
            const isLastOdd = idx === SKILL_CATEGORIES.length - 1;

            return (
              <Reveal
                key={category.id}
                delay={idx * 0.05}
                className={isLastOdd ? 'sm:col-span-2 lg:col-span-3' : ''}
              >
                <motion.article
                  whileHover={prefersReducedMotion ? undefined : { y: -4 }}
                  transition={{ duration: 0.25, ease: 'easeOut' }}
                  className="group h-full rounded-2xl border border-theme-ink/10 bg-theme-soft p-6 sm:p-7 transition-colors duration-300 hover:border-theme-accent/50 shadow-card"
                >
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3.5">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-theme-accent/35 bg-theme-deep text-theme-accent transition-colors duration-300 group-hover:border-theme-accent group-hover:bg-theme-accent group-hover:text-theme-accent-ink">
                        <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                      </div>
                      <h3 className="font-display text-2xl font-semibold text-theme-ink">
                        {category.title}
                      </h3>
                    </div>
                    <span className="font-mono text-xs text-theme-muted/70">
                      0{idx + 1}
                    </span>
                  </div>

                  <ul
                    aria-label={`${category.title} skills`}
                    className="mt-5 flex flex-wrap gap-2"
                  >
                    {category.items.map((skill) => (
                      <li
                        key={skill}
                        className="rounded-full border border-theme-ink/12 bg-theme-deep/85 px-3.5 py-1.5 text-xs font-medium text-theme-ink transition-colors duration-200 group-hover:border-theme-accent/35 hover:border-theme-accent hover:text-theme-accent"
                      >
                        {skill}
                      </li>
                    ))}
                  </ul>
                </motion.article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
