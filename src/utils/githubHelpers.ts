import { GitHubUser, GitHubRepository, LanguageStats, DeveloperScore, DeveloperSummary } from '../types';


export const LANGUAGE_COLORS: Record<string, string> = {
  JavaScript: '#f1e05a',
  TypeScript: '#3178c6',
  HTML: '#e34c26',
  CSS: '#563d7c',
  Python: '#3572A5',
  Java: '#b07219',
  Go: '#00ADD8',
  Rust: '#deb887',
  'C++': '#f34b7d',
  C: '#555555',
  'C#': '#178600',
  PHP: '#4F5D95',
  Ruby: '#701516',
  Swift: '#F05138',
  Kotlin: '#A97BFF',
  Shell: '#89e051',
  Vue: '#41b883',
  Svelte: '#ff3e00',
  Dart: '#00B4AB',
  Other: '#94a3b8',
};

export function calculateDeveloperScore(user: GitHubUser, repos: GitHubRepository[]): DeveloperScore {
  const totalStars = repos.reduce((acc, repo) => acc + repo.stargazers_count, 0);
  const totalForks = repos.reduce((acc, repo) => acc + repo.forks_count, 0);



  const followersPoints = Math.min(Math.round(user.followers / 10), 25);



  const reposPoints = Math.min(user.public_repos, 20);



  const starsPoints = Math.min(Math.round(totalStars * 2.5), 25);



  const forksPoints = Math.min(Math.round(totalForks * 3), 15);



  let completenessPoints = 0;
  if (user.avatar_url) completenessPoints += 3;
  if (user.bio) completenessPoints += 3;
  if (user.location) completenessPoints += 3;
  if (user.company) completenessPoints += 3;
  if (user.blog) completenessPoints += 3;

  const totalScore = followersPoints + reposPoints + starsPoints + forksPoints + completenessPoints;

  let skillLevel: DeveloperScore['skillLevel'] = 'Beginner';
  if (totalScore > 85) {
    skillLevel = 'Expert';
  } else if (totalScore > 60) {
    skillLevel = 'Advanced';
  } else if (totalScore > 30) {
    skillLevel = 'Intermediate';
  }

  return {
    score: totalScore,
    breakdown: {
      followers: followersPoints,
      repos: reposPoints,
      stars: starsPoints,
      forks: forksPoints,
      completeness: completenessPoints,
    },
    skillLevel,
  };
}

export function calculateLanguageStats(repos: GitHubRepository[]): LanguageStats[] {
  const counts: Record<string, number> = {};
  let totalReposWithLanguage = 0;

  repos.forEach((repo) => {
    if (repo.language) {
      counts[repo.language] = (counts[repo.language] || 0) + 1;
      totalReposWithLanguage++;
    }
  });

  if (totalReposWithLanguage === 0) {
    return [];
  }

  return Object.entries(counts)
    .map(([name, count]) => {
      const value = Math.round((count / totalReposWithLanguage) * 100);
      const color = LANGUAGE_COLORS[name] || LANGUAGE_COLORS.Other;
      return { name, value, count, color };
    })
    .sort((a, b) => b.count - a.count);
}

export function generateDeveloperSummary(user: GitHubUser, repos: GitHubRepository[]): DeveloperSummary {
  const langStats = calculateLanguageStats(repos);
  const mainTechs = langStats.slice(0, 3).map((l) => l.name);

  if (mainTechs.length === 0) {
    mainTechs.push('General Web Development');
  }


  const areasOfExpertise: string[] = [];
  const lowercaseLangs = langStats.map((l) => l.name.toLowerCase());

  if (lowercaseLangs.includes('typescript') || lowercaseLangs.includes('javascript') || lowercaseLangs.includes('html') || lowercaseLangs.includes('css')) {
    areasOfExpertise.push('Frontend Development');
  }
  if (lowercaseLangs.includes('python') || lowercaseLangs.includes('go') || lowercaseLangs.includes('rust') || lowercaseLangs.includes('java') || lowercaseLangs.includes('c#') || lowercaseLangs.includes('php') || lowercaseLangs.includes('ruby')) {
    areasOfExpertise.push('Backend Systems');
  }
  if (lowercaseLangs.includes('swift') || lowercaseLangs.includes('kotlin') || lowercaseLangs.includes('dart')) {
    areasOfExpertise.push('Mobile App Development');
  }
  if (lowercaseLangs.includes('shell') || lowercaseLangs.includes('rust') || lowercaseLangs.includes('c') || lowercaseLangs.includes('c++')) {
    areasOfExpertise.push('Systems Programming');
  }

  if (areasOfExpertise.length === 0) {
    areasOfExpertise.push('Full-stack Development');
  }


  let activityCount = user.public_repos;
  const recentDate = new Date();
  recentDate.setMonth(recentDate.getMonth() - 6);

  const recentlyUpdatedCount = repos.filter((repo) => {
    const updated = new Date(repo.updated_at);
    return updated > recentDate;
  }).length;

  let openSourceActivity: DeveloperSummary['openSourceActivity'] = 'Low';
  if (recentlyUpdatedCount >= 10 || activityCount > 50) {
    openSourceActivity = 'Very High';
  } else if (recentlyUpdatedCount >= 5 || activityCount > 25) {
    openSourceActivity = 'High';
  } else if (recentlyUpdatedCount >= 2 || activityCount > 10) {
    openSourceActivity = 'Medium';
  }


  let potentialRole = 'Software Engineer';
  if (areasOfExpertise.includes('Frontend Development') && areasOfExpertise.includes('Backend Systems')) {
    potentialRole = 'Full-Stack Developer';
  } else if (areasOfExpertise.includes('Frontend Development')) {
    potentialRole = 'Frontend Engineer';
  } else if (areasOfExpertise.includes('Backend Systems')) {
    potentialRole = 'Backend Developer';
  } else if (areasOfExpertise.includes('Mobile App Development')) {
    potentialRole = 'Mobile Engineer';
  } else if (areasOfExpertise.includes('Systems Programming')) {
    potentialRole = 'Systems Engineer';
  }


  const primaryLang = mainTechs[0];
  const techList = mainTechs.join(', ');
  const expertiseText = areasOfExpertise.slice(0, 2).join(' and ');
  const activityDesc = openSourceActivity === 'Very High' || openSourceActivity === 'High'
    ? 'shows vibrant open-source engagement with frequent repository updates'
    : openSourceActivity === 'Medium'
    ? 'maintains moderate open-source activity with periodic updates'
    : 'has modest public activity on GitHub currently';

  const explanation = `Based on public repository data, ${user.name || user.login} primarily builds projects using ${primaryLang}. Their public work exhibits expertise in ${expertiseText}, utilizing technologies like ${techList}. They demonstrate a ${openSourceActivity.toLowerCase()} level of open-source activity, which ${activityDesc}. Given their skillset and project profiles, they are highly suited for a ${potentialRole} position.`;


  const weaknesses: string[] = [];
  const totalRepoStars = repos.reduce((acc, r) => acc + r.stargazers_count, 0);


  if (!user.bio) weaknesses.push('Missing profile bio - add a professional summary');
  if (!user.location) weaknesses.push('No location specified on profile');
  if (!user.company) weaknesses.push('No company affiliation listed');
  if (!user.blog) weaknesses.push('No personal website or blog linked');


  if (langStats.length <= 1) {
    weaknesses.push('Limited language diversity - consider exploring other technologies');
  } else if (langStats.length <= 2) {
    weaknesses.push('Narrow technology focus - broadening your stack could increase opportunities');
  }


  if (repos.length < 10) weaknesses.push('Limited public repositories - consider contributing more to open source');
  if (totalRepoStars < 10) weaknesses.push('Low repository star count - improving project visibility could help');


  const now = new Date();
  const sixMonthsAgo = new Date(now.getFullYear(), now.getMonth() - 6, now.getDate());
  const recentlyUpdatedRepos = repos.filter(r => new Date(r.updated_at) > sixMonthsAgo);
  if (recentlyUpdatedRepos.length === 0) weaknesses.push('No recent activity in the last 6 months');


  const limitedWeaknesses = weaknesses.slice(0, 3);

  return {
    mainTechnologies: mainTechs,
    areasOfExpertise,
    weaknesses: limitedWeaknesses,
    openSourceActivity,
    potentialRole,
    explanation,
  };
}
