import { GitHubUser, GitHubRepository, LanguageStats, DeveloperInsights, TechnicalExpertiseScores, ActivityLevel, DeveloperArchetype } from '../types';



const FRONTEND_LANGUAGES = new Set(['typescript', 'javascript', 'html', 'css', 'vue', 'svelte', 'scss', 'sass', 'less']);
const BACKEND_LANGUAGES = new Set(['python', 'go', 'rust', 'java', 'c#', 'php', 'ruby', 'scala', 'kotlin', 'elixir', 'erlang', 'haskell']);
const DEVOPS_LANGUAGES = new Set(['shell', 'dockerfile', 'hcl', 'yaml', 'terraform']);
const DATABASE_LANGUAGES = new Set(['sql', 'plsql', 'tsql']);
const TESTING_KEYWORDS = ['test', 'spec', 'cypress', 'jest', 'vitest', 'mocha', 'chai', 'playwright', 'testing'];

function getLanguageSet(languages: LanguageStats[]): Set<string> {
  return new Set(languages.map(l => l.name.toLowerCase()));
}



function calculateTechnicalExpertise(
  languages: LanguageStats[],
  repos: GitHubRepository[]
): TechnicalExpertiseScores {
  const totalRepos = repos.length || 1;
  const langRepos = languages.reduce((sum, l) => sum + l.count, 0) || 1;


  let frontendScore = 0;
  const frontendLangCount = languages
    .filter(l => FRONTEND_LANGUAGES.has(l.name.toLowerCase()))
    .reduce((sum, l) => sum + l.count, 0);
  frontendScore = Math.min(100, Math.round((frontendLangCount / langRepos) * 100));


  let backendScore = 0;
  const backendLangCount = languages
    .filter(l => BACKEND_LANGUAGES.has(l.name.toLowerCase()))
    .reduce((sum, l) => sum + l.count, 0);
  backendScore = Math.min(100, Math.round((backendLangCount / langRepos) * 100));


  let devopsScore = 0;
  const devopsLangCount = languages
    .filter(l => DEVOPS_LANGUAGES.has(l.name.toLowerCase()))
    .reduce((sum, l) => sum + l.count, 0);
  devopsScore = Math.min(100, Math.round((devopsLangCount / langRepos) * 100));

  if (totalRepos > 15) devopsScore = Math.min(100, devopsScore + 15);
  if (totalRepos > 30) devopsScore = Math.min(100, devopsScore + 10);


  let dbScore = 0;
  const dbLangCount = languages
    .filter(l => DATABASE_LANGUAGES.has(l.name.toLowerCase()))
    .reduce((sum, l) => sum + l.count, 0);
  dbScore = Math.min(100, Math.round((dbLangCount / langRepos) * 100));


  let testScore = 0;
  const testRepoCount = repos.filter(repo => {
    const name = repo.name.toLowerCase();
    const desc = (repo.description || '').toLowerCase();
    return TESTING_KEYWORDS.some(kw => name.includes(kw) || desc.includes(kw));
  }).length;
  testScore = Math.min(100, Math.round((testRepoCount / totalRepos) * 100) + 5);

  const reposWithDesc = repos.filter(r => r.description).length;
  if ((reposWithDesc / totalRepos) > 0.7) testScore = Math.min(100, testScore + 10);

  return {
    frontend: Math.max(0, frontendScore),
    backend: Math.max(0, backendScore),
    devops: Math.max(0, devopsScore),
    databases: Math.max(0, dbScore),
    testing: Math.max(0, testScore),
  };
}



function assessRepositoryQuality(repos: GitHubRepository[]): { score: number; analysis: string } {
  if (repos.length === 0) {
    return { score: 0, analysis: 'No public repositories to evaluate.' };
  }

  let score = 50;
  const details: string[] = [];


  const reposWithDesc = repos.filter(r => r.description && r.description.length > 10);
  const descRatio = reposWithDesc.length / repos.length;
  if (descRatio > 0.8) {
    score += 15;
    details.push('Most repositories have detailed descriptions');
  } else if (descRatio > 0.5) {
    score += 8;
    details.push('About half of repositories have descriptions');
  } else {
    score -= 5;
    details.push('Many repositories lack descriptions');
  }


  const genericNames = repos.filter(r =>
    /^(test|demo|app|project|my|temp|sandbox|playground|learning|tutorial)[-_]?/i.test(r.name)
  ).length;
  const genericRatio = genericNames / repos.length;
  if (genericRatio > 0.3) {
    score -= 10;
    details.push('Several repositories have generic or placeholder names');
  } else if (genericRatio > 0.1) {
    score -= 3;
  } else {
    score += 5;
    details.push('Projects follow consistent naming conventions');
  }


  const languagesPresent = new Set(repos.map(r => r.language).filter(Boolean));
  if (languagesPresent.size >= 4) {
    score += 10;
    details.push(`Uses ${languagesPresent.size} different languages, showing diversity`);
  } else if (languagesPresent.size >= 2) {
    score += 5;
  } else {
    score -= 5;
    details.push('Limited language diversity across projects');
  }


  const totalStars = repos.reduce((sum, r) => sum + r.stargazers_count, 0);
  const avgStars = totalStars / repos.length;
  if (avgStars > 50) {
    score += 10;
    details.push('Projects have accumulated significant community interest');
  } else if (avgStars > 10) {
    score += 5;
  } else if (avgStars > 1) {
    score += 2;
  }


  const totalForks = repos.reduce((sum, r) => sum + r.forks_count, 0);
  const avgForks = totalForks / repos.length;
  if (avgForks > 20) {
    score += 10;
    details.push('High fork rate indicates collaborative projects');
  } else if (avgForks > 5) {
    score += 5;
  }


  const sixMonthsAgo = new Date();
  sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 6);
  const updatedRecently = repos.filter(r => new Date(r.updated_at) > sixMonthsAgo).length;
  const recentRatio = updatedRecently / repos.length;
  if (recentRatio > 0.8) {
    score += 10;
    details.push('Most repositories are actively maintained');
  } else if (recentRatio > 0.5) {
    score += 5;
    details.push('About half of repositories show recent activity');
  } else {
    score -= 5;
    details.push('Several repositories have not been updated recently');
  }


  const forkedRepos = repos.filter(r => r.fork).length;
  const forkRatio = forkedRepos / repos.length;
  if (forkRatio > 0.5) {
    score -= 10;
    details.push('Over half of repositories are forks, not original projects');
  } else if (forkRatio > 0.3) {
    score -= 5;
  }

  const finalScore = Math.max(0, Math.min(100, score));

  return {
    score: finalScore,
    analysis: details.length > 0 ? details.join('. ') + '.' : 'Repository quality is average based on available data.',
  };
}



function assessOpenSourceImpact(
  profile: GitHubUser,
  repos: GitHubRepository[]
): { level: DeveloperInsights['openSourceImpact']['level']; analysis: string } {
  const totalStars = repos.reduce((sum, r) => sum + r.stargazers_count, 0);
  const totalForks = repos.reduce((sum, r) => sum + r.forks_count, 0);
  const followers = profile.followers;

  let level: DeveloperInsights['openSourceImpact']['level'] = 'Beginner Contributor';
  const signals: string[] = [];


  if (totalStars > 1000 || followers > 500 || totalForks > 200) {
    level = 'Open Source Leader';
    signals.push('Significant community following and project adoption');
  } else if (totalStars > 200 || followers > 100 || totalForks > 50) {
    level = 'Community Builder';
    signals.push('Growing community presence with notable project traction');
  } else if (totalStars > 20 || followers > 20 || repos.length > 15) {
    level = 'Active Contributor';
    signals.push('Regular contributions with moderate community engagement');
  } else {
    level = 'Beginner Contributor';
    signals.push('Early stage of open source journey');
  }


  const parts: string[] = [];
  if (totalStars > 0) parts.push(`${totalStars} stars across repositories`);
  if (totalForks > 0) parts.push(`${totalForks} forks`);
  if (followers > 0) parts.push(`${followers} followers`);

  let analysis = `${level} level. `;
  if (parts.length > 0) analysis += `Metrics: ${parts.join(', ')}. `;
  analysis += signals[0];

  return { level, analysis };
}



function determineActivityLevel(
  profile: GitHubUser,
  repos: GitHubRepository[]
): ActivityLevel {
  const sixMonthsAgo = new Date();
  sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 6);

  const recentlyUpdated = repos.filter(r => new Date(r.updated_at) > sixMonthsAgo).length;
  const activityCount = profile.public_repos + profile.public_gists;

  if (recentlyUpdated >= 10 || activityCount > 50 || profile.followers > 200) {
    return 'Very Active';
  } else if (recentlyUpdated >= 5 || activityCount > 25) {
    return 'Active';
  } else if (recentlyUpdated >= 2 || activityCount > 10) {
    return 'Moderate';
  }
  return 'Low Activity';
}



function determineArchetype(
  expertise: TechnicalExpertiseScores,
  languages: LanguageStats[],
  repos: GitHubRepository[]
): DeveloperArchetype {
  const langSet = getLanguageSet(languages);
  const isFrontendStrong = expertise.frontend > 65;
  const isBackendStrong = expertise.backend > 55;
  const isDevOpsStrong = expertise.devops > 40;
  const isDataStrong = expertise.databases > 40;


  const hasAIML = langSet.has('python') && (
    repos.some(r => {
      const n = r.name.toLowerCase();
      return n.includes('ml') || n.includes('ai') || n.includes('machine') || n.includes('deep') ||
        n.includes('neural') || n.includes('tensor') || n.includes('pytorch') ||
        n.includes('data-science') || n.includes('data') || n.includes('analysis');
    })
  );

  if (hasAIML && isBackendStrong) return 'AI/ML Engineer';
  if (isDevOpsStrong && isBackendStrong && repos.length > 20) return 'DevOps Engineer';
  if (isFrontendStrong && isBackendStrong) return 'Full Stack Builder';
  if (isFrontendStrong && !isBackendStrong) return 'Frontend Specialist';
  if (isBackendStrong && !isFrontendStrong && isDataStrong) return 'Backend Specialist';
  if (isBackendStrong && !isFrontendStrong) return 'Backend Specialist';


  const hasManyLanguages = languages.length >= 5;
  const hasHighStars = repos.some(r => r.stargazers_count > 50);

  if (hasHighStars) return 'Open Source Maintainer';
  if (hasManyLanguages && repos.length > 10) return 'Startup Engineer';
  if (repos.length < 8) return 'Product Engineer';
  if (isBackendStrong && isDevOpsStrong) return 'Systems Engineer';

  return 'Full Stack Builder';
}



function generateCareerInsights(
  _expertise: TechnicalExpertiseScores,
  archetype: DeveloperArchetype,
  tier: string,
  _repos: GitHubRepository[]
): DeveloperInsights['careerInsights'] {

  let currentLevel: string;
  if (tier === 'Expert') currentLevel = 'Senior (Staff/Principal)';
  else if (tier === 'Advanced') currentLevel = 'Mid-Senior Level';
  else if (tier === 'Intermediate') currentLevel = 'Mid-Level';
  else currentLevel = 'Junior/Entry Level';


  const roleMap: Record<DeveloperArchetype, string> = {
    'Frontend Specialist': 'Senior Frontend Engineer',
    'Backend Specialist': 'Senior Backend Engineer',
    'Full Stack Builder': 'Full Stack Engineer',
    'Open Source Maintainer': 'Open Source Program Manager / Developer Advocate',
    'Startup Engineer': 'Founding Engineer / Early-Stage Startup Engineer',
    'Product Engineer': 'Product Engineer',
    'DevOps Engineer': 'DevOps / Platform Engineer',
    'AI/ML Engineer': 'AI/ML Engineer',
    'Systems Engineer': 'Systems / Infrastructure Engineer',
  };

  const recommendedRole = roleMap[archetype] || 'Software Engineer';


  let nextStep: string;
  if (tier === 'Expert') {
    nextStep = 'Consider architectural leadership or an engineering manager track';
  } else if (tier === 'Advanced') {
    nextStep = 'Deepen expertise in cloud infrastructure and system design';
  } else if (tier === 'Intermediate') {
    nextStep = 'Build a portfolio of complex, full-cycle projects and contribute to open source';
  } else {
    nextStep = 'Focus on fundamentals, build side projects, and document learning through READMEs';
  }

  return { currentLevel, recommendedRole, nextStep };
}



function generateStrengths(
  profile: GitHubUser,
  repos: GitHubRepository[],
  expertise: TechnicalExpertiseScores,
  archetype: DeveloperArchetype
): string[] {
  const strengths: string[] = [];
  const totalStars = repos.reduce((sum, r) => sum + r.stargazers_count, 0);
  const reposWithDesc = repos.filter(r => r.description).length;
  const langCount = new Set(repos.map(r => r.language).filter(Boolean)).size;


  if (expertise.frontend > 80) strengths.push('Strong frontend development expertise');
  else if (expertise.frontend > 60) strengths.push('Proficient in frontend technologies');

  if (expertise.backend > 80) strengths.push('Strong backend systems expertise');
  else if (expertise.backend > 60) strengths.push('Solid backend development skills');

  if (expertise.testing > 60) strengths.push('Good testing practices and quality awareness');


  if (totalStars > 100) strengths.push('Projects have attracted meaningful community interest');
  if (profile.followers > 50) strengths.push('Respected presence in the developer community');
  if (repos.length > 20) strengths.push('Extensive portfolio of projects and repositories');
  if (langCount >= 4) strengths.push('Multilingual developer with diverse technical range');
  if ((reposWithDesc / Math.max(1, repos.length)) > 0.7) strengths.push('Good documentation practices');


  if (archetype === 'Full Stack Builder') strengths.push('Versatile full-stack development capability');
  if (archetype === 'Open Source Maintainer') strengths.push('Active open source maintenance and community building');
  if (archetype === 'AI/ML Engineer') strengths.push('Machine learning and data science expertise');
  if (archetype === 'DevOps Engineer') strengths.push('Infrastructure automation and DevOps practices');


  if (strengths.length === 0) {
    strengths.push('Active GitHub presence with public repositories');
    if (repos.length > 0) strengths.push('Demonstrates initiative through project creation');
  }

  return strengths.slice(0, 6);
}



function generateImprovements(
  profile: GitHubUser,
  repos: GitHubRepository[],
  expertise: TechnicalExpertiseScores
): string[] {
  const improvements: string[] = [];


  if (expertise.testing < 30) improvements.push('Add unit and integration tests to increase code reliability');
  if (expertise.devops < 30) improvements.push('Explore CI/CD workflows and infrastructure-as-code practices');
  if (expertise.databases < 30) improvements.push('Deepen database skills (SQL, data modeling, ORMs)');


  if (!profile.bio) improvements.push('Complete your GitHub profile with a professional bio');
  if (!profile.blog) improvements.push('Add a personal website or blog to showcase your work');


  const reposWithoutDesc = repos.filter(r => !r.description).length;
  if (repos.length > 0 && (reposWithoutDesc / repos.length) > 0.5) {
    improvements.push('Improve README documentation across your repositories');
  }

  const forkedRepos = repos.filter(r => r.fork).length;
  if (repos.length > 0 && (forkedRepos / repos.length) > 0.5) {
    improvements.push('Focus on creating original projects alongside forked contributions');
  }


  const sixMonthsAgo = new Date();
  sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 6);
  const recentCount = repos.filter(r => new Date(r.updated_at) > sixMonthsAgo).length;
  if (recentCount === 0) improvements.push('Increase recent activity to maintain an active GitHub presence');


  if (improvements.length < 2) {
    improvements.push('Contribute to larger open source projects for broader exposure');
    improvements.push('Explore cloud platforms (AWS/GCP/Azure) to complement your skill set');
  }

  return improvements.slice(0, 5);
}



function calculateEngineeringScore(
  expertise: TechnicalExpertiseScores,
  repoQuality: { score: number },
  activityLevel: ActivityLevel,
  profile: GitHubUser,
  repos: GitHubRepository[]
): { score: number; tier: DeveloperInsights['tier'] } {
  const totalStars = repos.reduce((sum, r) => sum + r.stargazers_count, 0);
  const totalForks = repos.reduce((sum, r) => sum + r.forks_count, 0);


  const breadthScore = (expertise.frontend + expertise.backend + expertise.devops + expertise.databases + expertise.testing) / 5;


  const qualityScore = repoQuality.score;


  const activityMap: Record<ActivityLevel, number> = {
    'Very Active': 95,
    'Active': 75,
    'Moderate': 50,
    'Low Activity': 25,
  };
  const activityScore = activityMap[activityLevel];


  let impactScore = 0;
  if (totalStars > 1000) impactScore = 95;
  else if (totalStars > 500) impactScore = 85;
  else if (totalStars > 100) impactScore = 70;
  else if (totalStars > 20) impactScore = 50;
  else if (totalStars > 0) impactScore = 30;
  else impactScore = 10;


  if (profile.followers > 200) impactScore = Math.min(100, impactScore + 10);
  else if (profile.followers > 50) impactScore = Math.min(100, impactScore + 5);


  let complexityScore = 30;
  complexityScore += Math.min(20, repos.length * 1.5);
  complexityScore += Math.min(15, totalForks * 0.5);
  complexityScore += Math.min(15, new Set(repos.map(r => r.language).filter(Boolean)).size * 3);
  complexityScore = Math.min(100, complexityScore);


  const total =
    (breadthScore * 0.25) +
    (qualityScore * 0.20) +
    (activityScore * 0.20) +
    (impactScore * 0.15) +
    (complexityScore * 0.20);

  const finalScore = Math.max(0, Math.min(100, Math.round(total)));


  let tier: DeveloperInsights['tier'] = 'Beginner';
  if (finalScore >= 85) tier = 'Expert';
  else if (finalScore >= 65) tier = 'Advanced';
  else if (finalScore >= 40) tier = 'Intermediate';

  return { score: finalScore, tier };
}



function generateSummary(
  profile: GitHubUser,
  repos: GitHubRepository[],
  archetype: DeveloperArchetype,
  activityLevel: ActivityLevel,
  tier: string
): string {
  const totalStars = repos.reduce((sum, r) => sum + r.stargazers_count, 0);
  const langSet = new Set(repos.map(r => r.language).filter(Boolean));
  const mainLangs = Array.from(langSet).slice(0, 3).join(', ');
  const repoCount = repos.length;

  const summary = `${profile.name || profile.login} is a${/^[aeiou]/i.test(archetype[0]) ? 'n' : ''} ${archetype} with a ${tier.toLowerCase()} level engineering profile. ` +
    `With ${repoCount} public repositories using technologies like ${mainLangs || 'various tools'}, ` +
    `they demonstrate ${activityLevel.toLowerCase()} development activity. ` +
    `Their work has accumulated ${totalStars} stars${totalStars > 0 ? ', indicating ' : ', showing '}` +
    `${totalStars > 100 ? 'meaningful community engagement and project impact.' : 'growing community presence.'}`;

  return summary;
}



export function generateDeveloperInsights(
  profile: GitHubUser,
  repos: GitHubRepository[],
  languages: LanguageStats[]
): DeveloperInsights {

  const technicalExpertise = calculateTechnicalExpertise(languages, repos);


  const repositoryQuality = assessRepositoryQuality(repos);


  const activityLevel = determineActivityLevel(profile, repos);


  const openSourceImpact = assessOpenSourceImpact(profile, repos);


  const developerType = determineArchetype(technicalExpertise, languages, repos);


  const { score: engineeringScore, tier } = calculateEngineeringScore(
    technicalExpertise,
    repositoryQuality,
    activityLevel,
    profile,
    repos
  );


  const strengths = generateStrengths(profile, repos, technicalExpertise, developerType);


  const improvements = generateImprovements(profile, repos, technicalExpertise);


  const careerInsights = generateCareerInsights(technicalExpertise, developerType, tier, repos);


  const summary = generateSummary(profile, repos, developerType, activityLevel, tier);

  return {
    summary,
    engineeringScore,
    tier,
    activityLevel,
    developerType,
    technicalExpertise,
    repositoryQuality,
    openSourceImpact,
    strengths,
    improvements,
    careerInsights,
  };
}