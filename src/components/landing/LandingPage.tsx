import React, { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { LandingNavbar } from './LandingNavbar';
import { HeroSection } from './HeroSection';
import { ProblemSection } from './ProblemSection';
import { SolutionSection } from './SolutionSection';
import { AiStudioSection } from './AiStudioSection';
import { PublishingSection } from './PublishingSection';
import { AnalyticsSection } from './AnalyticsSection';
import { FinalCtaSection } from './FinalCtaSection';
import { LandingFooter } from './LandingFooter';

gsap.registerPlugin(ScrollTrigger);

export interface LandingPageProps {
  onEnterWorkspace: () => void;
}

export function LandingPage({ onEnterWorkspace }: LandingPageProps) {
  useEffect(() => {
    const id = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 100);
    return () => {
      window.clearTimeout(id);
      ScrollTrigger.getAll().forEach((st) => st.kill());
    };
  }, []);

  return (
    <div className="min-h-screen bg-[#06080F] text-white selection:bg-violet-600 selection:text-white">
      <LandingNavbar onGetStarted={onEnterWorkspace} />

      <main>
        <HeroSection onGetStarted={onEnterWorkspace} />
        <ProblemSection />
        <SolutionSection />
        <AiStudioSection />
        <PublishingSection />
        <AnalyticsSection />
        <FinalCtaSection onGetStarted={onEnterWorkspace} />
      </main>

      <LandingFooter onGetStarted={onEnterWorkspace} />
    </div>
  );
}
