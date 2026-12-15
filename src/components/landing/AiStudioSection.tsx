import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CalendarCheck, Check, Lightbulb, Sparkles, Wand2 } from 'lucide-react';
import { Button, PlatformIcon, SegmentedControl, StatusIndicator } from '@/src/components/ui';
import { usePrefersReducedMotion } from '@/src/hooks/usePrefersReducedMotion';
import { cn } from '@/src/utils/cn';

gsap.registerPlugin(ScrollTrigger);

type ScenarioKey = 'launch' | 'breakdown' | 'tutorial';

interface AiScenario {
  id: ScenarioKey;
  label: string;
  prompt: string;
  ideas: string[];
  variations: Array<{ tone: string; copy: string }>;
  linkedinPreview: string;
  xPreview: string;
  calendarSlot: string;
}

const SCENARIOS: Record<ScenarioKey, AiScenario> = {
  launch: {
    id: 'launch',
    label: 'Product Release',
    prompt:
      'Adapt our Q1 release notes on unified multi-channel scheduling into a launch announcement for founders and creative teams.',
    ideas: [
      'Before-and-after workflow breakdown showing hours saved per week',
      '3-slide visual tour of the unified calendar and queue guardrails',
    ],
    variations: [
      {
        tone: 'Direct & Operational',
        copy: 'Create once. Manage everywhere. Unified multi-channel queues and approval workflows are now organized in one calm workspace.',
      },
      {
        tone: 'Storytelling Hook',
        copy: 'We replaced five scattered spreadsheets and native upload tabs with one predictable publishing cadence.',
      },
    ],
    linkedinPreview:
      'Your social workflow should not live across four tools. With unified queues, channel-specific overrides, and clear review gates, teams ship consistent stories on time.',
    xPreview:
      'One draft. Tailored per channel. Zero tab switching. Here is how unified queues cut weekly publishing overhead.',
    calendarSlot: 'Tue Dec 16 · 09:30 PST',
  },
  breakdown: {
    id: 'breakdown',
    label: 'Case Study',
    prompt:
      'Summarize our Meridian Pay design systems engagement into an educational LinkedIn carousel and concise X takeaway.',
    ideas: [
      'Highlight the 38% reduction in QA cycles with clean metric context',
      'Extract 4 reusable component rules for product design teams',
    ],
    variations: [
      {
        tone: 'Analytical',
        copy: 'Consolidating six regional design systems into one shared library cut handoff QA cycles by 38% in 10 weeks.',
      },
      {
        tone: 'Editorial',
        copy: 'What happens when six brand teams share one token pipeline? Faster releases and zero visual drift.',
      },
    ],
    linkedinPreview:
      'Case Study: Consolidating six regional UI kits into one multi-brand system for Meridian Pay—reducing handoff QA cycles by 38% across 10 weeks.',
    xPreview:
      '6 regional UI kits -> 1 shared component library. The result: 38% faster design-to-code handoff in 10 weeks.',
    calendarSlot: 'Wed Dec 17 · 13:00 PST',
  },
  tutorial: {
    id: 'tutorial',
    label: 'Weekly Tutorial',
    prompt:
      'Turn our 14-minute walkthrough on light and dark theme contrast tokens into short social promos for YouTube and X.',
    ideas: [
      'Clip the 45-second surface pairing checklist for short-form feeds',
      'Share the Tailwind v4 @custom-variant snippet as a reference card',
    ],
    variations: [
      {
        tone: 'Practical Guide',
        copy: 'Dark mode fails when surfaces and text lose hierarchy. Here is the 3-step token checklist we use on every project.',
      },
      {
        tone: 'Question Lead',
        copy: 'Seeing dark text on dark cards after adding a theme toggle? Fix your Tailwind v4 variant scope in two lines.',
      },
    ],
    linkedinPreview:
      'New walkthrough: How to structure semantic light and dark theme tokens so every table, chart, and modal keeps crisp WCAG AA legibility.',
    xPreview:
      'New tutorial: Tokenizing light & dark themes cleanly without brittle CSS overrides. Watch the 14-min breakdown.',
    calendarSlot: 'Thu Dec 18 · 15:00 GMT',
  },
};

export function AiStudioSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  const [scenarioKey, setScenarioKey] = useState<ScenarioKey>('launch');
  const [selectedVariation, setSelectedVariation] = useState(0);
  const [addedToCalendar, setAddedToCalendar] = useState(false);
  const [scrollStage, setScrollStage] = useState(4);

  const scenario = SCENARIOS[scenarioKey];

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage || prefersReducedMotion) {
      setScrollStage(4);
      return;
    }

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: stage,
        start: 'top 80%',
        end: 'center 45%',
        scrub: true,
        onUpdate: (self) => {
          const step = Math.min(4, Math.max(1, Math.ceil(self.progress * 4)));
          setScrollStage(step);
        },
      });
    }, stage);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  const handleScenarioChange = (next: ScenarioKey) => {
    setScenarioKey(next);
    setSelectedVariation(0);
    setAddedToCalendar(false);
  };

  return (
    <section
      id="ai-studio"
      ref={sectionRef}
      className="py-24 sm:py-32 bg-[#06080F] text-white border-t border-white/10"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Heading + Honest Preview Notice */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl space-y-4">
            <div className="text-xs font-medium text-violet-400">
              AI Studio
            </div>
            <h2
              className="font-display font-semibold tracking-tight text-white text-balance"
              style={{ fontSize: 'clamp(1.85rem, 3.6vw, 3rem)', lineHeight: 1.12 }}
            >
              Your creative department, powered by AI.
            </h2>
            <p className="text-sm sm:text-base text-slate-400 leading-relaxed">
              From a single brief, AI Studio structures content angles, caption
              variations, and platform-native previews ready for your editorial calendar.
            </p>
          </div>

          <div className="shrink-0">
            <SegmentedControl<ScenarioKey>
              ariaLabel="Select AI Studio example workflow"
              value={scenarioKey}
              onChange={handleScenarioChange}
              size="md"
              options={[
                { value: 'launch', label: 'Product Release' },
                { value: 'breakdown', label: 'Case Study' },
                { value: 'tutorial', label: 'Weekly Tutorial' },
              ]}
            />
          </div>
        </div>

        {/* Interactive Storyboard Canvas */}
        <div
          ref={stageRef}
          className="rounded-2xl border border-white/12 bg-[#0B101D] overflow-hidden"
        >
          {/* Honest Boundary Header */}
          <div className="px-5 py-3.5 border-b border-white/10 bg-[#101627] flex flex-wrap items-center justify-between gap-3 text-xs">
            <div className="flex items-center gap-2 text-slate-300">
              <Wand2 className="h-4 w-4 text-violet-400" />
              <span className="font-medium">AI Studio Workflow Preview</span>
              <span className="text-slate-600" aria-hidden="true">
                ·
              </span>
              <span className="text-slate-400">
                Sample storyboard — live generation activates with backend Gemini API
              </span>
            </div>
            <StatusIndicator tone="neutral" label="Interactive Preview" icon="clock" />
          </div>

          <div className="p-5 sm:p-7 grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Column 1: Prompt + Ideas + Variations */}
            <div className="lg:col-span-6 space-y-5">
              {/* Step 1: Source Prompt */}
              <div className="rounded-xl border border-white/10 bg-[#101729] p-4 space-y-2">
                <div className="flex items-center justify-between text-xs text-slate-400">
                  <span className="inline-flex items-center gap-1.5 font-medium text-violet-300">
                    <Sparkles className="h-3.5 w-3.5" />
                    <span>01. Creative Brief</span>
                  </span>
                  <span className="font-mono text-[11px]">Brand voice: Editorial</span>
                </div>
                <AnimatePresence mode="wait">
                  <motion.p
                    key={scenario.id}
                    initial={prefersReducedMotion ? false : { opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.2 }}
                    className="text-sm text-slate-100 leading-relaxed"
                  >
                    &ldquo;{scenario.prompt}&rdquo;
                  </motion.p>
                </AnimatePresence>
              </div>

              {/* Step 2: Content Ideas */}
              <div
                className={cn(
                  'rounded-xl border border-white/10 bg-[#101729] p-4 space-y-2.5 transition-opacity duration-300',
                  scrollStage >= 2 ? 'opacity-100' : 'opacity-45'
                )}
              >
                <div className="text-xs font-medium text-slate-300 flex items-center gap-1.5">
                  <Lightbulb className="h-3.5 w-3.5 text-amber-400" />
                  <span>02. Structured Content Angles</span>
                </div>
                <ul className="space-y-1.5 text-xs text-slate-400">
                  {scenario.ideas.map((idea) => (
                    <li key={idea} className="leading-relaxed">
                      • {idea}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Step 3: Caption Variations */}
              <div
                className={cn(
                  'space-y-2.5 transition-opacity duration-300',
                  scrollStage >= 3 ? 'opacity-100' : 'opacity-45'
                )}
              >
                <div className="text-xs font-medium text-slate-300">
                  03. Caption Variations (select tone)
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {scenario.variations.map((v, idx) => {
                    const active = idx === selectedVariation;
                    return (
                      <button
                        key={v.tone}
                        type="button"
                        onClick={() => setSelectedVariation(idx)}
                        className={cn(
                          'text-left rounded-xl border p-3.5 transition-colors cursor-pointer space-y-1.5',
                          active
                            ? 'bg-[#161E35] border-violet-500/70'
                            : 'bg-[#101729] border-white/10 hover:border-white/20'
                        )}
                      >
                        <div className="flex items-center justify-between text-[11px] font-medium text-violet-300">
                          <span>{v.tone}</span>
                          {active && <Check className="h-3.5 w-3.5" />}
                        </div>
                        <p className="text-xs text-slate-300 leading-relaxed">
                          {v.copy}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Column 2: Platform Previews + Calendar Placement */}
            <div
              className={cn(
                'lg:col-span-6 flex flex-col justify-between gap-5 transition-opacity duration-300',
                scrollStage >= 4 ? 'opacity-100' : 'opacity-50'
              )}
            >
              <div className="space-y-3">
                <div className="text-xs font-medium text-slate-300">
                  04. Channel-Specific Post Previews
                </div>

                {/* LinkedIn Preview */}
                <div className="rounded-xl border border-white/10 bg-[#101729] p-4 space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="inline-flex items-center gap-2 font-medium text-slate-200">
                      <PlatformIcon platform="linkedin" size={14} />
                      <span>LinkedIn · Long-form</span>
                    </span>
                    <span className="font-mono text-[11px] text-slate-400 tabular-nums">
                      {scenario.linkedinPreview.length} chars
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    {scenario.linkedinPreview}
                  </p>
                </div>

                {/* X Preview */}
                <div className="rounded-xl border border-white/10 bg-[#101729] p-4 space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="inline-flex items-center gap-2 font-medium text-slate-200">
                      <PlatformIcon platform="x" size={14} />
                      <span>X · Concise Post</span>
                    </span>
                    <span className="font-mono text-[11px] text-slate-400 tabular-nums">
                      {scenario.xPreview.length} / 280
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    {scenario.xPreview}
                  </p>
                </div>
              </div>

              {/* Step 5: Calendar Placement Animation */}
              <div className="rounded-xl border border-white/12 bg-[#11192E] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="text-xs font-medium text-slate-200 flex items-center gap-2">
                    <CalendarCheck className="h-4 w-4 text-violet-400" />
                    <span>
                      {addedToCalendar
                        ? `Queued in Calendar · ${scenario.calendarSlot}`
                        : `Ready for slot · ${scenario.calendarSlot}`}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-400">
                    {addedToCalendar
                      ? 'Preview card placed in editorial calendar (sample state).'
                      : 'Send adapted channel previews straight to your schedule queue.'}
                  </p>
                </div>

                <Button
                  variant={addedToCalendar ? 'outline' : 'primary'}
                  size="sm"
                  onClick={() => setAddedToCalendar((prev) => !prev)}
                  className={
                    addedToCalendar
                      ? 'border-emerald-500/50 text-emerald-300 bg-emerald-950/30 hover:bg-emerald-950/50'
                      : undefined
                  }
                >
                  {addedToCalendar ? 'Placed in Calendar' : 'Add to Calendar'}
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
