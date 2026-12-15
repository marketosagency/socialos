import React from 'react';

export interface LandingFooterProps {
  onGetStarted: () => void;
}

export function LandingFooter({ onGetStarted }: LandingFooterProps) {
  return (
    <footer className="border-t border-white/10 bg-[#06080F] text-slate-400">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
        <div className="space-y-2.5">
          <div className="inline-flex items-center rounded-md bg-white px-2 py-1">
            <img
              src="/assets/aistudio/SocialOS_Purple_Play_Logo_b65a77eb.png"
              alt="SocialOS"
              referrerPolicy="no-referrer"
              className="h-6 w-auto object-contain"
            />
          </div>
          <p className="text-xs text-slate-400">
            Create once. Manage everywhere.
          </p>
        </div>

        <nav
          aria-label="Footer navigation"
          className="flex flex-wrap items-center gap-6 text-xs font-medium text-slate-400"
        >
          <a href="#problem" className="hover:text-white transition-colors">
            Why SocialOS
          </a>
          <a href="#solution" className="hover:text-white transition-colors">
            Workspace
          </a>
          <a href="#ai-studio" className="hover:text-white transition-colors">
            AI Studio
          </a>
          <a href="#publishing" className="hover:text-white transition-colors">
            Publishing
          </a>
          <a href="#analytics" className="hover:text-white transition-colors">
            Analytics
          </a>
          <button
            type="button"
            onClick={onGetStarted}
            className="text-violet-400 hover:text-violet-300 transition-colors cursor-pointer"
          >
            Open Demo Workspace
          </button>
        </nav>

        <div className="text-xs text-slate-500">
          © {new Date().getFullYear()} SocialOS. Demo preview environment.
        </div>
      </div>
    </footer>
  );
}
