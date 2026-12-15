import React from 'react';
import { ArrowLeft, Database, Layers, Plug } from 'lucide-react';
import {
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  StatusIndicator,
} from '@/src/components/ui';
import type { ModuleBlueprint } from '@/src/types/socialos';

export interface ModuleBlueprintViewProps {
  blueprint: ModuleBlueprint;
  onBackToDashboard: () => void;
  onOpenQuickPost: () => void;
  onOpenSettings: () => void;
}

export function ModuleBlueprintView({
  blueprint,
  onBackToDashboard,
  onOpenQuickPost,
  onOpenSettings,
}: ModuleBlueprintViewProps) {
  const showComposerShortcut =
    blueprint.id === 'composer' || blueprint.id === 'calendar';

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-1.5 max-w-2xl">
          <div className="text-xs font-medium text-violet-600 dark:text-violet-400">
            {blueprint.group} · Scheduled for Next Build Pass
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900 dark:text-slate-50 text-balance">
            {blueprint.title}
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
            {blueprint.summary}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <Button
            variant="outline"
            size="sm"
            leftIcon={<ArrowLeft className="h-4 w-4" />}
            onClick={onBackToDashboard}
          >
            Back to Dashboard
          </Button>
          {showComposerShortcut ? (
            <Button variant="primary" size="sm" onClick={onOpenQuickPost}>
              Open Quick Post
            </Button>
          ) : (
            <Button variant="secondary" size="sm" onClick={onOpenSettings}>
              Inspect Readiness
            </Button>
          )}
        </div>
      </div>

      {/* Honest Foundation Note */}
      <Card>
        <CardHeader>
          <div>
            <CardTitle>Module Architecture &amp; Scope</CardTitle>
            <CardDescription>
              SocialOS is building on a verified foundation first—shell, design system, and
              dashboard—before activating full module workflows.
            </CardDescription>
          </div>
          <StatusIndicator tone="neutral" label="Blueprint Ready" icon="clock" />
        </CardHeader>

        <CardContent className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-xs font-semibold text-slate-900 dark:text-slate-100">
              <Layers className="h-4 w-4 text-violet-600 dark:text-violet-400" />
              <span>Planned Capabilities</span>
            </div>
            <ul className="space-y-2 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
              {blueprint.plannedCapabilities.map((item) => (
                <li key={item} className="leading-relaxed">
                  • {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-3">
            <div className="flex items-center gap-2 text-xs font-semibold text-slate-900 dark:text-slate-100">
              <Database className="h-4 w-4 text-violet-600 dark:text-violet-400" />
              <span>Supabase Schema Targets</span>
            </div>
            <ul className="space-y-2 text-xs font-mono text-slate-700 dark:text-slate-300">
              {blueprint.supabaseTables.map((table) => (
                <li
                  key={table}
                  className="py-1.5 px-2.5 rounded-md bg-slate-50 dark:bg-slate-900/70 border border-slate-200/70 dark:border-slate-800"
                >
                  public.{table}
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-3">
            <div className="flex items-center gap-2 text-xs font-semibold text-slate-900 dark:text-slate-100">
              <Plug className="h-4 w-4 text-violet-600 dark:text-violet-400" />
              <span>Production Integrations Required</span>
            </div>
            <ul className="space-y-2 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
              {blueprint.externalIntegrations.map((integration) => (
                <li
                  key={integration}
                  className="py-1.5 px-2.5 rounded-md bg-slate-50 dark:bg-slate-900/70 border border-slate-200/70 dark:border-slate-800 flex items-center justify-between gap-2"
                >
                  <span className="text-slate-800 dark:text-slate-200">{integration}</span>
                  <span className="text-[11px] text-slate-500 dark:text-slate-400">
                    Not connected
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
