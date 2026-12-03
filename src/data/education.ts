import type { EducationItem } from '../types/portfolio';

export const EDUCATION_DATA: EducationItem[] = [
  {
    id: 'be-cse',
    degree: 'Bachelor of Engineering – Computer Science and Engineering',
    institution: 'Avinashilingam Institute for Home Science and Higher Education for Women',
    period: '2023 – 2027',
    metricLabel: 'CGPA',
    metricValue: '7.73',
    isPrimary: true,
  },
  {
    id: 'hslc',
    degree: 'Higher Secondary School Certificate (HSLC)',
    institution: 'GKD Matriculation Higher Secondary School',
    period: '2021 – 2023',
    metricLabel: 'Percentage',
    metricValue: '77.5%',
    isPrimary: false,
  },
];
