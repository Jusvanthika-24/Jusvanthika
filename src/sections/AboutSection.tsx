import { Compass, Layers, Sparkles } from 'lucide-react';
import { Reveal } from '../components/Reveal';
import { SectionHeading } from '../components/SectionHeading';
import { PROFILE_DATA } from '../data/profile';

const ICON_MAP = {
  Compass,
  Layers,
  Sparkles,
} as const;

export function AboutSection() {
  return (
    <section
      id="about"
      aria-label="About Me"
      className="border-b border-theme-ink/10 bg-theme-deep py-20 sm:py-24 lg:py-28 transition-colors duration-300"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          index="01"
          eyebrow="About"
          title="How I think about building software."
        />

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Personal Story Column */}
          <Reveal className="lg:col-span-6 flex flex-col justify-between rounded-2xl border border-theme-ink/10 bg-theme-soft p-7 sm:p-9 shadow-card">
            <div className="space-y-5">
              <p className="font-display text-2xl sm:text-3xl leading-snug text-theme-ink">
                Curious about how clear interfaces and dependable systems come together.
              </p>

              <div className="space-y-4 border-t border-theme-ink/10 pt-5">
                {PROFILE_DATA.aboutStory.map((paragraph) => (
                  <p
                    key={paragraph}
                    className="text-[15px] sm:text-base leading-relaxed text-theme-muted"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>
          </Reveal>

          {/* Approach Principles Column */}
          <div className="lg:col-span-6 flex flex-col gap-4">
            {PROFILE_DATA.aboutPrinciples.map((item, idx) => {
              const Icon = ICON_MAP[item.iconName];

              return (
                <Reveal key={item.id} delay={idx * 0.07}>
                  <article className="group rounded-2xl border border-theme-ink/10 bg-theme-soft/85 p-6 shadow-card transition-colors duration-300 hover:border-theme-accent/50 hover:bg-theme-soft">
                    <div className="flex items-start gap-4">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-theme-accent/35 bg-theme-deep text-theme-accent transition-colors group-hover:border-theme-accent group-hover:bg-theme-accent group-hover:text-theme-accent-ink">
                        <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                      </div>
                      <div className="space-y-1.5">
                        <h3 className="font-display text-2xl font-semibold text-theme-ink">
                          {item.title}
                        </h3>
                        <p className="text-sm leading-relaxed text-theme-muted">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
