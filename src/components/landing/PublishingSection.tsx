import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Calendar, Clock, Send } from 'lucide-react';
import { PlatformIcon, StatusIndicator } from '@/src/components/ui';
import { usePrefersReducedMotion } from '@/src/hooks/usePrefersReducedMotion';
import type { SocialPlatform } from '@/src/types/socialos';
import { cn } from '@/src/utils/cn';

gsap.registerPlugin(ScrollTrigger);

interface BranchCard {
  platform: SocialPlatform;
  channelName: string;
  formatLabel: string;
  previewText: string;
  slotLabel: string;
  statusLabel: string;
  tone: 'accent' | 'warning' | 'neutral';
}

const BRANCH_CARDS: BranchCard[] = [
  {
    platform: 'linkedin',
    channelName: 'LinkedIn',
    formatLabel: 'Carousel PDF · First comment link',
    previewText:
      'How we unified six regional design systems into one multi-brand library in 10 weeks—cutting handoff QA cycles by 38%.',
    slotLabel: 'Tue Dec 16 · 09:30',
    statusLabel: 'Scheduled (Sample)',
    tone: 'accent',
  },
  {
    platform: 'instagram',
    channelName: 'Instagram',
    formatLabel: '4:5 Carousel · Alt text attached',
    previewText:
      'Swipe through the 5 architectural grid rules behind our Meridian Pay system launch.',
    slotLabel: 'Tue Dec 16 · 12:00',
    statusLabel: 'Needs Review',
    tone: 'warning',
  },
  {
    platform: 'x',
    channelName: 'X',
    formatLabel: 'Concise Post · 184 chars',
    previewText:
      '6 regional UI kits -> 1 shared component pipeline. Full case study breakdown drops this week.',
    slotLabel: 'Tue Dec 16 · 15:15',
    statusLabel: 'OAuth Required',
    tone: 'neutral',
  },
];

export function PublishingSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const branchContainerRef = useRef<HTMLDivElement>(null);
  const branchRefs = useRef<Array<HTMLDivElement | null>>([]);
  const timelineRefs = useRef<Array<HTMLDivElement | null>>([]);
  const prefersReducedMotion = usePrefersReducedMotion();
  const [selectedSlot, setSelectedSlot] = useState<number>(0);

  useEffect(() => {
    const container = branchContainerRef.current;
    if (!container || prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const cards = branchRefs.current.filter(Boolean);
      const slots = timelineRefs.current.filter(Boolean);

      gsap.fromTo(
        cards,
        { y: 28, opacity: 0.25, scale: 0.96 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          stagger: 0.12,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: container,
            start: 'top 78%',
            end: 'center 52%',
            scrub: 0.65,
          },
        }
      );

      gsap.fromTo(
        slots,
        { x: -18, opacity: 0.35 },
        {
          x: 0,
          opacity: 1,
          stagger: 0.1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: container,
            start: 'center 75%',
            end: 'bottom 65%',
            scrub: 0.6,
          },
        }
      );
    }, container);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <section
      id="publishing"
      ref={sectionRef}
      className="py-24 sm:py-32 bg-[#080B14] text-white border-t border-white/10"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Heading */}
        <div className="max-w-3xl space-y-4">
          <div className="text-xs font-medium text-violet-400">
            Multi-Channel Distribution
          </div>
          <h2
            className="font-display font-semibold tracking-tight text-white text-balance"
            style={{ fontSize: 'clamp(1.85rem, 3.6vw, 3rem)', lineHeight: 1.12 }}
          >
            One post. Multiple platforms.
          </h2>
          <p className="text-sm sm:text-base text-slate-400 leading-relaxed max-w-2xl">
            Author once in SocialOS, branch into format-accurate previews per network, and
            sequence every release onto a unified timeline. Live publishing executes only
            on authenticated OAuth channels.
          </p>
        </div>

        {/* Branching Flow Stage */}
        <div ref={branchContainerRef} className="space-y-8">
          {/* Central Master Post Card */}
          <div className="max-w-2xl mx-auto rounded-2xl border border-violet-500/45 bg-[#0E1526] p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
              <span className="inline-flex items-center gap-2 text-xs font-medium text-violet-300">
                <Send className="h-3.5 w-3.5" />
                <span>Master Source Post</span>
              </span>
              <span className="font-mono text-[11px] text-slate-400">
                Campaign: Q1 Showcase · 3 targets
              </span>
            </div>
            <h3 className="font-display text-base sm:text-lg font-semibold text-white">
              Meridian Pay Design Systems Case Study
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 mt-1.5 leading-relaxed">
              Consolidating six regional UI systems into one shared library—cutting QA
              cycles by 38% across 10 weeks.
            </p>
          </div>

          {/* Crisp Connector Visual (Desktop) */}
          <div className="hidden md:block max-w-3xl mx-auto -my-4" aria-hidden="true">
            <svg viewBox="0 0 800 56" className="w-full h-12 overflow-visible">
              <path
                d="M 400 0 L 400 22 M 130 22 L 670 22 M 130 22 L 130 56 M 400 22 L 400 56 M 670 22 L 670 56"
                fill="none"
                stroke="rgba(139, 92, 246, 0.4)"
                strokeWidth="1.5"
              />
            </svg>
          </div>

          {/* 3 Branched Platform Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-5">
            {BRANCH_CARDS.map((card, idx) => (
              <div
                key={card.platform}
                ref={(el) => {
                  branchRefs.current[idx] = el;
                }}
                className="rounded-xl border border-white/12 bg-[#0D1322] p-5 flex flex-col justify-between gap-4"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-2 text-sm font-semibold text-white">
                      <PlatformIcon platform={card.platform} size={16} />
                      <span>{card.channelName}</span>
                    </span>
                    <StatusIndicator
                      tone={card.tone}
                      label={card.statusLabel}
                      icon={
                        card.tone === 'accent'
                          ? 'clock'
                          : card.tone === 'warning'
                          ? 'warning'
                          : 'unlinked'
                      }
                    />
                  </div>

                  <div className="text-[11px] font-mono text-slate-400">
                    {card.formatLabel}
                  </div>

                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    {card.previewText}
                  </p>
                </div>

                <div className="pt-3 border-t border-white/8 flex items-center justify-between text-xs text-slate-400 font-mono tabular-nums">
                  <span>{card.slotLabel}</span>
                  <span>PST</span>
                </div>
              </div>
            ))}
          </div>

          {/* Publishing Timeline Strip */}
          <div className="rounded-2xl border border-white/12 bg-[#0B101D] p-5 sm:p-6 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center gap-2 text-sm font-display font-semibold text-white">
                <Calendar className="h-4 w-4 text-violet-400" />
                <span>Unified Publishing Timeline</span>
              </div>
              <div className="text-xs text-slate-400 flex items-center gap-1.5 font-mono">
                <Clock className="h-3.5 w-3.5 text-slate-400" />
                <span>America/Los_Angeles · Demo Schedule</span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {BRANCH_CARDS.map((card, idx) => {
                const isSelected = selectedSlot === idx;
                return (
                  <div
                    key={card.platform}
                    ref={(el) => {
                      timelineRefs.current[idx] = el;
                    }}
                  >
                    <button
                      type="button"
                      onClick={() => setSelectedSlot(idx)}
                      className={cn(
                        'w-full text-left rounded-xl border p-3.5 transition-colors cursor-pointer flex items-center justify-between gap-3',
                        isSelected
                          ? 'bg-[#151D33] border-violet-500/65'
                          : 'bg-[#101729] border-white/10 hover:border-white/20'
                      )}
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <PlatformIcon platform={card.platform} size={15} />
                        <div className="min-w-0">
                          <div className="text-xs font-medium text-white truncate">
                            {card.channelName} Dispatch
                          </div>
                          <div className="text-[11px] font-mono text-slate-400 tabular-nums">
                            {card.slotLabel}
                          </div>
                        </div>
                      </div>
                      <span className="text-[11px] font-mono text-violet-300 shrink-0">
                        {isSelected ? 'Selected' : 'Inspect'}
                      </span>
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
