import React, { useState } from 'react';
import { Sparkles, Clock, Users, Target, Copy, Check, Download, Layers, Loader2 } from 'lucide-react';
import SwytchBadge from '../components/SwytchBadge';

export default function AgendaView({ showToast }) {
  const [formData, setFormData] = useState({
    objective: 'Finalize Q3 Engineering Sprint Goals and Release Checklist',
    participants: 'Alex (Engineering Lead), Sarah (Product Manager), Jason (Designer)',
    topics: 'Architecture Bottlenecks, Swytchcode Runtime Performance, Launch QA Criteria',
    duration: '45'
  });

  const [loading, setLoading] = useState(false);
  const [generatedAgenda, setGeneratedAgenda] = useState(null);
  const [copied, setCopied] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch('/api/agenda/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      const data = await res.json();

      if (res.ok) {
        setGeneratedAgenda(data.agenda);
        showToast('success', 'Agenda Generated!', 'Created time-boxed meeting structure with speaker allocations');
      } else {
        showToast('error', 'Generation Failed', data.error);
      }
    } catch (err) {
      showToast('error', 'Network Error', err.message);
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = () => {
    if (!generatedAgenda) return;
    const text = `# ${generatedAgenda.title}\nObjective: ${generatedAgenda.objective}\nDuration: ${generatedAgenda.durationMinutes} mins\n\n` +
      generatedAgenda.sections.map(s => `[${s.time}] ${s.title}\nSpeaker: ${s.speaker}\nDescription: ${s.description}`).join('\n\n');
    
    navigator.clipboard.writeText(text);
    setCopied(true);
    showToast('info', 'Copied', 'Agenda text copied to clipboard');
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="glass-card rounded-2xl p-6 border border-white/10">
        <div className="flex items-center justify-between">
          <div>
            <SwytchBadge text="AI Meeting Intelligence" />
            <h2 className="text-xl font-bold text-white tracking-tight mt-1">AI Meeting Agenda Generator</h2>
            <p className="text-xs text-slate-400 mt-1">
              Input meeting topics and objectives to produce structured, time-boxed meeting agendas.
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        {/* Input Form Column */}
        <div className="lg:col-span-2 space-y-4">
          <form onSubmit={handleSubmit} className="glass-card rounded-2xl p-5 border border-white/10 space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1 flex items-center gap-1">
                <Target className="w-3.5 h-3.5 text-indigo-400" />
                Meeting Objective *
              </label>
              <textarea
                rows="2"
                required
                value={formData.objective}
                onChange={(e) => setFormData({ ...formData, objective: e.target.value })}
                placeholder="What is the main goal of this call?"
                className="w-full px-3 py-2 rounded-xl text-xs glass-input resize-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1 flex items-center gap-1">
                <Users className="w-3.5 h-3.5 text-purple-400" />
                Participants & Roles
              </label>
              <input
                type="text"
                value={formData.participants}
                onChange={(e) => setFormData({ ...formData, participants: e.target.value })}
                placeholder="Alex (Lead), Sarah (PM)"
                className="w-full px-3 py-2 rounded-xl text-xs glass-input"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1 flex items-center gap-1">
                <Layers className="w-3.5 h-3.5 text-sky-400" />
                Key Discussion Topics
              </label>
              <textarea
                rows="3"
                value={formData.topics}
                onChange={(e) => setFormData({ ...formData, topics: e.target.value })}
                placeholder="Comma separated topics..."
                className="w-full px-3 py-2 rounded-xl text-xs glass-input resize-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1 flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-amber-400" />
                Total Duration
              </label>
              <select
                value={formData.duration}
                onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
                className="w-full px-3 py-2 rounded-xl text-xs glass-input bg-slate-900 text-slate-200"
              >
                <option value="15">15 minutes (Quick Standup)</option>
                <option value="30">30 minutes (Standard Sync)</option>
                <option value="45">45 minutes (Deep Dive)</option>
                <option value="60">60 minutes (Workshop)</option>
              </select>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-2.5 rounded-xl font-bold text-sm gradient-bg text-white shadow-lg shadow-indigo-500/25 hover:opacity-95 transition-all flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin text-white" />
                  <span>Structuring Agenda...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4 text-amber-300 fill-amber-300/30" />
                  <span>Generate Agenda</span>
                </>
              )}
            </button>
          </form>
        </div>

        {/* Output Column */}
        <div className="lg:col-span-3">
          {generatedAgenda ? (
            <div className="glass-card rounded-2xl p-6 border border-indigo-500/30 space-y-5 animate-bounce-in">
              <div className="flex items-center justify-between pb-3 border-b border-white/10">
                <div>
                  <h3 className="font-extrabold text-base text-white">{generatedAgenda.title}</h3>
                  <p className="text-xs text-indigo-300 mt-0.5 font-medium">
                    Total Duration: {generatedAgenda.durationMinutes} mins
                  </p>
                </div>
                <button
                  onClick={copyToClipboard}
                  className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-white/10 text-white hover:bg-white/15 border border-white/10 transition-all flex items-center gap-1.5"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copied ? "Copied" : "Copy Agenda"}</span>
                </button>
              </div>

              {/* Timeboxed Sections */}
              <div className="space-y-3">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">Time-Boxed Schedule</h4>
                {generatedAgenda.sections.map((section, idx) => (
                  <div key={idx} className="p-3.5 rounded-xl bg-slate-900/80 border border-white/5 space-y-1.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-mono font-semibold text-indigo-300 bg-indigo-500/10 px-2 py-0.5 rounded border border-indigo-500/20">
                        {section.time}
                      </span>
                      <span className="text-slate-400 text-[11px] font-medium">Owner: {section.speaker}</span>
                    </div>
                    <h5 className="font-bold text-sm text-slate-100">{section.title}</h5>
                    <p className="text-xs text-slate-400 leading-relaxed">{section.description}</p>
                  </div>
                ))}
              </div>

              {/* Prep Notes */}
              {generatedAgenda.prepNotes && (
                <div className="p-3.5 rounded-xl bg-purple-950/20 border border-purple-500/20 space-y-2">
                  <h4 className="text-xs font-bold text-purple-300">Suggested Pre-Meeting Prep:</h4>
                  <ul className="text-xs text-slate-300 space-y-1 list-disc list-inside">
                    {generatedAgenda.prepNotes.map((note, i) => (
                      <li key={i}>{note}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          ) : (
            <div className="glass-card rounded-2xl p-6 border border-white/10 text-center py-16 space-y-3">
              <div className="w-12 h-12 rounded-full bg-purple-500/10 border border-purple-500/20 mx-auto flex items-center justify-center text-purple-400">
                <Sparkles className="w-6 h-6" />
              </div>
              <h4 className="font-bold text-sm text-white">Generate Structured Agendas</h4>
              <p className="text-xs text-slate-400 max-w-sm mx-auto">
                Fill in your meeting objectives to generate a time-boxed agenda ready for your calendar invitation.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
