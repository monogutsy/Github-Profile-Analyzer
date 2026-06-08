import React from 'react';
import { GitHubRepository } from '../../types';
import { Star, GitFork, Calendar, Code } from 'lucide-react';

interface RepositoryAnalyticsProps {
  repos: GitHubRepository[];
}

export const RepositoryAnalytics: React.FC<RepositoryAnalyticsProps> = ({ repos }) => {
  if (repos.length === 0) {
    return (
      <div className="p-6 bg-white dark:bg-slate-800 rounded-xl border border-slate-100 dark:border-slate-700">
        <p className="text-slate-500 dark:text-slate-400">No repositories found.</p>
      </div>
    );
  }

  const mostStarred = [...repos].sort((a, b) => b.stargazers_count - a.stargazers_count).slice(0, 5);
  const mostForked = [...repos].sort((a, b) => b.forks_count - a.forks_count).slice(0, 5);
  const recentlyUpdated = [...repos].sort((a, b) => new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime()).slice(0, 5);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="p-4 bg-blue-50 dark:bg-blue-950/20 rounded-lg border border-blue-100 dark:border-blue-900/30">
          <div className="text-sm font-medium text-blue-700 dark:text-blue-300">Total Repositories</div>
          <div className="text-3xl font-bold text-blue-900 dark:text-blue-100 mt-1">{repos.length}</div>
        </div>
        <div className="p-4 bg-amber-50 dark:bg-amber-950/20 rounded-lg border border-amber-100 dark:border-amber-900/30">
          <div className="text-sm font-medium text-amber-700 dark:text-amber-300">Total Stars</div>
          <div className="text-3xl font-bold text-amber-900 dark:text-amber-100 mt-1">{repos.reduce((sum, r) => sum + r.stargazers_count, 0)}</div>
        </div>
        <div className="p-4 bg-indigo-50 dark:bg-indigo-950/20 rounded-lg border border-indigo-100 dark:border-indigo-900/30">
          <div className="text-sm font-medium text-indigo-700 dark:text-indigo-300">Total Forks</div>
          <div className="text-3xl font-bold text-indigo-900 dark:text-indigo-100 mt-1">{repos.reduce((sum, r) => sum + r.forks_count, 0)}</div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-100 dark:border-slate-700 p-6">
          <h3 className="font-semibold text-lg mb-4 flex items-center gap-2">
            <Star className="w-5 h-5 text-amber-500" />
            Most Starred
          </h3>
          <div className="space-y-3">
            {mostStarred.map((repo) => (
              <a
                key={repo.id}
                href={repo.html_url}
                target="_blank"
                rel="noopener noreferrer"
                className="block p-3 bg-slate-50 dark:bg-slate-900 rounded-lg border border-slate-100 dark:border-slate-700 hover:shadow-md transition"
              >
                <div className="font-medium text-sm text-slate-900 dark:text-slate-100 truncate">{repo.name}</div>
                <div className="flex items-center gap-2 mt-1 text-xs font-semibold text-amber-600 dark:text-amber-400">
                  <Star className="w-4 h-4" aria-hidden="true" />
                  <span>{repo.stargazers_count}</span>
                </div>
              </a>
            ))}
          </div>
        </div>


        <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-100 dark:border-slate-700 p-6">
          <h3 className="font-semibold text-lg mb-4 flex items-center gap-2">
            <GitFork className="w-5 h-5 text-indigo-500" />
            Most Forked
          </h3>
          <div className="space-y-3">
            {mostForked.map((repo) => (
              <a
                key={repo.id}
                href={repo.html_url}
                target="_blank"
                rel="noopener noreferrer"
                className="block p-3 bg-slate-50 dark:bg-slate-900 rounded-lg border border-slate-100 dark:border-slate-700 hover:shadow-md transition"
              >
                <div className="font-medium text-sm text-slate-900 dark:text-slate-100 truncate">{repo.name}</div>
                <div className="flex items-center gap-2 mt-1 text-xs font-semibold text-indigo-600 dark:text-indigo-400">
                  <GitFork className="w-4 h-4" aria-hidden="true" />
                  <span>{repo.forks_count}</span>
                </div>
              </a>
            ))}
          </div>
        </div>


        <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-100 dark:border-slate-700 p-6">
          <h3 className="font-semibold text-lg mb-4 flex items-center gap-2">
            <Calendar className="w-5 h-5 text-green-500" />
            Recently Updated
          </h3>
          <div className="space-y-3">
            {recentlyUpdated.map((repo) => (
              <a
                key={repo.id}
                href={repo.html_url}
                target="_blank"
                rel="noopener noreferrer"
                className="block p-3 bg-slate-50 dark:bg-slate-900 rounded-lg border border-slate-100 dark:border-slate-700 hover:shadow-md transition"
              >
                <div className="font-medium text-sm text-slate-900 dark:text-slate-100 truncate">{repo.name}</div>
                <div className="text-xs text-slate-500 dark:text-slate-400 mt-1">{new Date(repo.updated_at).toLocaleDateString()}</div>
              </a>
            ))}
          </div>
        </div>
      </div>


      <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-100 dark:border-slate-700 p-6 overflow-x-auto">
        <h3 className="font-semibold text-lg mb-4 flex items-center gap-2">
          <Code className="w-5 h-5 text-slate-500" />
          All Repositories
        </h3>
        <table className="w-full text-sm" role="table" aria-label="All repositories">
          <thead>
            <tr className="border-b border-slate-200 dark:border-slate-700">
              <th scope="col" className="text-left py-2 px-3 text-slate-600 dark:text-slate-400 font-medium">Name</th>
              <th scope="col" className="text-center py-2 px-3 text-slate-600 dark:text-slate-400 font-medium">Stars</th>
              <th scope="col" className="text-center py-2 px-3 text-slate-600 dark:text-slate-400 font-medium">Forks</th>
              <th scope="col" className="text-center py-2 px-3 text-slate-600 dark:text-slate-400 font-medium">Language</th>
              <th scope="col" className="text-center py-2 px-3 text-slate-600 dark:text-slate-400 font-medium">Updated</th>
            </tr>
          </thead>
          <tbody>
            {repos.map((repo) => (
              <tr key={repo.id} className="border-b border-slate-100 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-900 transition">
                <td className="py-3 px-3">
                  <a href={repo.html_url} target="_blank" rel="noopener noreferrer" className="text-blue-600 dark:text-blue-400 hover:underline font-medium">
                    {repo.name}
                  </a>
                </td>
                <td className="py-3 px-3 text-center text-slate-600 dark:text-slate-400">{repo.stargazers_count}</td>
                <td className="py-3 px-3 text-center text-slate-600 dark:text-slate-400">{repo.forks_count}</td>
                <td className="py-3 px-3 text-center">
                  {repo.language ? (
                    <span className="inline-block px-2 py-1 bg-slate-100 dark:bg-slate-700 rounded text-xs font-medium text-slate-700 dark:text-slate-300">
                      {repo.language}
                    </span>
                  ) : (
                    <span className="text-slate-400">—</span>
                  )}
                </td>
                <td className="py-3 px-3 text-center text-slate-600 dark:text-slate-400">{new Date(repo.updated_at).toLocaleDateString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};