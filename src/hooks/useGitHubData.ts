import { useQuery } from '@tanstack/react-query';
import { githubApi } from '../services/githubApi';
import { calculateDeveloperScore, calculateLanguageStats, generateDeveloperSummary } from '../utils/githubHelpers';
import { generateDeveloperInsights } from '../utils/developerInsights';
import type { GitHubDataResult } from '../types';

export { type GitHubDataResult } from '../types';

export function useGitHubUser(username: string) {
  return useQuery<GitHubDataResult, Error>({
    queryKey: ['githubUser', username.trim().toLowerCase()],
    queryFn: async () => {
      const trimmedUsername = username.trim();
      if (!trimmedUsername) {
        throw new Error('Username is empty');
      }


      const [profile, repos] = await Promise.all([
        githubApi.fetchUser(trimmedUsername),
        githubApi.fetchRepos(trimmedUsername),
      ]);

      const score = calculateDeveloperScore(profile, repos);
      const languages = calculateLanguageStats(repos);
      const summary = generateDeveloperSummary(profile, repos);
      const insights = generateDeveloperInsights(profile, repos, languages);

      return {
        profile,
        repos,
        score,
        languages,
        summary,
        insights,
      };
    },
    enabled: !!username.trim(),
    staleTime: 5 * 60 * 1000,
    retry: 1,
  });
}
