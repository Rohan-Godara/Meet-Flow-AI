import React from 'react';
import { Zap } from 'lucide-react';

export default function SwytchBadge({ method, text = "Powered by Swytchcode" }) {
  return (
    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-indigo-500/10 text-indigo-300 border border-indigo-500/20 shadow-sm">
      <Zap className="w-3.5 h-3.5 text-indigo-400 fill-indigo-400/20 animate-pulse" />
      <span>{text}</span>
      {method && (
        <span className="font-mono text-[10px] bg-indigo-950/80 text-indigo-200 px-1.5 py-0.5 rounded border border-indigo-500/30">
          {method}
        </span>
      )}
    </span>
  );
}
