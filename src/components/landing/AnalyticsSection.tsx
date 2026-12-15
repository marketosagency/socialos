import React, { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import { PlatformIcon, SegmentedControl } from '@/src/components/ui';
import { usePrefersReducedMotion } from '@/src/hooks/usePrefersReducedMotion';
import type { SocialPlatform } from '@/src/types/socialos';

gsap.registerPlugin(ScrollTrigger);

type AnalyticsFocus = 'reach' | 'engagement' | 'followers';

interface SeriesData {
  label: string;
  totalValue: string;
  delta: string;
  points: number[];
  dates: string[];
}

const SAMPLE_SERIES: Record<AnalyticsFocus, SeriesData> = {
  reach: {
    label: 'Cross-Channel Reach (30d Sample)',
    totalValue: '148,240',
    delta: '+18.4%',
    points: [14200, 16800, 19100, 22400, 20800, 25900, 29040],
    dates: ['Nov 16', 'Nov 21', 'Nov 26', 'Dec 01', 'Dec 06', 'Dec 11', 'Dec 15'],
  },
  engagement: {
    label: 'Total Engagements (30d Sample)',
    totalValue: '6,850',
    delta: '+14.2%',
    points: [610, 740, 830, 1020, 950, 1210, 1490],
    dates: ['Nov 16', 'Nov 21', 'Nov 26', 'Dec 01', 'Dec 06', 'Dec 11', 'Dec 15'],
  },
  followers: {
    label: 'Net Audience Growth (30d Sample)',
    totalValue: '+1,420',
    delta: '+9.6%',
    points: [140, 175, 190, 220, 205, 240, 250],
    dates: ['Nov 16', 'Nov 21', 'Nov 26', 'Dec 01', 'Dec 06', 'Dec 11', 'Dec 15'],
  },
};

const FORMAT_COMPARISONS = [
  { format: 'Document Carousel', share: 86, rate: '5.4% ER' },
  { format: 'Short-Form Video', share: 72, rate: '4.8% ER' },
  { format: 'Structured Thread', share: 58, rate: '4.1% ER' },
  { format: 'Single Image Post', share: 41, rate: '2.9% ER' },
];

const TOP_POSTS: Array<{
  title: string;
  platform: SocialPlatform;
  reach: string;
  engagement: string;
}> = [
  {
    title: 'Meridian Pay Design Architecture Breakdown',
    platform: 'linkedin',
    reach: '44.8K',
    engagement: '5.8%',
  },
  {
    title: '5 Editorial Grid Rules for SaaS Product Pages',
    platform: 'instagram',
    reach: '38.2K',
    engagement: '4.9%',
  },
  {
    title: 'Micro-interaction Latency Spec Thread',
    platform: 'x',
    reach: '29.4K',
    engagement: '4.2%',
  },
];

export function AnalyticsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const deckRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = usePrefersReducedMotion();
  const [focus, setFocus] = useState<AnalyticsFocus>('reach');

  const current = SAMPLE_SERIES[focus];

  useEffect(() => {
    const deck = deckRef.current;
    if (!deck || prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        deck,
        { rotateX: 8, y: 24, opacity: 0.7 },
        {
          rotateX: 0,
          y: 0,
          opacity: 1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: deck,
            start: 'top 80%',
            end: 'top 42%',
            scrub: 0.6,
          },
        }
      );
    }, deck);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  const svgPath = useMemo(() => {
    const w = 540;
    const h = 180;
    const padX = 14;
    const padY = 18;
    const maxV = Math.max(...current.points) * 1.1;
    const minV = Math.min(...current.points) * 0.75;
    const span = Math.max(maxV - minV, 1);

    const coords = current.points.map((val, idx) => {
      const x = padX + (idx / (current.points.length - 1)) * (w - padX * 2);
      const y = padY + (h - padY * 2) - ((val - minV) / span) * (h - padY * 2);
      return { x, y };
    });

    const line = coords
      .map((c, idx) => `${idx === 0 ? 'M' : 'L'} ${c.x.toFixed(1)} ${c.y.toFixed(1)}`)
      .join(' ');
    const area = `${line} L ${coords[coords.length - 1].x.toFixed(1)} ${
      h - padY
    } L ${coords[0].x.toFixed(1)} ${h - padY} Z`;

    return { w, h, coords, line, area };
  }, [current]);

  return (
    <section
      id="analytics"
      ref={sectionRef}
      className="py-24 sm:py-32 bg-[#06080F] text-white border-t border-white/10"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl space-y-4">
            <div className="text-xs font-medium text-violet-400">
              Unified Reporting · Sample Data
            </div>
            <h2
              className="font-display font-semibold tracking-tight text-white text-balance"
              style={{ fontSize: 'clamp(1.85rem, 3.6vw, 3rem)', lineHeight: 1.12 }}
            >
              Turn content into measurable growth.
            </h2>
            <p className="text-sm sm:text-base text-slate-400 leading-relaxed">
              Track audience growth, post performance, and format effectiveness across
              every channel. Metrics below illustrate sample workspace reporting until live
              OAuth insights are connected.
            </p>
          </div>

          <SegmentedControl<AnalyticsFocus>
            ariaLabel="Select analytics metric view"
            value={focus}
            onChange={setFocus}
            size="md"
            options={[
              { value: 'reach', label: 'Reach' },
              { value: 'engagement', label: 'Engagements' },
              { value: 'followers', label: 'Audience Growth' },
            ]}
          />
        </div>

        {/* Layered 3D Perspective Analytics Grid */}
        <div style={{ perspective: '1300px' }}>
          <div
            ref={deckRef}
            className="grid grid-cols-1 lg:grid-cols-12 gap-6"
            style={{ transformStyle: 'preserve-3d' }}
          >
            {/* Primary Chart Panel (7 cols) */}
            <div className="lg:col-span-7 rounded-2xl border border-white/12 bg-[#0D1322] p-5 sm:p-6 space-y-5">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="text-xs text-slate-400">{current.label}</div>
                  <div className="font-display text-3xl font-semibold text-white mt-1 tabular-nums">
                    {current.totalValue}
                  </div>
                </div>
                <span className="inline-flex items-center gap-1 font-mono text-xs text-emerald-400 tabular-nums">
                  <ArrowUpRight className="h-3.5 w-3.5" />
                  <span>{current.delta}</span>
                </span>
              </div>

              <svg
                viewBox={`0 0 ${svgPath.w} ${svgPath.h}`}
                className="w-full h-auto block"
                role="img"
                aria-label={current.label}
              >
                <defs>
                  <linearGradient id="landingAnalyticsGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#8B5CF6" stopOpacity="0.32" />
                    <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0" />
                  </linearGradient>
                </defs>

                {[40, 85, 130].map((yLine) => (
                  <line
                    key={yLine}
                    x1={14}
                    y1={yLine}
                    x2={svgPath.w - 14}
                    y2={yLine}
                    stroke="rgba(148, 163, 184, 0.12)"
                    strokeDasharray="3 3"
                  />
                ))}

                <path d={svgPath.area} fill="url(#landingAnalyticsGrad)" />
                <path
                  d={svgPath.line}
                  fill="none"
                  stroke="#8B5CF6"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />

                {svgPath.coords.map((pt, idx) => (
                  <circle
                    key={idx}
                    cx={pt.x}
                    cy={pt.y}
                    r="3.8"
                    fill="#0D1322"
                    stroke="#A78BFA"
                    strokeWidth="2"
                  />
                ))}
              </svg>

              <div className="flex items-center justify-between text-[11px] font-mono text-slate-500 pt-1">
                {current.dates.map((d) => (
                  <span key={d}>{d}</span>
                ))}
              </div>
            </div>

            {/* Right Column: Format Comparison & Top Posts (5 cols) */}
            <div className="lg:col-span-5 space-y-6">
              {/* Format Performance Comparison */}
              <div className="rounded-2xl border border-white/12 bg-[#0D1322] p-5 sm:p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-display text-sm font-semibold text-white">
                    Content Format Comparison
                  </h3>
                  <span className="font-mono text-[11px] text-slate-400">
                    Sample avg
                  </span>
                </div>

                <div className="space-y-3">
                  {FORMAT_COMPARISONS.map((item) => (
                    <div key={item.format} className="space-y-1.5">
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-slate-300">{item.format}</span>
                        <span className="font-mono text-slate-400 tabular-nums">
                          {item.rate}
                        </span>
                      </div>
                      <div className="h-1.5 w-full rounded-full bg-slate-800 overflow-hidden">
                        <div
                          className="h-full bg-violet-500 rounded-full transition-all duration-300"
                          style={{ width: `${item.share}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Top Post Performance */}
              <div className="rounded-2xl border border-white/12 bg-[#0D1322] overflow-hidden">
                <div className="px-5 py-4 border-b border-white/10 flex items-center justify-between">
                  <h3 className="font-display text-sm font-semibold text-white">
                    Top Posts (Sample)
                  </h3>
                  <span className="font-mono text-[11px] text-slate-400">
                    Reach · ER
                  </span>
                </div>

                <div className="divide-y divide-white/8">
                  {TOP_POSTS.map((post) => (
                    <div
                      key={post.title}
                      className="px-5 py-3 flex items-center justify-between gap-3"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <PlatformIcon platform={post.platform} size={14} />
                        <span className="text-xs text-slate-200 truncate">
                          {post.title}
                        </span>
                      </div>
                      <span className="font-mono text-xs text-slate-300 tabular-nums shrink-0">
                        {post.reach} · {post.engagement}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
