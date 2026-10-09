"use client";

import React, { useState } from "react";
import {
  Sparkles,
  Copy,
  Check,
  RotateCcw,
  Calendar,
  Download,
  Bookmark,
  FileText,
  Send,
  AlertCircle,
  Bot,
} from "lucide-react";

export default function AIContentStudio() {
  const [formData, setFormData] = useState({
    brandName: "Nuvixo",
    industry: "Digital Agency & Media",
    productService: "Video Editing & Content Creation",
    targetAudience: "Creators, Founders & E-commerce Brands",
    platform: "Instagram",
    format: "Hooks & Reel Script",
    tone: "Engaging & Direct",
    goal: "Growth & Follower Acquisition",
    language: "English",
    extraNotes: "Include high retention 3-second hook variations and CTA.",
  });

  const [loading, setLoading] = useState(false);
  const [generatedContent, setGeneratedContent] = useState<string>("");
  const [isCopied, setIsCopied] = useState(false);
  const [isSaved, setIsSaved] = useState(false);
  const [addedToCalendar, setAddedToCalendar] = useState(false);
  const [source, setSource] = useState<string>("");

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setIsCopied(false);
    setIsSaved(false);
    setAddedToCalendar(false);

    try {
      const res = await fetch("/api/ai/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "content-studio",
          inputs: formData,
        }),
      });

      const data = await res.json();
      if (data.success) {
        setGeneratedContent(typeof data.data === "string" ? data.data : JSON.stringify(data.data, null, 2));
        setSource(data.source);
      } else {
        setGeneratedContent(data.data || "Failed to generate content.");
      }
    } catch (err: any) {
      console.error(err);
      setGeneratedContent("Error calling AI service. Check network or API configuration.");
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(generatedContent);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  const handleDownload = () => {
    const element = document.createElement("a");
    const file = new Blob([generatedContent], { type: "text/plain" });
    element.href = URL.createObjectURL(file);
    element.download = `${formData.brandName.toLowerCase()}-ai-content.txt`;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="space-y-2">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/15 border border-purple-500/30 text-purple-300 text-xs font-semibold">
          <Sparkles className="w-3.5 h-3.5 text-purple-400" />
          <span>Claude 3.5 AI Engine</span>
        </div>
        <h1 className="text-3xl font-extrabold text-white">AI Content Studio</h1>
        <p className="text-white/60 text-sm">
          Generate viral video scripts, high-retention hooks, captions, ad copy, and social media content tailored for your brand.
        </p>
      </div>

      {/* Main Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Inputs Form (5 Cols) */}
        <form onSubmit={handleGenerate} className="lg:col-span-5 glass p-6 rounded-3xl border border-white/10 space-y-4">
          <h2 className="text-sm uppercase font-extrabold tracking-wider text-purple-400">Content Parameters</h2>

          <div className="space-y-1">
            <label className="text-xs font-semibold text-white/70">Brand / Business Name</label>
            <input
              type="text"
              required
              value={formData.brandName}
              onChange={(e) => setFormData({ ...formData, brandName: e.target.value })}
              className="w-full bg-zinc-900 border border-white/15 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-purple-500"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1">
              <label className="text-xs font-semibold text-white/70">Target Platform</label>
              <select
                value={formData.platform}
                onChange={(e) => setFormData({ ...formData, platform: e.target.value })}
                className="w-full bg-zinc-900 border border-white/15 rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none focus:border-purple-500"
              >
                <option value="Instagram">Instagram</option>
                <option value="YouTube">YouTube</option>
                <option value="LinkedIn">LinkedIn</option>
                <option value="Facebook">Facebook</option>
                <option value="Website">Website</option>
              </select>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-white/70">Content Format</label>
              <select
                value={formData.format}
                onChange={(e) => setFormData({ ...formData, format: e.target.value })}
                className="w-full bg-zinc-900 border border-white/15 rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none focus:border-purple-500"
              >
                <option value="Hooks & Reel Script">Hooks & Reel Script</option>
                <option value="YouTube Video Outline">YouTube Video Outline</option>
                <option value="Captions & Hashtags">Captions & Hashtags</option>
                <option value="Headline & Hooks">Headlines & Hooks</option>
                <option value="Advertising Copy">Advertising Copy</option>
                <option value="Email Draft">Email Newsletter Draft</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1">
              <label className="text-xs font-semibold text-white/70">Tone of Voice</label>
              <select
                value={formData.tone}
                onChange={(e) => setFormData({ ...formData, tone: e.target.value })}
                className="w-full bg-zinc-900 border border-white/15 rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none focus:border-purple-500"
              >
                <option value="Engaging & Direct">Engaging & Direct</option>
                <option value="Professional & Authoritative">Professional & Authoritative</option>
                <option value="Casual & Viral">Casual & Viral</option>
                <option value="Storytelling & Inspiring">Storytelling & Inspiring</option>
              </select>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-white/70">Campaign Goal</label>
              <select
                value={formData.goal}
                onChange={(e) => setFormData({ ...formData, goal: e.target.value })}
                className="w-full bg-zinc-900 border border-white/15 rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none focus:border-purple-500"
              >
                <option value="Growth & Follower Acquisition">Growth & Reach</option>
                <option value="Lead Generation & Sales">Lead Generation</option>
                <option value="Brand Positioning">Brand Authority</option>
              </select>
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-semibold text-white/70">Target Audience</label>
            <input
              type="text"
              value={formData.targetAudience}
              onChange={(e) => setFormData({ ...formData, targetAudience: e.target.value })}
              className="w-full bg-zinc-900 border border-white/15 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-purple-500"
            />
          </div>

          <div className="space-y-1">
            <label className="text-xs font-semibold text-white/70">Additional Context / Instructions</label>
            <textarea
              rows={3}
              value={formData.extraNotes}
              onChange={(e) => setFormData({ ...formData, extraNotes: e.target.value })}
              className="w-full bg-zinc-900 border border-white/15 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-purple-500 resize-none"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 px-4 rounded-xl bg-gradient-to-r from-purple-600 via-indigo-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg shadow-purple-600/20 transition-all"
          >
            <Sparkles className="w-4 h-4" />
            <span>{loading ? "Generating Content..." : "Generate AI Content"}</span>
          </button>
        </form>

        {/* Right Output Display (7 Cols) */}
        <div className="lg:col-span-7 glass p-6 rounded-3xl border border-white/10 flex flex-col justify-between space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-white/10">
            <div className="flex items-center gap-2">
              <Bot className="w-4 h-4 text-purple-400" />
              <span className="text-xs font-bold text-white">Generated AI Output</span>
              {source && (
                <span className="text-[10px] px-2 py-0.5 rounded bg-purple-500/20 text-purple-300 font-mono">
                  {source}
                </span>
              )}
            </div>

            {generatedContent && (
              <div className="flex items-center gap-2">
                <button
                  onClick={handleCopy}
                  className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-white/80 hover:text-white transition-all text-xs flex items-center gap-1.5"
                  title="Copy to clipboard"
                >
                  {isCopied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                  <span>{isCopied ? "Copied" : "Copy"}</span>
                </button>

                <button
                  onClick={handleDownload}
                  className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-white/80 hover:text-white transition-all text-xs flex items-center gap-1.5"
                  title="Download file"
                >
                  <Download className="w-4 h-4" />
                  <span>Download</span>
                </button>
              </div>
            )}
          </div>

          {/* Textarea Output Editor */}
          <div className="flex-1 min-h-[360px] relative">
            {loading ? (
              <div className="absolute inset-0 flex flex-col items-center justify-center space-y-3 bg-black/40 rounded-xl">
                <Sparkles className="w-8 h-8 text-purple-400 animate-spin" />
                <p className="text-xs text-purple-300 font-semibold">Crafting high-retention content with Claude 3.5 AI...</p>
              </div>
            ) : generatedContent ? (
              <textarea
                value={generatedContent}
                onChange={(e) => setGeneratedContent(e.target.value)}
                className="w-full h-full min-h-[360px] bg-zinc-950/80 border border-white/10 rounded-xl p-4 text-xs font-mono text-white/90 focus:outline-none focus:border-purple-500/50 resize-y leading-relaxed"
              />
            ) : (
              <div className="h-full min-h-[360px] flex flex-col items-center justify-center text-center p-8 space-y-3 border border-dashed border-white/10 rounded-xl">
                <FileText className="w-10 h-10 text-white/20" />
                <p className="text-xs text-white/50 max-w-sm">
                  Fill out the parameters on the left and click <strong>Generate AI Content</strong> to produce hooks, scripts, and captions.
                </p>
              </div>
            )}
          </div>

          {/* Action Footer */}
          {generatedContent && (
            <div className="pt-3 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setIsSaved(true)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium flex items-center gap-1.5 transition-all ${
                    isSaved ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/30" : "bg-white/5 hover:bg-white/10 text-white/80"
                  }`}
                >
                  <Bookmark className="w-3.5 h-3.5" />
                  <span>{isSaved ? "Saved To Projects" : "Save Project"}</span>
                </button>

                <button
                  onClick={() => setAddedToCalendar(true)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium flex items-center gap-1.5 transition-all ${
                    addedToCalendar ? "bg-blue-500/20 text-blue-300 border border-blue-500/30" : "bg-white/5 hover:bg-white/10 text-white/80"
                  }`}
                >
                  <Calendar className="w-3.5 h-3.5" />
                  <span>{addedToCalendar ? "Added To Calendar" : "Add To Calendar"}</span>
                </button>
              </div>

              <button
                onClick={handleGenerate}
                className="px-3.5 py-1.5 rounded-lg bg-purple-500/20 hover:bg-purple-500/30 text-purple-300 text-xs font-semibold flex items-center gap-1.5 transition-all border border-purple-500/30"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Regenerate</span>
              </button>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
