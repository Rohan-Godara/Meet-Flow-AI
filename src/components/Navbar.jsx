import React from 'react';
import { Search, CalendarPlus, Bell, LogOut, User } from 'lucide-react';
import SwytchBadge from './SwytchBadge';

export default function Navbar({ activeTab, setActiveTab, user, onLogout }) {
  const titles = {
    dashboard: "Dashboard Overview",
    schedule: "Schedule Meeting",
    agenda: "AI Agenda Generator",
    transcript: "Meeting Transcript & Summary",
    "action-items": "Action Items Management",
    email: "Follow-up Email Dispatch",
    integrations: "Swytchcode Integration Engine"
  };

  return (
    <header className="h-16 border-b border-white/10 glass-card px-6 flex items-center justify-between sticky top-0 z-40 backdrop-blur-xl">
      <div className="flex items-center gap-4">
        <h2 className="text-xl font-bold text-white tracking-tight">
          {titles[activeTab] || "Meet Flow"}
        </h2>
        <SwytchBadge text="Hackathon Track 2" />
      </div>

      <div className="flex items-center gap-4">
        {/* Quick Search */}
        <div className="relative hidden md:block">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search meetings, action items..."
            className="pl-9 pr-4 py-1.5 rounded-full text-xs glass-input w-64 text-slate-200 placeholder:text-slate-500"
          />
        </div>

        {/* Quick Action */}
        <button
          onClick={() => setActiveTab('schedule')}
          className="flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-semibold gradient-bg text-white shadow-lg shadow-indigo-500/20 hover:opacity-95 transition-all"
        >
          <CalendarPlus className="w-3.5 h-3.5" />
          <span>New Meeting</span>
        </button>

        {/* Notifications */}
        <button className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-white/5 relative">
          <Bell className="w-4 h-4" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-indigo-500"></span>
        </button>

        {/* Logged in User Profile & Sign Out */}
        {user ? (
          <div className="flex items-center gap-2.5 pl-3 border-l border-white/10">
            <div className="w-8 h-8 rounded-full bg-gradient-to-r from-indigo-600 to-purple-600 border border-indigo-400/40 flex items-center justify-center text-white font-bold text-xs shadow-md">
              {user.avatar || 'RG'}
            </div>
            <div className="hidden sm:block text-left pr-1">
              <p className="text-xs font-bold text-slate-100 leading-tight">{user.name}</p>
              <p className="text-[10px] text-slate-400 font-mono truncate max-w-[110px]">{user.email}</p>
            </div>

            <button
              onClick={onLogout}
              title="Sign Out"
              className="p-1.5 rounded-lg text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 transition-colors"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        ) : null}
      </div>
    </header>
  );
}
