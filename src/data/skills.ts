import type { SkillCategory } from '../types/portfolio';

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'programming',
    title: 'Programming',
    iconName: 'Terminal',
    items: ['Python', 'C'],
  },
  {
    id: 'web',
    title: 'Web Technologies',
    iconName: 'Layout',
    items: ['HTML', 'CSS', 'JavaScript'],
  },
  {
    id: 'database',
    title: 'Database',
    iconName: 'Database',
    items: ['MySQL', 'Supabase'],
  },
  {
    id: 'tools',
    title: 'Development Tools',
    iconName: 'Wrench',
    items: ['VS Code', 'Git', 'GitHub', 'Jupyter Notebook', 'Weka'],
  },
  {
    id: 'networking',
    title: 'Networking',
    iconName: 'Network',
    items: ['TCP/IP', 'DNS', 'LAN/WAN'],
  },
  {
    id: 'ai-tools',
    title: 'AI Tools',
    iconName: 'Bot',
    items: ['Google AI Studio', 'Claude', 'n8n'],
  },
  {
    id: 'soft-skills',
    title: 'Soft Skills',
    iconName: 'Users',
    items: ['Teamwork', 'Leadership', 'Problem-Solving', 'Time Management'],
  },
];
