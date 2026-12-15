import React, { useState } from 'react';
import {
  Button,
  Input,
  Modal,
  PLATFORM_META,
  PlatformIcon,
  Select,
  Textarea,
} from '@/src/components/ui';
import { cn } from '@/src/utils/cn';
import type { PostStatus, SocialPlatform } from '@/src/types/socialos';

const ALL_PLATFORMS: SocialPlatform[] = [
  'linkedin',
  'instagram',
  'x',
  'youtube',
  'tiktok',
  'threads',
];

export interface QuickPostModalProps {
  open: boolean;
  onClose: () => void;
  workspaceName: string;
  onSubmit: (data: {
    title: string;
    body: string;
    platforms: SocialPlatform[];
    status: PostStatus;
    scheduledFor: string;
    campaign: string;
  }) => void;
}

export function QuickPostModal({
  open,
  onClose,
  workspaceName,
  onSubmit,
}: QuickPostModalProps) {
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [platforms, setPlatforms] = useState<SocialPlatform[]>(['linkedin', 'x']);
  const [status, setStatus] = useState<PostStatus>('scheduled');
  const [scheduledFor, setScheduledFor] = useState('2026-12-19T10:00');
  const [campaign, setCampaign] = useState('');
  const [error, setError] = useState('');

  const togglePlatform = (p: SocialPlatform) => {
    setPlatforms((prev) =>
      prev.includes(p) ? prev.filter((item) => item !== p) : [...prev, p]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      setError('Enter a post title or internal headline.');
      return;
    }
    if (!body.trim()) {
      setError('Enter post copy before saving.');
      return;
    }
    if (platforms.length === 0) {
      setError('Select at least one target channel.');
      return;
    }

    onSubmit({
      title,
      body,
      platforms,
      status,
      scheduledFor,
      campaign: campaign || 'General',
    });

    setTitle('');
    setBody('');
    setCampaign('');
    setError('');
    onClose();
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Schedule Demo Post"
      description={`Saved locally to ${workspaceName} demo queue (no live social API call).`}
      footer={
        <>
          <Button variant="ghost" onClick={onClose}>
            Cancel
          </Button>
          <Button variant="primary" type="submit" form="quick-post-form">
            {status === 'draft' ? 'Save Draft' : 'Add to Queue'}
          </Button>
        </>
      }
    >
      <form id="quick-post-form" onSubmit={handleSubmit} className="space-y-4">
        {error && (
          <div className="p-3 rounded-lg border border-red-200 dark:border-red-900/60 bg-red-50/80 dark:bg-red-950/30 text-xs text-red-700 dark:text-red-300">
            {error}
          </div>
        )}

        <Input
          label="Post headline"
          placeholder="e.g. Q1 Product Release Notes"
          value={title}
          onChange={(e) => {
            setTitle(e.target.value);
            if (error) setError('');
          }}
        />

        <div>
          <span className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-2">
            Target channels
          </span>
          <div className="flex flex-wrap gap-2">
            {ALL_PLATFORMS.map((p) => {
              const selected = platforms.includes(p);
              return (
                <button
                  key={p}
                  type="button"
                  onClick={() => togglePlatform(p)}
                  aria-pressed={selected}
                  className={cn(
                    'h-9 px-3 rounded-lg border text-xs font-medium inline-flex items-center gap-2 transition-colors cursor-pointer',
                    selected
                      ? 'border-violet-600 bg-violet-50 text-violet-800 dark:border-violet-500 dark:bg-violet-500/15 dark:text-violet-200'
                      : 'border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800/60'
                  )}
                >
                  <PlatformIcon platform={p} size={14} />
                  <span>{PLATFORM_META[p].name}</span>
                </button>
              );
            })}
          </div>
        </div>

        <Textarea
          label="Caption / post copy"
          rows={4}
          placeholder="Write once and tailor per channel when Content Composer expands..."
          value={body}
          onChange={(e) => {
            setBody(e.target.value);
            if (error) setError('');
          }}
          hint={`${body.length} characters`}
        />

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <Select
            label="Queue state"
            value={status}
            onChange={(e) => setStatus(e.target.value as PostStatus)}
          >
            <option value="scheduled">Scheduled</option>
            <option value="needs_review">Needs Review</option>
            <option value="draft">Draft</option>
          </Select>

          <Input
            label="Publish slot"
            type="datetime-local"
            value={scheduledFor}
            onChange={(e) => setScheduledFor(e.target.value)}
          />

          <Input
            label="Campaign"
            placeholder="e.g. Product Launch"
            value={campaign}
            onChange={(e) => setCampaign(e.target.value)}
          />
        </div>
      </form>
    </Modal>
  );
}
