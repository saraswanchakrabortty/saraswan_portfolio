import { useState } from "react";
import { Camera, CirclePlay, Download, Terminal } from "lucide-react";
import { GitHubIcon } from "./BrandIcons";
import { PROFILE } from "../data/portfolio";

interface ProductsViewProps {
  onToast: (message: string) => void;
}

export function ProductsView({ onToast }: ProductsViewProps) {
  const [prefix, setPrefix] = useState("architecture-review");
  const [capturedFile, setCapturedFile] = useState<string | null>(null);

  function handleSimulate() {
    const raw = prefix.trim() || "capture";
    const safe = raw.replace(/[^a-zA-Z0-9-_]/g, "-");
    const stamp = new Date().toISOString().replace(/[:.]/g, "-").slice(0, 19);
    setCapturedFile(`${safe}_${stamp}.pdf`);
    onToast("Simulated PDF capture complete");
  }

  return (
    <section className="space-y-6">
      <div className="apple-stagger stagger-1">
        <div className="font-mono text-xs text-emerald-400 uppercase tracking-wider">
          Shipped Browser Tool
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold text-white mt-1">
          Products
        </h1>
      </div>

      {/* Flagship Product Card */}
      <div className="apple-stagger stagger-2 apple-card rounded-2xl border border-slate-800 bg-slate-900/80 p-6 sm:p-8 space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-md bg-emerald-500/10 border border-emerald-500/30 font-mono text-xs text-emerald-300">
              <span>v3 Manifest · Live on Chrome Web Store</span>
            </div>
            <h2 className="text-2xl font-bold text-white">Web Power Toys</h2>
            <p className="text-sm text-slate-300 max-w-xl">
              Capture entire web pages cleanly as timestamped PDFs with custom
              filenames—powered by a lightweight Manifest V3 background service
              worker.
            </p>
          </div>
          <div className="flex flex-wrap gap-2.5 shrink-0">
            <a
              href={PROFILE.chromeStore}
              target="_blank"
              rel="noopener noreferrer"
              className="apple-btn inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 font-semibold text-sm shadow-lg shadow-sky-500/15"
            >
              <Download className="w-4 h-4" />
              <span>Install Extension</span>
            </a>
            <a
              href={PROFILE.webPowerToysRepo}
              target="_blank"
              rel="noopener noreferrer"
              className="apple-btn inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-700 bg-slate-950 hover:border-slate-500 text-slate-200 font-medium text-sm"
            >
              <GitHubIcon className="w-4 h-4" />
              <span>Source</span>
            </a>
          </div>
        </div>

        {/* Metrics */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="apple-card rounded-xl border border-slate-800 bg-slate-950/70 p-4">
            <div className="font-mono text-xs text-slate-400">
              Active Users Worldwide
            </div>
            <div className="text-2xl font-bold text-emerald-400 mt-1">400+</div>
          </div>
          <div className="apple-card rounded-xl border border-slate-800 bg-slate-950/70 p-4">
            <div className="font-mono text-xs text-slate-400">
              Chrome Web Store Views
            </div>
            <div className="text-2xl font-bold text-sky-400 mt-1">4,200+</div>
          </div>
          <div className="apple-card rounded-xl border border-slate-800 bg-slate-950/70 p-4">
            <div className="font-mono text-xs text-slate-400">
              User Feedback
            </div>
            <div className="text-2xl font-bold text-amber-300 mt-1">
              4 – 5 ★
            </div>
          </div>
        </div>

        {/* Interactive Extension Capture Simulator */}
        <div className="rounded-xl border border-slate-800 bg-slate-950/90 p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="font-mono text-xs text-sky-300 flex items-center gap-2">
              <CirclePlay className="w-4 h-4" />
              <span>Interactive Extension Preview</span>
            </div>
            <span className="font-mono text-[11px] text-slate-500">
              Manifest V3 Service Worker
            </span>
          </div>
          <div className="flex flex-col sm:flex-row gap-3">
            <input
              type="text"
              value={prefix}
              onChange={(e) => setPrefix(e.target.value)}
              className="flex-1 px-3.5 py-2 rounded-lg bg-slate-900 border border-slate-700 font-mono text-xs text-white focus:border-sky-500 focus:ring-2 focus:ring-sky-500/15 focus:outline-none transition-all duration-300"
              aria-label="Custom PDF filename"
            />
            <button
              type="button"
              onClick={handleSimulate}
              className="apple-btn inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-semibold text-xs font-mono shadow-lg shadow-emerald-500/15 cursor-pointer"
            >
              <Camera className="w-3.5 h-3.5" />
              <span>Simulate Full-Page PDF Capture</span>
            </button>
          </div>
          <div
            key={capturedFile ?? "idle"}
            className="log-line-in font-mono text-xs text-slate-400 bg-slate-900/70 border border-slate-800 rounded-lg p-3"
          >
            {capturedFile ? (
              <>
                <span className="text-emerald-400">[worker:done]</span>{" "}
                Captured full viewport →{" "}
                <span className="text-sky-300">{capturedFile}</span>
              </>
            ) : (
              "[worker:idle] Enter a custom filename prefix and click simulate."
            )}
          </div>
        </div>
      </div>

      {/* Future Pipeline Slot */}
      <div className="apple-stagger stagger-3 apple-card rounded-2xl border border-dashed border-slate-800 bg-slate-900/30 p-6 flex items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="font-mono text-xs text-slate-500">
            NEXT IN PIPELINE
          </div>
          <p className="text-sm text-slate-300">
            More Linux, PowerShell, and DevOps automation utilities coming soon.
          </p>
        </div>
        <Terminal className="w-5 h-5 text-slate-600 shrink-0" />
      </div>
    </section>
  );
}
