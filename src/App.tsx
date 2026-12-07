import { useCallback, useEffect, useRef, useState } from "react";
import { AboutView } from "./components/AboutView";
import { CommandDock } from "./components/CommandDock";
import { CommandPalette } from "./components/CommandPalette";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { ProductsView } from "./components/ProductsView";
import { TerminalLoader } from "./components/TerminalLoader";
import { WorkView } from "./components/WorkView";
import type { ViewKey } from "./data/portfolio";

export default function App() {
  const [loading, setLoading] = useState(true);
  const [activeView, setActiveView] = useState<ViewKey>("about");
  const [cmdOpen, setCmdOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleLoaderComplete = useCallback(() => {
    setLoading(false);
  }, []);

  const showToast = useCallback((message: string) => {
    setToast(message);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => setToast(null), 2800);
  }, []);

  const switchView = useCallback((view: ViewKey) => {
    setActiveView(view);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const scrollToContact = useCallback(() => {
    setActiveView("about");
    setTimeout(() => {
      document
        .getElementById("contact-section")
        ?.scrollIntoView({ behavior: "smooth" });
    }, 80);
  }, []);

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (loading) return;
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCmdOpen((prev) => !prev);
      } else if (e.key === "Escape") {
        setCmdOpen(false);
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [loading]);

  return (
    <>
      {loading && <TerminalLoader onComplete={handleLoaderComplete} />}

      <div
        className={`transition-opacity duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          loading ? "opacity-0 pointer-events-none" : "opacity-100"
        }`}
      >
        <Header
          onGoHome={() => switchView("about")}
          onOpenCmd={() => setCmdOpen(true)}
        />

        <main className="max-w-5xl mx-auto px-4 sm:px-6 pt-8 sm:pt-10 pb-32 space-y-8">
          <div key={activeView} className="view-panel">
            {activeView === "about" && (
              <AboutView
                onNavigate={switchView}
                onScrollToContact={scrollToContact}
                onToast={showToast}
              />
            )}
            {activeView === "work" && <WorkView />}
            {activeView === "products" && <ProductsView onToast={showToast} />}
          </div>
          <Footer />
        </main>

        <CommandDock activeView={activeView} onSelect={switchView} />

        <CommandPalette
          open={cmdOpen}
          onClose={() => setCmdOpen(false)}
          onNavigate={switchView}
          onJumpContact={scrollToContact}
        />

        {toast && (
          <div
            role="status"
            aria-live="polite"
            className="modal-reveal fixed top-16 right-4 z-50 px-4 py-2.5 rounded-xl border border-emerald-500/40 bg-slate-900/95 text-emerald-300 font-mono text-xs shadow-2xl backdrop-blur-md"
          >
            {toast}
          </div>
        )}
      </div>
    </>
  );
}
