import React, { InputHTMLAttributes } from 'react';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  icon?: React.ReactNode;
  error?: string;
  helperText?: string;
}

export function Input({
  label,
  icon,
  error,
  helperText,
  className = '',
  ...props
}: InputProps) {
  return (
    <div className="space-y-1.5 w-full">
      {label && (
        <label className="text-[10px] font-black text-slate-400 uppercase tracking-wider block">
          {label}
        </label>
      )}

      <div className="relative">
        {icon && (
          <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500 w-4 h-4 flex items-center justify-center">
            {icon}
          </div>
        )}
        <input
          className={`
            w-full py-2.5 rounded-xl text-sm focus:outline-none transition-colors
            ${icon ? 'pl-10 pr-4' : 'px-4'}
            ${
              error
                ? 'border-rose-500 bg-rose-50/10 text-rose-500 focus:border-rose-500'
                : 'bg-slate-950/60 border border-slate-800 focus:border-indigo-500 text-slate-200' // Dark mode default for auth
            }
            // Add a light mode variant if used in the dashboard
            data-[theme=light]:bg-slate-50 data-[theme=light]:border-slate-200 data-[theme=light]:text-slate-900
            ${className}
          `}
          {...props}
        />
      </div>

      {/* Validation or Helper Text */}
      {error && (
        <p className="text-[10px] font-bold text-rose-500 mt-1">{error}</p>
      )}
      {!error && helperText && (
        <p className="text-[10px] text-slate-400 mt-1">{helperText}</p>
      )}
    </div>
  );
}
