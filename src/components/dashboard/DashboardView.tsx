import React, { useMemo, useState } from 'react';
import {
  Calendar,
  ChevronRight,
  Database,
  FileText,
  Plus,
  Search,
  Share2,
} from 'lucide-react';
import {
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  EmptyState,
  Input,
  Modal,
  PLATFORM_META,
  PlatformIcon,
  SegmentedControl,
  StatMetric,
  StatusIndicator,
  TableRowSkeleton,
} from '@/src/components/ui';
import { PerformanceChart } from './PerformanceChart';
import { PostDetailModal } from './PostDetailModal';
import type { WorkspaceSnapshot } from '@/src/services/workspaceRepository';
import type {
  ModuleId,
  PostStatus,
  ScheduledPost,
  SocialAccount,
} from '@/src/types/socialos';

export interface DashboardViewProps {
  snapshot: WorkspaceSnapshot;
  isSwitchingWorkspace: boolean;
  onOpenQuickPost: () => void;
  onUpdatePostStatus: (postId: string, status: PostStatus) => void;
  onDeletePost: (postId: string) => void;
  onNavigateModule: (moduleId: ModuleId) => void;
}

type QueueFilter = 'all' | 'scheduled' | 'needs_review' | 'draft';

function formatStatusLabel(status: PostStatus) {
  switch (status) {
    case 'scheduled':
      return { tone: 'accent' as const, label: 'Scheduled', icon: 'clock' as const };
    case 'needs_review':
      return { tone: 'warning' as const, label: 'Needs Review', icon: 'warning' as const };
    case 'published':
      return { tone: 'success' as const, label: 'Published', icon: 'check' as const };
    default:
      return { tone: 'neutral' as const, label: 'Draft', icon: 'edit' as const };
  }
}

function formatDateTime(iso: string): string {
  const [datePart, timePart] = iso.split('T');
  if (!datePart) return iso;
  return timePart ? `${datePart} · ${timePart}` : datePart;
}

function formatFollowers(count: number): string {
  if (count >= 1000) {
    return `${(count / 1000).toFixed(1)}K`;
  }
  return count.toLocaleString();
}

export function DashboardView({
  snapshot,
  isSwitchingWorkspace,
  onOpenQuickPost,
  onUpdatePostStatus,
  onDeletePost,
  onNavigateModule,
}: DashboardViewProps) {
  const [queueFilter, setQueueFilter] = useState<QueueFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedPost, setSelectedPost] = useState<ScheduledPost | null>(null);
  const [inspectedChannel, setInspectedChannel] = useState<SocialAccount | null>(null);

  const { workspace, accounts, posts, metrics, activities, dataMode } = snapshot;

  const counts = useMemo(() => {
    return {
      all: posts.length,
      scheduled: posts.filter((p) => p.status === 'scheduled').length,
      needs_review: posts.filter((p) => p.status === 'needs_review').length,
      draft: posts.filter((p) => p.status === 'draft').length,
    };
  }, [posts]);

  const filteredPosts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return posts.filter((post) => {
      const matchesFilter = queueFilter === 'all' || post.status === queueFilter;
      if (!matchesFilter) return false;
      if (!q) return true;
      return (
        post.title.toLowerCase().includes(q) ||
        post.body.toLowerCase().includes(q) ||
        (post.campaign ?? '').toLowerCase().includes(q) ||
        post.authorName.toLowerCase().includes(q)
      );
    });
  }, [posts, queueFilter, searchQuery]);

  const demoChannelCount = accounts.filter(
    (a) => a.integrationState === 'demo_sample'
  ).length;

  return (
    <div className="space-y-6">
      {/* Page Intro & Primary Context */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-1">
          <div className="text-xs font-medium text-violet-600 dark:text-violet-400">
            Create once. Manage everywhere.
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900 dark:text-slate-50 text-balance">
            {workspace.name} Overview
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
            {workspace.typeLabel} · {workspace.timezone} · {workspace.memberCount}{' '}
            {workspace.memberCount === 1 ? 'member' : 'members'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <Button
            variant="outline"
            size="sm"
            leftIcon={<Calendar className="h-4 w-4" />}
            onClick={() => onNavigateModule('calendar')}
          >
            Content Calendar
          </Button>
          <Button
            variant="primary"
            size="sm"
            leftIcon={<Plus className="h-4 w-4" />}
            onClick={onOpenQuickPost}
          >
            Schedule Post
          </Button>
        </div>
      </div>

      {/* Explicit Demo vs Production Separation Bar */}
      <div className="rounded-xl border border-slate-200 dark:border-slate-800/90 bg-white dark:bg-[#111827] px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-start sm:items-center gap-2.5 text-xs text-slate-600 dark:text-slate-300">
          <Database className="h-4 w-4 text-violet-600 dark:text-violet-400 shrink-0 mt-0.5 sm:mt-0" />
          <span>
            <strong className="font-medium text-slate-900 dark:text-slate-100">
              {dataMode === 'demo' ? 'Sample Data & Local Demo Queue' : 'Supabase Connected'}
            </strong>{' '}
            — Analytics metrics and channel profiles are realistic sample data. No live social
            media API credentials are connected.
          </span>
        </div>
        <button
          type="button"
          onClick={() => onNavigateModule('settings')}
          className="text-xs font-medium text-violet-700 hover:text-violet-800 dark:text-violet-400 dark:hover:text-violet-300 inline-flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer"
        >
          <span>Integration readiness</span>
          <ChevronRight className="h-3.5 w-3.5" />
        </button>
      </div>

      {/* 4-Column KPI Summary Strip */}
      <section aria-label="Workspace KPIs" className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <StatMetric
          label="Scheduled Queue"
          value={String(metrics.scheduledCount)}
          delta={`${counts.needs_review} review`}
          trend="neutral"
          context={`Next: ${metrics.nextPublishLabel}`}
        />
        <StatMetric
          label="Estimated Reach"
          value={metrics.totalReach}
          delta={metrics.reachDelta}
          trend={metrics.reachTrend}
          context="Last 30 days · sample data"
        />
        <StatMetric
          label="Engagement Rate"
          value={metrics.engagementRate}
          delta={metrics.engagementDelta}
          trend={metrics.engagementTrend}
          context="Cross-channel average · sample"
        />
        <StatMetric
          label="Channel Profiles"
          value={`${demoChannelCount} / ${workspace.channelLimit}`}
          delta="0 live OAuth"
          trend="neutral"
          context={`${accounts.length} configured slots in workspace`}
        />
      </section>

      {/* Main 2-Column Workspace Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Primary Column (8 cols) */}
        <div className="lg:col-span-8 space-y-6">
          <PerformanceChart series={metrics.series} />

          {/* Publishing Queue Table */}
          <Card>
            <CardHeader className="flex-col gap-4">
              <div className="w-full flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <CardTitle>Publishing Queue</CardTitle>
                  <CardDescription>
                    Click any post to review copy, update status, or manage demo entries
                  </CardDescription>
                </div>

                <div className="w-full sm:w-60">
                  <Input
                    aria-label="Search queue posts"
                    placeholder="Filter by title or campaign..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    leftIcon={<Search className="h-3.5 w-3.5" />}
                    className="h-9 text-xs"
                  />
                </div>
              </div>

              <div className="w-full overflow-x-auto pb-0.5">
                <SegmentedControl<QueueFilter>
                  ariaLabel="Filter posts by status"
                  value={queueFilter}
                  onChange={setQueueFilter}
                  options={[
                    { value: 'all', label: 'All', count: counts.all },
                    { value: 'scheduled', label: 'Scheduled', count: counts.scheduled },
                    {
                      value: 'needs_review',
                      label: 'Needs Review',
                      count: counts.needs_review,
                    },
                    { value: 'draft', label: 'Drafts', count: counts.draft },
                  ]}
                />
              </div>
            </CardHeader>

            {isSwitchingWorkspace ? (
              <TableRowSkeleton rows={4} />
            ) : filteredPosts.length === 0 ? (
              <EmptyState
                icon={<FileText className="h-5 w-5" />}
                title="No matching posts in queue"
                description={
                  searchQuery || queueFilter !== 'all'
                    ? 'Clear your search query or status filter to view all workspace items.'
                    : 'Schedule your first demo post to populate this workspace queue.'
                }
                action={
                  searchQuery || queueFilter !== 'all' ? (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        setSearchQuery('');
                        setQueueFilter('all');
                      }}
                    >
                      Reset filters
                    </Button>
                  ) : (
                    <Button variant="primary" size="sm" onClick={onOpenQuickPost}>
                      Schedule Post
                    </Button>
                  )
                }
              />
            ) : (
              <div className="divide-y divide-slate-100 dark:divide-slate-800/80">
                {filteredPosts.map((post) => {
                  const statusMeta = formatStatusLabel(post.status);
                  return (
                    <button
                      key={post.id}
                      type="button"
                      onClick={() => setSelectedPost(post)}
                      className="w-full text-left px-5 py-3.5 sm:px-6 hover:bg-slate-50/90 dark:hover:bg-slate-800/40 transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-3 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-violet-500"
                    >
                      <div className="min-w-0 flex-1 space-y-1">
                        <div className="text-sm font-medium text-slate-900 dark:text-slate-100 truncate">
                          {post.title}
                        </div>
                        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500 dark:text-slate-400">
                          <span>{post.campaign || 'General'}</span>
                          <span aria-hidden="true">·</span>
                          <span>{post.authorName}</span>
                          <span aria-hidden="true">·</span>
                          <span className="font-mono tabular-nums">
                            {formatDateTime(post.scheduledFor)}
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center justify-between sm:justify-end gap-5 shrink-0">
                        <div
                          className="flex items-center gap-2"
                          aria-label={`Targets: ${post.platforms
                            .map((p) => PLATFORM_META[p].name)
                            .join(', ')}`}
                        >
                          {post.platforms.map((platform) => (
                            <PlatformIcon key={platform} platform={platform} size={15} />
                          ))}
                        </div>

                        <div className="w-28 flex justify-end">
                          <StatusIndicator
                            tone={statusMeta.tone}
                            label={statusMeta.label}
                            icon={statusMeta.icon}
                          />
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            )}

            <CardFooter>
              <span className="text-xs text-slate-500 dark:text-slate-400">
                Showing {filteredPosts.length} of {posts.length} workspace items
              </span>
              <button
                type="button"
                onClick={() => onNavigateModule('composer')}
                className="text-xs font-medium text-violet-700 hover:text-violet-800 dark:text-violet-400 dark:hover:text-violet-300 inline-flex items-center gap-1 cursor-pointer"
              >
                <span>Open Content Composer</span>
                <ChevronRight className="h-3.5 w-3.5" />
              </button>
            </CardFooter>
          </Card>
        </div>

        {/* Secondary Column (4 cols) */}
        <div className="lg:col-span-4 space-y-6">
          {/* Channel Readiness */}
          <Card>
            <CardHeader>
              <div>
                <CardTitle>Channel Profiles</CardTitle>
                <CardDescription>Sample profiles vs. live OAuth status</CardDescription>
              </div>
              <Share2 className="h-4 w-4 text-slate-400 shrink-0 mt-0.5" aria-hidden="true" />
            </CardHeader>

            <div className="divide-y divide-slate-100 dark:divide-slate-800/80">
              {accounts.map((acc) => {
                const isSample = acc.integrationState === 'demo_sample';
                return (
                  <button
                    key={acc.id}
                    type="button"
                    onClick={() => setInspectedChannel(acc)}
                    className="w-full text-left px-5 py-3.5 hover:bg-slate-50/80 dark:hover:bg-slate-800/40 transition-colors flex items-center justify-between gap-3 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-violet-500"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="h-9 w-9 rounded-lg bg-slate-100 dark:bg-slate-800/80 border border-slate-200/80 dark:border-slate-700/70 flex items-center justify-center shrink-0">
                        <PlatformIcon platform={acc.platform} size={17} />
                      </div>
                      <div className="min-w-0">
                        <div className="text-xs font-semibold text-slate-900 dark:text-slate-100 truncate">
                          {acc.displayName}
                        </div>
                        <div className="text-[11px] text-slate-500 dark:text-slate-400 truncate font-mono tabular-nums">
                          {acc.handle} · {formatFollowers(acc.followersCount)}
                        </div>
                      </div>
                    </div>

                    <StatusIndicator
                      tone={isSample ? 'accent' : 'neutral'}
                      label={isSample ? 'Demo' : 'Unlinked'}
                      icon={isSample ? 'check' : 'unlinked'}
                    />
                  </button>
                );
              })}
            </div>

            <CardFooter>
              <button
                type="button"
                onClick={() => onNavigateModule('accounts')}
                className="text-xs font-medium text-violet-700 hover:text-violet-800 dark:text-violet-400 dark:hover:text-violet-300 inline-flex items-center gap-1 cursor-pointer"
              >
                <span>Manage Social Accounts</span>
                <ChevronRight className="h-3.5 w-3.5" />
              </button>
            </CardFooter>
          </Card>

          {/* Recent Workspace Activity */}
          <Card>
            <CardHeader>
              <div>
                <CardTitle>Recent Activity</CardTitle>
                <CardDescription>Latest workspace edits &amp; approvals</CardDescription>
              </div>
            </CardHeader>

            <CardContent className="p-0">
              <ul className="divide-y divide-slate-100 dark:divide-slate-800/80">
                {activities.map((item) => (
                  <li key={item.id} className="px-5 py-3.5 space-y-1">
                    <p className="text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                      <span className="font-semibold text-slate-900 dark:text-slate-100">
                        {item.actor}
                      </span>{' '}
                      {item.action}{' '}
                      <span className="font-medium text-slate-900 dark:text-slate-100">
                        {item.target}
                      </span>
                    </p>
                    <div className="text-[11px] text-slate-400 dark:text-slate-500 font-mono">
                      {item.timestampLabel}
                    </div>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Post Inspector Modal */}
      <PostDetailModal
        post={selectedPost}
        onClose={() => setSelectedPost(null)}
        onUpdateStatus={onUpdatePostStatus}
        onDelete={onDeletePost}
      />

      {/* Channel OAuth Boundary Modal */}
      <Modal
        open={Boolean(inspectedChannel)}
        onClose={() => setInspectedChannel(null)}
        title={
          inspectedChannel
            ? `${PLATFORM_META[inspectedChannel.platform].name} Integration Boundary`
            : 'Channel Details'
        }
        description="Production API connections are intentionally decoupled from demo sample data."
        footer={
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                setInspectedChannel(null);
                onNavigateModule('accounts');
              }}
            >
              View Accounts Blueprint
            </Button>
            <Button variant="primary" size="sm" onClick={() => setInspectedChannel(null)}>
              Done
            </Button>
          </div>
        }
      >
        {inspectedChannel && (
          <div className="space-y-4 text-xs sm:text-sm">
            <div className="flex items-center justify-between gap-4 pb-3 border-b border-slate-100 dark:border-slate-800">
              <div className="flex items-center gap-3">
                <PlatformIcon platform={inspectedChannel.platform} size={20} />
                <div>
                  <div className="font-semibold text-slate-900 dark:text-slate-100">
                    {inspectedChannel.displayName}
                  </div>
                  <div className="text-xs text-slate-500 dark:text-slate-400 font-mono">
                    {inspectedChannel.handle}
                  </div>
                </div>
              </div>
              <StatusIndicator
                tone={
                  inspectedChannel.integrationState === 'demo_sample' ? 'accent' : 'neutral'
                }
                label={
                  inspectedChannel.integrationState === 'demo_sample'
                    ? 'Demo Sample'
                    : 'OAuth Not Connected'
                }
                icon={
                  inspectedChannel.integrationState === 'demo_sample' ? 'check' : 'unlinked'
                }
              />
            </div>

            <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
              {inspectedChannel.notes ||
                'This channel uses sample profile metrics for workspace preview. Live token exchange and publishing will run through server-side OAuth callbacks and Supabase encrypted token storage.'}
            </p>

            <div className="rounded-lg bg-slate-50 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 p-3.5 space-y-1.5 text-xs">
              <div className="font-medium text-slate-900 dark:text-slate-100">
                Production Requirements
              </div>
              <div className="text-slate-500 dark:text-slate-400">
                • Supabase project configured (`VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`)
              </div>
              <div className="text-slate-500 dark:text-slate-400">
                • Platform OAuth client credentials configured in server environment
              </div>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
