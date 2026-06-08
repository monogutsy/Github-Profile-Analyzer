import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  padding?: 'sm' | 'md' | 'lg';
  variant?: 'default' | 'elevated' | 'elevated-hover' | 'accent' | 'surface';
  as?: 'div' | 'section' | 'article' | 'aside';
  id?: string;
  role?: string;
  'aria-label'?: string;
}

const paddingClasses: Record<string, string> = {
  sm: 'p-4 sm:p-5',
  md: 'p-4 sm:p-6',
  lg: 'p-6 sm:p-8',
};

const variantClasses: Record<string, string> = {

  default:
    'bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700',


  surface:
    'bg-slate-50 dark:bg-slate-900/50 rounded-xl border border-slate-200 dark:border-slate-800',


  elevated:
    'bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm',


  'elevated-hover':
    'bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm hover:shadow-md transition-shadow duration-200',


  accent:
    'bg-gradient-accent rounded-xl border border-purple-200 dark:border-purple-900 shadow-sm',
};

export const Card: React.FC<CardProps> = ({
  children,
  className = '',
  padding = 'md',
  variant = 'default',
  as: Tag = 'div',
  ...rest
}) => {
  return (
    <Tag
      className={`${variantClasses[variant]} ${paddingClasses[padding]} ${className}`}
      {...rest}
    >
      {children}
    </Tag>
  );
};

export default Card;
