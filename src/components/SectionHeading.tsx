import { Reveal } from './Reveal';

interface SectionHeadingProps {
  index: string;
  eyebrow: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
}

export function SectionHeading({
  index,
  eyebrow,
  title,
  description,
  align = 'left',
}: SectionHeadingProps) {
  const alignment =
    align === 'center' ? 'text-center mx-auto items-center' : 'text-left items-start';

  return (
    <Reveal className={`flex flex-col gap-3 max-w-2xl ${alignment}`}>
      <div className="inline-flex items-center gap-3">
        <span className="font-mono text-xs tracking-[0.2em] text-theme-accent">
          {index}
        </span>
        <span className="h-px w-8 bg-theme-accent/50" aria-hidden="true" />
        <span className="font-mono text-xs uppercase tracking-[0.22em] text-theme-muted">
          {eyebrow}
        </span>
      </div>
      <h2 className="font-display text-4xl sm:text-5xl font-semibold tracking-tight text-theme-ink leading-[1.08]">
        {title}
      </h2>
      {description && (
        <p className="text-base sm:text-[17px] text-theme-muted leading-relaxed">
          {description}
        </p>
      )}
    </Reveal>
  );
}
