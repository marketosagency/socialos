import React from 'react';
import { ArrowDownRight, ArrowUpRight, Minus } from 'lucide-react';
import { cn } from '@/src/utils/cn';

export interface StatMetricProps {
  label: string;
  value: string;
  delta?: string;
  trend?: 'up' | 'down' | 'neutral';
  context: string;
  className?: string;
}

export function StatMetric({
  label,
  value,
  delta,
  trend = 'neutral',
  context,
  className,
}: StatMetricProps) {
  return (
    <div
      className={cn(
        'rounded-xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800/90 p-5 flex flex-col justify-between gap-3',
        className
      )}
    >
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
          {label}
        </span>
        {delta && (
          <span
            className={cn(
              'inline-flex items-center gap-0.5 font-mono text-xs font-medium tabular-nums whitespace-nowrap',
              trend === 'up' && 'text-emerald-700 dark:text-emerald-400',
              trend === 'down' && 'text-red-600 dark:text-red-400',
              trend === 'neutral' && 'text-slate-500 dark:text-slate-400'
            )}
          >
            {trend === 'up' && <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />}
            {trend === 'down' && <ArrowDownRight className="h-3.5 w-3.5" aria-hidden="true" />}
            {trend === 'neutral' && <Minus className="h-3.5 w-3.5" aria-hidden="true" />}
            <span>{delta}</span>
          </span>
        )}
      </div>

      <div className="font-display text-2xl sm:text-[26px] font-semibold tracking-tight text-slate-900 dark:text-slate-50 tabular-nums">
        {value}
      </div>

      <div className="text-xs text-slate-500 dark:text-slate-400 truncate">
        {context}
      </div>
    </div>
  );
}
