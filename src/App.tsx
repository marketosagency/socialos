import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { AppShell } from '@/src/components/shell/AppShell';
import { ToastProvider, useToast } from '@/src/components/ui';
import { DashboardView } from '@/src/components/dashboard/DashboardView';
import { QuickPostModal } from '@/src/components/dashboard/QuickPostModal';
import { ModuleBlueprintView } from '@/src/components/modules/ModuleBlueprintView';
import { WorkspaceSettingsView } from '@/src/components/modules/WorkspaceSettingsView';
import { LandingPage } from '@/src/components/landing/LandingPage';
import { ThemeProvider } from '@/src/context/ThemeContext';
import { MODULE_BLUEPRINTS } from '@/src/data/demoWorkspaces';
import {
  createDemoPost,
  deleteDemoPost,
  listWorkspaces,
  loadWorkspaceSnapshot,
  resetDemoData,
  updateDemoPostStatus,
} from '@/src/services/workspaceRepository';
import type { ModuleId, PostStatus, SocialPlatform } from '@/src/types/socialos';

type AppRoute = 'landing' | 'workspace';

function resolveInitialRoute(): AppRoute {
  if (typeof window === 'undefined') return 'landing';
  return window.location.pathname.startsWith('/app') ? 'workspace' : 'landing';
}

function SocialOSWorkspaceContent({
  onReturnToSite,
}: {
  onReturnToSite: () => void;
}) {
  const { pushToast } = useToast();
  const workspaces = useMemo(() => listWorkspaces(), []);

  const [activeWorkspaceId, setActiveWorkspaceId] = useState<string>(workspaces[0].id);
  const [activeModule, setActiveModule] = useState<ModuleId>('dashboard');
  const [isSwitchingWorkspace, setIsSwitchingWorkspace] = useState(false);
  const [quickPostOpen, setQuickPostOpen] = useState(false);
  const [refreshTick, setRefreshTick] = useState(0);

  const snapshot = useMemo(
    () => loadWorkspaceSnapshot(activeWorkspaceId),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [activeWorkspaceId, refreshTick]
  );

  const activeBlueprint = MODULE_BLUEPRINTS[activeModule] ?? MODULE_BLUEPRINTS.dashboard;

  const handleSelectWorkspace = useCallback(
    (workspaceId: string) => {
      if (workspaceId === activeWorkspaceId) return;
      setIsSwitchingWorkspace(true);
      setActiveWorkspaceId(workspaceId);
      const target = workspaces.find((w) => w.id === workspaceId);
      window.setTimeout(() => {
        setIsSwitchingWorkspace(false);
        if (target) {
          pushToast({
            tone: 'info',
            title: `Switched to ${target.name}`,
            description: `Loaded ${target.typeLabel.toLowerCase()} sample workspace.`,
          });
        }
      }, 180);
    },
    [activeWorkspaceId, workspaces, pushToast]
  );

  const handleCreatePost = useCallback(
    (data: {
      title: string;
      body: string;
      platforms: SocialPlatform[];
      status: PostStatus;
      scheduledFor: string;
      campaign: string;
    }) => {
      createDemoPost({
        workspaceId: snapshot.workspace.id,
        ...data,
      });
      setRefreshTick((n) => n + 1);
      pushToast({
        tone: 'success',
        title: data.status === 'draft' ? 'Draft saved locally' : 'Post added to demo queue',
        description: `${data.title} (${data.platforms.length} channels)`,
      });
    },
    [snapshot.workspace.id, pushToast]
  );

  const handleUpdatePostStatus = useCallback(
    (postId: string, status: PostStatus) => {
      updateDemoPostStatus(postId, status);
      setRefreshTick((n) => n + 1);
      pushToast({
        tone: 'success',
        title: 'Queue status updated',
        description: `Moved post to ${status.replace('_', ' ')}.`,
      });
    },
    [pushToast]
  );

  const handleDeletePost = useCallback(
    (postId: string) => {
      deleteDemoPost(postId);
      setRefreshTick((n) => n + 1);
      pushToast({
        tone: 'info',
        title: 'Removed from demo queue',
      });
    },
    [pushToast]
  );

  const handleResetDemo = useCallback(() => {
    resetDemoData();
    setRefreshTick((n) => n + 1);
    pushToast({
      tone: 'success',
      title: 'Sample workspace queue restored',
      description: 'All demo workspaces reverted to initial sample posts.',
    });
  }, [pushToast]);

  return (
    <>
      <AppShell
        activeModule={activeModule}
        activeModuleTitle={activeBlueprint.title}
        onSelectModule={setActiveModule}
        workspaces={workspaces}
        activeWorkspace={snapshot.workspace}
        onSelectWorkspace={handleSelectWorkspace}
        dataMode={snapshot.dataMode}
        onOpenNewPost={() => setQuickPostOpen(true)}
        onReturnToSite={onReturnToSite}
      >
        {activeModule === 'dashboard' ? (
          <DashboardView
            snapshot={snapshot}
            isSwitchingWorkspace={isSwitchingWorkspace}
            onOpenQuickPost={() => setQuickPostOpen(true)}
            onUpdatePostStatus={handleUpdatePostStatus}
            onDeletePost={handleDeletePost}
            onNavigateModule={setActiveModule}
          />
        ) : activeModule === 'settings' ? (
          <WorkspaceSettingsView
            workspace={snapshot.workspace}
            onResetDemoData={handleResetDemo}
          />
        ) : (
          <ModuleBlueprintView
            blueprint={activeBlueprint}
            onBackToDashboard={() => setActiveModule('dashboard')}
            onOpenQuickPost={() => setQuickPostOpen(true)}
            onOpenSettings={() => setActiveModule('settings')}
          />
        )}
      </AppShell>

      <QuickPostModal
        open={quickPostOpen}
        onClose={() => setQuickPostOpen(false)}
        workspaceName={snapshot.workspace.name}
        onSubmit={handleCreatePost}
      />
    </>
  );
}

export default function App() {
  const [route, setRoute] = useState<AppRoute>(resolveInitialRoute);

  useEffect(() => {
    const onPopState = () => {
      setRoute(resolveInitialRoute());
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigateTo = useCallback((target: AppRoute) => {
    const nextPath = target === 'workspace' ? '/app' : '/';
    if (window.location.pathname !== nextPath) {
      window.history.pushState({}, '', nextPath);
    }
    setRoute(target);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  if (route === 'landing') {
    return <LandingPage onEnterWorkspace={() => navigateTo('workspace')} />;
  }

  return (
    <ThemeProvider>
      <ToastProvider>
        <SocialOSWorkspaceContent onReturnToSite={() => navigateTo('landing')} />
      </ToastProvider>
    </ThemeProvider>
  );
}
