import { LayoutDashboard, Settings, FileBarChart } from "lucide-react";
import Link from "next/link";
import clsx from "clsx";

export function Sidebar() {
  return (
    <aside className="w-64 bg-slate-900 text-slate-300 flex flex-col h-full border-r border-slate-800">
      <div className="h-16 flex items-center px-6 border-b border-slate-800 shrink-0">
        <div className="flex items-center gap-2 text-white font-semibold text-lg tracking-tight">
          <div className="w-8 h-8 rounded-lg bg-bank-green-500 flex items-center justify-center text-white">
            <span className="font-bold">C</span>
          </div>
          CrediHealth AI
        </div>
      </div>

      <nav className="flex-1 py-6 px-4 space-y-1">
        <Link
          href="/"
          className={clsx(
            "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors",
            "bg-bank-green-500/10 text-bank-green-500 hover:bg-bank-green-500/20" // Active state for dashboard
          )}
        >
          <LayoutDashboard className="w-5 h-5" />
          Dashboard
        </Link>
        <div className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-not-allowed opacity-50">
          <FileBarChart className="w-5 h-5" />
          Reports
          <span className="ml-auto text-[10px] uppercase tracking-wider bg-slate-800 px-1.5 py-0.5 rounded text-slate-500">Soon</span>
        </div>
        <div className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-not-allowed opacity-50">
          <Settings className="w-5 h-5" />
          Settings
          <span className="ml-auto text-[10px] uppercase tracking-wider bg-slate-800 px-1.5 py-0.5 rounded text-slate-500">Soon</span>
        </div>
      </nav>

      <div className="p-4 border-t border-slate-800">
        <div className="bg-slate-800 rounded-lg p-4 text-xs">
          <p className="text-white font-medium mb-1">Underwriter Workspace</p>
          <p className="text-slate-400 leading-relaxed">Phase 4 MVP • Evaluating applicant risk using alternate data signals.</p>
        </div>
      </div>
    </aside>
  );
}
