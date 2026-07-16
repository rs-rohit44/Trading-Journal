import React from 'react';

// Using TypeScript interfaces ensures our props are strictly typed
interface CardProps {
  children: React.ReactNode;
  className?: string; // Allows for custom overrides (e.g., changing padding)
  noPadding?: boolean; // Useful for tables or edge-to-edge content
}

export function Card({ children, className = '', noPadding = false }: CardProps) {
  return (
    <div 
      className={`
        bg-white rounded-xl border border-slate-200 shadow-sm 
        ${noPadding ? '' : 'p-5'} 
        ${className}
      `}
    >
      {children}
    </div>
  );
}

// Optional: A sub-component for standardizing Card Headers
interface CardHeaderProps {
  title: string;
  subtitle?: string;
  icon?: React.ReactNode;
  action?: React.ReactNode;
}

export function CardHeader({ title, subtitle, icon, action }: CardHeaderProps) {
  return (
    <div className="flex items-center justify-between mb-4 border-b border-slate-100 pb-3">
      <div className="flex items-center space-x-2">
        {icon && <div className="text-indigo-500">{icon}</div>}
        <div>
          <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider">{title}</h3>
          {subtitle && <p className="text-[10px] text-slate-400 mt-0.5">{subtitle}</p>}
        </div>
      </div>
      {action && <div>{action}</div>}
    </div>
  );
}