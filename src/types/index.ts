export interface GitHubUser {
  login: string;
  id: number;
  avatar_url: string;
  html_url: string;
  name: string | null;
  company: string | null;
  blog: string | null;
  location: string | null;
  email: string | null;
  bio: string | null;
  twitter_username: string | null;
  public_repos: number;
  public_gists: number;
  followers: number;
  following: number;
  created_at: string;
  updated_at: string;
}

export interface GitHubRepository {
  id: number;
  name: string;
  full_name: string;
  html_url: string;
  description: string | null;
  fork: boolean;
  stargazers_count: number;
  forks_count: number;
  watchers_count: number;
  language: string | null;
  languages_url: string;
  created_at: string;
  updated_at: string;
  pushed_at: string;
  size: number;
}

export interface LanguageStats {
  name: string;
  value: number;
  count: number;
  color: string;
}

export interface DeveloperScore {
  score: number;
  breakdown: {
    followers: number;
    repos: number;
    stars: number;
    forks: number;
    completeness: number;
  };
  skillLevel: 'Beginner' | 'Intermediate' | 'Advanced' | 'Expert';
}

export interface DeveloperSummary {
  mainTechnologies: string[];
  areasOfExpertise: string[];
  weaknesses: string[];
  openSourceActivity: 'Low' | 'Medium' | 'High' | 'Very High';
  potentialRole: string;
  explanation: string;
}



export interface TechnicalExpertiseScores {
  frontend: number;
  backend: number;
  devops: number;
  databases: number;
  testing: number;
}

export interface RepositoryQualityAssessment {
  score: number;
  analysis: string;
}

export interface OpenSourceImpactAssessment {
  level: 'Beginner Contributor' | 'Active Contributor' | 'Community Builder' | 'Open Source Leader';
  analysis: string;
}

export interface CareerInsights {
  currentLevel: string;
  recommendedRole: string;
  nextStep: string;
}

export type DeveloperArchetype =
  | 'Frontend Specialist'
  | 'Backend Specialist'
  | 'Full Stack Builder'
  | 'Open Source Maintainer'
  | 'Startup Engineer'
  | 'Product Engineer'
  | 'DevOps Engineer'
  | 'AI/ML Engineer'
  | 'Systems Engineer';

export type ActivityLevel = 'Very Active' | 'Active' | 'Moderate' | 'Low Activity';

export interface DeveloperInsights {
  summary: string;
  engineeringScore: number;
  tier: 'Beginner' | 'Intermediate' | 'Advanced' | 'Expert';
  activityLevel: ActivityLevel;
  developerType: DeveloperArchetype;
  technicalExpertise: TechnicalExpertiseScores;
  repositoryQuality: RepositoryQualityAssessment;
  openSourceImpact: OpenSourceImpactAssessment;
  strengths: string[];
  improvements: string[];
  careerInsights: CareerInsights;
}

export interface GitHubDataResult {
  profile: GitHubUser;
  repos: GitHubRepository[];
  score: DeveloperScore;
  languages: LanguageStats[];
  summary: DeveloperSummary;
  insights: DeveloperInsights;
}

export interface ProfileComparisonData {
  user1: {
    profile: GitHubUser;
    repos: GitHubRepository[];
    score: DeveloperScore;
    languages: LanguageStats[];
  };
  user2: {
    profile: GitHubUser;
    repos: GitHubRepository[];
    score: DeveloperScore;
    languages: LanguageStats[];
  };
}