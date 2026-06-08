import React from 'react';
import { Award, CheckCircle, Users, Code, Star, GitFork } from 'lucide-react';
import { DeveloperScore } from '../../types';

interface DeveloperScoreCardProps {
  scoreData: DeveloperScore;
}

export const DeveloperScoreCard: React.FC<DeveloperScoreCardProps> = ({ scoreData }) => {
  const { score, breakdown, skillLevel } = scoreData;

  const getBadgeStyles = (level: string) => {
    switch (level) {
      case 'Expert':
        return 'bg-purple-100 dark:bg-purple-950/40 text-purple-700 dark:text-purple-300 border-purple-200 dark:border-purple-800';
      case 'Advanced':
        return 'bg-blue-100 dark:bg-blue-950/40 text-blue-700 dark:text-blue-300 border-blue-200 dark:border-blue-800';
      case 'Intermediate':
        return 'bg-green-100 dark:bg-green-950/40 text-green-700 dark:text-green-300 border-green-200 dark:border-green-800';
      default:
        return 'bg-slate-100 dark:bg-slate-800/40 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700';
    }
  };

  const scoreItems = [
    { name: 'Followers Score', val: breakdown.followers, max: 25, icon: Users, color: 'text-blue-500' },
    { name: 'Repositories Count', val: breakdown.repos, max: 20, icon: Code, color: 'text-emerald-500' },
    { name: 'Stars Earned', val: breakdown.stars, max: 25, icon: Star, color: 'text-amber-500' },
    { name: 'Forks Accrued', val: breakdown.forks, max: 15, icon: GitFork, color: 'text-indigo-500' },
    { name: 'Profile Completeness', val: breakdown.completeness, max: 15, icon: CheckCircle, color: 'text-teal-500' },
  ];

  return (
    <div className="bg-gradient-primary rounded-xl p-4 sm:p-6 shadow-lg border border-blue-200/30 dark:border-blue-800/30 glass flex flex-col h-full transition-all duration-300 hover:shadow-xl focus-within:ring-2 focus-within:ring-blue-500">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4 sm:mb-6 gap-2">
        <h3 className="font-semibold text-base sm:text-lg text-white flex items-center gap-2">
          <Award className="w-5 h-5 sm:w-6 sm:h-6" aria-hidden="true" />
          Developer Score
        </h3>
        <span
          className={`px-3 sm:px-4 py-1.5 sm:py-2 text-xs font-bold rounded-full border-2 backdrop-blur-sm flex-shrink-0 ${getBadgeStyles(
            skillLevel
          )}`}
          role="status"
          aria-label={`Skill level: ${skillLevel}`}
        >
          {skillLevel}
        </span>
      </div>

      <div className="flex items-center justify-center py-6 sm:py-8">
        <div className="relative flex items-center justify-center w-32 h-32 sm:w-40 sm:h-40">

          <svg
            className="w-full h-full transform -rotate-90 drop-shadow-lg"
            viewBox="0 0 160 160"
            aria-hidden="true"
          >
            <circle
              cx="80"
              cy="80"
              r="70"
              className="stroke-white/20 fill-none"
              strokeWidth="12"
            />
            <circle
              cx="80"
              cy="80"
              r="70"
              className="stroke-white fill-none transition-all duration-1000 ease-out filter drop-shadow-lg"
              strokeWidth="12"
              strokeDasharray={2 * Math.PI * 70}
              strokeDashoffset={2 * Math.PI * 70 * (1 - score / 100)}
              strokeLinecap="round"
            />
          </svg>
          <div className="absolute flex flex-col items-center justify-center text-center">
            <span className="text-4xl sm:text-5xl font-black text-white drop-shadow-lg" aria-label={`Score: ${score} out of 100`}>
              {score}
            </span>
            <span className="text-xs font-bold text-white/80 mt-1">/ 100</span>
          </div>
        </div>
      </div>

       <div className="space-y-2 sm:space-y-3 flex-1">
         <h4 className="text-xs font-bold text-white/80 uppercase tracking-widest mb-3">
           Score Breakdown
         </h4>
        {scoreItems.map((item, idx) => {
          const Icon = item.icon;
          const percentage = (item.val / item.max) * 100;
          return (
            <div
              key={idx}
              className="space-y-1 sm:space-y-1.5 bg-white/10 backdrop-blur-sm p-2 sm:p-2.5 rounded-lg border border-white/10"
            >
              <div className="flex items-center justify-between text-xs font-semibold">
                <div className="flex items-center gap-1.5 text-white min-w-0">
                  <Icon className="w-3 h-3 sm:w-3.5 sm:h-3.5 flex-shrink-0" aria-hidden="true" />
                  <span className="truncate">{item.name}</span>
                </div>
                <span className="text-white/90 font-bold flex-shrink-0 ml-1">
                  {item.val}/{item.max}
                </span>
              </div>
              <div className="w-full bg-white/20 h-2 rounded-full overflow-hidden">
                <div
                  className="bg-gradient-to-r from-yellow-300 to-yellow-100 h-full rounded-full transition-all duration-1000 ease-out shadow-glow"
                  style={{ width: `${percentage}%` }}
                  role="progressbar"
                  aria-valuenow={percentage}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-label={`${item.name}: ${percentage.toFixed(0)}%`}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
