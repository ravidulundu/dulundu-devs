/**
 * Experience data for the portfolio
 * Update this file with your actual work experience
 */

export interface Experience {
  id: string;
  company: string;
  startDate: string;
  endDate?: string;
  location?: string;
}

export const experiences: Experience[] = [
  {
    id: 'dulundu-dev',
    company: 'dulundu.dev',
    startDate: '2024',
    location: 'Remote',
  },
  {
    id: 'freelance',
    company: 'Freelance Developer',
    startDate: '2022',
    endDate: '2024',
    location: 'Remote',
  },
  {
    id: 'startup',
    company: 'Tech Startup',
    startDate: '2020',
    endDate: '2022',
    location: 'Istanbul, Turkey',
  },
];
