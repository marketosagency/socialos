import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Calendar, FileText, Layers, LineChart } from 'lucide-react';
import { PlatformIcon } from '@/src/components/ui';
import { usePrefersReducedMotion } from '@/src/hooks/usePrefersReducedMotion';
import { cn } from '@/src/utils/cn';

gsap.registerPlugin(ScrollTrigger);

interface DisconnectedWindow {
  id: string;
  label: string;
  title: string;
  detail: string;
  meta: string;
  icon: React.ComponentType<{ className?: string }>;
  startOffset: { x: number; y: number; rotate: number };
}

const FRAGMENTED_WINDOWS: DisconnectedWindow[] = [
  {
    id: 'docs',
    label: 'Fragment 01',
    title: 'Separate Copy Docs',
    detail: 'Campaign_v4_FINAL_copy.docx · 9 unsynced caption threads',
    meta: 'Manual copy-paste · No character checks',
    icon: FileText,
    startOffset: { x: -84, y: -56, rotate: -6 },
  },
  {
    id: 'calendars',
    label: 'Fragment 02',
    title: 'Multiple Calendars',
    detail: 'Q4_Schedule_Master.xlsx · Overlapping Tuesday slots',
    meta: '3 client sheets · Version conflicts',
    icon: Calendar,
    startOffset: { x: 84, y: -44, rotate: 5 },
  },
  {
    id: 'tabs',
    label: 'Fragment 03',
    title: 'Native Platform Tabs',
    detail: 'Switching 5 browser sessions to upload crops & threads',
    meta: 'IG · LinkedIn · X · YouTube · TikTok',
    icon: Layers,
    startOffset: { x: -72, y: 54, rotate: 4 },
  },
  {
    id: 'analytics',
    label: 'Fragment 04',
    title: 'Scattered Analytics',
    detail: 'Four disconnected CSV exports with mismatched date ranges',
    meta: 'Hours spent reconciling weekly reach',
    icon: LineChart,
    startOffset: { x: 76, y: 60, rotate: -5 },
  },
];

export function ProblemSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<Array<HTMLDivElement | null>>([]);
  const coreRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = usePrefersReducedMotion();
  const [convergencePct, setConvergencePct] = useState(0);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage || prefersReducedMotion) return;

    const mm = gsap.matchMedia();
    mm.add('(min-width: 1024px)', () => {
      const ctx = gsap.context(() => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: stage,
            start: 'top 75%',
            end: 'bottom 55%',
            scrub: 0.75,
            onUpdate: (self) => {
              setConvergencePct(Math.round(self.progress * 100));
            },
          },
        });

        FRAGMENTED_WINDOWS.forEach((win, idx) => {
          const el = cardRefs.current[idx];
          if (!el) return;
          tl.fromTo(
            el,
            {
              x: win.startOffset.x,
              y: win.startOffset.y,
              rotation: win.startOffset.rotate,
              opacity: 0.78,
            },
            {
              x: 0,
              y: 0,
              rotation: 0,
              opacity: 1,
              ease: 'power2.out',
            },
            0
          );
        });

        if (coreRef.current) {
          tl.fromTo(
            coreRef.current,
            { scale: 0.92, opacity: 0.35 },
            { scale: 1, opacity: 1, ease: 'power2.out' },
            0.15
          );
        }
      }, stage);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, [prefersReducedMotion]);

  return (
    <section
      id="problem"
      ref={sectionRef}
      className="py-24 sm:py-32 bg-[#06080F] text-white border-t border-white/10 overflow-hidden"
    >
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        {/* Section Heading */}
        <div className="max-w-3xl mx-auto text-center space-y-4">
          <div className="text-xs font-medium text-violet-400">
            The Workflow Bottleneck
          </div>
          <h2
            className="font-display font-semibold tracking-tight text-white text-balance"
            style={{ fontSize: 'clamp(1.85rem, 3.6vw, 3rem)', lineHeight: 1.12 }}
          >
            Managing social media shouldn&apos;t feel like managing chaos.
          </h2>
          <p className="text-sm sm:text-base text-slate-400 max-w-2xl mx-auto leading-relaxed">
            When copy lives in docs, schedules sit in spreadsheets, and analytics require
            five tabs, teams lose hours to coordination overhead instead of creative output.
          </p>
        </div>

        {/* Convergence Storytelling Stage */}
        <div ref={stageRef} className="relative space-y-6">
          {/* Four Disconnected Workflows Converging into Unified Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-5 relative z-10">
            {FRAGMENTED_WINDOWS.map((win, idx) => {
              const Icon = win.icon;
              return (
                <div
                  key={win.id}
                  ref={(el) => {
                    cardRefs.current[idx] = el;
                  }}
                  className="rounded-xl border border-white/12 bg-[#0D1322] p-5 sm:p-6 transition-colors hover:border-violet-500/40"
                >
                  <div className="flex items-center justify-between gap-3 mb-3">
                    <span className="text-xs font-mono text-slate-400">
                      {win.label}
                    </span>
                    <Icon className="h-4 w-4 text-slate-400" aria-hidden="true" />
                  </div>

                  <h3 className="font-display text-base sm:text-lg font-semibold text-white">
                    {win.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300 mt-1.5 leading-relaxed">
                    {win.detail}
                  </p>
                  <div className="mt-4 pt-3 border-t border-white/8 text-[11px] font-mono text-slate-400">
                    {win.meta}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Unified SocialOS Convergence Target */}
          <div
            ref={coreRef}
            className={cn(
              'rounded-xl border bg-[#0E1526] p-5 sm:p-6 transition-colors duration-200',
              convergencePct >= 75
                ? 'border-violet-500/60'
                : 'border-white/12'
            )}
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="text-xs font-medium text-violet-400">
                  Unified SocialOS Workspace
                </div>
                <div className="font-display text-base sm:text-lg font-semibold text-white">
                  Copy, calendar, channels, and insights aligned in one system
                </div>
              </div>

              <div className="flex items-center gap-4 shrink-0">
                <div className="flex items-center gap-2.5">
                  <PlatformIcon platform="linkedin" size={16} />
                  <PlatformIcon platform="instagram" size={16} />
                  <PlatformIcon platform="x" size={16} />
                  <PlatformIcon platform="youtube" size={16} />
                </div>
                <span className="font-mono text-xs text-slate-300 tabular-nums">
                  {prefersReducedMotion ? '100% Unified' : `${convergencePct}% Aligned`}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
