import { Plus, Search } from "lucide-react";

interface DashboardNavbarProps {
  title: string;
  subtitle: string;
}

/**
 * Reusable dashboard top navigation bar with page title, primary CTA, and search input.
 */
export default function DashboardNavbar({
  title,
  subtitle,
}: DashboardNavbarProps) {
  return (
    <header className="border-b border-white/10 px-5 sm:px-8 py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
      <div>
        <h1 className="text-lg sm:text-xl font-semibold text-white">
          {title}
        </h1>
        <p className="text-xs text-slate-400">{subtitle}</p>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          className="inline-flex items-center gap-1.5 rounded-xl bg-[#CCFF00] px-4 py-2 text-xs font-bold tracking-wider text-[#0A0B10] shadow-[0_0_20px_rgba(204,255,0,0.3)] hover:bg-[#d8ff33] transition-colors"
        >
          <Plus className="h-3.5 w-3.5 stroke-[2.5]" />
          <span>CONNECT GMAIL</span>
        </button>

        <div className="relative">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            placeholder="Search mailboxes..."
            className="w-full sm:w-52 rounded-xl border border-white/10 bg-[#121621]/90 py-2 pl-9 pr-3 text-xs text-white placeholder-slate-500 focus:border-[#2563EB] focus:outline-none"
          />
        </div>
      </div>
    </header>
  );
}
