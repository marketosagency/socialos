import {
  DEMO_ACCOUNTS,
  DEMO_ACTIVITIES,
  DEMO_METRICS,
  DEMO_POSTS,
  DEMO_WORKSPACES,
} from '@/src/data/demoWorkspaces';
import { getSupabaseReadiness } from '@/src/lib/supabase/client';
import type {
  ActivityItem,
  PostStatus,
  ScheduledPost,
  SocialAccount,
  SocialPlatform,
  Workspace,
  WorkspaceMetrics,
} from '@/src/types/socialos';

const POSTS_STORAGE_KEY = 'socialos_demo_posts_v1';

export interface WorkspaceSnapshot {
  workspace: Workspace;
  accounts: SocialAccount[];
  posts: ScheduledPost[];
  metrics: WorkspaceMetrics;
  activities: ActivityItem[];
  dataMode: 'demo' | 'supabase';
}

function readStoredPosts(): ScheduledPost[] {
  if (typeof window === 'undefined') return DEMO_POSTS;
  try {
    const raw = window.localStorage.getItem(POSTS_STORAGE_KEY);
    if (!raw) return DEMO_POSTS;
    const parsed = JSON.parse(raw) as ScheduledPost[];
    if (Array.isArray(parsed) && parsed.length >= 0) {
      return parsed;
    }
  } catch {
    // fallback to defaults
  }
  return DEMO_POSTS;
}

function writeStoredPosts(posts: ScheduledPost[]): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(POSTS_STORAGE_KEY, JSON.stringify(posts));
  } catch {
    // ignore quota errors
  }
}

export function listWorkspaces(): Workspace[] {
  return DEMO_WORKSPACES;
}

export function loadWorkspaceSnapshot(workspaceId: string): WorkspaceSnapshot {
  const readiness = getSupabaseReadiness();
  const workspace =
    DEMO_WORKSPACES.find((w) => w.id === workspaceId) ?? DEMO_WORKSPACES[0];
  const allPosts = readStoredPosts();
  const posts = allPosts
    .filter((p) => p.workspaceId === workspace.id)
    .sort((a, b) => a.scheduledFor.localeCompare(b.scheduledFor));
  const accounts = DEMO_ACCOUNTS.filter((a) => a.workspaceId === workspace.id);
  const metrics = DEMO_METRICS[workspace.id] ?? DEMO_METRICS.ws_northwind;
  const activities = DEMO_ACTIVITIES.filter((a) => a.workspaceId === workspace.id);

  // Sync live scheduled count with user edits in demo mode
  const liveScheduledCount = posts.filter((p) => p.status === 'scheduled').length;

  return {
    workspace,
    accounts,
    posts,
    metrics: {
      ...metrics,
      scheduledCount: liveScheduledCount,
    },
    activities,
    dataMode: readiness.mode,
  };
}

export interface CreatePostInput {
  workspaceId: string;
  title: string;
  body: string;
  platforms: SocialPlatform[];
  status: PostStatus;
  scheduledFor: string;
  campaign?: string;
}

export function createDemoPost(input: CreatePostInput): ScheduledPost {
  const all = readStoredPosts();
  const newPost: ScheduledPost = {
    id: `post_${Date.now()}`,
    workspaceId: input.workspaceId,
    title: input.title.trim(),
    body: input.body.trim(),
    platforms: input.platforms,
    status: input.status,
    scheduledFor: input.scheduledFor,
    authorName: 'You (Demo User)',
    campaign: input.campaign?.trim() || 'General',
    isDemoRecord: true,
  };
  writeStoredPosts([newPost, ...all]);
  return newPost;
}

export function updateDemoPostStatus(postId: string, status: PostStatus): void {
  const all = readStoredPosts();
  const updated = all.map((p) => (p.id === postId ? { ...p, status } : p));
  writeStoredPosts(updated);
}

export function deleteDemoPost(postId: string): void {
  const all = readStoredPosts();
  writeStoredPosts(all.filter((p) => p.id !== postId));
}

export function resetDemoData(): void {
  writeStoredPosts(DEMO_POSTS);
}
