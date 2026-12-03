import { Calendar } from 'lucide-react';
import { Reveal } from '../components/Reveal';
import { SectionHeading } from '../components/SectionHeading';
import { INTERNSHIPS_DATA } from '../data/experience';

export function ExperienceSection() {
  return (
    <section
      id="experience"
      aria-label="Internship Experience"
      className="border-b border-theme-ink/10 bg-theme-surface py-20 sm:py-24 lg:py-28 transition-colors duration-300"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          index="04"
          eyebrow="Experience"
          title="Internships & practical training."
        />

        {/* Vertical Timeline */}
        <div className="relative mt-14 pl-7 sm:pl-10">
          {/* Continuous vertical hairline */}
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-2.5 sm:left-3.5 w-px bg-gradient-to-b from-theme-accent via-theme-ink/20 to-transparent"
          />

          <div className="space-y-8">
            {INTERNSHIPS_DATA.map((item, idx) => (
              <Reveal key={item.id} delay={idx * 0.06} className="relative">
                {/* Timeline Marker */}
                <span
                  aria-hidden="true"
                  className="absolute -left-7 sm:-left-10 top-6 flex h-5 w-5 sm:h-7 sm:w-7 items-center justify-center rounded-full border border-theme-accent bg-theme-deep"
                >
                  <span className="h-2 w-2 rounded-full bg-theme-accent" />
                </span>

                <article className="group rounded-2xl border border-theme-ink/10 bg-theme-soft p-6 sm:p-7 transition-colors duration-300 hover:border-theme-accent/50 shadow-card">
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <h3 className="font-display text-2xl sm:text-3xl font-semibold text-theme-ink">
                        {item.role}
                      </h3>
                      <p className="mt-1 text-sm font-medium text-theme-accent">
                        {item.organization}
                      </p>
                    </div>

                    <div className="inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-theme-ink/15 bg-theme-deep px-3.5 py-1.5 font-mono text-xs text-theme-muted">
                      <Calendar className="h-3.5 w-3.5 text-theme-accent" aria-hidden="true" />
                      <span>{item.period}</span>
                    </div>
                  </div>

                  <ul className="mt-5 space-y-2.5 border-t border-theme-ink/10 pt-4">
                    {item.points.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-3 text-sm leading-relaxed text-theme-muted"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-theme-accent/80"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
