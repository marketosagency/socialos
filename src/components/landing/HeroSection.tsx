import React, { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Calendar, Sparkles, TrendingUp } from 'lucide-react';
import { Button, PlatformIcon } from '@/src/components/ui';
import { usePrefersReducedMotion } from '@/src/hooks/usePrefersReducedMotion';

gsap.registerPlugin(ScrollTrigger);

const HeroScene3D = lazy(() => import('./HeroScene3D'));

export interface HeroSectionProps {
  onGetStarted: () => void;
}

export function HeroSection({ onGetStarted }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const scrollProgressRef = useRef<number>(0);
  const prefersReducedMotion = usePrefersReducedMotion();
  const [enableWebGL, setEnableWebGL] = useState(false);

  useEffect(() => {
    // Enable Three.js on tablet/desktop when reduced motion is not requested
    const check = () => {
      setEnableWebGL(!prefersReducedMotion && window.innerWidth >= 768);
    };
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, [prefersReducedMotion]);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || prefersReducedMotion) return;

    const trigger = ScrollTrigger.create({
      trigger: el,
      start: 'top top',
      end: 'bottom top',
      scrub: true,
      onUpdate: (self) => {
        scrollProgressRef.current = self.progress;
      },
    });

    return () => {
      trigger.kill();
    };
  }, [prefersReducedMotion]);

  const scrollToStory = () => {
    const target = document.getElementById('problem');
    if (target) {
      target.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    }
  };

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative min-h-[92vh] sm:min-h-screen pt-24 pb-16 flex flex-col justify-between overflow-hidden bg-[#06080F] text-white"
    >
      {/* Background 3D Stage (Lazy-loaded on desktop) + Accessible Static Backdrop */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        {enableWebGL ? (
          <Suspense
            fallback={
              <div className="w-full h-full bg-[#06080F]" />
            }
          >
            <HeroScene3D scrollProgressRef={scrollProgressRef} />
          </Suspense>
        ) : (
          <div className="w-full h-full bg-[#06080F]" />
        )}

        {/* Measured readability scrim at top & bottom (no backdrop-blur over WebGL) */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(6,8,15,0.88) 0%, rgba(6,8,15,0.42) 38%, rgba(6,8,15,0.28) 68%, rgba(6,8,15,0.96) 100%)',
          }}
        />
      </div>

      {/* Semantic Foreground Copy (Top Center) */}
      <div className="relative z-10 max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-8 w-full text-center pt-4 sm:pt-8">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="space-y-5 max-w-3xl mx-auto"
        >
          <p className="text-xs sm:text-sm font-medium text-violet-400 tracking-wide">
            SocialOS · Create once. Manage everywhere.
          </p>

          <h1
            className="font-display font-semibold tracking-tight text-white text-balance"
            style={{ fontSize: 'clamp(2.35rem, 4.8vw, 4.1rem)', lineHeight: 1.06 }}
          >
            Your entire social presence. One operating system.
          </h1>

          <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Create, schedule, publish and manage your social media from one connected
            workspace.
          </p>

          <div className="pt-2 flex flex-wrap items-center justify-center gap-3.5">
            <Button
              variant="primary"
              size="lg"
              rightIcon={<ArrowRight className="h-4 w-4" />}
              onClick={onGetStarted}
            >
              Get Started
            </Button>
            <Button
              variant="outline"
              size="lg"
              onClick={scrollToStory}
              className="bg-[#0D1322]/90 border-white/15 text-slate-100 hover:bg-[#161F36] hover:text-white"
            >
              Explore SocialOS
            </Button>
          </div>
        </motion.div>
      </div>

      {/* Mobile / Reduced-Motion Fallback Preview Card (replaces heavy WebGL on phones) */}
      {!enableWebGL && (
        <div className="relative z-10 max-w-xl mx-auto w-full px-4 mt-10">
          <div className="rounded-xl border border-white/15 bg-[#0E1422] p-4 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <span className="font-display text-sm font-semibold text-white">
                Northwind Studio · Overview
              </span>
              <span className="font-mono text-[11px] text-violet-400 tabular-nums">
                14 Scheduled
              </span>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-lg bg-[#141C30] border border-white/10 p-3">
                <div className="text-[11px] text-slate-400 flex items-center gap-1.5">
                  <TrendingUp className="h-3.5 w-3.5 text-emerald-400" />
                  <span>Reach (Sample)</span>
                </div>
                <div className="font-display text-lg font-semibold text-white mt-1 tabular-nums">
                  148.2K
                </div>
              </div>
              <div className="rounded-lg bg-[#141C30] border border-white/10 p-3">
                <div className="text-[11px] text-slate-400 flex items-center gap-1.5">
                  <Calendar className="h-3.5 w-3.5 text-violet-400" />
                  <span>Next Publish</span>
                </div>
                <div className="font-display text-lg font-semibold text-white mt-1 tabular-nums">
                  09:30 PST
                </div>
              </div>
            </div>
            <div className="flex items-center justify-between text-xs text-slate-300 pt-1">
              <span className="inline-flex items-center gap-1.5">
                <Sparkles className="h-3.5 w-3.5 text-violet-400" />
                <span>Unified Multi-Channel Queue</span>
              </span>
              <span className="inline-flex items-center gap-2">
                <PlatformIcon platform="linkedin" size={14} />
                <PlatformIcon platform="instagram" size={14} />
                <PlatformIcon platform="x" size={14} />
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Subtle Scroll Guidance Footer inside Hero */}
      <div className="relative z-10 max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-8 w-full flex items-center justify-between text-xs text-slate-400 pt-8">
        <span>Scroll to explore the architecture</span>
        <span className="font-mono tabular-nums text-slate-500">
          For creators · businesses · agencies
        </span>
      </div>
    </section>
  );
}
