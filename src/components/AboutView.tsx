import { useState, type FormEvent } from "react";
import {
  Activity,
  Compass,
  Copy,
  Cpu,
  ExternalLink,
  FileDown,
  HardDrive,
  Layers,
  Mail,
  Package,
  Send,
  Server,
  Sparkles,
  SquareTerminal,
  Wrench,
} from "lucide-react";
import {
  EDUCATION,
  PROFILE,
  TECH_STACK,
  TELEMETRY,
  type ViewKey,
} from "../data/portfolio";

interface AboutViewProps {
  onNavigate: (view: ViewKey) => void;
  onScrollToContact: () => void;
  onToast: (message: string) => void;
}

const STACK_STYLES = {
  sky: "bg-sky-500/10 text-sky-300 border-sky-500/30 hover:border-sky-400/60",
  emerald:
    "bg-emerald-500/10 text-emerald-300 border-emerald-500/30 hover:border-emerald-400/60",
  slate:
    "bg-slate-800/90 text-slate-200 border-slate-700 hover:border-slate-500",
} as const;

export function AboutView({
  onNavigate,
  onScrollToContact,
  onToast,
}: AboutViewProps) {
  const [aboutTab, setAboutTab] = useState<"professional" | "personal">(
    "professional"
  );
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<{
    text: string;
    tone: "idle" | "success" | "error";
  }>({
    text: "Ready to dispatch via /api/contact",
    tone: "idle",
  });

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      onToast("Copied email to clipboard");
    } catch {
      onToast("Unable to copy email");
    }
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const endpoint =
      (import.meta.env.VITE_CONTACT_ENDPOINT as string | undefined) ||
      "/api/contact";

    setSubmitting(true);
    setStatus({ text: "Dispatching via /api/contact...", tone: "idle" });

    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          message: message.trim(),
        }),
      });

      const data = (await res.json().catch(() => ({}))) as {
        message?: string;
        error?: string;
      };

      if (!res.ok) {
        // In local `yarn dev`, Vite doesn't run Vercel Serverless Functions unless using `vercel dev`
        if (import.meta.env.DEV && res.status === 404) {
          setStatus({
            text: `Message queued for Saraswan from ${name.trim()} (local preview mode).`,
            tone: "success",
          });
          onToast("Message sent in local preview");
          setName("");
          setEmail("");
          setMessage("");
          return;
        }
        throw new Error(data.error || "Failed to send message");
      }

      setStatus({
        text:
          data.message || `Message delivered to Saraswan from ${name.trim()}.`,
        tone: "success",
      });
      onToast("Message sent successfully");
      setName("");
      setEmail("");
      setMessage("");
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Something went wrong.";
      setStatus({ text: msg, tone: "error" });
      onToast(msg);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section className="space-y-8">
      {/* Hero Card */}
      <div className="apple-stagger stagger-1 apple-card rounded-2xl border border-slate-800/90 bg-slate-900/75 p-6 sm:p-8 shadow-2xl relative overflow-hidden">
        <div className="ambient-orb absolute -top-24 -right-24 w-64 h-64 rounded-full bg-sky-500/12 blur-3xl pointer-events-none" />
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6">
          <div className="space-y-4 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 font-mono text-xs">
              <Server className="w-3.5 h-3.5" />
              <span>Cloud · Backend · DevOps · Systems</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
              {PROFILE.name}
            </h1>
            <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
              Junior System Administrator at{" "}
              <span className="text-white font-medium">ITC Infotech</span>{" "}
              keeping Linux infrastructure reliable, automated, and
              recoverable—while building backend APIs, cloud deployments, and
              developer tools.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => onNavigate("work")}
                className="apple-btn inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 font-semibold text-sm shadow-lg shadow-sky-500/15 cursor-pointer"
              >
                <Layers className="w-4 h-4" />
                <span>Inspect Architecture &amp; Work</span>
              </button>
              <button
                type="button"
                onClick={onScrollToContact}
                className="apple-btn inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-slate-700 bg-slate-800/70 hover:border-slate-500 hover:bg-slate-800 text-slate-200 font-medium text-sm cursor-pointer"
              >
                <Mail className="w-4 h-4 text-sky-400" />
                <span>Send a Message</span>
              </button>
              <a
                href={PROFILE.cvPath}
                download={PROFILE.cvFilename}
                onClick={() => onToast("Downloading CV...")}
                className="apple-btn inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-emerald-500/35 bg-emerald-500/10 hover:bg-emerald-500/20 hover:border-emerald-400/60 text-emerald-300 font-medium text-sm"
              >
                <FileDown className="w-4 h-4" />
                <span>Download CV</span>
              </a>
            </div>
          </div>

          {/* Quick Telemetry Panel */}
          <div className="w-full md:w-64 shrink-0 rounded-xl border border-slate-800 bg-slate-950/80 p-4 font-mono text-xs space-y-2.5 transition-colors duration-300 hover:border-slate-700">
            <div className="flex items-center justify-between text-slate-400 border-b border-slate-800 pb-2">
              <span>node.telemetry</span>
              <span className="text-emerald-400">ONLINE</span>
            </div>
            {TELEMETRY.map((item) => (
              <div key={item.label} className="flex justify-between gap-2">
                <span className="text-slate-500">{item.label}</span>
                <span
                  className={item.highlight ? "text-sky-300" : "text-slate-200"}
                >
                  {item.value}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Product Push CTA */}
      <div className="apple-stagger stagger-2 apple-card rounded-2xl border border-sky-500/35 bg-linear-to-r from-sky-950/60 via-slate-900/90 to-emerald-950/40 p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2 font-mono text-xs text-sky-300 uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Try My Live Product</span>
          </div>
          <h2 className="text-lg sm:text-xl font-semibold text-white">
            Web Power Toys — Full-Page Screenshot to PDF Chrome Extension
          </h2>
          <p className="text-sm text-slate-300">
            Built with Manifest V3 Chrome APIs. Trusted by{" "}
            <span className="text-emerald-300 font-medium">
              400+ active users
            </span>{" "}
            with{" "}
            <span className="text-sky-300 font-medium">
              4,200+ Chrome Web Store views
            </span>
            .
          </p>
        </div>
        <div className="flex flex-wrap sm:flex-nowrap items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => onNavigate("products")}
            className="apple-btn inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-semibold text-sm shadow-lg shadow-emerald-500/15 cursor-pointer"
          >
            <Package className="w-4 h-4" />
            <span>Open Product Demo</span>
          </button>
          <a
            href={PROFILE.chromeStore}
            target="_blank"
            rel="noopener noreferrer"
            className="apple-btn inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl border border-slate-700 bg-slate-900/80 hover:border-sky-400 text-slate-200 text-sm font-medium"
          >
            <span>Chrome Store</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>

      {/* Personal & Professional Switcher */}
      <div className="apple-stagger stagger-3 rounded-2xl border border-slate-800/90 bg-slate-900/70 p-6 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
          <div>
            <h2 className="text-xl font-semibold text-white">About Me</h2>
            <p className="text-sm text-slate-400">
              Switch between my operational track record and personal
              engineering mindset.
            </p>
          </div>
          <div className="inline-flex p-1 rounded-xl bg-slate-950 border border-slate-800 self-start">
            <button
              type="button"
              onClick={() => setAboutTab("professional")}
              className={`apple-btn px-3.5 py-1.5 rounded-lg text-xs font-mono font-medium cursor-pointer ${
                aboutTab === "professional"
                  ? "bg-sky-500/20 text-sky-300 border border-sky-500/40 shadow-sm"
                  : "text-slate-400 hover:text-slate-200 border border-transparent"
              }`}
            >
              Professional
            </button>
            <button
              type="button"
              onClick={() => setAboutTab("personal")}
              className={`apple-btn px-3.5 py-1.5 rounded-lg text-xs font-mono font-medium cursor-pointer ${
                aboutTab === "personal"
                  ? "bg-sky-500/20 text-sky-300 border border-sky-500/40 shadow-sm"
                  : "text-slate-400 hover:text-slate-200 border border-transparent"
              }`}
            >
              Personal
            </button>
          </div>
        </div>

        <div key={aboutTab} className="view-panel">
          {aboutTab === "professional" ? (
            <div className="space-y-6">
              <div className="space-y-4">
                <div className="apple-card rounded-xl border border-slate-800 bg-slate-950/60 p-4 sm:p-5 space-y-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <h3 className="text-base font-semibold text-white">
                        Junior System Administrator (Full-time)
                      </h3>
                      <p className="text-sm text-sky-300">
                        ITC Infotech · Greater Kolkata Area · On-site
                      </p>
                    </div>
                    <span className="font-mono text-xs px-2.5 py-1 rounded-md bg-emerald-500/10 text-emerald-300 border border-emerald-500/30">
                      Jul 2026 – Present
                    </span>
                  </div>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1 text-sm text-slate-300">
                    <li className="flex items-start gap-2">
                      <SquareTerminal className="w-4 h-4 text-sky-400 mt-0.5 shrink-0" />
                      <span>
                        <strong className="text-slate-100">PowerShell:</strong>{" "}
                        Scripting and automating routine system administration
                        tasks.
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Cpu className="w-4 h-4 text-sky-400 mt-0.5 shrink-0" />
                      <span>
                        <strong className="text-slate-100">Linux:</strong>{" "}
                        System operations, CLI workflows, and troubleshooting.
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Activity className="w-4 h-4 text-sky-400 mt-0.5 shrink-0" />
                      <span>
                        <strong className="text-slate-100">
                          Systems Management:
                        </strong>{" "}
                        Maintaining, monitoring, and optimizing IT
                        infrastructure.
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <HardDrive className="w-4 h-4 text-sky-400 mt-0.5 shrink-0" />
                      <span>
                        <strong className="text-slate-100">
                          Backup &amp; Restore:
                        </strong>{" "}
                        Ensuring data integrity and disaster recovery readiness.
                      </span>
                    </li>
                  </ul>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="apple-card rounded-xl border border-slate-800 bg-slate-950/60 p-4 space-y-2">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h3 className="text-sm font-semibold text-white">
                          Web Designer/Dev Intern
                        </h3>
                        <p className="text-xs text-sky-300">
                          Chelson Gordon Consultancy
                        </p>
                      </div>
                      <span className="font-mono text-[11px] text-slate-400">
                        Apr – May 2025
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                      Managed and deployed WordPress-based RTO websites on{" "}
                      <strong className="text-slate-100">
                        Google Cloud Console
                      </strong>
                      , optimizing security and performance while automating{" "}
                      <strong className="text-slate-100">
                        CI/CD workflows
                      </strong>{" "}
                      and backups.
                    </p>
                  </div>

                  <div className="apple-card rounded-xl border border-slate-800 bg-slate-950/60 p-4 space-y-2">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h3 className="text-sm font-semibold text-white">
                          Full Stack Developer Trainee
                        </h3>
                        <p className="text-xs text-sky-300">
                          Cyrus E-Commerce Pvt. Ltd.
                        </p>
                      </div>
                      <span className="font-mono text-[11px] text-slate-400">
                        Jun – Jul 2024
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                      Built responsive{" "}
                      <strong className="text-slate-100">Next.js</strong>{" "}
                      interfaces and{" "}
                      <strong className="text-slate-100">
                        Express.js + MongoDB
                      </strong>{" "}
                      APIs, and implemented a real-time{" "}
                      <strong className="text-slate-100">Firebase</strong>{" "}
                      notification system for Salesklik.
                    </p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
                <div className="apple-card md:col-span-2 rounded-xl border border-slate-800 bg-slate-950/60 p-4 space-y-3">
                  <h3 className="font-mono text-xs uppercase tracking-wider text-slate-400">
                    Technical Stack
                  </h3>
                  <div className="flex flex-wrap gap-1.5 text-xs font-mono">
                    {TECH_STACK.map((item) => (
                      <span
                        key={item.name}
                        className={`px-2.5 py-1 rounded-md border transition-colors duration-300 ${STACK_STYLES[item.tone]}`}
                      >
                        {item.name}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="apple-card rounded-xl border border-slate-800 bg-slate-950/60 p-4 space-y-3">
                  <h3 className="font-mono text-xs uppercase tracking-wider text-slate-400">
                    Education
                  </h3>
                  <div className="space-y-2.5 text-xs">
                    {EDUCATION.map((edu, idx) => (
                      <div
                        key={edu.school}
                        className={
                          idx > 0 ? "border-t border-slate-800 pt-2" : undefined
                        }
                      >
                        <p className="font-semibold text-white">{edu.school}</p>
                        <p className="text-slate-300">{edu.degree}</p>
                        <p className="font-mono text-slate-500">{edu.period}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="apple-card rounded-xl border border-slate-800 bg-slate-950/60 p-5 space-y-2.5">
                <div className="flex items-center gap-2 text-sky-300 font-mono text-xs">
                  <Compass className="w-4 h-4" />
                  <span>Engineering Philosophy</span>
                </div>
                <p className="text-sm text-slate-300 leading-relaxed">
                  I enjoy knowing how things work beneath the abstraction—whether
                  that means debugging a stubborn Linux service, automating
                  repetitive tasks with PowerShell, or designing clean REST APIs
                  that fail gracefully.
                </p>
              </div>
              <div className="apple-card rounded-xl border border-slate-800 bg-slate-950/60 p-5 space-y-2.5">
                <div className="flex items-center gap-2 text-emerald-300 font-mono text-xs">
                  <Wrench className="w-4 h-4" />
                  <span>Builder Mentality</span>
                </div>
                <p className="text-sm text-slate-300 leading-relaxed">
                  When I hit a daily workflow annoyance, I build a tool to fix
                  it—that is how{" "}
                  <strong className="text-white">Web Power Toys</strong> started
                  before reaching 400+ users globally. Based in Kolkata, always
                  exploring cloud reliability, backend architecture, and
                  practical automation.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Email Contact Form */}
      <div
        id="contact-section"
        className="apple-stagger stagger-4 rounded-2xl border border-slate-800/90 bg-slate-900/75 p-6 sm:p-8 space-y-5"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="text-xl font-semibold text-white">Send an Email</h2>
            <p className="text-sm text-slate-400">
              Reach out for infrastructure, backend, or product collaborations.
            </p>
          </div>
          <button
            type="button"
            onClick={handleCopyEmail}
            className="apple-btn inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border border-slate-700 bg-slate-950 hover:border-sky-500/60 font-mono text-xs text-slate-300 self-start cursor-pointer"
          >
            <Copy className="w-3.5 h-3.5 text-sky-400" />
            <span>{PROFILE.email}</span>
          </button>
        </div>

        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-1 sm:grid-cols-2 gap-4"
        >
          <div className="space-y-1.5">
            <label
              htmlFor="contact-name"
              className="block text-xs font-mono text-slate-400"
            >
              Name
            </label>
            <input
              id="contact-name"
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your name"
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 focus:border-sky-500 focus:ring-2 focus:ring-sky-500/15 focus:outline-none text-sm text-white placeholder-slate-600 transition-all duration-300"
            />
          </div>
          <div className="space-y-1.5">
            <label
              htmlFor="contact-email"
              className="block text-xs font-mono text-slate-400"
            >
              Email
            </label>
            <input
              id="contact-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@company.com"
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 focus:border-sky-500 focus:ring-2 focus:ring-sky-500/15 focus:outline-none text-sm text-white placeholder-slate-600 transition-all duration-300"
            />
          </div>
          <div className="sm:col-span-2 space-y-1.5">
            <label
              htmlFor="contact-message"
              className="block text-xs font-mono text-slate-400"
            >
              Message
            </label>
            <textarea
              id="contact-message"
              rows={3}
              required
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Tell me about the role, system, or project..."
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 focus:border-sky-500 focus:ring-2 focus:ring-sky-500/15 focus:outline-none text-sm text-white placeholder-slate-600 resize-none transition-all duration-300"
            />
          </div>
          <div className="sm:col-span-2 flex flex-wrap items-center justify-between gap-3">
            <span
              className={`font-mono text-xs transition-colors duration-300 ${
                status.tone === "success"
                  ? "text-emerald-400"
                  : status.tone === "error"
                    ? "text-rose-400"
                    : "text-slate-500"
              }`}
            >
              {status.text}
            </span>
            <button
              type="submit"
              disabled={submitting}
              className="apple-btn inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-sky-500 hover:bg-sky-400 disabled:opacity-60 text-slate-950 font-semibold text-sm shadow-lg shadow-sky-500/15 cursor-pointer"
            >
              <Send className="w-4 h-4" />
              <span>{submitting ? "Sending..." : "Send Message"}</span>
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
