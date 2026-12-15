import React from 'react';
import { Button } from '@/src/components/ui';

export interface LandingNavbarProps {
  onGetStarted: () => void;
}

const NAV_LINKS = [
  { href: '#solution', label: 'Workspace' },
  { href: '#ai-studio', label: 'AI Studio' },
  { href: '#publishing', label: 'Publishing' },
  { href: '#analytics', label: 'Analytics' },
];

export function LandingNavbar({ onGetStarted }: LandingNavbarProps) {
  return (
    <header className="fixed top-0 inset-x-0 z-40 border-b border-white/10 bg-[#06080F]/92">
      <div className="max-w-[1320px] mx-auto h-16 px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-8">
        {/* Zone 1: Brand Mark (single clean element, no pill tags) */}
        <a
          href="#hero"
          className="inline-flex items-center whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 rounded-md"
          aria-label="SocialOS Home"
        >
          <span className="rounded-md bg-white px-2 py-1 inline-flex items-center">
            <img
              src="/assets/aistudio/SocialOS_Purple_Play_Logo_b65a77eb.png"
              alt="SocialOS"
              referrerPolicy="no-referrer"
              className="h-6 w-auto object-contain"
            />
          </span>
        </a>

        {/* Zone 2: Concise single-line section links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-300"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-white transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 rounded px-1 py-0.5"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single Primary Action */}
        <div className="flex items-center shrink-0">
          <Button variant="primary" size="sm" onClick={onGetStarted}>
            Get Started
          </Button>
        </div>
      </div>
    </header>
  );
}
