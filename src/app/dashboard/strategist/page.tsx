"use client";

import React, { useState } from "react";
import { Bot, Sparkles, Copy, Download, RotateCcw, Check, BookOpen } from "lucide-react";

export default function AIMarketingStrategist() {
  const [formData, setFormData] = useState({
    brandName: "Nuvixo Client",
    businessType: "SaaS / Digital Services",
    description: "High-impact video editing and AI content marketing platform.",
    targetAudience: "Startups, Founders, Creators & Marketing Agencies",
    product: "Monthly Video Editing Packages & AI SaaS Tools",
    budget: "$2,500/month",
    channels: "Instagram Reels, YouTube Shorts, LinkedIn & Email",
    duration: "30-Day Growth Sprint",
    goal: "Acquire 20 new high-ticket agency clients",
    location: "Global / India & US",
    competitors: "Traditional media agencies & standard SaaS tools",
  });

  const [loading, setLoading] = useState(false);
  const [strategyOutput, setStrategyOutput] = useState<string>("");
  const [isCopied, setIsCopied] = useState(false);

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setIsCopied(false);

    try {
      const res = await fetch("/api/ai/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "strategist",
          inputs: formData,
        }),
      });

      const data = await res.json();
      if (data.success) {
        setStrategyOutput(typeof data.data === "string" ? data.data : JSON.stringify(data.data, null, 2));
      } else {
        setStrategyOutput("Failed to generate strategy.");
      }
    } catch (err: any) {
      console.error(err);
      setStrategyOutput("Error generating marketing strategy.");
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(strategyOutput);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="space-y-2">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/15 border border-blue-500/30 text-blue-300 text-xs font-semibold">
          <Bot className="w-3.5 h-3.5 text-blue-400" />
          <span>Strategic AI Engine</span>
        </div>
        <h1 className="text-3xl font-extrabold text-white">AI Marketing Strategist</h1>
        <p className="text-white/60 text-sm">
          Generate an 11-step comprehensive 30-day marketing plan, channel mix, positioning framework, and execution roadmap.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Form Inputs (5 Cols) */}
        <form onSubmit={handleGenerate} className="lg:col-span-5 glass p-6 rounded-3xl border border-white/10 space-y-4">
          <h2 className="text-sm uppercase font-extrabold tracking-wider text-blue-400">Strategy Parameters</h2>

          <div className="space-y-1">
            <label className="text-xs font-semibold text-white/70">Business / Brand Name</label>
            <input
              type="text"
              required
              value={formData.brandName}
              onChange={(e) => setFormData({ ...formData, brandName: e.target.value })}
              className="w-full bg-zinc-900 border border-white/15 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-blue-500"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1">
              <label className="text-xs font-semibold text-white/70">Business Type</label>
              <input
                type="text"
                value={formData.businessType}
                onChange={(e) => setFormData({ ...formData, businessType: e.target.value })}
                className="w-full bg-zinc-900 border border-white/15 rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none focus:border-blue-500"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-white/70">Marketing Budget</label>
              <input
                type="text"
                value={formData.budget}
                onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                className="w-full bg-zinc-900 border border-white/15 rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none focus:border-blue-500"
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-semibold text-white/70">Target Audience</label>
            <input
              type="text"
              value={formData.targetAudience}
              onChange={(e) => setFormData({ ...formData, targetAudience: e.target.value })}
              className="w-full bg-zinc-900 border border-white/15 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-blue-500"
            />
          </div>

          <div className="space-y-1">
            <label className="text-xs font-semibold text-white/70">Primary Marketing Goal</label>
            <input
              type="text"
              value={formData.goal}
              onChange={(e) => setFormData({ ...formData, goal: e.target.value })}
              className="w-full bg-zinc-900 border border-white/15 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-blue-500"
            />
          </div>

          <div className="space-y-1">
            <label className="text-xs font-semibold text-white/70">Target Channels</label>
            <input
              type="text"
              value={formData.channels}
              onChange={(e) => setFormData({ ...formData, channels: e.target.value })}
              className="w-full bg-zinc-900 border border-white/15 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-blue-500"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 px-4 rounded-xl bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg shadow-blue-600/20 transition-all"
          >
            <Bot className="w-4 h-4" />
            <span>{loading ? "Generating Strategy..." : "Generate Marketing Plan"}</span>
          </button>
        </form>

        {/* Output Output Display (7 Cols) */}
        <div className="lg:col-span-7 glass p-6 rounded-3xl border border-white/10 flex flex-col justify-between space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-white/10">
            <span className="text-xs font-bold text-white flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-blue-400" />
              <span>11-Step Strategic Blueprint</span>
            </span>

            {strategyOutput && (
              <button
                onClick={handleCopy}
                className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-white/80 text-xs flex items-center gap-1.5"
              >
                {isCopied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                <span>{isCopied ? "Copied" : "Copy Blueprint"}</span>
              </button>
            )}
          </div>

          <div className="flex-1 min-h-[380px] relative">
            {loading ? (
              <div className="absolute inset-0 flex flex-col items-center justify-center space-y-3 bg-black/40 rounded-xl">
                <Bot className="w-8 h-8 text-blue-400 animate-bounce" />
                <p className="text-xs text-blue-300 font-semibold">Analyzing target audience & generating strategy...</p>
              </div>
            ) : strategyOutput ? (
              <textarea
                value={strategyOutput}
                onChange={(e) => setStrategyOutput(e.target.value)}
                className="w-full h-full min-h-[380px] bg-zinc-950/80 border border-white/10 rounded-xl p-4 text-xs font-mono text-white/90 focus:outline-none focus:border-blue-500/50 resize-y leading-relaxed"
              />
            ) : (
              <div className="h-full min-h-[380px] flex flex-col items-center justify-center text-center p-8 space-y-3 border border-dashed border-white/10 rounded-xl">
                <BookOpen className="w-10 h-10 text-white/20" />
                <p className="text-xs text-white/50 max-w-sm">
                  Click <strong>Generate Marketing Plan</strong> to receive a complete 11-step execution roadmap.
                </p>
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}
