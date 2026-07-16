import React from 'react';

type BadgeVariant =
  | 'success'
  | 'danger'
  | 'warning'
  | 'info'
  | 'neutral'
  | 'outline';

interface BadgeProps {
  children: React.ReactNode;
  variant?: BadgeVariant;
  className?: string;
}

export function Badge({
  children,
  variant = 'neutral',
  className = '',
}: BadgeProps) {
  // Map our variants to standard Tailwind utility classes
  const variantStyles: Record<BadgeVariant, string> = {
    success: 'bg-emerald-100 text-emerald-800', // Used for Wins
    danger: 'bg-rose-100 text-rose-800', // Used for Losses
    warning: 'bg-amber-100 text-amber-800', // Used for Missed Setups
    info: 'bg-indigo-50 text-indigo-700', // Used for Assets/Accounts
    neutral: 'bg-slate-100 text-slate-600', // Used for Days/General
    outline: 'bg-transparent border border-slate-200 text-slate-500',
  };

  return (
    <span
      className={`
        px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider inline-flex items-center
        ${variantStyles[variant]} 
        ${className}
      `}
    >
      {children}
    </span>
  );
}
