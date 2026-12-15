import React from 'react';
import { cn } from '@/src/utils/cn';
import type { SocialPlatform } from '@/src/types/socialos';

export const PLATFORM_META: Record<
  SocialPlatform,
  { name: string; short: string; accentClass: string }
> = {
  instagram: {
    name: 'Instagram',
    short: 'IG',
    accentClass: 'text-pink-600 dark:text-pink-400',
  },
  linkedin: {
    name: 'LinkedIn',
    short: 'IN',
    accentClass: 'text-sky-700 dark:text-sky-400',
  },
  x: {
    name: 'X',
    short: 'X',
    accentClass: 'text-slate-900 dark:text-slate-100',
  },
  youtube: {
    name: 'YouTube',
    short: 'YT',
    accentClass: 'text-red-600 dark:text-red-400',
  },
  tiktok: {
    name: 'TikTok',
    short: 'TT',
    accentClass: 'text-slate-900 dark:text-slate-100',
  },
  threads: {
    name: 'Threads',
    short: 'TH',
    accentClass: 'text-slate-900 dark:text-slate-100',
  },
};

export interface PlatformIconProps {
  platform: SocialPlatform;
  className?: string;
  size?: number;
}

export function PlatformIcon({ platform, className, size = 16 }: PlatformIconProps) {
  const colorClass = PLATFORM_META[platform].accentClass;

  switch (platform) {
    case 'instagram':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={cn(colorClass, 'shrink-0', className)}
          aria-hidden="true"
        >
          <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
          <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
        </svg>
      );
    case 'linkedin':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={cn(colorClass, 'shrink-0', className)}
          aria-hidden="true"
        >
          <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
          <rect width="4" height="12" x="2" y="9" />
          <circle cx="4" cy="4" r="2" />
        </svg>
      );
    case 'x':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="currentColor"
          className={cn(colorClass, 'shrink-0', className)}
          aria-hidden="true"
        >
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      );
    case 'youtube':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={cn(colorClass, 'shrink-0', className)}
          aria-hidden="true"
        >
          <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
          <path d="m10 15 5-3-5-3v6Z" fill="currentColor" stroke="none" />
        </svg>
      );
    case 'tiktok':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={cn(colorClass, 'shrink-0', className)}
          aria-hidden="true"
        >
          <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
        </svg>
      );
    case 'threads':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={cn(colorClass, 'shrink-0', className)}
          aria-hidden="true"
        >
          <path d="M19 12a7 7 0 1 0-7 7c2.4 0 4.5-1.1 5.6-2.8" />
          <path d="M12 15a3 3 0 1 0-3-3c0 1.7 1.3 3 3 3 1.7 0 2.8-1 2.8-2.8 0-1.6-1-2.7-2.6-2.7" />
        </svg>
      );
  }
}
