import React from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Clock,
  FileEdit,
  Link2Off,
  XCircle,
} from 'lucide-react';
import { cn } from '@/src/utils/cn';

export type SemanticTone = 'success' | 'warning' | 'danger' | 'neutral' | 'accent';

export interface StatusIndicatorProps {
  tone: SemanticTone;
  label: string;
  icon?: 'check' | 'clock' | 'edit' | 'warning' | 'error' | 'unlinked';
  className?: string;
}

const toneClasses: Record<SemanticTone, string> = {
  success: 'text-emerald-700 dark:text-emerald-400',
  warning: 'text-amber-700 dark:text-amber-400',
  danger: 'text-red-600 dark:text-red-400',
  neutral: 'text-slate-600 dark:text-slate-400',
  accent: 'text-violet-700 dark:text-violet-400',
};

export function StatusIndicator({
  tone,
  label,
  icon = 'check',
  className,
}: StatusIndicatorProps) {
  const IconComp =
    icon === 'check'
      ? CheckCircle2
      : icon === 'clock'
      ? Clock
      : icon === 'edit'
      ? FileEdit
      : icon === 'warning'
      ? AlertTriangle
      : icon === 'unlinked'
      ? Link2Off
      : XCircle;

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 text-xs font-medium whitespace-nowrap shrink-0',
        toneClasses[tone],
        className
      )}
    >
      <IconComp className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      <span>{label}</span>
    </span>
  );
}
