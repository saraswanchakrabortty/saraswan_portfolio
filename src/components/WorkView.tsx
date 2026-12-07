import { Fragment, useState } from "react";
import { ExternalLink, GitBranch } from "lucide-react";
import { GitHubIcon } from "./BrandIcons";
import { PROJECTS, type ProjectCategory } from "../data/portfolio";

type FilterOption = "all" | ProjectCategory;

const FILTERS: Array<{ id: FilterOption; label: string }> = [
  { id: "all", label: "All" },
  { id: "backend", label: "Backend & APIs" },
  { id: "ai", label: "AI & Systems" },
  { id: "browser", label: "Browser" },
];

export function WorkView() {
  const [filter, setFilter] = useState<FilterOption>("all");
  const [openArchIds, setOpenArchIds] = useState<Record<string, boolean>>({});

  const visibleProjects =
    filter === "all"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === filter);

  function toggleArch(id: string) {
    setOpenArchIds((prev) => ({ ...prev, [id]: !prev[id] }));
  }

  return (
    <section className="space-y-6">
      <div className="apple-stagger stagger-1 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <div className="font-mono text-xs text-sky-400 uppercase tracking-wider">
            Engineering Case Studies
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-white mt-1">
            Work &amp; System Architecture
          </h1>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {FILTERS.map((item) => {
            const active = filter === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setFilter(item.id)}
                className={`apple-btn px-3 py-1.5 rounded-lg font-mono text-xs border cursor-pointer ${
                  active
                    ? "bg-sky-500/20 text-sky-300 border-sky-500/40 shadow-sm"
                    : "bg-slate-900 text-slate-400 border-slate-800 hover:text-slate-200 hover:border-slate-700"
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </div>

      <div key={filter} className="space-y-5">
        {visibleProjects.map((project, idx) => {
          const isOpen = Boolean(openArchIds[project.id]);
          const staggerClass = `stagger-${Math.min(idx + 2, 5)}`;
          return (
            <article
              key={project.id}
              className={`apple-stagger ${staggerClass} apple-card rounded-2xl border border-slate-800 bg-slate-900/75 p-6 space-y-4`}
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2.5">
                    <h2 className="text-lg sm:text-xl font-semibold text-white">
                      {project.title}
                    </h2>
                    <span className="font-mono text-xs text-slate-400">
                      {project.date}
                    </span>
                  </div>
                  <p className="font-mono text-xs text-sky-300 mt-0.5">
                    {project.stack}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  {project.architecture && (
                    <button
                      type="button"
                      onClick={() => toggleArch(project.id)}
                      aria-expanded={isOpen}
                      className={`apple-btn inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border font-mono text-xs cursor-pointer ${
                        isOpen
                          ? "border-sky-500/60 bg-sky-500/10 text-sky-200"
                          : "border-slate-700 bg-slate-950 hover:border-sky-500/60 text-slate-200"
                      }`}
                    >
                      <GitBranch className="w-3.5 h-3.5 text-sky-400" />
                      <span>Architecture</span>
                    </button>
                  )}
                  {project.storeUrl && (
                    <a
                      href={project.storeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="apple-btn inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-500/15 border border-emerald-500/40 hover:bg-emerald-500/25 font-mono text-xs text-emerald-300"
                    >
                      <span>Chrome Store</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="apple-btn inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 font-mono text-xs text-white"
                  >
                    <GitHubIcon className="w-3.5 h-3.5" />
                    <span>Repo</span>
                  </a>
                </div>
              </div>

              <p className="text-sm text-slate-300 leading-relaxed">
                {project.description}
              </p>

              {project.architecture && (
                <div className="disclosure-grid" data-open={isOpen}>
                  <div className="disclosure-inner">
                    <div className="rounded-xl border border-slate-800 bg-slate-950/90 p-4 space-y-2 mt-1">
                      <div className="font-mono text-[11px] text-emerald-400 uppercase tracking-wider">
                        {project.architecture.label}
                      </div>
                      <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-slate-200">
                        {project.architecture.steps.map((step, index) => {
                          const isLast =
                            index === project.architecture!.steps.length - 1;
                          return (
                            <Fragment key={step}>
                              <span
                                className={`px-2.5 py-1 rounded border transition-colors duration-300 ${
                                  isLast
                                    ? "bg-emerald-950/60 border-emerald-500/40 text-emerald-300"
                                    : "bg-slate-900 border-slate-700"
                                }`}
                              >
                                {step}
                              </span>
                              {!isLast && (
                                <span className="text-sky-400">→</span>
                              )}
                            </Fragment>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
}
