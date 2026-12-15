import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, BarChart3, CalendarDays, PenSquare, Share2 } from 'lucide-react';
import { Button, PlatformIcon } from '@/src/components/ui';
import { usePrefersReducedMotion } from '@/src/hooks/usePrefersReducedMotion';

gsap.registerPlugin(ScrollTrigger);

export interface FinalCtaSectionProps {
  onGetStarted: () => void;
}

const ASSEMBLY_PIECES = [
  {
    id: 'composer',
    title: 'Composer',
    detail: 'Master draft & channel overrides',
    icon: PenSquare,
    offset: { x: -72, y: -36 },
  },
  {
    id: 'calendar',
    title: 'Calendar',
    detail: '14 scheduled slots · Zero conflicts',
    icon: CalendarDays,
    offset: { x: 72, y: -36 },
  },
  {
    id: 'channels',
    title: 'Channels',
    detail: 'LinkedIn · Instagram · X · YouTube',
    icon: Share2,
    offset: { x: -72, y: 36 },
  },
  {
    id: 'analytics',
    title: 'Analytics',
    detail: '148.2K sample reach · +18.4%',
    icon: BarChart3,
    offset: { x: 72, y: 36 },
  },
];

export function FinalCtaSection({ onGetStarted }: FinalCtaSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const assemblyRef = useRef<HTMLDivElement>(null);
  const pieceRefs = useRef<Array<HTMLDivElement | null>>([]);
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const assembly = assemblyRef.current;
    if (!assembly || prefersReducedMotion) return;

    const mm = gsap.matchMedia();
    mm.add('(min-width: 1024px)', () => {
      const ctx = gsap.context(() => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: assembly,
            start: 'top 82%',
            end: 'center 55%',
            scrub: 0.7,
          },
        });

        ASSEMBLY_PIECES.forEach((piece, idx) => {
          const el = pieceRefs.current[idx];
          if (!el) return;
          tl.fromTo(
            el,
            { x: piece.offset.x, y: piece.offset.y, opacity: 0.45, scale: 0.94 },
            { x: 0, y: 0, opacity: 1, scale: 1, ease: 'power2.out' },
            0
          );
        });
      }, assembly);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, [prefersReducedMotion]);

  return (
    <section
      ref={sectionRef}
      className="py-24 sm:py-32 bg-[#080B14] text-white border-t border-white/10 overflow-hidden"
    >
      <div className="max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        {/* Dramatic Assembled SocialOS Frame */}
        <div
          ref={assemblyRef}
          className="rounded-2xl border border-violet-500/35 bg-[#0C1220] p-5 sm:p-8 space-y-6"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-white/10">
            <div className="flex items-center gap-3">
              <span className="font-display text-sm font-semibold text-white">
                SocialOS Command Workspace
              </span>
              <span className="text-xs text-slate-400">
                · Create once. Manage everywhere.
              </span>
            </div>
            <div className="flex items-center gap-2.5">
              <PlatformIcon platform="linkedin" size={14} />
              <PlatformIcon platform="instagram" size={14} />
              <PlatformIcon platform="x" size={14} />
              <PlatformIcon platform="youtube" size={14} />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {ASSEMBLY_PIECES.map((piece, idx) => {
              const Icon = piece.icon;
              return (
                <div
                  key={piece.id}
                  ref={(el) => {
                    pieceRefs.current[idx] = el;
                  }}
                  className="rounded-xl border border-white/10 bg-[#11192E] p-4 flex items-center gap-3.5"
                >
                  <div className="h-9 w-9 rounded-lg bg-violet-500/15 border border-violet-500/30 flex items-center justify-center text-violet-300 shrink-0">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-sm font-semibold text-white">
                      {piece.title}
                    </div>
                    <div className="text-xs text-slate-400 truncate">
                      {piece.detail}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Final Headline + CTA */}
        <div className="max-w-2xl mx-auto text-center space-y-5">
          <h2
            className="font-display font-semibold tracking-tight text-white text-balance"
            style={{ fontSize: 'clamp(2rem, 4vw, 3.35rem)', lineHeight: 1.08 }}
          >
            Stop managing platforms. Start managing your presence.
          </h2>
          <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
            Everything your social workflow needs. Connected in one place.
          </p>
          <div className="pt-2 flex justify-center">
            <Button
              variant="primary"
              size="lg"
              rightIcon={<ArrowRight className="h-4 w-4" />}
              onClick={onGetStarted}
            >
              Get Started
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
