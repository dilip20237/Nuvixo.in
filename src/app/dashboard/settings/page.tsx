"use client";

import React, { useState } from "react";
import { Settings as SettingsIcon, ShieldCheck, Key, Lock, CheckCircle2, AlertTriangle } from "lucide-react";
import { siteConfig } from "@/config/site";

export default function SettingsPage() {
  const [apiKeyInput, setApiKeyInput] = useState("");
  const [keySaved, setKeySaved] = useState(false);

  const handleSaveKey = (e: React.FormEvent) => {
    e.preventDefault();
    setKeySaved(true);
    setTimeout(() => setKeySaved(false), 3000);
  };

  return (
    <div className="space-y-8 max-w-4xl">
      <div className="space-y-1">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/15 border border-purple-500/30 text-purple-300 text-xs font-semibold">
          <SettingsIcon className="w-3.5 h-3.5 text-purple-400" />
          <span>System & Security Setup</span>
        </div>
        <h1 className="text-3xl font-extrabold text-white">Platform Settings</h1>
        <p className="text-white/60 text-sm">Configure API keys, security options, and platform integrations.</p>
      </div>

      {/* Claude API Key Section */}
      <div className="glass p-6 rounded-3xl border border-white/10 space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-white/10">
          <div className="flex items-center gap-2">
            <Key className="w-5 h-5 text-purple-400" />
            <h2 className="text-base font-bold text-white">Anthropic Claude API Configuration</h2>
          </div>
          <span className="text-xs px-2.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-medium">
            Server-side Protected
          </span>
        </div>

        <p className="text-xs text-white/70 leading-relaxed">
          Nuvixo AI Content Studio uses <strong>Claude 3.5 Sonnet</strong>. Set <code>ANTHROPIC_API_KEY</code> in your Vercel Environment Variables or local <code>.env.local</code> file.
        </p>

        <div className="p-4 rounded-xl bg-black/60 border border-white/10 space-y-2 text-xs font-mono text-white/80">
          <p className="text-purple-300 font-bold"># Environment Setup (.env.local)</p>
          <p>ANTHROPIC_API_KEY=sk-ant-api03-xxxx-xxxx-xxxx</p>
          <p className="text-white/40 font-sans text-[11px] pt-1">
            Note: Secret keys are handled exclusively in server-side API routes (<code>/api/ai/generate</code>) and never sent to browser JavaScript.
          </p>
        </div>
      </div>

      {/* Agency Details */}
      <div className="glass p-6 rounded-3xl border border-white/10 space-y-4">
        <div className="flex items-center gap-2 pb-3 border-b border-white/10">
          <ShieldCheck className="w-5 h-5 text-blue-400" />
          <h2 className="text-base font-bold text-white">Company & Contact Configuration</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          <div className="p-3 bg-white/5 rounded-xl border border-white/5 space-y-1">
            <p className="text-white/50 uppercase font-bold text-[10px]">Official Company Email</p>
            <p className="font-bold text-white text-sm">{siteConfig.contact.email}</p>
          </div>

          <div className="p-3 bg-white/5 rounded-xl border border-white/5 space-y-1">
            <p className="text-white/50 uppercase font-bold text-[10px]">Phone / WhatsApp</p>
            <p className="font-bold text-white text-sm">{siteConfig.contact.phone}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
