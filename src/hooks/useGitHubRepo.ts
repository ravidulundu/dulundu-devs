import { useCallback, useEffect, useMemo, useState } from 'react';
import { fetchGitHubRepo, formatTopics, type GitHubRepo } from '../lib/github';

export interface UseGitHubRepoResult {
  data: GitHubRepo | null;
  loading: boolean;
  error: string | null;
  technologies: string[];
}

/**
 * Custom hook to fetch GitHub repository data
 * Includes loading state, error handling, and formatted technologies
 */
export function useGitHubRepo(githubUrl: string | undefined): UseGitHubRepoResult {
  const [data, setData] = useState<GitHubRepo | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!githubUrl) {
      setData(null);
      setLoading(false);
      setError(null);
      return undefined;
    }

    let cancelled = false;

    const fetchData = async (): Promise<void> => {
      setLoading(true);
      setError(null);

      try {
        const result = await fetchGitHubRepo(githubUrl);

        if (cancelled) return;

        if (result) {
          setData(result);
        } else {
          setError('Failed to fetch repository data');
        }
      } catch (err) {
        if (cancelled) return;
        setError(err instanceof Error ? err.message : 'Unknown error');
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    void fetchData();

    return () => {
      cancelled = true;
    };
  }, [githubUrl]);

  const technologies = useMemo(() => {
    const techs = data?.topics ? formatTopics(data.topics) : [];

    if (data?.language && !techs.includes(data.language)) {
      return [data.language, ...techs];
    }

    return techs;
  }, [data]);

  return { data, loading, error, technologies };
}

export interface UseMultipleGitHubReposResult {
  repos: Map<string, GitHubRepo>;
  loading: boolean;
  errors: Map<string, string>;
}

/**
 * Custom hook to fetch multiple GitHub repositories
 */
export function useMultipleGitHubRepos(githubUrls: string[]): UseMultipleGitHubReposResult {
  const [repos, setRepos] = useState<Map<string, GitHubRepo>>(() => new Map());
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<Map<string, string>>(() => new Map());

  // Create stable key for dependency tracking
  const urlsKey = githubUrls.join(',');
  const urlsLength = githubUrls.length;

  const fetchAll = useCallback(async (): Promise<void> => {
    setLoading(true);

    const newRepos = new Map<string, GitHubRepo>();
    const newErrors = new Map<string, string>();

    await Promise.all(
      githubUrls.map(async (url) => {
        try {
          const result = await fetchGitHubRepo(url);

          if (result) {
            newRepos.set(url, result);
          } else {
            newErrors.set(url, 'Failed to fetch');
          }
        } catch (err) {
          newErrors.set(url, err instanceof Error ? err.message : 'Unknown error');
        }
      }),
    );

    setRepos(newRepos);
    setErrors(newErrors);
    setLoading(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [urlsKey]);

  useEffect(() => {
    if (urlsLength === 0) {
      return undefined;
    }

    void fetchAll();
    return undefined;
  }, [urlsLength, fetchAll]);

  return { repos, loading, errors };
}
