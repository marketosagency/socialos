import React from 'react';
import { Moon, RotateCcw, Sun } from 'lucide-react';
import {
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  StatusIndicator,
} from '@/src/components/ui';
import { useTheme } from '@/src/context/ThemeContext';
import { getSupabaseReadiness } from '@/src/lib/supabase/client';
import { cn } from '@/src/utils/cn';
import type { Workspace } from '@/src/types/socialos';

export interface WorkspaceSettingsViewProps {
  workspace: Workspace;
  onResetDemoData: () => void;
}

export function WorkspaceSettingsView({
  workspace,
  onResetDemoData,
}: WorkspaceSettingsViewProps) {
  const { theme, setTheme } = useTheme();
  const readiness = getSupabaseReadiness();

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <div className="text-xs font-medium text-violet-600 dark:text-violet-400">
          Administration
        </div>
        <h1 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900 dark:text-slate-50">
          Workspace Settings
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Configure appearance, inspect Supabase readiness, and manage local demo state for{' '}
          {workspace.name}.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Theme Preferences */}
        <Card>
          <CardHeader>
            <div>
              <CardTitle>Interface Appearance</CardTitle>
              <CardDescription>
                Saved locally to your browser preferences
              </CardDescription>
            </div>
          </CardHeader>
          <CardContent className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => setTheme('light')}
              aria-pressed={theme === 'light'}
              className={cn(
                'p-4 rounded-xl border text-left transition-colors cursor-pointer space-y-2',
                theme === 'light'
                  ? 'border-violet-600 bg-violet-50/70 dark:bg-violet-500/10'
                  : 'border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/50'
              )}
            >
              <div className="flex items-center justify-between">
                <Sun className="h-4 w-4 text-amber-500" />
                {theme === 'light' && (
                  <StatusIndicator tone="accent" label="Active" icon="check" />
                )}
              </div>
              <div className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                Light Theme
              </div>
              <div className="text-xs text-slate-500 dark:text-slate-400">
                High-clarity daylight canvas for bright workspaces
              </div>
            </button>

            <button
              type="button"
              onClick={() => setTheme('dark')}
              aria-pressed={theme === 'dark'}
              className={cn(
                'p-4 rounded-xl border text-left transition-colors cursor-pointer space-y-2',
                theme === 'dark'
                  ? 'border-violet-600 bg-violet-50/70 dark:bg-violet-500/10'
                  : 'border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/50'
              )}
            >
              <div className="flex items-center justify-between">
                <Moon className="h-4 w-4 text-violet-500" />
                {theme === 'dark' && (
                  <StatusIndicator tone="accent" label="Active" icon="check" />
                )}
              </div>
              <div className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                Dark Theme
              </div>
              <div className="text-xs text-slate-500 dark:text-slate-400">
                Low-glare slate surface tuned for long editing sessions
              </div>
            </button>
          </CardContent>
        </Card>

        {/* Supabase Readiness Diagnostics */}
        <Card>
          <CardHeader>
            <div>
              <CardTitle>Supabase Backend Readiness</CardTitle>
              <CardDescription>
                Client environment verification without hardcoded credentials
              </CardDescription>
            </div>
            <StatusIndicator
              tone={readiness.configured ? 'success' : 'warning'}
              label={readiness.configured ? 'Configured' : 'Demo Mode'}
              icon={readiness.configured ? 'check' : 'warning'}
            />
          </CardHeader>
          <CardContent className="space-y-4 text-xs">
            <div className="divide-y divide-slate-100 dark:divide-slate-800/80 border border-slate-200 dark:border-slate-800 rounded-lg">
              <div className="px-3.5 py-2.5 flex items-center justify-between">
                <span className="font-mono text-slate-700 dark:text-slate-300">
                  VITE_SUPABASE_URL
                </span>
                <StatusIndicator
                  tone={readiness.urlPresent ? 'success' : 'neutral'}
                  label={readiness.urlPresent ? 'Present' : 'Not set'}
                  icon={readiness.urlPresent ? 'check' : 'unlinked'}
                />
              </div>
              <div className="px-3.5 py-2.5 flex items-center justify-between">
                <span className="font-mono text-slate-700 dark:text-slate-300">
                  VITE_SUPABASE_ANON_KEY
                </span>
                <StatusIndicator
                  tone={readiness.anonKeyPresent ? 'success' : 'neutral'}
                  label={readiness.anonKeyPresent ? 'Present' : 'Not set'}
                  icon={readiness.anonKeyPresent ? 'check' : 'unlinked'}
                />
              </div>
            </div>

            <p className="text-slate-500 dark:text-slate-400 leading-relaxed">
              Repository queries in <span className="font-mono">workspaceRepository.ts</span>{' '}
              are structured to switch cleanly from local demo persistence to Supabase
              PostgreSQL once environment variables and schema migrations are provisioned.
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Demo State Reset */}
      <Card>
        <CardHeader>
          <div>
            <CardTitle>Local Demo Data</CardTitle>
            <CardDescription>
              Restore sample scheduled posts across all three SocialOS demo workspaces
            </CardDescription>
          </div>
          <Button
            variant="outline"
            size="sm"
            leftIcon={<RotateCcw className="h-3.5 w-3.5" />}
            onClick={onResetDemoData}
          >
            Reset Sample Queue
          </Button>
        </CardHeader>
      </Card>
    </div>
  );
}
