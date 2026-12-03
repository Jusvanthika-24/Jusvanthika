import { useState, useEffect } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { NAV_ITEMS } from '../data/navigation';
import { PROFILE_DATA } from '../data/profile';
import { useBodyScrollLock } from '../hooks/useBodyScrollLock';
import type { ThemeMode } from '../hooks/useTheme';
import type { SectionId } from '../types/portfolio';
import { ThemeToggle } from './ThemeToggle';

interface NavbarProps {
  activeSection: SectionId;
  onNavigate: (id: SectionId) => void;
  theme: ThemeMode;
  onToggleTheme: () => void;
}

export function Navbar({
  activeSection,
  onNavigate,
  theme,
  onToggleTheme,
}: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useBodyScrollLock(mobileOpen);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleLinkClick = (id: SectionId) => {
    setMobileOpen(false);
    onNavigate(id);
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-colors duration-300 ${
        scrolled
          ? 'border-b border-theme-ink/10 bg-theme-deep/90 backdrop-blur-md'
          : 'border-b border-transparent bg-theme-deep/75 backdrop-blur-sm'
      }`}
    >
      <div className="mx-auto flex h-20 max-w-6xl items-center justify-between px-5 sm:px-8">
        {/* Brand Wordmark */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('home');
          }}
          className="group inline-flex items-center gap-3 rounded-lg py-1 pr-2 focus-visible:outline-theme-accent"
          aria-label={`${PROFILE_DATA.fullName} — Back to home`}
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-theme-accent/40 bg-theme-soft font-display text-lg font-semibold text-theme-accent transition-colors group-hover:border-theme-accent group-hover:bg-theme-accent group-hover:text-theme-accent-ink">
            JM
          </span>
          <span className="font-display text-lg font-semibold leading-none tracking-wide text-theme-ink">
            {PROFILE_DATA.displayName}
          </span>
        </a>

        {/* Desktop Navigation + Theme Toggle */}
        <div className="hidden md:flex items-center gap-3">
          <nav aria-label="Primary Navigation" className="flex items-center gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(item.id);
                  }}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative px-3.5 py-2 text-sm font-medium transition-colors duration-200 rounded-full ${
                    isActive
                      ? 'text-theme-accent-ink'
                      : 'text-theme-muted hover:text-theme-ink'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId={prefersReducedMotion ? undefined : 'nav-active-pill'}
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-theme-accent"
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </a>
              );
            })}
          </nav>

          <span className="h-5 w-px bg-theme-ink/15" aria-hidden="true" />
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />
        </div>

        {/* Mobile Theme Toggle & Menu Trigger */}
        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle theme={theme} onToggle={onToggleTheme} compact />
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-theme-ink/15 bg-theme-soft text-theme-ink transition-colors hover:border-theme-accent/60 hover:text-theme-accent"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            id="mobile-navigation-drawer"
            aria-label="Mobile Navigation"
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="overflow-hidden border-t border-theme-ink/10 bg-theme-deep/98 backdrop-blur-lg md:hidden"
          >
            <div className="mx-auto flex max-w-6xl flex-col gap-1 px-5 py-5">
              {NAV_ITEMS.map((item, idx) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      handleLinkClick(item.id);
                    }}
                    className={`flex items-center justify-between rounded-xl px-4 py-3 text-base font-medium transition-colors ${
                      isActive
                        ? 'bg-theme-accent text-theme-accent-ink'
                        : 'text-theme-ink hover:bg-theme-soft'
                    }`}
                  >
                    <span>{item.label}</span>
                    <span
                      className={`font-mono text-xs ${
                        isActive ? 'text-theme-accent-ink/75' : 'text-theme-muted'
                      }`}
                    >
                      0{idx + 1}
                    </span>
                  </a>
                );
              })}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
