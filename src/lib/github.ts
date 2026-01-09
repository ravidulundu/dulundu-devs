/**
 * GitHub API helper functions
 * Fetches repository data from GitHub public API
 */

import { GITHUB_CACHE_DURATION_MS, GITHUB_CACHE_KEY_PREFIX } from './constants';
import { Logger } from './logger';

/**
 * Sanitizes a URL to prevent XSS attacks
 * Only allows http:// and https:// protocols
 */
export function sanitizeUrl(url: string | null | undefined): string | null {
  if (!url) return null;

  // Only allow http and https protocols
  if (/^https?:\/\//i.test(url)) {
    return url;
  }

  return null;
}

export interface GitHubRepo {
  name: string;
  description: string | null;
  topics: string[];
  html_url: string;
  homepage: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  updated_at: string;
  created_at: string;
}

export interface ParsedGitHubUrl {
  owner: string;
  repo: string;
}

/**
 * Parses a GitHub URL to extract owner and repo
 * Supports: https://github.com/owner/repo, github.com/owner/repo
 */
export function parseGitHubUrl(url: string): ParsedGitHubUrl | null {
  const regex = /github\.com\/([^/]+)\/([^/]+)/;
  const match = url.match(regex);

  if (!match || !match[1] || !match[2]) return null;

  return {
    owner: match[1],
    repo: match[2].replace(/\.git$/, ''),
  };
}

/**
 * Fetches repository data from GitHub API with caching
 */
export async function fetchGitHubRepo(githubUrl: string): Promise<GitHubRepo | null> {
  const parsed = parseGitHubUrl(githubUrl);
  if (!parsed) return null;

  const cacheKey = `${GITHUB_CACHE_KEY_PREFIX}${parsed.owner}_${parsed.repo}`;

  // Check cache
  const cached = localStorage.getItem(cacheKey);
  if (cached) {
    try {
      const { data, timestamp } = JSON.parse(cached) as { data: GitHubRepo; timestamp: number };
      if (Date.now() - timestamp < GITHUB_CACHE_DURATION_MS) {
        return data;
      }
    } catch {
      // Invalid cache, continue to fetch
    }
  }

  try {
    const response = await fetch(`https://api.github.com/repos/${parsed.owner}/${parsed.repo}`, {
      headers: {
        Accept: 'application/vnd.github.v3+json',
      },
    });

    if (!response.ok) {
      Logger.error(`GitHub API error: ${response.status}`);
      return null;
    }

    const data: GitHubRepo = await response.json();

    // Cache the result
    localStorage.setItem(
      cacheKey,
      JSON.stringify({
        data,
        timestamp: Date.now(),
      }),
    );

    return data;
  } catch (error) {
    Logger.error('Error fetching GitHub repo:', error);
    return null;
  }
}

/**
 * Maps GitHub topics to display-friendly technology names
 */
export function formatTopics(topics: string[]): string[] {
  const topicMap: Record<string, string> = {
    react: 'React',
    typescript: 'TypeScript',
    javascript: 'JavaScript',
    nodejs: 'Node.js',
    'node-js': 'Node.js',
    nextjs: 'Next.js',
    'next-js': 'Next.js',
    tailwindcss: 'TailwindCSS',
    'tailwind-css': 'TailwindCSS',
    postgresql: 'PostgreSQL',
    postgres: 'PostgreSQL',
    mongodb: 'MongoDB',
    graphql: 'GraphQL',
    docker: 'Docker',
    python: 'Python',
    go: 'Go',
    golang: 'Go',
    rust: 'Rust',
    vue: 'Vue.js',
    vuejs: 'Vue.js',
    angular: 'Angular',
    svelte: 'Svelte',
    redis: 'Redis',
    aws: 'AWS',
    firebase: 'Firebase',
    prisma: 'Prisma',
    drizzle: 'Drizzle',
    vite: 'Vite',
    'framer-motion': 'Framer Motion',
  };

  return topics.map((topic) => topicMap[topic.toLowerCase()] || capitalizeFirst(topic));
}

function capitalizeFirst(str: string): string {
  return str.charAt(0).toUpperCase() + str.slice(1);
}
