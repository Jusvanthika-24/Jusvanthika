import type { ProjectItem } from '../types/portfolio';

/**
 * Project entries sourced strictly from JUSVANTHIKA RESUME.pdf.
 * Add `mockupUrl`, `githubUrl`, `liveDemoUrl`, and confirmed implementation tags as needed.
 */
export const PROJECTS_DATA: ProjectItem[] = [
  {
    slug: 'pagir-feed-lives',
    indexLabel: '01',
    title: 'PAGIR – FEED LIVES',
    tagline: 'Surplus Food Rescue & Redistribution',
    cardSummary:
      'Matches surplus food from households, restaurants, and shops with NGOs, community kitchens, and biogas plants.',
    problem:
      'Edible surplus food from households, restaurants, and local shops often goes to waste because connecting donors with nearby recipients in time is fragmented.',
    solution:
      'A mobile application that uses AI-powered automation to route surplus food efficiently—directing usable meals to NGOs and community kitchens, and non-edible surplus to biogas plants.',
    contribution:
      'Academic project focused on designing the donor-to-recipient matching workflow and mobile application concept.',
    outcome:
      'Developed as an academic project; repository and live deployment links can be attached when published.',
    category: 'Mobile Application',
    tags: ['Mobile Application', 'AI Automation'],
    mockupUrl: null,
    mockupAlt: 'PAGIR – Feed Lives application preview placeholder',
    githubUrl: null,
    liveDemoUrl: null,
  },
  {
    slug: 'green-guard',
    indexLabel: '02',
    title: 'GREEN GUARD',
    tagline: 'Civic Waste Reporting & Resolution',
    cardSummary:
      'Bridges citizens and local authorities to report and resolve neighborhood waste issues efficiently.',
    problem:
      'Civic waste incidents frequently go unresolved quickly when residents lack a direct, structured channel to notify municipal authorities.',
    solution:
      'An AI-powered civic waste management platform that enables citizens to report waste issues cleanly and helps local authorities track and resolve them.',
    contribution:
      'Academic project centered on citizen reporting flows and authority issue-resolution coordination.',
    outcome:
      'Built as an academic project; technical stack tags and live repository links can be added once published.',
    category: 'Civic Platform',
    tags: ['Civic Platform', 'AI Workflow'],
    mockupUrl: null,
    mockupAlt: 'Green Guard platform preview placeholder',
    githubUrl: null,
    liveDemoUrl: null,
  },
  {
    slug: 'vithai360',
    indexLabel: '03',
    title: 'VITHAI360',
    tagline: 'Smart Agriculture Recommendation System',
    cardSummary:
      'Combines weather forecasting, market price retrieval, and crop guidance in one web platform for farmers.',
    problem:
      'Farmers often have to consult separate sources for weather conditions, market prices, and crop planning before making seasonal decisions.',
    solution:
      'An integrated web-based smart agriculture platform that brings weather forecasting, market price retrieval, and intelligent crop recommendations together.',
    contribution:
      'Academic project integrating agricultural recommendation logic with weather and market data views on the web.',
    outcome:
      'Completed as an academic project; confirmed stack details and live links can be updated when released.',
    category: 'Web Platform',
    tags: ['Web Platform', 'Weather & Market Data', 'AI Recommendations'],
    mockupUrl: null,
    mockupAlt: 'Vithai360 web platform preview placeholder',
    githubUrl: null,
    liveDemoUrl: null,
  },
  {
    slug: 'trustapp-ai',
    indexLabel: '04',
    title: 'TRUSTAPP AI',
    tagline: 'App Authenticity & Impersonation Check',
    cardSummary:
      'Analyzes available application details to surface potential impersonation risks before users install.',
    problem:
      'Users face growing risks from lookalike or impersonating applications when they cannot easily evaluate authenticity cues prior to installation.',
    solution:
      'An AI-powered verification platform that examines available app information to assess authenticity and present clear pre-installation risk assessments.',
    contribution:
      'Academic project designing the app-information analysis and pre-install risk assessment flow.',
    outcome:
      'Built as an academic project; implementation stack and repository links can be linked once published.',
    category: 'Security Platform',
    tags: ['App Verification', 'Risk Assessment', 'AI Analysis'],
    mockupUrl: null,
    mockupAlt: 'TrustApp AI verification interface preview placeholder',
    githubUrl: null,
    liveDemoUrl: null,
  },
];
