import React, { useState } from 'react';
import { Sidebar } from './Sidebar';
import { TopBar } from './TopBar';
import type { ModuleId, Workspace } from '@/src/types/socialos';

export interface AppShellProps {
  activeModule: ModuleId;
  activeModuleTitle: string;
  onSelectModule: (moduleId: ModuleId) => void;
  workspaces: Workspace[];
  activeWorkspace: Workspace;
  onSelectWorkspace: (workspaceId: string) => void;
  dataMode: 'demo' | 'supabase';
  onOpenNewPost: () => void;
  onReturnToSite?: () => void;
  children: React.ReactNode;
}

export function AppShell({
  activeModule,
  activeModuleTitle,
  onSelectModule,
  workspaces,
  activeWorkspace,
  onSelectWorkspace,
  dataMode,
  onOpenNewPost,
  onReturnToSite,
  children,
}: AppShellProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="min-h-screen flex bg-slate-50 dark:bg-[#090D16] text-slate-900 dark:text-slate-100">
      <Sidebar
        activeModule={activeModule}
        onSelectModule={onSelectModule}
        workspaces={workspaces}
        activeWorkspace={activeWorkspace}
        onSelectWorkspace={onSelectWorkspace}
        mobileOpen={mobileOpen}
        onCloseMobile={() => setMobileOpen(false)}
        onReturnToSite={onReturnToSite}
      />

      <div className="flex-1 min-w-0 flex flex-col">
        <TopBar
          activeWorkspace={activeWorkspace}
          activeModuleTitle={activeModuleTitle}
          dataMode={dataMode}
          onOpenMobileMenu={() => setMobileOpen(true)}
          onNavigateModule={onSelectModule}
          onOpenNewPost={onOpenNewPost}
        />

        <main className="flex-1 w-full max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
          {children}
        </main>
      </div>
    </div>
  );
}
