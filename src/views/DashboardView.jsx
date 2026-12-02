import React from 'react';
import { 
  Calendar, 
  Clock, 
  Video, 
  CheckCircle2, 
  Circle, 
  Sparkles, 
  Mail, 
  FileText, 
  ArrowUpRight,
  UserCheck,
  TrendingUp,
  ExternalLink,
  Zap
} from 'lucide-react';
import SwytchBadge from '../components/SwytchBadge';

export default function DashboardView({ data, onToggleActionItem, setActiveTab, onSelectMeetingForEmail }) {
  const { upcoming = [], recent = [], actionItems = [], stats = {} } = data;

  const pendingItems = actionItems.filter(i => i.status === 'Pending');

  return (
    <div className="space-y-6">
      {/* Hero Welcome Banner */}
      <div className="relative rounded-2xl p-6 overflow-hidden glass-card border border-indigo-500/20">
        <div className="absolute -right-10 -top-10 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none animate-glow"></div>
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 relative z-10">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <SwytchBadge method="swytchcode" text="Autonomous Execution Engine" />
              <span className="text-xs text-indigo-300 font-mono">v2.20.4</span>
            </div>
            <h2 className="text-2xl font-extrabold text-white tracking-tight">
              Welcome back,👋
            </h2>
            <p className="text-sm text-slate-300 mt-1 max-w-2xl">
              Meet Flow automates your full meeting lifecycle — from Google Calendar scheduling & Zoom link creation to AI agendas, Notion notes, and Swytchcode email dispatch.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => setActiveTab('schedule')}
              className="px-4 py-2 rounded-xl text-xs font-bold gradient-bg text-white shadow-lg shadow-indigo-500/25 hover:opacity-90 transition-all flex items-center gap-2"
            >
              <Calendar className="w-4 h-4" />
              <span>Schedule Call</span>
            </button>
            <button
              onClick={() => setActiveTab('transcript')}
              className="px-4 py-2 rounded-xl text-xs font-semibold bg-white/10 text-white hover:bg-white/15 border border-white/10 transition-all flex items-center gap-2"
            >
              <FileText className="w-4 h-4" />
              <span>Summarize Call</span>
            </button>
          </div>
        </div>
      </div>

      {/* Metrics Statistics Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="glass-card p-4 rounded-xl border border-white/10 glass-card-hover">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-400">Total Meetings</span>
            <div className="p-2 rounded-lg bg-indigo-500/10 text-indigo-400">
              <Calendar className="w-4 h-4" />
            </div>
          </div>
          <p className="text-2xl font-extrabold text-white mt-2">{stats.totalMeetings || 0}</p>
          <div className="flex items-center gap-1 mt-1 text-[11px] text-emerald-400">
            <TrendingUp className="w-3 h-3" />
            <span>+2 scheduled today</span>
          </div>
        </div>

        <div className="glass-card p-4 rounded-xl border border-white/10 glass-card-hover">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-400">Hours Saved by AI</span>
            <div className="p-2 rounded-lg bg-purple-500/10 text-purple-400">
              <Clock className="w-4 h-4" />
            </div>
          </div>
          <p className="text-2xl font-extrabold text-white mt-2">{stats.hoursSaved || 4.5} hrs</p>
          <p className="text-[11px] text-slate-400 mt-1">Automated transcripts & emails</p>
        </div>

        <div className="glass-card p-4 rounded-xl border border-white/10 glass-card-hover">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-400">Pending Actions</span>
            <div className="p-2 rounded-lg bg-amber-500/10 text-amber-400">
              <CheckCircle2 className="w-4 h-4" />
            </div>
          </div>
          <p className="text-2xl font-extrabold text-white mt-2">{stats.pendingActionItems || 0}</p>
          <p className="text-[11px] text-slate-400 mt-1">{stats.completedActionItems || 0} completed</p>
        </div>

        <div className="glass-card p-4 rounded-xl border border-white/10 glass-card-hover">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-400">Emails Dispatched</span>
            <div className="p-2 rounded-lg bg-sky-500/10 text-sky-400">
              <Mail className="w-4 h-4" />
            </div>
          </div>
          <p className="text-2xl font-extrabold text-white mt-2">{stats.emailsSent || 2}</p>
          <p className="text-[11px] text-sky-400 mt-1 font-mono text-[10px]">Via Gmail / Resend Swytch</p>
        </div>
      </div>

      {/* Main Content Layout (Upcoming Meetings & Action Items) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 Cols: Upcoming & Recent Meetings */}
        <div className="lg:col-span-2 space-y-6">
          {/* Upcoming Meetings */}
          <div className="glass-card rounded-2xl p-5 border border-white/10">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Video className="w-4 h-4 text-indigo-400" />
                <h3 className="font-bold text-base text-white">Upcoming Scheduled Calls</h3>
              </div>
              <span className="text-xs font-semibold text-indigo-300 bg-indigo-500/10 px-2.5 py-0.5 rounded-full border border-indigo-500/20">
                {upcoming.length} Active
              </span>
            </div>

            {upcoming.length === 0 ? (
              <div className="text-center py-8 border border-dashed border-white/10 rounded-xl">
                <p className="text-xs text-slate-400">No upcoming meetings scheduled.</p>
                <button
                  onClick={() => setActiveTab('schedule')}
                  className="mt-3 px-3 py-1.5 rounded-lg text-xs font-medium bg-indigo-600 text-white hover:bg-indigo-500"
                >
                  Schedule First Meeting
                </button>
              </div>
            ) : (
              <div className="space-y-3">
                {upcoming.map((meeting) => (
                  <div
                    key={meeting.id}
                    className="p-4 rounded-xl bg-slate-900/60 border border-white/5 hover:border-indigo-500/30 transition-all space-y-3"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <div>
                        <h4 className="font-bold text-sm text-white flex items-center gap-2">
                          {meeting.title}
                          <span className="text-[10px] font-mono bg-emerald-500/20 text-emerald-300 px-2 py-0.5 rounded-full">
                            {meeting.status}
                          </span>
                        </h4>
                        <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                          {meeting.description || meeting.objective}
                        </p>
                      </div>

                      {/* Zoom Link Button */}
                      {meeting.zoomUrl && (
                        <a
                          href={meeting.zoomUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-sky-500/20 text-sky-300 border border-sky-500/30 hover:bg-sky-500/30 transition-all shrink-0"
                        >
                          <Video className="w-3.5 h-3.5" />
                          <span>Join Zoom Call</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      )}
                    </div>

                    <div className="flex flex-wrap items-center justify-between pt-2 border-t border-white/5 text-xs text-slate-400 gap-2">
                      <div className="flex items-center gap-4">
                        <span className="flex items-center gap-1">
                          <Calendar className="w-3.5 h-3.5 text-indigo-400" />
                          {meeting.date}
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5 text-purple-400" />
                          {meeting.time} ({meeting.duration})
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-[11px] text-slate-400 font-mono">
                          Cal ID: {meeting.calendarEventId ? meeting.calendarEventId.slice(0, 14) + '...' : 'synced'}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Recent Meetings */}
          <div className="glass-card rounded-2xl p-5 border border-white/10">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-base text-white flex items-center gap-2">
                <FileText className="w-4 h-4 text-purple-400" />
                <span>Recent Completed Meetings</span>
              </h3>
              <button 
                onClick={() => setActiveTab('transcript')}
                className="text-xs text-indigo-400 hover:text-indigo-300 flex items-center gap-1 font-medium"
              >
                <span>View Transcripts</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="space-y-3">
              {recent.map((meeting) => (
                <div
                  key={meeting.id}
                  className="p-3.5 rounded-xl bg-slate-900/40 border border-white/5 hover:bg-slate-900/60 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div>
                    <h4 className="font-semibold text-sm text-slate-200">{meeting.title}</h4>
                    <p className="text-xs text-slate-400 line-clamp-1 mt-0.5">
                      {meeting.summary || "Summary generated via AI Assistant."}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      onClick={() => {
                        onSelectMeetingForEmail(meeting);
                        setActiveTab('email');
                      }}
                      className="px-2.5 py-1 rounded-lg text-xs font-medium bg-indigo-500/10 text-indigo-300 border border-indigo-500/20 hover:bg-indigo-500/20 transition-all flex items-center gap-1"
                    >
                      <Mail className="w-3 h-3" />
                      <span>Follow-up</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Col: Action Items Widget & Quick Actions */}
        <div className="space-y-6">
          {/* Action Items Widget */}
          <div className="glass-card rounded-2xl p-5 border border-white/10">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-base text-white flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>Pending Action Items</span>
              </h3>
              <span className="text-xs text-slate-400 font-mono">{pendingItems.length} tasks</span>
            </div>

            {pendingItems.length === 0 ? (
              <p className="text-xs text-slate-400 text-center py-6">All action items completed! 🎉</p>
            ) : (
              <div className="space-y-2.5">
                {pendingItems.slice(0, 5).map((item) => (
                  <div
                    key={item.id}
                    className="p-3 rounded-xl bg-slate-900/60 border border-white/5 flex items-start gap-3 hover:border-emerald-500/30 transition-all"
                  >
                    <button
                      onClick={() => onToggleActionItem(item.id)}
                      className="mt-0.5 text-slate-500 hover:text-emerald-400 transition-colors"
                    >
                      <Circle className="w-4 h-4" />
                    </button>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-semibold text-slate-200 leading-snug">{item.task}</p>
                      <div className="flex items-center gap-2 mt-1.5 text-[11px] text-slate-400">
                        <span className="flex items-center gap-1 font-medium text-indigo-300">
                          <UserCheck className="w-3 h-3" />
                          {item.assignee}
                        </span>
                        <span>• Due {item.deadline}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            <button
              onClick={() => setActiveTab('action-items')}
              className="w-full mt-4 py-2 rounded-xl text-xs font-semibold bg-white/5 hover:bg-white/10 text-slate-300 border border-white/10 transition-all text-center block"
            >
              Manage All Action Items →
            </button>
          </div>

          {/* Swytchcode Quick Actions Panel */}
          <div className="glass-card rounded-2xl p-5 border border-indigo-500/20 bg-gradient-to-b from-indigo-950/30 to-slate-950/60">
            <h3 className="font-bold text-sm text-white mb-3 flex items-center gap-2">
              <Zap className="w-4 h-4 text-indigo-400" />
              <span>Quick AI Workflows</span>
            </h3>
            <div className="space-y-2">
              <button
                onClick={() => setActiveTab('agenda')}
                className="w-full p-3 rounded-xl bg-slate-900/80 border border-white/5 hover:border-indigo-500/40 text-left transition-all flex items-center justify-between group"
              >
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-indigo-500/10 text-indigo-400">
                    <Sparkles className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-white group-hover:text-indigo-300 transition-colors">AI Agenda Generator</p>
                    <p className="text-[10px] text-slate-400">Time-boxed agendas from meeting topics</p>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-slate-500 group-hover:text-white transition-colors" />
              </button>

              <button
                onClick={() => setActiveTab('email')}
                className="w-full p-3 rounded-xl bg-slate-900/80 border border-white/5 hover:border-indigo-500/40 text-left transition-all flex items-center justify-between group"
              >
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-sky-500/10 text-sky-400">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-white group-hover:text-sky-300 transition-colors">Swytch Email Dispatch</p>
                    <p className="text-[10px] text-slate-400">Send follow-up emails via Gmail / Resend</p>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-slate-500 group-hover:text-white transition-colors" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
