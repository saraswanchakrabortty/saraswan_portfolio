import { X } from "lucide-react";
import type { ViewKey } from "../data/portfolio";

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  onNavigate: (view: ViewKey) => void;
  onJumpContact: () => void;
}

export function CommandPalette({
  open,
  onClose,
  onNavigate,
  onJumpContact,
}: CommandPaletteProps) {
  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Command palette"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="backdrop-fade fixed inset-0 z-50 bg-black/65 backdrop-blur-md flex items-start justify-center pt-20 px-4"
    >
      <div className="modal-reveal w-full max-w-md rounded-2xl border border-slate-700/80 bg-slate-900/95 shadow-[0_28px_80px_rgba(0,0,0,0.75)] backdrop-blur-xl overflow-hidden">
        <div className="flex items-center justify-between px-4 py-3 border-b border-slate-800">
          <span className="font-mono text-xs text-sky-400">
            command.palette
          </span>
          <button
            type="button"
            onClick={onClose}
            className="apple-btn text-slate-400 hover:text-white p-1 rounded-md hover:bg-slate-800 cursor-pointer"
            aria-label="Close command palette"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-2 space-y-1 font-mono text-xs">
          <button
            type="button"
            onClick={() => {
              onClose();
              onNavigate("about");
            }}
            className="apple-btn w-full flex items-center justify-between px-3 py-2.5 rounded-lg hover:bg-slate-800/90 text-slate-200 text-left cursor-pointer"
          >
            <span>→ Go to About (Personal &amp; Professional)</span>
            <span className="text-slate-500">01</span>
          </button>
          <button
            type="button"
            onClick={() => {
              onClose();
              onNavigate("work");
            }}
            className="apple-btn w-full flex items-center justify-between px-3 py-2.5 rounded-lg hover:bg-slate-800/90 text-slate-200 text-left cursor-pointer"
          >
            <span>→ Go to Work (Projects &amp; Architecture)</span>
            <span className="text-slate-500">02</span>
          </button>
          <button
            type="button"
            onClick={() => {
              onClose();
              onNavigate("products");
            }}
            className="apple-btn w-full flex items-center justify-between px-3 py-2.5 rounded-lg hover:bg-slate-800/90 text-slate-200 text-left cursor-pointer"
          >
            <span>→ Go to Products (Web Power Toys)</span>
            <span className="text-slate-500">03</span>
          </button>
          <button
            type="button"
            onClick={() => {
              onClose();
              onJumpContact();
            }}
            className="apple-btn w-full flex items-center justify-between px-3 py-2.5 rounded-lg hover:bg-slate-800/90 text-emerald-300 text-left cursor-pointer"
          >
            <span>→ Jump to Email Form</span>
            <span className="text-slate-500">✉</span>
          </button>
        </div>
      </div>
    </div>
  );
}
