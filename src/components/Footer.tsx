import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';
import { NAV_ITEMS } from '../data/navigation';
import { PROFILE_DATA } from '../data/profile';
import type { SectionId } from '../types/portfolio';

interface FooterProps {
  onNavigate: (id: SectionId) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const github = PROFILE_DATA.socials.find((s) => s.id === 'github');
  const linkedin = PROFILE_DATA.socials.find((s) => s.id === 'linkedin');

  return (
    <footer className="border-t border-theme-ink/10 bg-theme-footer transition-colors duration-300">
      <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-14">
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          {/* Identity */}
          <div className="space-y-2">
            <p className="font-display text-2xl font-semibold text-theme-ink">
              {PROFILE_DATA.fullName}
            </p>
            <p className="text-sm text-theme-muted">
              {PROFILE_DATA.subtitle} · {PROFILE_DATA.location}
            </p>
          </div>

          {/* Navigation Links */}
          <nav aria-label="Footer Navigation" className="flex flex-wrap gap-x-6 gap-y-2">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(item.id);
                }}
                className="text-sm text-theme-muted transition-colors hover:text-theme-accent"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Social Links & Back to top */}
          <div className="flex flex-wrap items-center gap-3">
            {github && (
              <a
                href={github.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Profile"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-theme-ink/15 bg-theme-soft text-theme-ink transition-colors hover:border-theme-accent hover:text-theme-accent"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
              </a>
            )}
            {linkedin && (
              <a
                href={linkedin.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-theme-ink/15 bg-theme-soft text-theme-ink transition-colors hover:border-theme-accent hover:text-theme-accent"
              >
                <Linkedin className="h-4 w-4" aria-hidden="true" />
              </a>
            )}
            <a
              href={`mailto:${PROFILE_DATA.email}`}
              aria-label="Send Email"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-theme-ink/15 bg-theme-soft text-theme-ink transition-colors hover:border-theme-accent hover:text-theme-accent"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="ml-2 inline-flex items-center gap-2 rounded-full border border-theme-accent/35 bg-theme-soft px-4 py-2 text-xs font-medium text-theme-ink transition-colors hover:border-theme-accent hover:bg-theme-accent hover:text-theme-accent-ink"
            >
              <span>Back to Top</span>
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-theme-ink/10 pt-6 text-xs text-theme-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {PROFILE_DATA.fullName}. All rights reserved.
          </p>
          <p className="font-mono text-[11px] tracking-wider text-theme-muted/80">
            Crafted with React, TypeScript &amp; Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  );
}
