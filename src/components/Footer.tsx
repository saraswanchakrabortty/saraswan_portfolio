import { PROFILE } from "../data/portfolio";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-12 pt-6 border-t border-slate-800/70 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs font-mono text-slate-500">
      <p>
        © {year} {PROFILE.name} ·{" "}
        <a
          href="https://csaraswan.co.in"
          className="text-slate-400 hover:text-sky-300 transition-colors duration-300"
        >
          csaraswan.co.in
        </a>
      </p>
      <p className="text-slate-600">All rights reserved.</p>
    </footer>
  );
}
