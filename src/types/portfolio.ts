export type SectionId =
  | 'home'
  | 'about'
  | 'skills'
  | 'projects'
  | 'experience'
  | 'contact';

export interface NavItem {
  id: SectionId;
  label: string;
}

export interface SocialLink {
  id: 'github' | 'linkedin';
  label: string;
  handle: string;
  url: string;
}

export interface AboutPrinciple {
  id: string;
  title: string;
  description: string;
  iconName: 'Compass' | 'Layers' | 'Sparkles';
}

export interface ProfileData {
  displayName: string;
  fullName: string;
  headline: string;
  subtitle: string;
  email: string;
  phone: string;
  location: string;
  portraitUrl: string | null;
  portraitAlt: string;
  aboutStory: string[];
  aboutPrinciples: AboutPrinciple[];
  socials: SocialLink[];
}

export interface SkillCategory {
  id: string;
  title: string;
  iconName:
    | 'Terminal'
    | 'Layout'
    | 'Database'
    | 'Wrench'
    | 'Network'
    | 'Bot'
    | 'Users';
  items: string[];
}

export interface ProjectItem {
  slug: string;
  indexLabel: string;
  title: string;
  tagline: string;
  cardSummary: string;
  problem: string;
  solution: string;
  contribution: string;
  outcome: string;
  category: string;
  tags: string[];
  mockupUrl: string | null;
  mockupAlt: string;
  githubUrl: string | null;
  liveDemoUrl: string | null;
}

export interface InternshipItem {
  id: string;
  role: string;
  organization: string;
  period: string;
  points: string[];
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  period: string;
  metricLabel: string;
  metricValue: string;
  isPrimary?: boolean;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
}
