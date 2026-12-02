import React from 'react';
import { 
  LayoutDashboard, 
  CalendarPlus, 
  Sparkles, 
  FileText, 
  CheckSquare, 
  Mail, 
  Boxes,
  Zap,
  Activity
} from 'lucide-react';

export default function Sidebar({ activeTab, setActiveTab }) {
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'schedule', label: 'Schedule Meeting', icon: CalendarPlus, badge: 'Swytch' },
    { id: 'agenda', label: 'AI Agenda Generator', icon: Sparkles },
    { id: 'transcript', label: 'Transcript & Summary', icon: FileText },
    { id: 'action-items', label: 'Action Items', icon: CheckSquare },
    { id: 'email', label: 'Follow-up Email', icon: Mail, badge: 'Swytch' },
    { id: 'integrations', label: 'Swytchcode Hub', icon: Boxes }
  ];

  return (
    <aside className="w-64 glass-card border-r border-white/10 min-h-screen flex flex-col justify-between p-4 shrink-0">
      <div>
        {/* Brand Logo */}
        <div className="flex items-center gap-3 px-3 py-4 mb-6 border-b border-white/10">
          <div className="w-10 h-10 rounded-xl gradient-bg flex items-center justify-center shadow-lg shadow-indigo-500/25">
            <Zap className="w-6 h-6 text-white fill-white/20" />
          </div>
          <div>
            <h1 className="font-extrabold text-lg tracking-tight gradient-text">Meet Flow</h1>
            <p className="text-[11px] font-medium text-slate-400">AI Assistant & Swytchcode</p>
          </div>
        </div>

        {/* Navigation Menu */}
        <nav className="space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl font-medium text-sm transition-all duration-200 ${
                  isActive
                    ? 'bg-gradient-to-r from-indigo-600/30 to-purple-600/20 text-white border border-indigo-500/30 shadow-md shadow-indigo-950/50'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-white/5'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Icon className={`w-4 h-4 ${isActive ? 'text-indigo-400' : 'text-slate-500'}`} />
                  <span>{item.label}</span>
                </div>
                {item.badge && (
                  <span className="text-[10px] uppercase tracking-wider font-semibold px-2 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Swytchcode Status Card */}
      <div className="p-3.5 rounded-xl bg-slate-900/80 border border-indigo-500/20 text-xs text-slate-300 space-y-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span className="font-semibold text-slate-200">Swytchcode Kernel</span>
          </div>
          <Activity className="w-3.5 h-3.5 text-indigo-400" />
        </div>
        <p className="text-[11px] text-slate-400 leading-tight">
          5 integrations compiled in <code className="text-indigo-300 font-mono">tooling.json</code>
        </p>
        <div className="pt-1 flex flex-wrap gap-1">
          <span className="px-1.5 py-0.5 rounded bg-indigo-950 text-[10px] text-indigo-300 font-mono">Calendar</span>
          <span className="px-1.5 py-0.5 rounded bg-indigo-950 text-[10px] text-indigo-300 font-mono">Zoom</span>
          <span className="px-1.5 py-0.5 rounded bg-indigo-950 text-[10px] text-indigo-300 font-mono">Gmail</span>
          <span className="px-1.5 py-0.5 rounded bg-indigo-950 text-[10px] text-indigo-300 font-mono">Notion</span>
          <span className="px-1.5 py-0.5 rounded bg-indigo-950 text-[10px] text-indigo-300 font-mono">Resend</span>
        </div>
      </div>
    </aside>
  );
}
