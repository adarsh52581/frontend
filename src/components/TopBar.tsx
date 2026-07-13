import { Bell, Search, UserCircle } from "lucide-react";

export function TopBar() {
  const currentDate = new Date().toLocaleDateString('en-IN', { 
    weekday: 'long', 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric' 
  });

  return (
    <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-6 shrink-0 shadow-sm">
      <div className="flex items-center text-slate-500 text-sm font-medium">
        <span className="hidden sm:inline-block">{currentDate}</span>
      </div>
      
      <div className="flex items-center gap-4">
        <div className="text-slate-400 p-2 rounded-full">
          <Bell className="w-5 h-5" />
        </div>
        <div className="h-8 w-px bg-slate-200 mx-1"></div>
        <div className="flex items-center gap-3 pl-1">
          <div className="text-right hidden sm:block">
            <p className="text-sm font-semibold text-slate-700 leading-tight">Alex Underwriter</p>
            <p className="text-xs text-slate-500">Credit Risk Officer</p>
          </div>
          <div className="w-9 h-9 rounded-full bg-slate-200 flex items-center justify-center text-slate-600">
            <UserCircle className="w-6 h-6" />
          </div>
        </div>
      </div>
    </header>
  );
}
