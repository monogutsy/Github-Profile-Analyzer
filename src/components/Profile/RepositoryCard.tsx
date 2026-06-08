import React from 'react';
import { Star, GitFork } from 'lucide-react';
import { GitHubRepository } from '../../types';
import { LANGUAGE_COLORS } from '../../utils/githubHelpers';

interface RepositoryCardProps {
  repo: GitHubRepository;
}


function getLanguageColor(language: string | null): string {
  return LANGUAGE_COLORS[language || ''] || LANGUAGE_COLORS.Other;
}

export const RepositoryCard: React.FC<RepositoryCardProps> = ({ repo }) => {
  const languageColor = getLanguageColor(repo.language);

  return (
    <a
      href={repo.html_url}
      target="_blank"
      rel="noopener noreferrer"
      className="group block p-4 sm:p-5 bg-white dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700 hover:border-blue-300 dark:hover:border-blue-600 shadow-sm hover:shadow-md transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-slate-900"
    >
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 sm:gap-4">

        <div className="flex-1 min-w-0">
          <h4 className="font-semibold text-sm sm:text-base text-slate-900 dark:text-slate-100 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-200 break-words">
            {repo.name}
          </h4>
          {repo.description && (
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 line-clamp-2 mt-1.5">
              {repo.description}
            </p>
          )}
        </div>


        <div className="flex flex-col items-end gap-2 flex-shrink-0">

          <div className="flex items-center gap-1.5 text-xs font-medium text-amber-600 dark:text-amber-400">
            <Star className="w-3.5 h-3.5 flex-shrink-0" aria-hidden="true" />
            <span>{repo.stargazers_count}</span>
          </div>


          <div className="flex items-center gap-1.5 text-xs font-medium text-indigo-600 dark:text-indigo-400">
            <GitFork className="w-3.5 h-3.5 flex-shrink-0" aria-hidden="true" />
            <span>{repo.forks_count}</span>
          </div>


          {repo.language && (
            <div className="flex items-center gap-1.5 text-xs font-medium">
              <div
                className="w-2.5 h-2.5 rounded-full flex-shrink-0"
                style={{ backgroundColor: languageColor }}
                aria-hidden="true"
              />
              <span className="text-slate-600 dark:text-slate-400">
                {repo.language}
              </span>
            </div>
          )}
        </div>
      </div>
    </a>
  );
};