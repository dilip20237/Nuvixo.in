"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Video, Sparkles, Copy, Download, Film, ArrowRight, Check } from "lucide-react";

export default function AIVideoStudio() {
  const [formData, setFormData] = useState({
    topic: "3 Video Editing Mistakes That Stop Growth",
    platform: "Instagram Reels",
    duration: "30-60 Seconds",
    goal: "High retention & follower growth",
    tone: "Energetic & Fast Paced",
  });

  const [loading, setLoading] = useState(false);
  const [videoBrief, setVideoBrief] = useState<string>("");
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
          type: "video-studio",
          inputs: formData,
        }),
      });

      const data = await res.json();
      if (data.success) {
        setVideoBrief(typeof data.data === "string" ? data.data : JSON.stringify(data.data, null, 2));
      } else {
        setVideoBrief("Failed to generate video brief.");
      }
    } catch (err: any) {
      console.error(err);
      setVideoBrief("Error generating video storyboard.");
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(videoBrief);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-pink-500/15 border border-pink-500/30 text-pink-300 text-xs font-semibold">
            <Video className="w-3.5 h-3.5 text-pink-400" />
            <span>AI Video Production Workspace</span>
          </div>
          <h1 className="text-3xl font-extrabold text-white">AI Video Studio</h1>
          <p className="text-white/60 text-sm max-w-2xl">
            Generate scene-by-scene storyboards, high-retention hooks, voiceover scripts, visual shot lists, and editing instructions.
          </p>
        </div>

        {/* Agency Service CTA */}
        <Link
          href="/services/video-editing"
          className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold px-5 py-3 rounded-xl text-xs uppercase tracking-wider flex items-center gap-2 shadow-lg shadow-blue-600/20 shrink-0"
        >
          <span>Request Video Editing</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Form Inputs (5 Cols) */}
        <form onSubmit={handleGenerate} className="lg:col-span-5 glass p-6 rounded-3xl border border-white/10 space-y-4">
          <h2 className="text-sm uppercase font-extrabold tracking-wider text-pink-400">Video Brief Parameters</h2>

          <div className="space-y-1">
            <label className="text-xs font-semibold text-white/70">Video Topic / Concept</label>
            <input
              type="text"
              required
              value={formData.topic}
              onChange={(e) => setFormData({ ...formData, topic: e.target.value })}
              className="w-full bg-zinc-900 border border-white/15 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-pink-500"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1">
              <label className="text-xs font-semibold text-white/70">Platform & Aspect Ratio</label>
              <select
                value={formData.platform}
                onChange={(e) => setFormData({ ...formData, platform: e.target.value })}
                className="w-full bg-zinc-900 border border-white/15 rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none focus:border-pink-500"
              >
                <option value="Instagram Reels (9:16 Vertical)">Instagram Reels (9:16)</option>
                <option value="YouTube Shorts (9:16 Vertical)">YouTube Shorts (9:16)</option>
                <option value="YouTube Long-Form (16:9 Horizontal)">YouTube (16:9)</option>
                <option value="TikTok (9:16 Vertical)">TikTok (9:16)</option>
              </select>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-white/70">Target Duration</label>
              <select
                value={formData.duration}
                onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
                className="w-full bg-zinc-900 border border-white/15 rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none focus:border-pink-500"
              >
                <option value="15-30 Seconds">15-30 Seconds</option>
                <option value="30-60 Seconds">30-60 Seconds</option>
                <option value="60-90 Seconds">60-90 Seconds</option>
                <option value="5-10 Minutes (YouTube)">5-10 Minutes</option>
              </select>
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-semibold text-white/70">Pacing & Mood</label>
            <input
              type="text"
              value={formData.tone}
              onChange={(e) => setFormData({ ...formData, tone: e.target.value })}
              className="w-full bg-zinc-900 border border-white/15 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-pink-500"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 px-4 rounded-xl bg-gradient-to-r from-pink-600 via-purple-600 to-blue-600 hover:from-pink-500 hover:to-blue-500 text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg shadow-pink-600/20 transition-all"
          >
            <Film className="w-4 h-4" />
            <span>{loading ? "Generating Brief..." : "Generate Video Storyboard"}</span>
          </button>
        </form>

        {/* Output Output Display (7 Cols) */}
        <div className="lg:col-span-7 glass p-6 rounded-3xl border border-white/10 flex flex-col justify-between space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-white/10">
            <span className="text-xs font-bold text-white flex items-center gap-2">
              <Film className="w-4 h-4 text-pink-400" />
              <span>Storyboard & Video Brief</span>
            </span>

            {videoBrief && (
              <button
                onClick={handleCopy}
                className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-white/80 text-xs flex items-center gap-1.5"
              >
                {isCopied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                <span>{isCopied ? "Copied Brief" : "Copy Brief"}</span>
              </button>
            )}
          </div>

          <div className="flex-1 min-h-[380px] relative">
            {loading ? (
              <div className="absolute inset-0 flex flex-col items-center justify-center space-y-3 bg-black/40 rounded-xl">
                <Film className="w-8 h-8 text-pink-400 animate-spin" />
                <p className="text-xs text-pink-300 font-semibold">Creating scene-by-scene storyboard...</p>
              </div>
            ) : videoBrief ? (
              <textarea
                value={videoBrief}
                onChange={(e) => setVideoBrief(e.target.value)}
                className="w-full h-full min-h-[380px] bg-zinc-950/80 border border-white/10 rounded-xl p-4 text-xs font-mono text-white/90 focus:outline-none focus:border-pink-500/50 resize-y leading-relaxed"
              />
            ) : (
              <div className="h-full min-h-[380px] flex flex-col items-center justify-center text-center p-8 space-y-3 border border-dashed border-white/10 rounded-xl">
                <Film className="w-10 h-10 text-white/20" />
                <p className="text-xs text-white/50 max-w-sm">
                  Click <strong>Generate Video Storyboard</strong> to create shot lists, script timing, and editing instructions.
                </p>
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}
