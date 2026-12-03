import { ProjectIllustration } from './ProjectIllustration';

interface ProjectMockupFrameProps {
  slug: string;
  indexLabel: string;
  title: string;
  category: string;
  mockupUrl: string | null;
  mockupAlt: string;
  compact?: boolean;
}

export function ProjectMockupFrame({
  slug,
  title,
  mockupUrl,
  mockupAlt,
}: ProjectMockupFrameProps) {
  if (mockupUrl) {
    return (
      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-theme-ink/10 bg-theme-deep">
        <img
          src={mockupUrl}
          alt={mockupAlt}
          loading="lazy"
          className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </div>
    );
  }

  return (
    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-theme-ink/12 bg-theme-elevated">
      <ProjectIllustration slug={slug} title={title} />
    </div>
  );
}
