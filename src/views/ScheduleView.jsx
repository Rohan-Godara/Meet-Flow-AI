import React, { useState } from 'react';
import { Calendar, Clock, Video, Users, FileText, Target, CheckCircle2, Copy, ExternalLink, Zap, Loader2 } from 'lucide-react';
import SwytchBadge from '../components/SwytchBadge';

export default function ScheduleView({ onScheduleSuccess, showToast }) {
  const [formData, setFormData] = useState({
    title: 'Product Engineering Architecture Sync',
    date: new Date().toISOString().split('T')[0],
    time: '14:00',
    duration: '45',
    participants: 'alex@company.com, sarah@company.com, jason@company.com',
    description: 'Quarterly review of frontend performance metrics and Swytchcode integration runtime architecture.',
    objective: 'Finalize API client patterns and approve production environment deployment checklist.'
  });

  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setResult(null);

    try {
      const res = await fetch('/api/schedule', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      const data = await res.json();

      if (res.ok) {
        setResult(data.meeting);
        onScheduleSuccess(data.meeting);
        showToast('success', 'Meeting Scheduled!', 'Created Google Calendar event & Zoom meeting via Swytchcode');
      } else {
        showToast('error', 'Scheduling Failed', data.error || 'Check server connection');
      }
    } catch (err) {
      showToast('error', 'Network Error', err.message);
    } finally {
      setLoading(false);
    }
  };

  const copyLink = (link) => {
    navigator.clipboard.writeText(link);
    showToast('info', 'Link Copied', 'Zoom meeting link copied to clipboard');
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header card */}
      <div className="glass-card rounded-2xl p-6 border border-white/10">
        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <SwytchBadge method="calendar.event.create" text="Google Calendar" />
              <SwytchBadge method="zoom.meeting.create" text="Zoom" />
            </div>
            <h2 className="text-xl font-bold text-white tracking-tight">Schedule New Meeting</h2>
            <p className="text-xs text-slate-400 mt-1">
              Automatically creates a Zoom link and syncs with Google Calendar using Swytchcode integrations.
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        {/* Form Column */}
        <div className="lg:col-span-3">
          <form onSubmit={handleSubmit} className="glass-card rounded-2xl p-6 border border-white/10 space-y-4">
            {/* Title */}
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Meeting Title *</label>
              <input
                type="text"
                name="title"
                required
                value={formData.title}
                onChange={handleChange}
                placeholder="e.g. Q3 Product Architecture Review"
                className="w-full px-3.5 py-2 rounded-xl text-sm glass-input"
              />
            </div>

            {/* Date & Time Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1 flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5 text-indigo-400" />
                  Date *
                </label>
                <input
                  type="date"
                  name="date"
                  required
                  value={formData.date}
                  onChange={handleChange}
                  className="w-full px-3 py-2 rounded-xl text-xs glass-input"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1 flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-purple-400" />
                  Time *
                </label>
                <input
                  type="time"
                  name="time"
                  required
                  value={formData.time}
                  onChange={handleChange}
                  className="w-full px-3 py-2 rounded-xl text-xs glass-input"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Duration (Mins)</label>
                <select
                  name="duration"
                  value={formData.duration}
                  onChange={handleChange}
                  className="w-full px-3 py-2 rounded-xl text-xs glass-input bg-slate-900 text-slate-200"
                >
                  <option value="15">15 minutes</option>
                  <option value="30">30 minutes</option>
                  <option value="45">45 minutes</option>
                  <option value="60">60 minutes</option>
                </select>
              </div>
            </div>

            {/* Participants */}
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1 flex items-center gap-1">
                <Users className="w-3.5 h-3.5 text-sky-400" />
                Participants (Comma Separated)
              </label>
              <input
                type="text"
                name="participants"
                value={formData.participants}
                onChange={handleChange}
                placeholder="alex@company.com, sarah@company.com"
                className="w-full px-3.5 py-2 rounded-xl text-xs glass-input"
              />
            </div>

            {/* Objective */}
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1 flex items-center gap-1">
                <Target className="w-3.5 h-3.5 text-amber-400" />
                Meeting Objective
              </label>
              <input
                type="text"
                name="objective"
                value={formData.objective}
                onChange={handleChange}
                placeholder="e.g. Approve dark theme design and release roadmap"
                className="w-full px-3.5 py-2 rounded-xl text-xs glass-input"
              />
            </div>

            {/* Description */}
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1 flex items-center gap-1">
                <FileText className="w-3.5 h-3.5 text-emerald-400" />
                Agenda / Context Description
              </label>
              <textarea
                name="description"
                rows="3"
                value={formData.description}
                onChange={handleChange}
                placeholder="Brief summary of discussion points and background info..."
                className="w-full px-3.5 py-2 rounded-xl text-xs glass-input resize-none"
              ></textarea>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full py-2.5 rounded-xl font-bold text-sm gradient-bg text-white shadow-lg shadow-indigo-500/25 hover:opacity-95 transition-all flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin text-white" />
                  <span>Executing Swytchcode Integration...</span>
                </>
              ) : (
                <>
                  <Zap className="w-4 h-4" />
                  <span>Schedule Meeting via Swytchcode</span>
                </>
              )}
            </button>
          </form>
        </div>

        {/* Results Panel Column */}
        <div className="lg:col-span-2 space-y-4">
          {result ? (
            <div className="glass-card rounded-2xl p-5 border border-emerald-500/30 bg-emerald-950/20 space-y-4 animate-bounce-in">
              <div className="flex items-center gap-2 text-emerald-400">
                <CheckCircle2 className="w-5 h-5" />
                <h3 className="font-bold text-sm text-white">Meeting Successfully Created!</h3>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-900/80 border border-white/10 space-y-2">
                <h4 className="font-bold text-xs text-white">{result.title}</h4>
                <p className="text-[11px] text-slate-300">{result.date} at {result.time} ({result.duration})</p>
                <div className="pt-2 border-t border-white/5 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] text-slate-400 font-medium">Zoom Meeting:</span>
                    <button
                      onClick={() => copyLink(result.zoomUrl)}
                      className="text-[10px] text-indigo-400 hover:underline flex items-center gap-1"
                    >
                      <Copy className="w-3 h-3" />
                      Copy Link
                    </button>
                  </div>
                  <a
                    href={result.zoomUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="p-2 rounded-lg bg-sky-500/10 border border-sky-500/20 text-sky-300 text-xs font-mono truncate block hover:bg-sky-500/20 transition-colors flex items-center justify-between"
                  >
                    <span className="truncate">{result.zoomUrl}</span>
                    <ExternalLink className="w-3.5 h-3.5 shrink-0 ml-1" />
                  </a>
                </div>
              </div>

              {/* Swytchcode Execution Payload info */}
              <div className="p-3 rounded-xl bg-indigo-950/60 border border-indigo-500/30 text-[11px] space-y-1">
                <p className="font-semibold text-indigo-200">Swytchcode Integration Log:</p>
                <p className="text-slate-300 font-mono text-[10px]">
                  • calendar.event.create: {result.calendarEventId}
                </p>
                <p className="text-slate-300 font-mono text-[10px]">
                  • zoom.meeting.create: OK
                </p>
              </div>
            </div>
          ) : (
            <div className="glass-card rounded-2xl p-6 border border-white/10 text-center space-y-3 py-12">
              <div className="w-12 h-12 rounded-full bg-indigo-500/10 border border-indigo-500/20 mx-auto flex items-center justify-center text-indigo-400">
                <Video className="w-6 h-6" />
              </div>
              <h4 className="font-bold text-sm text-white">Automated Swytchcode Pipeline</h4>
              <p className="text-xs text-slate-400 max-w-xs mx-auto leading-relaxed">
                When you click schedule, Meet Flow invokes Swytchcode canonical methods to create calendar invitations and Zoom video rooms synchronously.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
