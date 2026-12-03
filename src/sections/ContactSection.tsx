import {
  ExternalLink,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';
import { Reveal } from '../components/Reveal';
import { SectionHeading } from '../components/SectionHeading';
import { PROFILE_DATA } from '../data/profile';

export function ContactSection() {
  const github = PROFILE_DATA.socials.find((social) => social.id === 'github');
  const linkedin = PROFILE_DATA.socials.find((social) => social.id === 'linkedin');

  const contactItems = [
    {
      label: 'Email',
      value: PROFILE_DATA.email,
      href: `mailto:${PROFILE_DATA.email}`,
      icon: Mail,
    },
    {
      label: 'Phone',
      value: PROFILE_DATA.phone,
      href: `tel:${PROFILE_DATA.phone}`,
      icon: Phone,
    },
    {
      label: 'Location',
      value: PROFILE_DATA.location,
      href: null,
      icon: MapPin,
    },
  ];

  return (
    <section
      id="contact"
      aria-label="Contact"
      className="bg-theme-surface py-20 transition-colors duration-300 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          index="06"
          eyebrow="Contact"
          title="Get in touch."
          align="center"
        />

        <Reveal delay={0.1} className="mx-auto mt-12 max-w-5xl">
          <div className="rounded-3xl border border-theme-ink/10 bg-theme-soft p-5 shadow-card sm:p-8 lg:p-10">
            <ul
              aria-label="Contact information"
              className="grid grid-cols-1 gap-4 sm:grid-cols-6 lg:grid-cols-3"
            >
              {contactItems.map((item) => {
                const Icon = item.icon;
                return (
                  <li
                    key={item.label}
                    className={`group flex h-full min-h-[196px] flex-col items-center justify-center rounded-2xl border border-theme-ink/10 bg-theme-deep/85 p-5 text-center transition-all duration-300 hover:-translate-y-1 hover:border-theme-accent/50 hover:bg-theme-deep hover:shadow-[0_0_28px_rgba(185,164,245,0.12)] sm:col-span-3 lg:col-span-1 ${
                      item.label === 'Location' ? 'sm:col-start-2 lg:col-start-auto' : ''
                    }`}
                  >
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-theme-accent/30 bg-theme-soft text-theme-accent transition-all duration-300 group-hover:border-theme-accent group-hover:bg-theme-accent group-hover:text-theme-accent-ink">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="mt-4 font-mono text-[11px] uppercase tracking-[0.18em] text-theme-muted">
                      {item.label}
                    </span>
                    {item.href ? (
                      <a
                        href={item.href}
                        className="mt-2 block max-w-full break-all text-center text-sm font-medium text-theme-ink transition-colors duration-200 hover:text-theme-accent"
                      >
                        {item.value}
                      </a>
                    ) : (
                      <p className="mt-2 text-sm font-medium text-theme-ink">
                        {item.value}
                      </p>
                    )}
                  </li>
                );
              })}
            </ul>

            <nav
              aria-label="Social profiles"
              className="mt-7 flex flex-wrap justify-center gap-3 border-t border-theme-ink/10 pt-6"
            >
              {linkedin && (
                <a
                  href={linkedin.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-w-[10rem] items-center justify-center gap-2.5 rounded-full border border-theme-ink/12 bg-theme-deep px-5 py-3 text-sm font-medium text-theme-ink transition-all duration-200 hover:-translate-y-0.5 hover:border-theme-accent hover:text-theme-accent hover:shadow-[0_0_22px_rgba(185,164,245,0.12)]"
                >
                  <Linkedin className="h-4 w-4 text-theme-accent" aria-hidden="true" />
                  <span>LinkedIn</span>
                  <ExternalLink className="h-3.5 w-3.5 text-theme-muted" aria-hidden="true" />
                </a>
              )}
              {github && (
                <a
                  href={github.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-w-[10rem] items-center justify-center gap-2.5 rounded-full border border-theme-ink/12 bg-theme-deep px-5 py-3 text-sm font-medium text-theme-ink transition-all duration-200 hover:-translate-y-0.5 hover:border-theme-accent hover:text-theme-accent hover:shadow-[0_0_22px_rgba(185,164,245,0.12)]"
                >
                  <Github className="h-4 w-4 text-theme-accent" aria-hidden="true" />
                  <span>GitHub</span>
                  <ExternalLink className="h-3.5 w-3.5 text-theme-muted" aria-hidden="true" />
                </a>
              )}
            </nav>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
