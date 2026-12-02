import React, { useState, useEffect } from 'react';
import { Mail, Send, Copy, Check, Sparkles, Loader2, RefreshCw } from 'lucide-react';
import SwytchBadge from '../components/SwytchBadge';

export default function FollowupEmailView({ selectedMeeting, actionItems = [], showToast }) {
  const [provider, setProvider] = useState('resend'); // 'resend' or 'gmail'
  const [recipient, setRecipient] = useState('team@company.com');
  const [subject, setSubject] = useState('');
  const [body, setBody] = useState('');
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  const [sendResult, setSendResult] = useState(null);

  useEffect(() => {
    generateEmailDraft();
  }, [selectedMeeting]);

  const generateEmailDraft = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/email/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          meetingTitle: selectedMeeting?.title || 'Product Architecture & Swytchcode Review',
          recipientEmail: recipient,
          summary: selectedMeeting?.summary || 'We reviewed Q3 deliverables, verified Swytchcode integration canonical IDs, and approved the dark mode design tokens.',
          decisions: selectedMeeting?.decisions || [
            'Use Plus Jakarta Sans typography across UI.',
            'Integrate Gmail and Resend via Swytchcode exec kernel.',
            'Deploy Express backend with automatic mock fallback.'
          ],
          actionItems: actionItems.slice(0, 4)
        })
      });
      const data = await res.json();
      if (res.ok) {
        setSubject(data.subject);
        setRecipient(data.recipientEmail);
        setBody(data.body);
      }
    } catch (err) {
      console.error('Email draft error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleSendEmail = async (e) => {
    e.preventDefault();
    if (!recipient || !subject || !body) {
      showToast('error', 'Missing Fields', 'Please complete all email fields.');
      return;
    }

    setLoading(true);
    setSendResult(null);

    try {
      const res = await fetch('/api/email/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          provider,
          to: recipient,
          subject,
          body
        })
      });
      const data = await res.json();

      if (res.ok) {
        setSendResult(data);
        showToast('success', `Email Dispatched via Swytchcode (${provider.toUpperCase()})!`, `Delivered to ${recipient}`);
      } else {
        showToast('error', 'Email Dispatch Failed', data.error);
      }
    } catch (err) {
      showToast('error', 'Network Error', err.message);
    } finally {
      setLoading(false);
    }
  };

  const copyEmailContent = () => {
    navigator.clipboard.writeText(`Subject: ${subject}\n\n${body}`);
    setCopied(true);
    showToast('info', 'Copied', 'Email subject and body copied to clipboard');
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="glass-card rounded-2xl p-6 border border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <SwytchBadge method={provider === 'gmail' ? 'gmail.user.send.create' : 'resend.send.create'} text={`${provider.toUpperCase()} Integration`} />
          </div>
          <h2 className="text-xl font-bold text-white tracking-tight">AI Follow-up Email Dispatcher</h2>
          <p className="text-xs text-slate-400 mt-1">
            Generate and dispatch formatted follow-up emails to meeting participants using Swytchcode.
          </p>
        </div>

        {/* Provider Switcher */}
        <div className="flex items-center gap-1.5 p-1 rounded-xl bg-slate-900 border border-white/10">
          <button
            onClick={() => setProvider('resend')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              provider === 'resend' ? 'bg-indigo-600 text-white shadow-sm' : 'text-slate-400 hover:text-white'
            }`}
          >
            Resend (Swytch)
          </button>
          <button
            onClick={() => setProvider('gmail')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              provider === 'gmail' ? 'bg-indigo-600 text-white shadow-sm' : 'text-slate-400 hover:text-white'
            }`}
          >
            Gmail (Swytch)
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        {/* Email Editor Column */}
        <div className="lg:col-span-3">
          <form onSubmit={handleSendEmail} className="glass-card rounded-2xl p-6 border border-white/10 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-sm text-white flex items-center gap-2">
                <Mail className="w-4 h-4 text-sky-400" />
                <span>Follow-up Draft</span>
              </h3>

              <button
                type="button"
                onClick={generateEmailDraft}
                className="text-xs text-indigo-400 hover:text-indigo-300 flex items-center gap-1 font-medium"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>Regenerate Draft</span>
              </button>
            </div>

            {/* Recipient */}
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">To Email Address *</label>
              <input
                type="email"
                required
                value={recipient}
                onChange={(e) => setRecipient(e.target.value)}
                placeholder="recipient@company.com"
                className="w-full px-3.5 py-2 rounded-xl text-xs glass-input font-mono"
              />
            </div>

            {/* Subject */}
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Subject Line *</label>
              <input
                type="text"
                required
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="Follow-up summary..."
                className="w-full px-3.5 py-2 rounded-xl text-xs glass-input font-medium"
              />
            </div>

            {/* Body */}
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Email Body Content *</label>
              <textarea
                rows="12"
                required
                value={body}
                onChange={(e) => setBody(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl text-xs glass-input font-sans leading-relaxed resize-none"
              ></textarea>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-3 pt-2">
              <button
                type="button"
                onClick={copyEmailContent}
                className="px-4 py-2.5 rounded-xl text-xs font-semibold bg-white/10 hover:bg-white/15 text-white border border-white/10 transition-all flex items-center gap-1.5"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? "Copied" : "Copy Content"}</span>
              </button>

              <button
                type="submit"
                disabled={loading}
                className="flex-1 py-2.5 rounded-xl font-bold text-sm gradient-bg text-white shadow-lg shadow-indigo-500/25 hover:opacity-95 transition-all flex items-center justify-center gap-2 disabled:opacity-50"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin text-white" />
                    <span>Sending via Swytchcode...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span>Send via Swytchcode ({provider.toUpperCase()})</span>
                  </>
                )}
              </button>
            </div>
          </form>
        </div>

        {/* Sidebar Info & Payload Preview */}
        <div className="lg:col-span-2 space-y-4">
          {sendResult ? (
            <div className="glass-card rounded-2xl p-5 border border-emerald-500/30 bg-emerald-950/20 space-y-3 animate-bounce-in">
              <div className="flex items-center gap-2 text-emerald-400 font-bold text-sm">
                <Check className="w-4 h-4" />
                <span>Email Sent via Swytchcode!</span>
              </div>
              <p className="text-xs text-slate-300">
                Dispatched using canonical method <code className="text-emerald-300 font-mono text-[10px]">{provider === 'gmail' ? 'gmail.user.send.create' : 'resend.send.create'}</code>.
              </p>
              <div className="p-3 rounded-xl bg-slate-900/80 border border-white/10 text-[11px] font-mono text-slate-400 space-y-1">
                <p>Status: OK (200)</p>
                <p>Recipient: {sendResult.deliveredAt}</p>
              </div>
            </div>
          ) : (
            <div className="glass-card rounded-2xl p-5 border border-white/10 space-y-3">
              <h4 className="font-bold text-xs text-white uppercase tracking-wider flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
                Swytchcode Email Pipeline
              </h4>
              <p className="text-xs text-slate-400 leading-relaxed">
                Meet Flow delegates all outbound email handling directly to Swytchcode. Choose between Gmail API or Resend API in one click without altering runtime code.
              </p>

              <div className="p-3 rounded-xl bg-indigo-950/40 border border-indigo-500/20 text-xs space-y-2">
                <p className="font-semibold text-indigo-200">Active Canonical IDs:</p>
                <div className="space-y-1 font-mono text-[10px] text-slate-300">
                  <p>• resend.send.create</p>
                  <p>• gmail.user.send.create</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
