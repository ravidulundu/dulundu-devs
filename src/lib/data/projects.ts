/**
 * Project configuration
 * Add GitHub URLs here to display projects on the site
 * Project data (name, description, technologies) will be fetched from GitHub API
 */

export interface ProjectConfig {
  id: string;
  githubUrl: string;
  featured: boolean;
  liveUrl?: string;
}

/**
 * Add your GitHub repository URLs here
 * The site will automatically fetch project details from GitHub
 *
 * Example:
 * {
 *   id: 'my-project',           // Unique identifier (used for routing)
 *   githubUrl: 'https://github.com/username/repo',
 *   featured: true,             // Show on homepage
 *   liveUrl: 'https://my-project.com',  // Optional live demo URL
 * }
 */
export const projectConfigs: ProjectConfig[] = [
  {
    id: 'portfolio',
    githubUrl: 'https://github.com/osmandulundu/dulundu-devs',
    liveUrl: 'https://dulundu.dev',
    featured: true,
  },
  // Add more projects below:
  // {
  //   id: 'your-project-id',
  //   githubUrl: 'https://github.com/osmandulundu/your-repo',
  //   featured: true,
  // },
];

/**
 * Helper to get slug from GitHub URL
 */
export function getSlugFromConfig(config: ProjectConfig): string {
  const parts = config.githubUrl.split('/');
  const lastPart = parts[parts.length - 1];
  return lastPart ? lastPart.replace(/\.git$/, '') : config.id;
}
