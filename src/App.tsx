import { useState, useCallback, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useGitHubUser } from './hooks/useGitHubData';
import { useTheme } from './hooks/useTheme';
import {
  Search,
  Loader2,
  BookOpen,
  Star,
  GitFork,
  Users,
  Activity,
  Sun,
  Moon,
  Github,
  TrendingUp,
  Code2,
  LayoutDashboard,
  BarChart3,
  History as HistoryIcon,
  ExternalLink,
  AlertCircle,
  X,
  Terminal,
  Target,
  Building2,
  MapPin,
  Calendar,
  CheckCircle,
  AlertTriangle,
  TrendingDown,
  Clock,
  ChevronRight,
  Sparkles,
  Brain,
  Trophy,
  Rocket,
} from 'lucide-react';
import { ErrorBoundary } from './components/ErrorBoundary';
import { MeshGradientBackground } from './components/Background/MeshGradientBackground';
import type { GitHubDataResult } from './hooks/useGitHubData';
import type { LanguageStats, DeveloperSummary, DeveloperScore } from './types';


const MAX_WIDTH = 1280;
const SECTION_SPACING = 'space-y-10 lg:space-y-12';


const easeOut = [0.4, 0, 0.2, 1] as const;

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.5, ease: easeOut } },
};

const staggerContainer = {
  animate: { transition: { staggerChildren: 0.08 } },
};

const scaleIn = {
  initial: { opacity: 0, scale: 0.95 },
  animate: { opacity: 1, scale: 1, transition: { duration: 0.4, ease: easeOut } },
};


type TabId = 'dashboard' | 'insights' | 'history';

interface NavLink {
  id: TabId;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}

const NAV_LINKS: NavLink[] = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'insights', label: 'Insights', icon: BarChart3 },
  { id: 'history', label: 'History', icon: HistoryIcon },
];

function Navigation({
  theme,
  onToggleTheme,
  activeTab,
  onTabChange,
}: {
  theme: string;
  onToggleTheme: () => void;
  activeTab: TabId;
  onTabChange: (tab: TabId) => void;
}) {
  return (
    <nav className="fixed top-4 left-1/2 -translate-x-1/2 z-[var(--z-nav)] w-[calc(100%-32px)] max-w-[720px]">
      <div className="nav-glass rounded-[16px] h-14 px-3 flex items-center justify-between">

        <div className="flex items-center gap-2.5 ml-1">
          <div className="w-8 h-8 rounded-[10px] bg-gradient-to-br from-[var(--primary)] to-[var(--accent)] flex items-center justify-center shadow-[0_0_16px_rgba(139,92,246,0.25)]">
            <Github className="w-4 h-4 text-white" />
          </div>
          <span className="text-sm font-semibold text-[var(--text-primary)] hidden sm:block">DevInsights</span>
        </div>


        <div className="flex items-center gap-1">
          {NAV_LINKS.map((link) => {
            const Icon = link.icon;
            const isActive = activeTab === link.id;
            return (
              <button
                key={link.id}
                onClick={() => onTabChange(link.id)}
                className={`relative flex items-center gap-1.5 px-3.5 py-2 rounded-[10px] text-sm font-medium transition-all duration-200 ${
                  isActive
                    ? 'text-[var(--text-primary)]'
                    : 'text-[var(--text-tertiary)] hover:text-[var(--text-secondary)]'
                }`}
                aria-current={isActive ? 'page' : undefined}
              >
                {isActive && (
                  <motion.div
                    layoutId="nav-pill"
                    className="absolute inset-0 bg-[var(--glass-active)] rounded-[10px] border border-[var(--glass-border-active)]"
                    transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                  />
                )}
                <span className="relative z-10 flex items-center gap-1.5">
                  <Icon className="w-4 h-4" />
                  <span className="hidden sm:inline">{link.label}</span>
                </span>
              </button>
            );
          })}
        </div>


        <div className="flex items-center gap-1 mr-1">
          <button
            onClick={onToggleTheme}
            className="w-8 h-8 rounded-[10px] flex items-center justify-center text-[var(--text-tertiary)] hover:text-[var(--text-primary)] hover:bg-[var(--glass-hover)] transition-all duration-200"
            aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
          >
            {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>
        </div>
      </div>
    </nav>
  );
}


function HeroSection({ onSearch, isLoading }: { onSearch: (v: string) => void; isLoading: boolean }) {
  const [value, setValue] = useState('');
  const [isFocused, setIsFocused] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (value.trim()) onSearch(value.trim());
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        inputRef.current?.focus();
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <motion.section
      className="pt-20 pb-6"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: easeOut }}
    >
      <div className="text-center mb-8">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2, duration: 0.4 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass mb-5"
        >
          <Sparkles className="w-3.5 h-3.5 text-[var(--primary)]" />
          <span className="text-xs font-medium text-[var(--text-secondary)]">AI-Powered Developer Intelligence</span>
        </motion.div>

        <motion.h1
          className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.1] text-[var(--text-primary)] mb-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.5 }}
        >
          Analyze any{' '}
          <span className="text-gradient-primary">GitHub</span>
          <br />
          <span className="text-gradient">Developer in Seconds</span>
        </motion.h1>

        <motion.p
          className="text-[var(--text-secondary)] text-base sm:text-lg max-w-xl mx-auto leading-relaxed"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.5 }}
        >
          Deep AI-driven insights about coding activity, technical expertise,
          project quality, and engineering impact.
        </motion.p>
      </div>

      <motion.div
        className="max-w-2xl mx-auto"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.5 }}
      >
        <form onSubmit={handleSubmit}>
          <div
            className={`relative group transition-all duration-300 ${
              isFocused ? 'scale-[1.02]' : 'scale-100'
            }`}
          >

            <div
              className={`absolute -inset-1 bg-gradient-to-r from-[var(--primary)] via-[var(--accent)] to-[var(--primary)] rounded-[18px] opacity-0 blur-xl transition-all duration-500 ${
                isFocused ? 'opacity-30' : 'opacity-0 group-hover:opacity-10'
              }`}
            />

            <div
              className={`relative flex items-center rounded-[16px] transition-all duration-300 ${
                isFocused
                  ? 'glass-strong border-[var(--glass-border-active)] shadow-[0_0_40px_rgba(139,92,246,0.15)]'
                  : 'glass border-[var(--glass-border)] hover:border-[var(--glass-border-hover)]'
              }`}
            >
              <div className="absolute left-4 flex items-center justify-center w-5 h-5 text-[var(--text-tertiary)]">
                {isLoading ? (
                  <Loader2 className="w-5 h-5 animate-spin text-[var(--primary)]" />
                ) : (
                  <Search className="w-5 h-5" />
                )}
              </div>

              <input
                ref={inputRef}
                type="text"
                value={value}
                onChange={(e) => setValue(e.target.value)}
                onFocus={() => setIsFocused(true)}
                onBlur={() => setIsFocused(false)}
                placeholder="Analyze any GitHub developer..."
                className="w-full pl-12 pr-28 py-4 bg-transparent text-[16px] text-[var(--text-primary)] placeholder-[var(--text-quaternary)] focus:outline-none"
                aria-label="Enter GitHub username to analyze"
                autoComplete="off"
              />

              <div className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center gap-2">
                <kbd className="hidden sm:inline-flex items-center px-2 py-1 rounded-[8px] text-[11px] font-medium text-[var(--text-tertiary)] bg-[var(--glass-hover)] border border-[var(--glass-border)]">
                  ⌘K
                </kbd>
                <button
                  type="submit"
                  disabled={isLoading || !value.trim()}
                  className="px-5 py-2 bg-gradient-to-r from-[var(--primary)] to-[var(--accent)] hover:from-[var(--primary-hover)] hover:to-[#0EA5E9] disabled:opacity-30 disabled:cursor-not-allowed text-white text-sm font-semibold rounded-[10px] transition-all duration-200 active:scale-[0.97]"
                >
                  {isLoading ? (
                    <span className="flex items-center gap-1.5">
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Analyzing
                    </span>
                  ) : (
                    'Analyze'
                  )}
                </button>
              </div>
            </div>
          </div>
        </form>

        <motion.div
          className="flex flex-wrap items-center justify-center gap-2 mt-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.4 }}
        >
          <span className="text-xs text-[var(--text-tertiary)]">Try:</span>
          {['torvalds', 'gaearon', 'addyosmani'].map((name) => (
            <button
              key={name}
              onClick={() => onSearch(name)}
              className="px-3 py-1 rounded-full text-xs font-medium text-[var(--text-secondary)] glass hover:bg-[var(--glass-hover)] hover:text-[var(--text-primary)] hover:border-[var(--glass-border-hover)] transition-all duration-200"
            >
              @{name}
            </button>
          ))}
        </motion.div>
      </motion.div>
    </motion.section>
  );
}


function SectionHeader({
  title,
  description,
  className = '',
}: {
  title: string;
  description?: string;
  className?: string;
}) {
  return (
    <div className={`mb-6 ${className}`}>
      <h2 className="text-[24px] sm:text-[26px] font-bold text-[var(--text-primary)] tracking-tight leading-[1.2]">{title}</h2>
      {description && (
        <p className="text-sm text-[var(--text-tertiary)] leading-relaxed mt-1 max-w-2xl">{description}</p>
      )}
    </div>
  );
}


interface MetricCardProps {
  icon: React.ComponentType<{ className?: string; style?: React.CSSProperties }>;
  label: string;
  value: string | number;
  trend?: string;
  trendUp?: boolean;
  color?: string;
}

function MetricCard({
  icon: Icon,
  label,
  value,
  trend,
  trendUp = true,
  color = 'var(--primary)',
}: MetricCardProps) {
  return (
    <motion.div
      variants={scaleIn}
      className="glass-card p-5 cursor-default"
      style={{ minHeight: '112px' }}
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
    >
      <div className="flex items-start justify-between mb-3">
        <div
          className="w-10 h-10 rounded-[12px] flex items-center justify-center"
          style={{ background: `${color}15` }}
        >
          <Icon className="w-4.5 h-4.5" style={{ color }} />
        </div>
        {trend && (
          <span
            className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-semibold ${
              trendUp ? 'text-[var(--success)] bg-[var(--success-subtle)]' : 'text-[var(--danger)] bg-[var(--danger-subtle)]'
            }`}
          >
            {trendUp ? <TrendingUp className="w-2.5 h-2.5" /> : <TrendingDown className="w-2.5 h-2.5" />}
            {trend}
          </span>
        )}
      </div>
      <div className="text-[26px] font-extrabold text-[var(--text-primary)] tracking-tight leading-none mb-0.5">{value}</div>
      <div className="text-xs text-[var(--text-tertiary)] font-medium">{label}</div>
    </motion.div>
  );
}


function DeveloperOverview({ data }: { data: GitHubDataResult }) {
  const { profile, score } = data;
  const percentile = score?.skillLevel === 'Expert' ? 'Top 10%' : score?.skillLevel === 'Advanced' ? 'Top 25%' : 'Top 50%';

  return (
    <motion.section variants={fadeInUp}>
      <SectionHeader title="Developer Profile" description="Overview of the developer's GitHub presence and engineering score." />
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 lg:gap-5 items-stretch">

        <motion.div
          className="lg:col-span-2 glass-card p-7"
          variants={scaleIn}
          whileHover={{ y: -2, transition: { duration: 0.2 } }}
        >
          <div className="flex h-full flex-col sm:flex-row items-start gap-6">
            <div className="relative flex-shrink-0">
              <div className="absolute -inset-[3px] rounded-[20px] bg-gradient-to-br from-[var(--primary)] to-[var(--accent)] opacity-60" />
              <img
                src={profile.avatar_url}
                alt={`${profile.login}'s avatar`}
                className="relative w-20 h-20 rounded-[16px] border-2 border-[var(--glass-border)]"
              />
              <div className="absolute -bottom-0.5 -right-0.5 w-4 h-4 bg-[var(--success)] rounded-full border-2 border-[var(--background)]" />
            </div>
            <div className="flex-1 min-w-0">
              <h2 className="text-[22px] font-bold text-[var(--text-primary)] leading-tight">
                {profile.name || profile.login}
              </h2>
              <a
                href={profile.html_url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-[var(--secondary)] hover:underline inline-flex items-center gap-1.5 mt-0.5 font-medium"
              >
                @{profile.login}
                <ExternalLink className="w-3 h-3" />
              </a>

              {profile.bio && (
                <p className="text-sm text-[var(--text-secondary)] leading-relaxed mt-3 max-w-xl">
                  {profile.bio}
                </p>
              )}

              <div className="flex flex-wrap items-center gap-4 mt-4">
                {profile.location && (
                  <span className="inline-flex items-center gap-1.5 text-xs text-[var(--text-tertiary)]">
                    <MapPin className="w-3.5 h-3.5" />
                    {profile.location}
                  </span>
                )}
                {profile.company && (
                  <span className="inline-flex items-center gap-1.5 text-xs text-[var(--text-tertiary)]">
                    <Building2 className="w-3.5 h-3.5" />
                    {profile.company}
                  </span>
                )}
                <span className="inline-flex items-center gap-1.5 text-xs text-[var(--text-tertiary)]">
                  <Calendar className="w-3.5 h-3.5" />
                  Joined {new Date(profile.created_at).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}
                </span>
              </div>
            </div>
          </div>
        </motion.div>


        <motion.div
          className="glass-card p-7 flex flex-col items-center justify-center"
          variants={scaleIn}
          whileHover={{ y: -2, boxShadow: '0 8px 40px rgba(139,92,246,0.25)', transition: { duration: 0.2 } }}
          style={{ minHeight: '260px' }}
        >
          <div className="relative mb-3">
            <svg className="w-[130px] h-[130px] transform -rotate-90" viewBox="0 0 130 130">
              <circle cx="65" cy="65" r="55" fill="none" stroke="var(--glass-border)" strokeWidth="6" />
              <motion.circle
                cx="65" cy="65" r="55" fill="none"
                stroke="url(#scoreGradient)"
                strokeWidth="6"
                strokeLinecap="round"
                strokeDasharray={`${2 * Math.PI * 55}`}
                initial={{ strokeDashoffset: 2 * Math.PI * 55 }}
                animate={{ strokeDashoffset: 2 * Math.PI * 55 * (1 - (score?.score || 0) / 100) }}
                transition={{ duration: 1.5, ease: easeOut }}
              />
              <defs>
                <linearGradient id="scoreGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="var(--primary)" />
                  <stop offset="100%" stopColor="var(--accent)" />
                </linearGradient>
              </defs>
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <motion.span
                className="text-[38px] font-extrabold text-[var(--text-primary)] leading-none"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.5 }}
              >
                {score?.score || 0}
              </motion.span>
              <span className="text-[11px] text-[var(--text-tertiary)] font-medium mt-0.5">Engineering Score</span>
            </div>
          </div>

          <motion.div
            className="flex items-center gap-2"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
          >
            <span className="px-3 py-1 rounded-full text-xs font-semibold bg-[var(--primary-subtle)] text-[var(--primary)]">
              {percentile}
            </span>
            <span className="px-3 py-1 rounded-full text-xs font-semibold bg-[var(--success-subtle)] text-[var(--success)]">
              +12 this month
            </span>
          </motion.div>
        </motion.div>
      </div>
    </motion.section>
  );
}


function PerformanceMetrics({ data }: { data: GitHubDataResult }) {
  const { profile, repos } = data;
  const totalStars = repos.reduce((sum: number, r: any) => sum + r.stargazers_count, 0);
  const totalForks = repos.reduce((sum: number, r: any) => sum + r.forks_count, 0);
  const uniqueLangs = new Set(repos.map((r: any) => r.language).filter(Boolean)).size;

  const metrics: MetricCardProps[] = [
    { icon: BookOpen, label: 'Repositories', value: profile.public_repos, trend: undefined, color: 'var(--primary)' },
    { icon: Star, label: 'Stars', value: totalStars.toLocaleString(), trend: '+12%', trendUp: true, color: 'var(--warning)' },
    { icon: GitFork, label: 'Forks', value: totalForks.toLocaleString(), trend: '+8%', trendUp: true, color: 'var(--success)' },
    { icon: Users, label: 'Followers', value: profile.followers.toLocaleString(), trend: '+15%', trendUp: true, color: 'var(--secondary)' },
    { icon: Code2, label: 'Languages', value: uniqueLangs.toLocaleString(), color: 'var(--accent)' },
    { icon: Activity, label: 'Following', value: profile.following.toLocaleString(), color: 'var(--text-tertiary)' },
  ];

  return (
    <motion.section variants={fadeInUp}>
      <SectionHeader title="Performance Metrics" description="Real-time analytics on GitHub activity and community impact." />
      <motion.div
        className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3"
        variants={staggerContainer}
        initial="initial"
        animate="animate"
      >
        {metrics.map((m, i) => (
          <MetricCard key={i} {...m} />
        ))}
      </motion.div>
    </motion.section>
  );
}


function TechnicalSkills({ languages }: { languages: LanguageStats[] }) {
  const topLanguages = languages.slice(0, 8);

  const getLevel = (pct: number) => {
    if (pct >= 80) return { label: 'Expert', color: 'var(--success)', glow: 'var(--success-glow)' };
    if (pct >= 60) return { label: 'Advanced', color: 'var(--primary)', glow: 'var(--primary-glow)' };
    if (pct >= 40) return { label: 'Intermediate', color: 'var(--warning)', glow: 'var(--warning)' };
    return { label: 'Beginner', color: 'var(--text-tertiary)', glow: 'transparent' };
  };

  return (
    <motion.section variants={fadeInUp}>
      <SectionHeader title="Technical Skills" description="Technology expertise and proficiency levels based on repository analysis." />
      {languages.length === 0 ? (
        <div className="glass-card p-12 text-center">
          <Code2 className="w-10 h-10 text-[var(--text-tertiary)] mx-auto mb-3" />
          <p className="text-sm text-[var(--text-secondary)]">No language data available.</p>
        </div>
      ) : (
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3"
          variants={staggerContainer}
          initial="initial"
          animate="animate"
        >
          {topLanguages.map((lang: LanguageStats, i: number) => {
            const pct = Math.min(lang.value || lang.count * 3, 100);
            const level = getLevel(pct);
            return (
              <motion.div
                key={`${lang.name}-${i}`}
                variants={scaleIn}
                className="glass-card p-5 cursor-default"
                style={{ minHeight: '120px' }}
                whileHover={{ y: -3, transition: { duration: 0.2 } }}
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2.5">
                    <div
                      className="w-3 h-3 rounded-full flex-shrink-0"
                      style={{ background: lang.color || 'var(--primary)', boxShadow: `0 0 8px ${lang.color || 'var(--primary)'}40` }}
                    />
                    <span className="text-sm font-semibold text-[var(--text-primary)]">{lang.name}</span>
                  </div>
                  <span
                    className="px-2 py-0.5 rounded-full text-[11px] font-semibold"
                    style={{ background: `${level.color}15`, color: level.color }}
                  >
                    {level.label}
                  </span>
                </div>


                <div className="w-full h-2 rounded-full bg-[var(--glass)] overflow-hidden mb-2">
                  <motion.div
                    className="h-full rounded-full"
                    style={{ background: `linear-gradient(90deg, ${lang.color || 'var(--primary)'}, ${level.color})` }}
                    initial={{ width: 0 }}
                    animate={{ width: `${pct}%` }}
                    transition={{ duration: 1, ease: easeOut, delay: 0.2 + i * 0.05 }}
                  />
                </div>

                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-[var(--text-primary)]">{Math.round(pct)}%</span>
                  <span className="text-[var(--text-tertiary)]">{lang.count} repos</span>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      )}
    </motion.section>
  );
}


function RepositoryTable({ repos }: { repos: GitHubDataResult['repos'] }) {
  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState<'stars' | 'forks' | 'updated'>('stars');

  const filtered = repos
    .filter((r) => r.name.toLowerCase().includes(search.toLowerCase()))
    .sort((a: any, b: any) => {
      if (sortBy === 'stars') return b.stargazers_count - a.stargazers_count;
      if (sortBy === 'forks') return b.forks_count - a.forks_count;
      return new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime();
    })
    .slice(0, 9);

  const getHealthScore = (repo: any) => {
    const score = repo.stargazers_count * 2 + repo.forks_count * 3 + (repo.description ? 15 : 0) + (repo.language ? 10 : 0);
    const clamped = Math.min(100, score);
    if (clamped >= 80) return { label: 'Excellent', score: clamped, color: 'var(--success)', bg: 'var(--success-subtle)' };
    if (clamped >= 50) return { label: 'Good', score: clamped, color: 'var(--primary)', bg: 'var(--primary-subtle)' };
    if (clamped >= 25) return { label: 'Average', score: clamped, color: 'var(--warning)', bg: 'var(--warning-subtle)' };
    return { label: 'Needs Work', score: clamped, color: 'var(--text-tertiary)', bg: 'var(--glass)' };
  };

  return (
    <motion.section variants={fadeInUp}>
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-6">
        <SectionHeader
          title="Repository Intelligence"
          description="Project quality, maintenance activity, and developer impact."
          className="mb-0 flex-1"
        />
        <div className="flex w-full sm:w-auto items-center gap-2 flex-shrink-0 sm:pt-1">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search repos..."
            className="w-full sm:w-36 px-3 py-2 bg-[var(--glass)] border border-[var(--glass-border)] rounded-[10px] text-sm text-[var(--text-primary)] placeholder-[var(--text-tertiary)] focus:outline-none focus:border-[var(--glass-border-hover)] focus:bg-[var(--glass-hover)] transition-all text-xs"
            aria-label="Search repositories"
          />
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as any)}
            className="px-3 py-2 bg-[var(--glass)] border border-[var(--glass-border)] rounded-[10px] text-sm text-[var(--text-primary)] focus:outline-none focus:border-[var(--glass-border-hover)] transition-all cursor-pointer text-xs"
            aria-label="Sort repositories"
          >
            <option value="stars">Stars</option>
            <option value="forks">Forks</option>
            <option value="updated">Recent</option>
          </select>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="glass-card p-12 text-center">
          <Terminal className="w-10 h-10 text-[var(--text-tertiary)] mx-auto mb-3" />
          <p className="text-sm text-[var(--text-secondary)]">No repositories match your search.</p>
        </div>
      ) : (
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3"
          variants={staggerContainer}
          initial="initial"
          animate="animate"
        >
          {filtered.map((repo: any) => {
            const health = getHealthScore(repo);
            const lastActivity = new Date(repo.updated_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
            return (
              <motion.div key={repo.id} variants={scaleIn}>
                <a
                  href={repo.html_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block glass-card p-5 h-full group"
                >
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <Code2 className="w-4 h-4 text-[var(--text-tertiary)] flex-shrink-0" />
                        <h4 className="text-sm font-semibold text-[var(--text-primary)] group-hover:text-[var(--primary)] transition-colors truncate">
                          {repo.name}
                        </h4>
                      </div>
                    </div>
                    <ExternalLink className="w-3.5 h-3.5 text-[var(--text-tertiary)] opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0" />
                  </div>

                  {repo.description && (
                    <p className="text-xs text-[var(--text-tertiary)] leading-relaxed line-clamp-2 mb-3">
                      {repo.description}
                    </p>
                  )}

                  <div className="flex flex-wrap items-center gap-3 mb-3 mt-auto">
                    {repo.language && (
                      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--text-secondary)]">
                        <div className="w-2 h-2 rounded-full" style={{ background: 'var(--primary)' }} />
                        {repo.language}
                      </span>
                    )}
                    <span className="inline-flex items-center gap-1 text-xs text-[var(--text-tertiary)]">
                      <Star className="w-3 h-3 text-[var(--warning)]" />
                      {repo.stargazers_count}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs text-[var(--text-tertiary)]">
                      <GitFork className="w-3 h-3 text-[var(--success)]" />
                      {repo.forks_count}
                    </span>
                  </div>

                  <div className="flex items-center justify-between pt-3 border-t border-[var(--glass-border)]">
                    <span
                      className="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-semibold"
                      style={{ background: health.bg, color: health.color }}
                    >
                      {health.score}/100
                    </span>
                    <span className="text-xs text-[var(--text-tertiary)] inline-flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {lastActivity}
                    </span>
                  </div>
                </a>
              </motion.div>
            );
          })}
        </motion.div>
      )}
    </motion.section>
  );
}


function AIAssessment({ summary, score, insights }: { summary: DeveloperSummary; score: DeveloperScore; insights?: any }) {
  if (!summary) return null;

  const strengths = summary.areasOfExpertise?.slice(0, 3) || ['React Architecture', 'Consistent Contributions', 'Code Quality'];
  const role = summary.potentialRole || 'Frontend Engineer';
  const confidence = score?.score || 85;


  const improvements = insights?.improvements || [
    'Learn Cloud Infrastructure',
    'Improve Test Coverage',
    'Contribute to OSS',
  ];

  const recommendations = [
    { label: 'Learn Cloud Infrastructure', desc: 'AWS/GCP experience would complement your skill set' },
    { label: 'Improve Test Coverage', desc: 'Add unit & integration tests to increase code reliability' },
    { label: 'Contribute to OSS', desc: 'Open source contributions boost your network & visibility' },
  ];

  return (
    <motion.section variants={fadeInUp}>
      <div className="flex items-start gap-4 mb-6">
        <div className="w-10 h-10 rounded-[12px] bg-gradient-to-br from-[var(--primary)] to-violet-600 flex items-center justify-center shadow-[0_0_16px_rgba(139,92,246,0.2)] flex-shrink-0 mt-1">
          <Brain className="w-5 h-5 text-white" />
        </div>
        <div className="flex-1">
          <h2 className="text-[24px] sm:text-[26px] font-bold text-[var(--text-primary)] tracking-tight leading-[1.2]">AI Intelligence</h2>
          <p className="text-sm text-[var(--text-tertiary)] leading-relaxed mt-1 max-w-2xl">Deep analysis of technical strengths, career trajectory, and growth opportunities.</p>
        </div>
      </div>

      <motion.div
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3"
        variants={staggerContainer}
        initial="initial"
        animate="animate"
      >

        <motion.div variants={scaleIn} className="glass-card p-5" whileHover={{ y: -3, transition: { duration: 0.2 } }}>
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 rounded-[10px] bg-[var(--success-subtle)] flex items-center justify-center">
              <Trophy className="w-4 h-4 text-[var(--success)]" />
            </div>
            <h4 className="text-sm font-semibold text-[var(--text-primary)]">Strengths</h4>
          </div>
          <div className="space-y-2.5">
            {strengths.map((s: string, i: number) => (
              <div key={i} className="flex items-start gap-2.5">
                <CheckCircle className="w-3.5 h-3.5 text-[var(--success)] mt-0.5 flex-shrink-0" />
                <span className="text-xs text-[var(--text-secondary)] leading-relaxed">{s}</span>
              </div>
            ))}
          </div>
        </motion.div>


        <motion.div variants={scaleIn} className="glass-card p-5" whileHover={{ y: -3, transition: { duration: 0.2 } }}>
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 rounded-[10px] bg-[var(--warning-subtle)] flex items-center justify-center">
              <Target className="w-4 h-4 text-[var(--warning)]" />
            </div>
            <h4 className="text-sm font-semibold text-[var(--text-primary)]">Focus Areas</h4>
          </div>
          <div className="space-y-2.5">
            {improvements.slice(0, 3).map((imp: string, i: number) => (
              <div key={i} className="flex items-start gap-2.5">
                <AlertTriangle className="w-3.5 h-3.5 text-[var(--warning)] mt-0.5 flex-shrink-0" />
                <span className="text-xs text-[var(--text-secondary)] leading-relaxed">{imp}</span>
              </div>
            ))}
          </div>
        </motion.div>


        <motion.div variants={scaleIn} className="glass-card p-5" whileHover={{ y: -3, transition: { duration: 0.2 } }}>
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 rounded-[10px] bg-[var(--primary-subtle)] flex items-center justify-center">
              <Rocket className="w-4 h-4 text-[var(--primary)]" />
            </div>
            <h4 className="text-sm font-semibold text-[var(--text-primary)]">Career Match</h4>
          </div>
          <div className="space-y-3">
            <div>
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs text-[var(--text-primary)] font-medium">{role}</span>
                <span className="text-xs font-bold text-[var(--success)]">{confidence}%</span>
              </div>
              <div className="w-full h-1.5 rounded-full bg-[var(--glass)] overflow-hidden">
                <motion.div
                  className="h-full rounded-full bg-gradient-to-r from-[var(--primary)] to-[var(--success)]"
                  initial={{ width: 0 }}
                  animate={{ width: `${confidence}%` }}
                  transition={{ duration: 1, ease: easeOut }}
                />
              </div>
            </div>
            <div>
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs text-[var(--text-tertiary)]">Full Stack</span>
                <span className="text-xs font-bold text-[var(--primary)]">{Math.max(confidence - 10, 50)}%</span>
              </div>
              <div className="w-full h-1.5 rounded-full bg-[var(--glass)] overflow-hidden">
                <motion.div
                  className="h-full rounded-full bg-[var(--primary)]"
                  initial={{ width: 0 }}
                  animate={{ width: `${Math.max(confidence - 10, 50)}%` }}
                  transition={{ duration: 1, ease: easeOut, delay: 0.2 }}
                />
              </div>
            </div>
          </div>
        </motion.div>


        <motion.div variants={scaleIn} className="glass-card p-5" whileHover={{ y: -3, transition: { duration: 0.2 } }}>
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 rounded-[10px] bg-[var(--accent-subtle)] flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-[var(--accent)]" />
            </div>
            <h4 className="text-sm font-semibold text-[var(--text-primary)]">Growth Path</h4>
          </div>
          <div className="space-y-2.5">
            {recommendations.map((rec, i) => (
              <div key={i} className="flex gap-2.5">
                <ChevronRight className="w-3.5 h-3.5 text-[var(--primary)] mt-0.5 flex-shrink-0" />
                <div>
                  <div className="text-xs font-medium text-[var(--text-primary)]">{rec.label}</div>
                  <div className="text-[11px] text-[var(--text-tertiary)] mt-0.5">{rec.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </motion.section>
  );
}


function EmptyState() {
  return (
    <motion.div
      className="flex flex-col items-center justify-center py-24"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="w-24 h-24 rounded-[20px] glass-border-gradient flex items-center justify-center mb-6">
        <Search className="w-10 h-10 text-[var(--primary)]" />
      </div>
      <h2 className="text-[24px] font-bold text-[var(--text-primary)] mb-2">Search a GitHub username</h2>
      <p className="text-sm text-[var(--text-tertiary)] text-center max-w-md leading-relaxed mb-6">
        to generate deep developer intelligence, coding insights, and engineering impact analysis.
      </p>
      <div className="flex items-center gap-2 text-xs text-[var(--text-tertiary)]">
        <kbd className="px-2 py-1 rounded-[8px] glass text-xs font-medium">⌘K</kbd>
        <span>to focus search</span>
      </div>
    </motion.div>
  );
}


function LoadingSkeleton() {
  const skeleton = (className = '') => (
    <div className={`animate-pulse rounded-[16px] ${className}`} style={{ background: 'var(--glass)' }} />
  );

  return (
    <motion.div
      className="space-y-8"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
    >
      <div className="glass-card p-7">
        <div className="flex gap-6">
          {skeleton('w-20 h-20 rounded-[16px]')}
          <div className="flex-1 space-y-3">
            {skeleton('h-6 w-56')}
            {skeleton('h-4 w-36')}
            {skeleton('h-4 w-80')}
          </div>
        </div>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="glass-card p-5" style={{ minHeight: '100px' }}>
            {skeleton('w-10 h-10 rounded-[12px] mb-3')}
            {skeleton('h-6 w-16 mb-1')}
            {skeleton('h-3 w-20')}
          </div>
        ))}
      </div>
    </motion.div>
  );
}


interface ToastItem {
  id: string;
  type: 'error' | 'success' | 'info';
  message: string;
}

function ToastContainer({ toasts, onClose }: { toasts: ToastItem[]; onClose: (id: string) => void }) {
  if (toasts.length === 0) return null;
  return (
    <div className="fixed bottom-6 right-6 z-[var(--z-toast)] space-y-3 max-w-sm w-full">
      {toasts.map((toast) => (
        <motion.div
          key={toast.id}
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 50 }}
          className="glass-card p-4 flex items-start gap-3"
          role="alert"
        >
          {toast.type === 'error' ? (
            <AlertCircle className="w-5 h-5 text-[var(--danger)] flex-shrink-0" />
          ) : toast.type === 'success' ? (
            <CheckCircle className="w-5 h-5 text-[var(--success)] flex-shrink-0" />
          ) : (
            <Terminal className="w-5 h-5 text-[var(--primary)] flex-shrink-0" />
          )}
          <p className="text-sm text-[var(--text-primary)] flex-1">{toast.message}</p>
          <button onClick={() => onClose(toast.id)} className="text-[var(--text-tertiary)] hover:text-[var(--text-primary)] transition-colors" aria-label="Close notification">
            <X className="w-4 h-4" />
          </button>
        </motion.div>
      ))}
    </div>
  );
}

function useToastManager() {
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const counter = useRef(0);
  const timersRef = useRef<Map<string, ReturnType<typeof setTimeout>>>(new Map());

  const addToast = useCallback((type: ToastItem['type'], message: string) => {
    const id = `toast-${Date.now()}-${++counter.current}`;
    setToasts((prev) => [...prev, { id, type, message }]);
    const timer = setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
      timersRef.current.delete(id);
    }, 5000);
    timersRef.current.set(id, timer);
  }, []);

  const removeToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
    const timer = timersRef.current.get(id);
    if (timer) { clearTimeout(timer); timersRef.current.delete(id); }
  }, []);

  useEffect(() => {
    const currentTimers = timersRef.current;
    return () => {
      currentTimers.forEach((timer) => clearTimeout(timer));
      currentTimers.clear();
    };
  }, []);

  return { toasts, addToast, removeToast };
}


export default function App() {
  const { theme, toggleTheme } = useTheme();
  const [username, setUsername] = useState('');
  const [activeTab, setActiveTab] = useState<TabId>('dashboard');
  const query = useGitHubUser(username);
  const { toasts, addToast, removeToast } = useToastManager();
  const prevErrorRef = useRef(false);
  const historyRef = useRef<string[]>([]);

  useEffect(() => {
    try {
      const saved = localStorage.getItem('gh_search_history');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          historyRef.current = parsed;
        }
      }
    } catch {  }
  }, []);

  const hasData = !!query.data;
  const isLoading = query.isLoading;
  const isEmpty = !hasData && !isLoading && !query.isError;
  const isError = !!query.isError;

  const handleSearch = useCallback((name: string) => {
    setUsername(name);
    const lower = name.trim().toLowerCase();
    if (lower) {
      historyRef.current = [lower, ...historyRef.current.filter(h => h !== lower)].slice(0, 10);
      localStorage.setItem('gh_search_history', JSON.stringify(historyRef.current));
    }
  }, []);

  const handleTabChange = useCallback((tab: TabId) => {
    setActiveTab(tab);
  }, []);

  useEffect(() => {
    if (isError && !prevErrorRef.current) {
      addToast('error', query.error?.message || 'Failed to load profile. Please try again.');
    }
    prevErrorRef.current = isError;
  }, [isError, query.error, addToast]);

  useEffect(() => {
    if (username) setActiveTab('dashboard');
  }, [username]);

  const renderContent = () => {
    if (isLoading) return <LoadingSkeleton />;
    if (isEmpty) return <EmptyState />;

    if (!hasData || !query.data) {
      if (isError) {
        return (
          <ErrorBoundary>
            <motion.div
              className="glass-card p-12 text-center"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <AlertCircle className="w-12 h-12 text-[var(--danger)] mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-[var(--text-primary)] mb-2">Unable to load profile</h3>
              <p className="text-sm text-[var(--text-secondary)] mb-6">This could be due to an invalid username or a network issue.</p>
              <button
                onClick={() => setUsername('')}
                className="px-5 py-2.5 bg-gradient-to-r from-[var(--primary)] to-[var(--accent)] text-white text-sm font-semibold rounded-[10px] transition-all duration-200 hover:shadow-[0_0_20px_rgba(139,92,246,0.2)]"
              >
                Try another search
              </button>
            </motion.div>
          </ErrorBoundary>
        );
      }
      return <EmptyState />;
    }

    switch (activeTab) {
      case 'insights':
        return (
          <ErrorBoundary>
            <motion.div
              className={SECTION_SPACING}
              key={`${username}-insights`}
              variants={staggerContainer}
              initial="initial"
              animate="animate"
            >
              <DeveloperOverview data={query.data} />
              <PerformanceMetrics data={query.data} />
              <TechnicalSkills languages={query.data.languages} />
            </motion.div>
          </ErrorBoundary>
        );

      case 'history':
        return (
          <motion.div
            className="animate-fade-in"
            key={`${username}-history`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <SectionHeader
              title="Search History"
              description="Your previously searched GitHub developer profiles."
            />

            {hasData && (
              <motion.div
                className="mb-6"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <div className="glass-card p-6 flex flex-col sm:flex-row items-start sm:items-center gap-4">
                  <div className="relative flex-shrink-0">
                    <div className="absolute -inset-[2px] rounded-[14px] bg-gradient-to-br from-[var(--primary)] to-[var(--accent)] opacity-60" />
                    <img
                      src={query.data.profile.avatar_url}
                      alt=""
                      className="relative w-12 h-12 rounded-[12px] border-2 border-[var(--glass-border)]"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-base font-bold text-[var(--text-primary)]">
                      {query.data.profile.name || query.data.profile.login}
                    </h3>
                    <p className="text-xs text-[var(--text-tertiary)]">
                      Score: {query.data.insights.engineeringScore}/100 · {query.data.insights.developerType}
                    </p>
                  </div>
                  <span className="px-3 py-1 rounded-full text-xs font-semibold bg-[var(--primary-subtle)] text-[var(--primary)] flex-shrink-0">
                    Current
                  </span>
                </div>
              </motion.div>
            )}

            {historyRef.current.length > 0 ? (
              <motion.div className="space-y-2" variants={staggerContainer} initial="initial" animate="animate">
                {historyRef.current.map((name, i) => (
                  <motion.div key={name} variants={scaleIn}>
                    <button
                      onClick={() => { handleSearch(name); setActiveTab('dashboard'); }}
                      className="w-full text-left glass-card px-5 py-3.5 flex items-center gap-3"
                    >
                      <HistoryIcon className="w-4 h-4 text-[var(--text-tertiary)]" />
                      <span className="text-sm font-medium text-[var(--text-primary)]">{name}</span>
                      <span className="text-xs text-[var(--text-quaternary)] ml-auto">
                        {i === 0 ? 'Most recent' : ''}
                      </span>
                    </button>
                  </motion.div>
                ))}
              </motion.div>
            ) : (
              <div className="glass-card p-12 text-center">
                <HistoryIcon className="w-10 h-10 text-[var(--text-tertiary)] mx-auto mb-3" />
                <p className="text-sm text-[var(--text-secondary)]">No search history yet.</p>
              </div>
            )}
          </motion.div>
        );

      default:
        return (
          <ErrorBoundary>
            <motion.div
              className={SECTION_SPACING}
              key={`${username}-dashboard`}
              variants={staggerContainer}
              initial="initial"
              animate="animate"
            >
              <ErrorBoundary><DeveloperOverview data={query.data} /></ErrorBoundary>
              <ErrorBoundary><PerformanceMetrics data={query.data} /></ErrorBoundary>
              <ErrorBoundary><TechnicalSkills languages={query.data.languages} /></ErrorBoundary>
              <ErrorBoundary><RepositoryTable repos={query.data.repos} /></ErrorBoundary>
              <ErrorBoundary><AIAssessment summary={query.data.summary} score={query.data.score} insights={query.data.insights} /></ErrorBoundary>
            </motion.div>
          </ErrorBoundary>
        );
    }
  };

  return (
    <div className="min-h-screen text-[var(--text-primary)] antialiased relative">
      <MeshGradientBackground />
      <a href="#main-content" className="skip-link">Skip to main content</a>

      <Navigation
        theme={theme}
        onToggleTheme={toggleTheme}
        activeTab={activeTab}
        onTabChange={handleTabChange}
      />

      <main
        id="main-content"
        className="mx-auto px-4 sm:px-6 lg:px-8"
        style={{ maxWidth: MAX_WIDTH, paddingTop: 'calc(var(--nav-height) + 16px)' }}
      >
        <AnimatePresence mode="wait">
          <div className="py-6 sm:py-8">
            <HeroSection onSearch={handleSearch} isLoading={isLoading} />
            {renderContent()}
          </div>
        </AnimatePresence>
      </main>


      <footer className="mt-12 py-6 border-t border-[var(--glass-border)]">
        <div className="mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between" style={{ maxWidth: MAX_WIDTH }}>
          <p className="text-xs text-[var(--text-tertiary)] flex items-center gap-1.5">
            <Github className="w-3.5 h-3.5" />
            GitHub Developer Insights
          </p>
          <p className="text-xs text-[var(--text-quaternary)]">Intelligence Platform v2.0</p>
        </div>
      </footer>

      <ToastContainer toasts={toasts} onClose={removeToast} />
    </div>
  );
}