/**
 * Animation constants for Framer Motion
 * Centralized to avoid magic numbers in components
 */

// Timing
export const ANIMATION_DURATION = {
  fast: 0.2,
  normal: 0.3,
  slow: 0.5,
  verySlow: 0.8,
} as const;

export const ANIMATION_DELAY = {
  stagger: 0.1,
  staggerFast: 0.05,
} as const;

// Scroll thresholds
export const SCROLL_THRESHOLD = 50;

// Form delays (ms)
export const FORM_SUBMIT_DELAY = 1500;
export const FORM_SUCCESS_RESET_DELAY = 3000;

// Display limits
export const MAX_VISIBLE_TECHNOLOGIES = 4;
export const MIN_PROJECTS_FOR_VIEW_ALL = 3;

// Motion offsets
export const MOTION_OFFSET = {
  small: 10,
  medium: 20,
  large: 30,
} as const;

// Hero animation bounce
export const HERO_BOUNCE_OFFSET = 10;

// GitHub API
export const GITHUB_CACHE_DURATION_MS = 3600000; // 1 hour in ms
export const GITHUB_CACHE_KEY_PREFIX = 'github_repo_';
