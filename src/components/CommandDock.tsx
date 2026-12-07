import { Cpu, Package, User } from "lucide-react";
import type { ViewKey } from "../data/portfolio";

interface CommandDockProps {
  activeView: ViewKey;
  onSelect: (view: ViewKey) => void;
}

const ITEMS: Array<{ key: ViewKey; label: string; icon: typeof User }> = [
  { key: "about", label: "About", icon: User },
  { key: "work", label: "Work", icon: Cpu },
  { key: "products", label: "Products", icon: Package },
];

export function CommandDock({ activeView, onSelect }: CommandDockProps) {
  return (
    <div className="fixed inset-x-0 bottom-5 z-40 flex justify-center px-4 pointer-events-none">
      <nav
        aria-label="Primary Navigation"
        className="pointer-events-auto px-2 py-1.5 rounded-2xl border border-slate-700/75 glass-panel shadow-[0_18px_48px_rgba(0,0,0,0.65)] flex items-center gap-1.5 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5"
      >
        {ITEMS.map(({ key, label, icon: Icon }) => {
          const active = activeView === key;
          return (
            <button
              key={key}
              type="button"
              onClick={() => onSelect(key)}
              className={`apple-btn flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-medium cursor-pointer ${
                active
                  ? "bg-sky-500 text-slate-950 shadow-md shadow-sky-500/25"
                  : "text-slate-300 hover:text-white hover:bg-slate-800/80"
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{label}</span>
            </button>
          );
        })}
      </nav>
    </div>
  );
}
