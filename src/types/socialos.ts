export type ModuleId =
  | 'dashboard'
  | 'composer'
  | 'calendar'
  | 'accounts'
  | 'ai-studio'
  | 'analytics'
  | 'automation'
  | 'settings'
  | 'billing';

export type SocialPlatform =
  | 'instagram'
  | 'linkedin'
  | 'x'
  | 'youtube'
  | 'tiktok'
  | 'threads';

export type PostStatus = 'scheduled' | 'draft' | 'needs_review' | 'published';

export type TimeframeKey = '7d' | '30d' | '90d';

export type AccountIntegrationState = 'demo_sample' | 'oauth_not_connected';

export type WorkspacePlan = 'Creator' | 'Business' | 'Agency';

export interface Workspace {
  id: string;
  name: string;
  slug: string;
  typeLabel: 'Agency' | 'Creator' | 'Small Business';
  plan: WorkspacePlan;
  memberCount: number;
  channelLimit: number;
  timezone: string;
}

export interface SocialAccount {
  id: string;
  workspaceId: string;
  platform: SocialPlatform;
  handle: string;
  displayName: string;
  followersCount: number;
  integrationState: AccountIntegrationState;
  lastSyncedLabel: string;
  notes?: string;
}

export interface ScheduledPost {
  id: string;
  workspaceId: string;
  title: string;
  body: string;
  platforms: SocialPlatform[];
  status: PostStatus;
  scheduledFor: string; // ISO string or readable timestamp
  authorName: string;
  campaign?: string;
  isDemoRecord: boolean;
}

export interface TrendPoint {
  label: string;
  impressions: number;
  engagements: number;
}

export interface WorkspaceMetrics {
  scheduledCount: number;
  nextPublishLabel: string;
  totalReach: string;
  reachDelta: string;
  reachTrend: 'up' | 'down' | 'neutral';
  engagementRate: string;
  engagementDelta: string;
  engagementTrend: 'up' | 'down' | 'neutral';
  series: Record<TimeframeKey, TrendPoint[]>;
}

export interface ActivityItem {
  id: string;
  workspaceId: string;
  actor: string;
  action: string;
  target: string;
  timestampLabel: string;
}

export interface ModuleBlueprint {
  id: ModuleId;
  title: string;
  group: 'Core' | 'Channels & Intelligence' | 'Administration';
  summary: string;
  passStatus: 'active_pass_1' | 'planned_next';
  plannedCapabilities: string[];
  supabaseTables: string[];
  externalIntegrations: string[];
}
