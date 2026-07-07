'use client';

import { type ReactNode } from 'react';

interface ButtonBaseProps {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'accent';
  size?: 'sm' | 'md' | 'lg';
  children: ReactNode;
  className?: string;
  href?: string;
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
  loading?: boolean;
}

const base = 'inline-flex items-center justify-center gap-2 font-semibold rounded-full transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] disabled:opacity-50 disabled:pointer-events-none select-none';

const variants: Record<string, string> = {
  primary: 'bg-[var(--accent)] text-white shadow-sm hover:shadow-md hover:-translate-y-0.5 active:translate-y-0 active:brightness-95',
  secondary: 'bg-[var(--accent-secondary)] text-white shadow-sm hover:shadow-md hover:-translate-y-0.5 active:translate-y-0',
  outline: 'border-2 border-[var(--accent)] text-[var(--text)] hover:bg-[var(--accent)] hover:text-white hover:-translate-y-0.5 active:translate-y-0',
  ghost: 'text-[var(--text-secondary)] hover:text-[var(--accent)] hover:bg-[var(--bg-alt)]',
  accent: 'bg-[var(--accent)]/10 text-[var(--accent)] hover:bg-[var(--accent)] hover:text-white hover:-translate-y-0.5 transition-all duration-200',
};

const sizes: Record<string, string> = {
  sm: 'px-5 py-2 text-sm min-h-10',
  md: 'px-6 py-3 text-base min-h-11',
  lg: 'px-8 py-3.5 text-lg min-h-12',
};

export function Button({ variant = 'primary', size = 'md', children, className = '', href, onClick, type = 'button', disabled, loading, ...rest }: ButtonBaseProps) {
  const classes = `${base} ${variants[variant]} ${sizes[size]} ${className}`;

  const content = loading ? (
    <span className="flex items-center gap-2">
      <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" opacity="0.25" />
        <path d="M12 2a10 10 0 019.95 9" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
      </svg>
      {children}
    </span>
  ) : children;

  if (href && !loading) {
    return (
      <a href={href} className={classes} onClick={onClick} {...rest}>
        {content}
      </a>
    );
  }

  return (
    <button type={type} className={classes} onClick={onClick} disabled={disabled || loading}>
      {content}
    </button>
  );
}
