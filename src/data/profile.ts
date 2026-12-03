import portraitImg from '../assets/portrait.jpg';
import type { ProfileData } from '../types/portfolio';

/**
 * Personal profile data sourced from JUSVANTHIKA RESUME.pdf.
 * Update `portraitUrl`, contact details, or social URLs here.
 */
export const PROFILE_DATA: ProfileData = {
  displayName: 'Jusvanthika M',
  fullName: 'Jusvanthika Mohanraj',
  headline: 'Turning ideas into meaningful digital experiences.',
  subtitle: 'Computer Science Engineering Student | Aspiring Developer',
  email: 'jusvanthika2005@gmail.com',
  phone: '8072153966',
  location: 'Coimbatore',
  portraitUrl: portraitImg,
  portraitAlt: 'Portrait of Jusvanthika Mohanraj',
  aboutStory: [
    "I'm a Computer Science and Engineering undergraduate drawn to how thoughtful software turns everyday problems into clear, usable tools. My curiosity started with wanting to understand how interfaces work on the surface and how systems stay reliable underneath.",
    'Rather than focusing on a single lane, I enjoy exploring the space where application design, intelligent automation, and foundational networking meet—building practical academic projects and learning through real-world internships along the way.',
  ],
  aboutPrinciples: [
    {
      id: 'purpose',
      title: 'Purpose-First Building',
      description:
        'I gravitate toward projects grounded in tangible community needs—from reducing food waste and supporting farmers to improving civic reporting and digital trust.',
      iconName: 'Compass',
    },
    {
      id: 'systems',
      title: 'Full-Picture Perspective',
      description:
        'Learning across both frontend usability and underlying network security helps me think beyond the screen to how data moves and stays protected.',
      iconName: 'Layers',
    },
    {
      id: 'growth',
      title: 'Learning by Shipping',
      description:
        'I value hands-on experimentation, clean structure, and steady iteration—strengthening fundamentals through every project and internship.',
      iconName: 'Sparkles',
    },
  ],
  socials: [
    {
      id: 'github',
      label: 'GitHub',
      handle: 'Jusvanthika-24',
      url: 'https://github.com/Jusvanthika-24',
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      handle: 'Jusvanthika Mohanraj',
      url: 'https://www.linkedin.com/in/jusvanthika-mohanraj-b48181363',
    },
  ],
};
