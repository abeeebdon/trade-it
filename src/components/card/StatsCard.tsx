import type { ReactNode } from 'react';

import { cn } from '@/lib/cn';

type StatsCardSize = 'sm' | 'lg' | 'xl';

type StatsCardProps = {
  label: string;
  value: ReactNode;
  hint?: string;
  accent?: boolean;
  size?: StatsCardSize;
  className?: string;
  labelClassName?: string;
  icon?: ReactNode;
  children?: ReactNode;
  isLoading?: boolean;
};

const valueSizeClasses: Record<StatsCardSize, string> = {
  sm: 'mt-1 font-mono text-[15px] font-semibold',
  lg: 'mt-2 font-mono text-2xl font-bold',
  xl: 'mt-2 font-mono text-5xl font-bold',
};

const StatsCard = ({
  label,
  value,
  hint,
  accent = false,
  size = 'sm',
  className,
  labelClassName,
  icon,
  children,
  isLoading = false,
}: StatsCardProps) => {
  if (isLoading) {
    return (
      <div
        className={cn('helix-card p-4 animate-pulse', className)}
        aria-busy="true"
      >
        <div className={cn(icon && 'flex items-start justify-between gap-2')}>
          <div className="flex-1 space-y-2">
            <div className="h-3 w-24 rounded bg-text/10" />
            <div className="h-6 w-16 rounded bg-text/20" />
            {hint && <div className="h-2.5 w-32 rounded bg-text/10" />}
          </div>
          {icon && <div className="h-5 w-5 shrink-0 rounded bg-text/10" />}
        </div>
      </div>
    );
  }

  return (
    <div className={cn('helix-card p-4', className)}>
      <div className={cn(icon && 'flex items-start justify-between gap-2')}>
        <div>
          <p
            className={cn(
              'helix-label',
              size !== 'sm' && 'mb-0',
              labelClassName,
            )}
          >
            {label}
          </p>
          <p
            className={cn(
              valueSizeClasses[size],
              accent ? 'text-primary' : 'text-text',
            )}
          >
            {value}
          </p>
          {hint && <p className="mt-0.5 text-[10px] text-muted">{hint}</p>}
        </div>
        {icon && <span className="shrink-0 text-[#1A7A6E]">{icon}</span>}
      </div>
      {children}
    </div>
  );
};

export default StatsCard;
