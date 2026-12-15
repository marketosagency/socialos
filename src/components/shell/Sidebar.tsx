import React, { useState, useRef, useEffect } from 'react';
import {
  ArrowLeft,
  BarChart3,
  CalendarDays,
  Check,
  ChevronsUpDown,
  CreditCard,
  LayoutDashboard,
  Moon,
  PenSquare,
  Settings,
  Share2,
  Sun,
  Wand2,
  Workflow,
  X,
} from 'lucide-react';
import { cn } from '@/src/utils/cn';
import { useTheme } from '@/src/context/ThemeContext';
import type { ModuleId, Workspace } from '@/src/types/socialos';

interface NavItem {
  id: ModuleId;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  group: 'Core' | 'Channels & Intelligence' | 'Administration';
}

const NAV_ITEMS: NavItem[] = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, group: 'Core' },
  { id: 'composer', label: 'Content Composer', icon: PenSquare, group: 'Core' },
  { id: 'calendar', label: 'Content Calendar', icon: CalendarDays, group: 'Core' },
  {
    id: 'accounts',
    label: 'Social Accounts',
    icon: Share2,
    group: 'Channels & Intelligence',
  },
  {
    id: 'ai-studio',
    label: 'AI Studio',
    icon: Wand2,
    group: 'Channels & Intelligence',
  },
  {
    id: 'analytics',
    label: 'Analytics',
    icon: BarChart3,
    group: 'Channels & Intelligence',
  },
  {
    id: 'automation',
    label: 'Automation',
    icon: Workflow,
    group: 'Channels & Intelligence',
  },
  { id: 'settings', label: 'Workspace Settings', icon: Settings, group: 'Administration' },
  { id: 'billing', label: 'Billing and Usage', icon: CreditCard, group: 'Administration' },
];

const GROUPS: Array<NavItem['group']> = [
  'Core',
  'Channels & Intelligence',
  'Administration',
];

export interface SidebarProps {
  activeModule: ModuleId;
  onSelectModule: (moduleId: ModuleId) => void;
  workspaces: Workspace[];
  activeWorkspace: Workspace;
  onSelectWorkspace: (workspaceId: string) => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
  onReturnToSite?: () => void;
}

export function Sidebar({
  activeModule,
  onSelectModule,
  workspaces,
  activeWorkspace,
  onSelectWorkspace,
  mobileOpen,
  onCloseMobile,
  onReturnToSite,
}: SidebarProps) {
  const { theme, toggleTheme } = useTheme();
  const [wsMenuOpen, setWsMenuOpen] = useState(false);
  const wsMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (wsMenuRef.current && !wsMenuRef.current.contains(event.target as Node)) {
        setWsMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleModuleClick = (id: ModuleId) => {
    onSelectModule(id);
    onCloseMobile();
  };

  const sidebarContent = (
    <div className="flex flex-col h-full bg-white dark:bg-[#0D1320] border-r border-slate-200 dark:border-slate-800/90 select-none">
      {/* Brand Logo Zone */}
      <div className="h-16 px-4 flex items-center justify-between border-b border-slate-100 dark:border-slate-800/80 shrink-0">
        <button
          type="button"
          onClick={() => handleModuleClick('dashboard')}
          className="flex items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 rounded-lg cursor-pointer"
          aria-label="SocialOS Dashboard"
        >
          <div className="rounded-lg dark:bg-white dark:px-2 dark:py-1 transition-colors">
            <img
              src="/assets/aistudio/SocialOS_Purple_Play_Logo_b65a77eb.png"
              alt="SocialOS"
              referrerPolicy="no-referrer"
              className="h-8 w-auto object-contain"
            />
          </div>
        </button>

        <button
          type="button"
          onClick={onCloseMobile}
          aria-label="Close navigation menu"
          className="lg:hidden h-10 w-10 inline-flex items-center justify-center rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100 dark:text-slate-400 dark:hover:text-slate-100 dark:hover:bg-slate-800 cursor-pointer"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      {/* Workspace Switcher */}
      <div className="px-3 pt-3.5 pb-2 relative" ref={wsMenuRef}>
        <button
          type="button"
          onClick={() => setWsMenuOpen((prev) => !prev)}
          aria-expanded={wsMenuOpen}
          className={cn(
            'w-full px-3 py-2.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/60',
            'hover:bg-slate-100/80 dark:hover:bg-slate-800/70 transition-colors duration-150',
            'flex items-center justify-between gap-2 text-left cursor-pointer',
            'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500'
          )}
        >
          <div className="min-w-0">
            <div className="text-xs font-semibold text-slate-900 dark:text-slate-100 truncate">
              {activeWorkspace.name}
            </div>
            <div className="text-[11px] text-slate-500 dark:text-slate-400 truncate mt-0.5">
              {activeWorkspace.typeLabel} · {activeWorkspace.plan} Plan
            </div>
          </div>
          <ChevronsUpDown className="h-4 w-4 text-slate-400 shrink-0" aria-hidden="true" />
        </button>

        {wsMenuOpen && (
          <div
            role="menu"
            className="absolute left-3 right-3 top-full mt-1.5 z-30 rounded-xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 shadow-lg py-1.5"
          >
            <div className="px-3 py-1.5 text-[11px] font-medium text-slate-400 dark:text-slate-500">
              Switch demo workspace
            </div>
            {workspaces.map((ws) => {
              const selected = ws.id === activeWorkspace.id;
              return (
                <button
                  key={ws.id}
                  type="button"
                  role="menuitem"
                  onClick={() => {
                    onSelectWorkspace(ws.id);
                    setWsMenuOpen(false);
                  }}
                  className={cn(
                    'w-full px-3 py-2 flex items-center justify-between gap-2 text-left text-xs transition-colors cursor-pointer',
                    selected
                      ? 'bg-violet-50/80 text-violet-700 dark:bg-violet-500/15 dark:text-violet-300'
                      : 'text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800/70'
                  )}
                >
                  <div className="min-w-0">
                    <div className="font-medium truncate">{ws.name}</div>
                    <div className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                      {ws.typeLabel} · {ws.memberCount}{' '}
                      {ws.memberCount === 1 ? 'member' : 'members'}
                    </div>
                  </div>
                  {selected && <Check className="h-3.5 w-3.5 shrink-0" />}
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Primary Navigation */}
      <nav aria-label="Main modules" className="flex-1 overflow-y-auto px-3 py-2 space-y-5">
        {GROUPS.map((groupName) => {
          const items = NAV_ITEMS.filter((item) => item.group === groupName);
          return (
            <div key={groupName}>
              <div className="px-2.5 pb-1.5 text-[11px] font-medium text-slate-400 dark:text-slate-500">
                {groupName}
              </div>
              <ul className="space-y-0.5">
                {items.map((item) => {
                  const Icon = item.icon;
                  const active = activeModule === item.id;
                  return (
                    <li key={item.id}>
                      <button
                        type="button"
                        onClick={() => handleModuleClick(item.id)}
                        aria-current={active ? 'page' : undefined}
                        className={cn(
                          'w-full min-h-[40px] px-2.5 py-2 rounded-lg flex items-center gap-2.5 text-[13px] font-medium transition-colors duration-150 whitespace-nowrap cursor-pointer',
                          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500',
                          active
                            ? 'bg-violet-50 text-violet-700 dark:bg-violet-500/15 dark:text-violet-300'
                            : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100/75 dark:text-slate-400 dark:hover:text-slate-100 dark:hover:bg-slate-800/60'
                        )}
                      >
                        <Icon
                          className={cn(
                            'h-4 w-4 shrink-0',
                            active
                              ? 'text-violet-600 dark:text-violet-400'
                              : 'text-slate-400 dark:text-slate-500'
                          )}
                        />
                        <span className="truncate">{item.label}</span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          );
        })}
      </nav>

      {/* Sidebar Footer: Site link, Theme Switch & Account */}
      <div className="p-3 border-t border-slate-100 dark:border-slate-800/80 space-y-1.5 shrink-0">
        {onReturnToSite && (
          <button
            type="button"
            onClick={() => {
              onCloseMobile();
              onReturnToSite();
            }}
            className="w-full min-h-[38px] px-2.5 py-2 rounded-lg flex items-center gap-2.5 text-xs font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100/80 dark:hover:bg-slate-800/70 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500"
          >
            <ArrowLeft className="h-3.5 w-3.5 text-slate-400 shrink-0" />
            <span>Back to Overview Site</span>
          </button>
        )}

        <button
          type="button"
          onClick={toggleTheme}
          aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
          className="w-full min-h-[40px] px-2.5 py-2 rounded-lg flex items-center justify-between text-xs font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100/80 dark:hover:bg-slate-800/70 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500"
        >
          <span className="inline-flex items-center gap-2.5">
            {theme === 'dark' ? (
              <Sun className="h-4 w-4 text-amber-400 shrink-0" />
            ) : (
              <Moon className="h-4 w-4 text-slate-500 shrink-0" />
            )}
            <span>{theme === 'dark' ? 'Light theme' : 'Dark theme'}</span>
          </span>
          <span className="font-mono text-[11px] text-slate-400 dark:text-slate-500">
            {theme === 'dark' ? 'Dark' : 'Light'}
          </span>
        </button>

        <div className="px-2.5 py-2 flex items-center gap-2.5">
          <div className="h-8 w-8 rounded-lg bg-violet-600 text-white font-display text-xs font-semibold flex items-center justify-center shrink-0">
            ML
          </div>
          <div className="min-w-0">
            <div className="text-xs font-medium text-slate-900 dark:text-slate-100 truncate">
              Maya Lin
            </div>
            <div className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
              Demo Session · Owner
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop persistent sidebar */}
      <aside className="hidden lg:block w-[260px] shrink-0 h-screen sticky top-0 z-20">
        {sidebarContent}
      </aside>

      {/* Mobile slide-over drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-slate-950/50 backdrop-blur-[2px]"
            onClick={onCloseMobile}
            aria-hidden="true"
          />
          <aside className="relative z-10 w-[272px] max-w-[85vw] h-full shadow-xl">
            {sidebarContent}
          </aside>
        </div>
      )}
    </>
  );
}
