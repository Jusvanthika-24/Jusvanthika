import { Award, GraduationCap } from 'lucide-react';
import { Reveal } from '../components/Reveal';
import { SectionHeading } from '../components/SectionHeading';
import { CERTIFICATIONS_DATA } from '../data/certifications';
import { EDUCATION_DATA } from '../data/education';

export function EducationCertificationsSection() {
  return (
    <section
      id="credentials"
      aria-label="Education and Certifications"
      className="border-b border-theme-ink/10 bg-theme-deep py-20 sm:py-24 lg:py-28 transition-colors duration-300"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          index="05"
          eyebrow="Background"
          title="Education & certifications."
        />

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Education Column */}
          <div className="lg:col-span-6 space-y-4">
            <div className="flex items-center gap-2.5 pb-1">
              <GraduationCap className="h-4.5 w-4.5 text-theme-accent" aria-hidden="true" />
              <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-theme-muted">
                Education
              </h3>
            </div>

            {EDUCATION_DATA.map((edu, idx) => (
              <Reveal key={edu.id} delay={idx * 0.08}>
                <article
                  className={`rounded-2xl border p-6 shadow-card transition-colors ${
                    edu.isPrimary
                      ? 'border-theme-accent/45 bg-theme-soft'
                      : 'border-theme-ink/10 bg-theme-soft/75 hover:border-theme-accent/40'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-xs text-theme-accent">
                      {edu.period}
                    </span>
                    <span className="rounded-full border border-theme-ink/15 bg-theme-deep px-3 py-1 font-mono text-xs text-theme-ink">
                      {edu.metricLabel}: {edu.metricValue}
                    </span>
                  </div>

                  <h4 className="mt-3 font-display text-2xl font-semibold leading-snug text-theme-ink">
                    {edu.degree}
                  </h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-theme-muted">
                    {edu.institution}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>

          {/* Certifications Column */}
          <div className="lg:col-span-6 space-y-4">
            <div className="flex items-center gap-2.5 pb-1">
              <Award className="h-4.5 w-4.5 text-theme-accent" aria-hidden="true" />
              <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-theme-muted">
                Certifications
              </h3>
            </div>

            <div className="grid grid-cols-1 gap-3.5">
              {CERTIFICATIONS_DATA.map((cert, idx) => (
                <Reveal key={cert.id} delay={idx * 0.06}>
                  <article className="flex items-center justify-between gap-4 rounded-2xl border border-theme-ink/10 bg-theme-soft/85 px-6 py-5 shadow-card transition-colors duration-200 hover:border-theme-accent/50 hover:bg-theme-soft">
                    <div className="space-y-1">
                      <h4 className="font-display text-xl sm:text-2xl font-semibold text-theme-ink">
                        {cert.title}
                      </h4>
                      <p className="text-sm text-theme-muted">{cert.issuer}</p>
                    </div>
                    <span className="font-mono text-xs text-theme-muted/70">
                      0{idx + 1}
                    </span>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
