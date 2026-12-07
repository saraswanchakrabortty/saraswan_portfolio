import { Terminal } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "./BrandIcons";
import { PROFILE } from "../data/portfolio";

interface HeaderProps {
  onGoHome: () => void;
  onOpenCmd: () => void;
}

export function Header({ onGoHome, onOpenCmd }: HeaderProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-800/75 glass-panel">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={onGoHome}
          className="apple-btn flex items-center gap-2.5 text-left group cursor-pointer"
        >
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400 pulse-dot shadow-[0_0_10px_#34d399]" />
          <span className="font-mono text-xs sm:text-sm text-slate-200 font-medium tracking-tight group-hover:text-sky-300 transition-colors duration-300">
            {PROFILE.handle}
          </span>
          <span className="hidden sm:inline-block font-mono text-xs text-slate-500">
            · {PROFILE.roleTag}
          </span>
        </button>

        <div className="flex items-center gap-1.5">
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            className="apple-btn p-2 rounded-lg text-slate-400 hover:text-slate-100 hover:bg-slate-800/70"
            aria-label="GitHub Profile"
            title="GitHub"
          >
            <GitHubIcon className="w-4 h-4" />
          </a>
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="apple-btn p-2 rounded-lg text-slate-400 hover:text-slate-100 hover:bg-slate-800/70"
            aria-label="LinkedIn Profile"
            title="LinkedIn"
          >
            <LinkedInIcon className="w-4 h-4" />
          </a>
          <button
            type="button"
            onClick={onOpenCmd}
            className="apple-btn flex items-center gap-2 px-2.5 py-1.5 rounded-lg border border-slate-700/80 bg-slate-900/80 hover:border-sky-500/60 hover:bg-slate-800/80 text-xs font-mono text-slate-300 cursor-pointer"
          >
            <Terminal className="w-3.5 h-3.5 text-sky-400" />
            <span className="hidden sm:inline">Command</span>
            <kbd className="px-1.5 py-0.5 text-[10px] rounded bg-slate-800 text-slate-400 border border-slate-700">
              ⌘K
            </kbd>
          </button>
        </div>
      </div>
    </header>
  );
}
