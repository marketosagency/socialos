import React from 'react';
import { Menu, Plus } from 'lucide-react';
import { Button } from '@/src/components/ui';
import type { ModuleId, Workspace } from '@/src/types/socialos';

export interface TopBarProps {
  activeWorkspace: Workspace;
  activeModuleTitle: string;
  dataMode: 'demo' | 'supabase';
  onOpenMobileMenu: () => void;
  onNavigateModule: (moduleId: ModuleId) => void;
  onOpenNewPost: () => void;
}

export function TopBar({
  activeWorkspace,
  activeModuleTitle,
  dataMode,
  onOpenMobileMenu,
  onNavigateModule,
  onOpenNewPost,
}: TopBarProps) {
  return (
    <header className="h-16 px-4 sm:px-6 lg:px-8 border-b border-slate-200 dark:border-slate-800/90 bg-white/95 dark:bg-[#0D1320]/95 backdrop-blur-xs sticky top-0 z-10 flex items-center justify-between gap-4">
      {/* Left: Mobile drawer trigger + Breadcrumb trail */}
      <div className="flex items-center gap-3 min-w-0">
        <button
          type="button"
          onClick={onOpenMobileMenu}
          aria-label="Open navigation menu"
          className="lg:hidden h-11 w-11 -ml-2 inline-flex items-center justify-center rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-100 dark:text-slate-400 dark:hover:text-slate-100 dark:hover:bg-slate-800 cursor-pointer shrink-0"
        >
          <Menu className="h-5 w-5" />
        </button>

        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm min-w-0">
          <span className="hidden sm:inline text-slate-400 dark:text-slate-500 truncate">
            {activeWorkspace.name}
          </span>
          <span className="hidden sm:inline text-slate-300 dark:text-slate-700" aria-hidden="true">
            /
          </span>
          <span className="font-display font-semibold text-slate-900 dark:text-slate-100 truncate">
            {activeModuleTitle}
          </span>
        </nav>
      </div>

      {/* Right: Data Mode context + Single Primary CTA */}
      <div className="flex items-center gap-4 shrink-0">
        <button
          type="button"
          onClick={() => onNavigateModule('settings')}
          className="hidden md:inline-flex items-center gap-1.5 text-xs text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <span>
            {dataMode === 'supabase' ? 'Supabase Connected' : 'Demo Data · Supabase Ready'}
          </span>
        </button>

        <Button
          variant="primary"
          size="sm"
          leftIcon={<Plus className="h-4 w-4" />}
          onClick={onOpenNewPost}
        >
          New Post
        </Button>
      </div>
    </header>
  );
}
