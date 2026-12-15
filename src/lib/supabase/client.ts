/**
 * Supabase Integration Adapter Boundary
 *
 * Reads configuration exclusively from Vite client environment variables.
 * No credentials or keys are ever hardcoded. When unconfigured, SocialOS
 * operates cleanly in local Demo Mode with explicit UI indicators.
 */

export interface SupabaseReadiness {
  configured: boolean;
  mode: 'supabase' | 'demo';
  urlPresent: boolean;
  anonKeyPresent: boolean;
  missingEnvVars: string[];
  schemaTables: readonly string[];
}

export const SUPABASE_SCHEMA_TABLES = [
  'workspaces',
  'workspace_members',
  'social_accounts',
  'scheduled_posts',
  'post_channel_targets',
  'media_assets',
  'automation_rules',
  'activity_logs',
] as const;

export function getSupabaseReadiness(): SupabaseReadiness {
  const url = import.meta.env.VITE_SUPABASE_URL as string | undefined;
  const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;

  const urlPresent = Boolean(url && url.trim().length > 0);
  const anonKeyPresent = Boolean(anonKey && anonKey.trim().length > 0);
  const missingEnvVars: string[] = [];

  if (!urlPresent) missingEnvVars.push('VITE_SUPABASE_URL');
  if (!anonKeyPresent) missingEnvVars.push('VITE_SUPABASE_ANON_KEY');

  const configured = urlPresent && anonKeyPresent;

  return {
    configured,
    mode: configured ? 'supabase' : 'demo',
    urlPresent,
    anonKeyPresent,
    missingEnvVars,
    schemaTables: SUPABASE_SCHEMA_TABLES,
  };
}
