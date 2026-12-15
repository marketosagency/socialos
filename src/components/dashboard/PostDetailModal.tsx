import React from 'react';
import { Trash2 } from 'lucide-react';
import {
  Button,
  Modal,
  PLATFORM_META,
  PlatformIcon,
  StatusIndicator,
} from '@/src/components/ui';
import type { PostStatus, ScheduledPost } from '@/src/types/socialos';

export interface PostDetailModalProps {
  post: ScheduledPost | null;
  onClose: () => void;
  onUpdateStatus: (postId: string, status: PostStatus) => void;
  onDelete: (postId: string) => void;
}

function getStatusDisplay(status: PostStatus) {
  switch (status) {
    case 'scheduled':
      return { tone: 'accent' as const, label: 'Scheduled', icon: 'clock' as const };
    case 'needs_review':
      return { tone: 'warning' as const, label: 'Needs Review', icon: 'warning' as const };
    case 'published':
      return { tone: 'success' as const, label: 'Published (Sample)', icon: 'check' as const };
    default:
      return { tone: 'neutral' as const, label: 'Draft', icon: 'edit' as const };
  }
}

export function PostDetailModal({
  post,
  onClose,
  onUpdateStatus,
  onDelete,
}: PostDetailModalProps) {
  if (!post) return null;

  const statusMeta = getStatusDisplay(post.status);

  return (
    <Modal
      open={Boolean(post)}
      onClose={onClose}
      title={post.title}
      description={`${post.campaign || 'General'} · Authored by ${post.authorName}`}
      footer={
        <div className="w-full flex flex-wrap items-center justify-between gap-3">
          <Button
            variant="ghost"
            size="sm"
            leftIcon={<Trash2 className="h-4 w-4 text-red-600 dark:text-red-400" />}
            onClick={() => {
              onDelete(post.id);
              onClose();
            }}
            className="text-red-600 hover:text-red-700 dark:text-red-400"
          >
            Remove from Demo Queue
          </Button>

          <div className="flex items-center gap-2">
            {post.status !== 'draft' && (
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  onUpdateStatus(post.id, 'draft');
                  onClose();
                }}
              >
                Move to Draft
              </Button>
            )}
            {post.status !== 'scheduled' && (
              <Button
                variant="primary"
                size="sm"
                onClick={() => {
                  onUpdateStatus(post.id, 'scheduled');
                  onClose();
                }}
              >
                Approve &amp; Schedule
              </Button>
            )}
            <Button variant="ghost" size="sm" onClick={onClose}>
              Close
            </Button>
          </div>
        </div>
      }
    >
      <div className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-100 dark:border-slate-800">
          <div className="flex flex-wrap items-center gap-4">
            {post.platforms.map((platform) => (
              <span
                key={platform}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-700 dark:text-slate-300"
              >
                <PlatformIcon platform={platform} size={15} />
                <span>{PLATFORM_META[platform].name}</span>
              </span>
            ))}
          </div>

          <StatusIndicator
            tone={statusMeta.tone}
            label={statusMeta.label}
            icon={statusMeta.icon}
          />
        </div>

        <div className="space-y-1.5">
          <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
            Post copy
          </div>
          <p className="text-sm leading-relaxed text-slate-800 dark:text-slate-200 whitespace-pre-line">
            {post.body}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3 border-t border-slate-100 dark:border-slate-800 text-xs">
          <div>
            <span className="text-slate-500 dark:text-slate-400 block">Target timestamp</span>
            <span className="font-mono text-slate-900 dark:text-slate-100 mt-0.5 block tabular-nums">
              {post.scheduledFor.replace('T', ' · ')}
            </span>
          </div>
          <div>
            <span className="text-slate-500 dark:text-slate-400 block">Record source</span>
            <span className="text-slate-900 dark:text-slate-100 mt-0.5 block">
              Local Demo Storage (Supabase ready)
            </span>
          </div>
        </div>
      </div>
    </Modal>
  );
}
