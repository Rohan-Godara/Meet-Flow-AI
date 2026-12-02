import React, { useState } from 'react';
import { 
  FileText, 
  Upload, 
  Sparkles, 
  CheckCircle2, 
  ListChecks, 
  Mail, 
  Share2, 
  Loader2,
  BookOpen,
  ArrowRight,
  Zap
} from 'lucide-react';
import SwytchBadge from '../components/SwytchBadge';

export default function SummaryView({ onSummaryGenerated, setActiveTab, showToast }) {
  const sampleTranscripts = [
    {
      id: 'sample-1',
      title: 'Hackathon Product Strategy & Swytchcode Sync',
      text: `Alex: Okay team, let's start our Meet Flow hackathon sync. We need to finalize our Track 2 submission.
Sarah: Great. For Swytchcode integrations, we are using Google Calendar for event creation, Zoom for instant meeting links, Gmail and Resend for follow-up emails, and Notion for saving meeting notes.
Jason: I have finished designing the glassmorphism dark mode interface. We should ensure toast notifications are shown whenever Swytchcode executes.
Alex: Agreed. Jason, please complete the dark theme token exports by tomorrow. Sarah, test the Zoom link generation and Google Calendar sync workflow by August 10th. I will verify the Swytchcode credential setup for Resend and Gmail.
Sarah: Perfect. We also decided that the follow-up email should auto-populate executive summary and key decisions.`
    },
    {
      id: 'sample-2',
      title: 'Q3 Cloud Infrastructure & API Review',
      text: `Elena: Welcome everyone. Today we are discussing our microservices scaling plan.
David: We noticed some database query latency during peak hours. We decided to implement Redis caching for session tokens.
Elena: Good. David, your task is to configure the Redis cluster by August 12th.
Marcus: I will handle the deployment scripts and update our Docker Compose setup by Friday.
Elena: Excellent. Let's make sure all API endpoints return structured JSON error categories.`
    }
  ];

  const [title, setTitle] = useState('Hackathon Product Strategy & Swytchcode Sync');
  const [transcript, setTranscript] = useState(sampleTranscripts[0].text);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [notionSyncing, setNotionSyncing] = useState(false);

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      setTranscript(event.target.result);
      setTitle(file.name.replace('.txt', ''));
      showToast('info', 'File Uploaded', `Loaded ${file.name}`);
    };
    reader.readAsText(file);
  };

  const handleProcess = async (e) => {
    e?.preventDefault();
    if (!transcript || transcript.trim().length < 20) {
      showToast('error', 'Invalid Input', 'Please paste or upload a transcript with at least 20 characters.');
      return;
    }

    setLoading(true);
    setResult(null);

    try {
      const res = await fetch('/api/summary/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title, transcript })
      });
      const data = await res.json();

      if (res.ok) {
        setResult(data);
        onSummaryGenerated(data.meeting, data.actionItems);
        showToast('success', 'Summary Complete!', 'Extracted executive summary, key decisions & action items');
      } else {
        showToast('error', 'Summary Failed', data.error);
      }
    } catch (err) {
      showToast('error', 'Network Error', err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleSyncToNotion = async () => {
    if (!result) return;
    setNotionSyncing(true);

    try {
      const res = await fetch('/api/notion/sync', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          meetingTitle: result.meeting.title,
          summary: result.summary.executiveSummary,
          decisions: result.summary.keyDecisions,
          actionItems: result.actionItems
        })
      });
      const data = await res.json();

      if (res.ok) {
        showToast('success', 'Synced to Notion via Swytchcode!', 'Saved summary and action items to Notion workspace');
      } else {
        showToast('error', 'Notion Sync Failed', data.error);
      }
    } catch (err) {
      showToast('error', 'Network Error', err.message);
    } finally {
      setNotionSyncing(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      {/* Header */}
      <div className="glass-card rounded-2xl p-6 border border-white/10">
        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <SwytchBadge method="notion.comment.create" text="Notion Sync" />
              <SwytchBadge text="AI Summary Parser" />
            </div>
            <h2 className="text-xl font-bold text-white tracking-tight">AI Meeting Summary & Action Extractor</h2>
            <p className="text-xs text-slate-400 mt-1">
              Paste or upload a meeting transcript to extract executive summaries, key decisions, and action items automatically.
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Input Transcript Area (5 cols) */}
        <div className="lg:col-span-5 space-y-4">
          <div className="glass-card rounded-2xl p-5 border border-white/10 space-y-4">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold text-slate-200 flex items-center gap-1.5">
                <FileText className="w-4 h-4 text-indigo-400" />
                <span>Transcript Input</span>
              </label>

              {/* Upload file button */}
              <label className="cursor-pointer text-xs font-semibold text-indigo-300 bg-indigo-500/10 px-2.5 py-1 rounded-lg border border-indigo-500/20 hover:bg-indigo-500/20 transition-colors flex items-center gap-1">
                <Upload className="w-3.5 h-3.5" />
                <span>Upload .txt</span>
                <input type="file" accept=".txt" onChange={handleFileUpload} className="hidden" />
              </label>
            </div>

            {/* Quick Sample Selector */}
            <div>
              <span className="text-[11px] text-slate-400 block mb-1.5">Load Hackathon Demo Sample:</span>
              <div className="flex flex-wrap gap-2">
                {sampleTranscripts.map((sample) => (
                  <button
                    key={sample.id}
                    onClick={() => {
                      setTitle(sample.title);
                      setTranscript(sample.text);
                    }}
                    className="text-[10px] font-medium px-2.5 py-1 rounded-lg bg-slate-900 text-slate-300 border border-white/10 hover:border-indigo-500/40 transition-colors flex items-center gap-1"
                  >
                    <BookOpen className="w-3 h-3 text-purple-400" />
                    <span>{sample.title.slice(0, 22)}...</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Meeting Title Input */}
            <div>
              <label className="block text-[11px] font-semibold text-slate-400 mb-1">Meeting Title</label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Meeting Title"
                className="w-full px-3 py-1.5 rounded-xl text-xs glass-input font-medium"
              />
            </div>

            {/* Transcript Textarea */}
            <div>
              <label className="block text-[11px] font-semibold text-slate-400 mb-1">Raw Transcript Content</label>
              <textarea
                rows="10"
                value={transcript}
                onChange={(e) => setTranscript(e.target.value)}
                placeholder="Paste call transcript here..."
                className="w-full px-3.5 py-2.5 rounded-xl text-xs glass-input font-mono leading-relaxed resize-none"
              ></textarea>
            </div>

            <button
              onClick={handleProcess}
              disabled={loading}
              className="w-full py-2.5 rounded-xl font-bold text-sm gradient-bg text-white shadow-lg shadow-indigo-500/25 hover:opacity-95 transition-all flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin text-white" />
                  <span>Processing AI Extraction...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4 text-amber-300" />
                  <span>Extract Summary & Action Items</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Results Display Area (7 cols) */}
        <div className="lg:col-span-7 space-y-4">
          {result ? (
            <div className="glass-card rounded-2xl p-6 border border-indigo-500/30 space-y-6 animate-bounce-in">
              {/* Actions Header */}
              <div className="flex items-center justify-between pb-4 border-b border-white/10">
                <div>
                  <h3 className="font-extrabold text-base text-white">{result.meeting.title}</h3>
                  <span className="text-[11px] text-emerald-400 font-mono">Processed via Meet Flow AI</span>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={handleSyncToNotion}
                    disabled={notionSyncing}
                    className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-purple-500/20 text-purple-300 border border-purple-500/30 hover:bg-purple-500/30 transition-all flex items-center gap-1.5 disabled:opacity-50"
                  >
                    {notionSyncing ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Share2 className="w-3.5 h-3.5" />}
                    <span>Sync to Notion</span>
                  </button>
                  <button
                    onClick={() => setActiveTab('email')}
                    className="px-3 py-1.5 rounded-lg text-xs font-semibold gradient-bg text-white shadow-md hover:opacity-95 transition-all flex items-center gap-1.5"
                  >
                    <Mail className="w-3.5 h-3.5" />
                    <span>Draft Email</span>
                  </button>
                </div>
              </div>

              {/* Executive Summary */}
              <div className="space-y-2">
                <h4 className="text-xs font-bold uppercase tracking-wider text-indigo-300 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
                  Executive Summary
                </h4>
                <p className="text-xs text-slate-300 leading-relaxed p-3.5 rounded-xl bg-slate-900/80 border border-white/5">
                  {result.summary.executiveSummary}
                </p>
              </div>

              {/* Key Discussion Points */}
              <div className="space-y-2">
                <h4 className="text-xs font-bold uppercase tracking-wider text-purple-300 flex items-center gap-1.5">
                  <ListChecks className="w-3.5 h-3.5 text-purple-400" />
                  Key Discussion Points
                </h4>
                <ul className="space-y-1.5">
                  {result.summary.discussionPoints.map((point, idx) => (
                    <li key={idx} className="text-xs text-slate-300 p-2.5 rounded-lg bg-slate-900/60 border border-white/5 flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-purple-400 mt-1.5 shrink-0"></span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Key Decisions */}
              <div className="space-y-2">
                <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-300 flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                  Important Decisions Made
                </h4>
                <div className="space-y-1.5">
                  {result.summary.keyDecisions.map((dec, idx) => (
                    <div key={idx} className="text-xs text-slate-200 p-2.5 rounded-lg bg-emerald-950/30 border border-emerald-500/20 flex items-start gap-2">
                      <span className="text-emerald-400 font-bold">✓</span>
                      <span>{dec}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Extracted Action Items */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-amber-300 flex items-center gap-1.5">
                    <Zap className="w-3.5 h-3.5 text-amber-400" />
                    Extracted Action Items ({result.actionItems.length})
                  </h4>
                  <button
                    onClick={() => setActiveTab('action-items')}
                    className="text-[11px] text-amber-400 hover:underline font-medium flex items-center gap-1"
                  >
                    Manage Tasks <ArrowRight className="w-3 h-3" />
                  </button>
                </div>

                <div className="space-y-2">
                  {result.actionItems.map((item) => (
                    <div key={item.id} className="p-3 rounded-xl bg-slate-900/90 border border-white/10 flex items-center justify-between text-xs">
                      <div>
                        <p className="font-semibold text-slate-100">{item.task}</p>
                        <p className="text-[11px] text-slate-400 mt-0.5">Assigned to: <strong className="text-indigo-300">{item.assignee}</strong></p>
                      </div>
                      <span className="px-2 py-0.5 rounded bg-slate-800 text-slate-300 font-mono text-[10px] border border-white/10">
                        Due: {item.deadline}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div className="glass-card rounded-2xl p-6 border border-white/10 text-center py-24 space-y-3">
              <div className="w-12 h-12 rounded-full bg-indigo-500/10 border border-indigo-500/20 mx-auto flex items-center justify-center text-indigo-400">
                <Sparkles className="w-6 h-6" />
              </div>
              <h4 className="font-bold text-sm text-white">Paste Transcript & Run AI Extractor</h4>
              <p className="text-xs text-slate-400 max-w-sm mx-auto">
                Our AI model automatically parses dialogue, extracts key decisions, assigns task owners, and prepares Notion sync payloads.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
