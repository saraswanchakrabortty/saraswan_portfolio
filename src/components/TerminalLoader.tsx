import { useEffect, useState } from "react";

interface TerminalLoaderProps {
  onComplete: () => void;
}

const COMMAND = "bash csarawan.sh";

const BOOT_STEPS = [
  {
    badge: "init",
    tone: "text-sky-400",
    label: "Bootstrapping macOS zsh runtime",
    meta: "zsh 5.9",
    delay: 2050,
    progress: 24,
  },
  {
    badge: "sync",
    tone: "text-indigo-300",
    label: "Loading Linux, PowerShell & DevOps telemetry",
    meta: "kolkata-in",
    delay: 2700,
    progress: 52,
  },
  {
    badge: "load",
    tone: "text-sky-300",
    label: "Hydrating architecture case studies & Web Power Toys",
    meta: "400+ users",
    delay: 3350,
    progress: 80,
  },
  {
    badge: "done",
    tone: "text-emerald-400",
    label: "Environment ready — launching portfolio",
    meta: "200 OK",
    delay: 4000,
    progress: 100,
  },
];

export function TerminalLoader({ onComplete }: TerminalLoaderProps) {
  const [typedLength, setTypedLength] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [visibleSteps, setVisibleSteps] = useState(0);
  const [progress, setProgress] = useState(0);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    const prefersReduced =
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;

    if (prefersReduced) {
      setTypedLength(COMMAND.length);
      setSubmitted(true);
      setVisibleSteps(BOOT_STEPS.length);
      setProgress(100);
      const t1 = window.setTimeout(() => setExiting(true), 450);
      const t2 = window.setTimeout(onComplete, 850);
      return () => {
        window.clearTimeout(t1);
        window.clearTimeout(t2);
      };
    }

    const timers: number[] = [];

    // Calm initial settle before typing (~420ms)
    let cursorTime = 420;
    for (let i = 1; i <= COMMAND.length; i++) {
      // Subtle human-like typing rhythm (~82-98ms/char)
      const stepMs = COMMAND[i - 1] === " " ? 130 : i % 3 === 0 ? 96 : 82;
      cursorTime += stepMs;
      const len = i;
      timers.push(
        window.setTimeout(() => {
          setTypedLength(len);
        }, cursorTime)
      );
    }

    // Brief natural pause before hitting Enter (~1900ms)
    timers.push(
      window.setTimeout(() => {
        setSubmitted(true);
        setProgress(10);
      }, 1900)
    );

    // Reveal each soothing execution line up to ~4.0s
    BOOT_STEPS.forEach((step, idx) => {
      timers.push(
        window.setTimeout(() => {
          setVisibleSteps(idx + 1);
          setProgress(step.progress);
        }, step.delay)
      );
    });

    // Begin gentle dissolve at 4.45s -> fully loaded at 5.05s
    timers.push(window.setTimeout(() => setExiting(true), 4450));
    timers.push(window.setTimeout(onComplete, 5050));

    return () => {
      timers.forEach((id) => window.clearTimeout(id));
    };
  }, [onComplete]);

  useEffect(() => {
    function handleSkipKey(e: KeyboardEvent) {
      if (e.key === "Escape" || e.key === "Enter") {
        setExiting(true);
        window.setTimeout(onComplete, 320);
      }
    }
    window.addEventListener("keydown", handleSkipKey);
    return () => window.removeEventListener("keydown", handleSkipKey);
  }, [onComplete]);

  function handleSkip() {
    setExiting(true);
    window.setTimeout(onComplete, 320);
  }

  return (
    <div
      role="status"
      aria-label="Loading portfolio"
      className={`fixed inset-0 z-50 flex items-center justify-center bg-[#070b12] infra-grid px-4 transition-all duration-600 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        exiting
          ? "opacity-0 scale-[1.02] blur-[4px] pointer-events-none"
          : "opacity-100 scale-100 blur-0"
      }`}
    >
      {/* Soft breathing ambient aura */}
      <div className="ambient-orb absolute w-[28rem] h-[28rem] rounded-full bg-sky-500/10 blur-3xl pointer-events-none" />
      <div className="ambient-orb absolute w-72 h-72 translate-x-24 translate-y-16 rounded-full bg-emerald-500/8 blur-3xl pointer-events-none" />

      {/* macOS Terminal Window */}
      <div className="modal-reveal relative w-full max-w-xl rounded-2xl border border-slate-700/70 bg-[#0b101a]/90 shadow-[0_32px_90px_rgba(0,0,0,0.78)] backdrop-blur-2xl overflow-hidden">
        {/* macOS Window Chrome */}
        <div className="flex items-center justify-between px-4 py-3 border-b border-slate-800/80 bg-slate-900/75 select-none">
          <div className="flex items-center gap-2">
            <span className="h-3 w-3 rounded-full bg-[#ff5f56] shadow-[inset_0_0_0_0.5px_rgba(0,0,0,0.25)]" />
            <span className="h-3 w-3 rounded-full bg-[#ffbd2e] shadow-[inset_0_0_0_0.5px_rgba(0,0,0,0.25)]" />
            <span className="h-3 w-3 rounded-full bg-[#27c93f] shadow-[inset_0_0_0_0.5px_rgba(0,0,0,0.25)]" />
          </div>
          <span className="font-mono text-[11px] text-slate-400 tracking-tight">
            saraswan — -zsh — 80×24
          </span>
          <button
            type="button"
            onClick={handleSkip}
            className="font-mono text-[11px] text-slate-500 hover:text-slate-200 transition-colors duration-200 cursor-pointer"
          >
            skip
          </button>
        </div>

        {/* Shell Body */}
        <div className="p-5 sm:p-6 font-mono text-xs sm:text-sm space-y-3 min-h-[248px] flex flex-col justify-between">
          <div className="space-y-3">
            <p className="text-[11px] text-slate-500">
              Last login: ttys001 · Darwin arm64 · macOS zsh
            </p>

            {/* Prompt + Command */}
            <div className="flex items-center flex-wrap gap-x-2 text-slate-100">
              <span className="text-emerald-400">saraswan@kolkata-in</span>
              <span className="text-sky-400">~</span>
              <span className="text-slate-400">%</span>
              <span className="text-white tracking-tight">
                {COMMAND.slice(0, typedLength)}
                {!submitted && (
                  <span className="inline-block w-[7px] h-[15px] ml-0.5 align-middle rounded-[1px] bg-sky-400/90 cursor-blink" />
                )}
              </span>
            </div>

            {/* Subtle Script Execution Steps */}
            {submitted && (
              <div className="pt-1 space-y-2 text-xs">
                {BOOT_STEPS.slice(0, visibleSteps).map((step, idx) => {
                  const isLatest =
                    idx === visibleSteps - 1 && visibleSteps < BOOT_STEPS.length;
                  return (
                    <div
                      key={step.label}
                      className="log-line-in flex items-center justify-between gap-3"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span
                          className={`inline-block w-1.5 h-1.5 rounded-full shrink-0 ${
                            isLatest
                              ? "bg-sky-400 pulse-dot"
                              : step.badge === "done"
                                ? "bg-emerald-400"
                                : "bg-slate-600"
                          }`}
                        />
                        <span className={`${step.tone} shrink-0`}>
                          [{step.badge}]
                        </span>
                        <span className="text-slate-300 truncate">
                          {step.label}
                        </span>
                      </div>
                      <span className="text-[10px] text-slate-500 shrink-0">
                        {step.meta}
                      </span>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Apple-style Hairline Progress Footer */}
          <div className="pt-4 space-y-2">
            <div className="flex items-center justify-between text-[10px] text-slate-500">
              <span>
                {progress < 100
                  ? submitted
                    ? "executing csarawan.sh"
                    : "awaiting command"
                  : "ready"}
              </span>
              <span className="tabular-nums text-slate-400">{progress}%</span>
            </div>
            <div className="h-[3px] w-full rounded-full bg-slate-800/80 overflow-hidden">
              <div
                className="h-full rounded-full bg-linear-to-r from-sky-400 via-cyan-300 to-emerald-400 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
