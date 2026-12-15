import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  BarChart3,
  CalendarDays,
  CheckCircle2,
  PenSquare,
  Send,
  Wand2,
  Workflow,
} from 'lucide-react';
import { PlatformIcon, StatusIndicator } from '@/src/components/ui';
import { usePrefersReducedMotion } from '@/src/hooks/usePrefersReducedMotion';
import { cn } from '@/src/utils/cn';

gsap.registerPlugin(ScrollTrigger);

interface SolutionFeature {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  icon: React.ComponentType<{ className?: string }>;
  previewTitle: string;
  previewSummary: string;
  metrics: Array<{ label: string; value: string }>;
  rows: Array<{ title: string; meta: string; state: string }>;
}

const SOLUTION_FEATURES: SolutionFeature[] = [
  {
    id: 'creation',
    index: '01',
    title: 'Content creation',
    subtitle: 'Write one master post and adapt structure per platform without duplicating docs.',
    icon: PenSquare,
    previewTitle: 'Master Composer · Q1 Launch Story',
    previewSummary: 'Shared asset library and character-count validation per target channel.',
    metrics: [
      { label: 'Drafts active', value: '12' },
      { label: 'Media assets', value: '38' },
      { label: 'Approval state', value: 'Ready' },
    ],
    rows: [
      { title: 'Master hook & narrative copy', meta: '248 chars · Base layer', state: 'Synced' },
      { title: 'LinkedIn carousel attachment', meta: '6 slides · 1080×1350', state: 'Attached' },
      { title: 'X concise thread variant', meta: '2-part breakdown', state: 'Formatted' },
    ],
  },
  {
    id: 'publishing',
    index: '02',
    title: 'Multi-platform publishing',
    subtitle: 'Tailor formats, aspect ratios, and first comments across connected profiles.',
    icon: Send,
    previewTitle: 'Cross-Channel Dispatch Matrix',
    previewSummary: 'Platform-specific overrides checked before entering the schedule queue.',
    metrics: [
      { label: 'Target channels', value: '4' },
      { label: 'Format checks', value: 'Passed' },
      { label: 'Dispatch window', value: '09:30' },
    ],
    rows: [
      { title: 'LinkedIn Company Page', meta: 'Document carousel · First comment link', state: 'Queued' },
      { title: 'Instagram Professional', meta: '4:5 feed ratio · Alt text set', state: 'Queued' },
      { title: 'X Account', meta: 'Single post + media card', state: 'Queued' },
    ],
  },
  {
    id: 'calendar',
    index: '03',
    title: 'Content calendar',
    subtitle: 'Visual weekly and monthly schedule keeping campaigns balanced across channels.',
    icon: CalendarDays,
    previewTitle: 'Editorial Calendar · Week 51',
    previewSummary: 'Spot cadence gaps and reschedule slots without spreadsheet conflicts.',
    metrics: [
      { label: 'Weekly slots', value: '14' },
      { label: 'Needs review', value: '2' },
      { label: 'Campaigns', value: '3' },
    ],
    rows: [
      { title: 'Tue Dec 16 · 09:30 PST', meta: 'Meridian Pay Case Study · LI / X', state: 'Scheduled' },
      { title: 'Wed Dec 17 · 13:00 PST', meta: '5 Editorial Grid Rules · IG / LI', state: 'Needs Review' },
      { title: 'Thu Dec 18 · 10:15 PST', meta: 'Motion Latency Spec · X', state: 'Scheduled' },
    ],
  },
  {
    id: 'ai-studio',
    index: '04',
    title: 'AI Studio',
    subtitle: 'Turn long-form articles, release notes, or scripts into brand-aligned social drafts.',
    icon: Wand2,
    previewTitle: 'AI Studio · Brand Voice Repurposing',
    previewSummary: 'Structured variations generated on demand when backend AI is connected.',
    metrics: [
      { label: 'Voice profile', value: 'Editorial' },
      { label: 'Variations', value: '3 angles' },
      { label: 'Backend mode', value: 'API Ready' },
    ],
    rows: [
      { title: 'Angle A · Technical breakdown', meta: 'Optimized for LinkedIn & X', state: 'Preview' },
      { title: 'Angle B · Visual carousel outline', meta: '6 slide prompts for Instagram', state: 'Preview' },
      { title: 'Angle C · 45s video script', meta: 'YouTube Shorts & TikTok pacing', state: 'Preview' },
    ],
  },
  {
    id: 'analytics',
    index: '05',
    title: 'Analytics',
    subtitle: 'Compare reach, saves, and engagement across formats in one unified dataset.',
    icon: BarChart3,
    previewTitle: 'Cross-Channel Performance (Sample)',
    previewSummary: 'Consistent 30-day reporting across every workspace and client brand.',
    metrics: [
      { label: '30d Reach', value: '148.2K' },
      { label: 'Engagement', value: '4.62%' },
      { label: 'Top format', value: 'Carousel' },
    ],
    rows: [
      { title: 'LinkedIn · Northwind Studio', meta: '68.4K impressions · 5.1% ER', state: 'Sample' },
      { title: 'Instagram · @northwind.creative', meta: '49.1K reach · 4.4% ER', state: 'Sample' },
      { title: 'X · @northwindhq', meta: '30.7K impressions · 3.9% ER', state: 'Sample' },
    ],
  },
  {
    id: 'automation',
    index: '06',
    title: 'Automation',
    subtitle: 'Automate approval routing, RSS draft ingestion, and evergreen queue rules.',
    icon: Workflow,
    previewTitle: 'Workspace Rules & Guardrails',
    previewSummary: 'Deterministic workflow triggers backed by Supabase row-level policies.',
    metrics: [
      { label: 'Active rules', value: '4' },
      { label: 'Approval gate', value: 'Required' },
      { label: 'Queue health', value: 'Nominal' },
    ],
    rows: [
      { title: 'Client approval before publish', meta: 'Routes Needs Review to Owner', state: 'Enabled' },
      { title: 'Changelog RSS to Draft Queue', meta: 'Creates weekly product summary draft', state: 'Enabled' },
      { title: 'Timezone slot normalization', meta: 'Aligns posts to audience peak hour', state: 'Enabled' },
    ],
  },
];

export function SolutionSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = usePrefersReducedMotion();
  const [activeIdx, setActiveIdx] = useState(0);
  const [manualLock, setManualLock] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    const frame = frameRef.current;
    if (!section || !frame || prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        frame,
        { rotateX: 10, rotateY: -4, scale: 0.95, y: 28 },
        {
          rotateX: 0,
          rotateY: 0,
          scale: 1,
          y: 0,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 75%',
            end: 'bottom 70%',
            scrub: 0.65,
            onUpdate: (self) => {
              if (manualLock) return;
              const next = Math.min(
                SOLUTION_FEATURES.length - 1,
                Math.floor(self.progress * SOLUTION_FEATURES.length)
              );
              setActiveIdx(next);
            },
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, [prefersReducedMotion, manualLock]);

  const activeFeature = SOLUTION_FEATURES[activeIdx];

  return (
    <section
      id="solution"
      ref={sectionRef}
      className="py-24 sm:py-32 bg-[#080B14] text-white border-t border-white/10"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Heading */}
        <div className="max-w-3xl space-y-4">
          <div className="text-xs font-medium text-violet-400">
            The Connected Architecture
          </div>
          <h2
            className="font-display font-semibold tracking-tight text-white text-balance"
            style={{ fontSize: 'clamp(1.85rem, 3.6vw, 3rem)', lineHeight: 1.12 }}
          >
            One workspace. Everything connected.
          </h2>
          <p className="text-sm sm:text-base text-slate-400 leading-relaxed max-w-2xl">
            Scroll or select any core capability below to inspect how SocialOS unifies
            creation, scheduling, intelligence, and measurement inside one workspace.
          </p>
        </div>

        {/* Interactive 2-Column 3D Workspace Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: 6 Progressive Feature Cards */}
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2.5">
            {SOLUTION_FEATURES.map((feat, idx) => {
              const Icon = feat.icon;
              const isActive = idx === activeIdx;
              return (
                <button
                  key={feat.id}
                  type="button"
                  onClick={() => {
                    setManualLock(true);
                    setActiveIdx(idx);
                  }}
                  aria-pressed={isActive}
                  className={cn(
                    'w-full text-left rounded-xl border p-4 transition-all duration-150 cursor-pointer',
                    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500',
                    isActive
                      ? 'bg-[#12192E] border-violet-500/65'
                      : 'bg-[#0C111E] border-white/10 hover:border-white/20 hover:bg-[#101728]'
                  )}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-xs text-slate-500 tabular-nums">
                        {feat.index}.
                      </span>
                      <Icon
                        className={cn(
                          'h-4 w-4 shrink-0',
                          isActive ? 'text-violet-400' : 'text-slate-400'
                        )}
                      />
                      <span className="font-display text-sm font-semibold text-white">
                        {feat.title}
                      </span>
                    </div>
                  </div>
                  <p className="text-xs text-slate-400 mt-1.5 pl-9 leading-relaxed">
                    {feat.subtitle}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Right: 3D Perspective Workspace Stage */}
          <div
            className="lg:col-span-7"
            style={{ perspective: '1400px' }}
          >
            <div
              ref={frameRef}
              className="rounded-2xl border border-white/15 bg-[#0C1220] shadow-2xl overflow-hidden"
              style={{ transformStyle: 'preserve-3d' }}
            >
              {/* Workspace Top Chrome */}
              <div className="px-5 py-3.5 border-b border-white/10 bg-[#10172A] flex items-center justify-between gap-4">
                <div className="flex items-center gap-3 min-w-0">
                  <span className="font-mono text-xs text-violet-400 tabular-nums">
                    Module {activeFeature.index} / 06
                  </span>
                  <span className="text-slate-600" aria-hidden="true">
                    ·
                  </span>
                  <span className="font-display text-sm font-semibold text-white truncate">
                    {activeFeature.title}
                  </span>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <PlatformIcon platform="linkedin" size={14} />
                  <PlatformIcon platform="instagram" size={14} />
                  <PlatformIcon platform="x" size={14} />
                  <PlatformIcon platform="youtube" size={14} />
                </div>
              </div>

              {/* Animated Feature Stage */}
              <div className="p-5 sm:p-7 min-h-[400px] flex flex-col justify-between">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeFeature.id}
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReducedMotion ? undefined : { opacity: 0, y: -8 }}
                    transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                    className="space-y-6"
                  >
                    <div className="space-y-1.5">
                      <h3 className="font-display text-lg sm:text-xl font-semibold text-white">
                        {activeFeature.previewTitle}
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-400">
                        {activeFeature.previewSummary}
                      </p>
                    </div>

                    {/* 3-Column Metrics Strip */}
                    <div className="grid grid-cols-3 gap-3">
                      {activeFeature.metrics.map((m) => (
                        <div
                          key={m.label}
                          className="rounded-xl border border-white/10 bg-[#11192E] p-3.5"
                        >
                          <div className="text-[11px] text-slate-400">{m.label}</div>
                          <div className="font-display text-lg sm:text-xl font-semibold text-white mt-1 tabular-nums">
                            {m.value}
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Structured Mechanism Rows */}
                    <div className="rounded-xl border border-white/10 bg-[#10172A] divide-y divide-white/8">
                      {activeFeature.rows.map((row) => (
                        <div
                          key={row.title}
                          className="px-4 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                        >
                          <div>
                            <div className="text-xs sm:text-sm font-medium text-slate-100">
                              {row.title}
                            </div>
                            <div className="text-[11px] font-mono text-slate-400 mt-0.5">
                              {row.meta}
                            </div>
                          </div>
                          <StatusIndicator
                            tone="accent"
                            label={row.state}
                            icon="check"
                          />
                        </div>
                      ))}
                    </div>
                  </motion.div>
                </AnimatePresence>

                <div className="pt-5 mt-5 border-t border-white/10 flex items-center justify-between text-xs text-slate-400">
                  <span className="inline-flex items-center gap-1.5">
                    <CheckCircle2 className="h-3.5 w-3.5 text-violet-400" />
                    <span>Shared workspace state across all modules</span>
                  </span>
                  {manualLock && (
                    <button
                      type="button"
                      onClick={() => setManualLock(false)}
                      className="text-violet-400 hover:text-violet-300 cursor-pointer"
                    >
                      Resume scroll sync
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
