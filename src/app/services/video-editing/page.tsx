"use client";

import React, { useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ContactModal from "@/components/ContactModal";
import { Video, CheckCircle2, ArrowRight, Bot, Sparkles, Film, Award, Clock } from "lucide-react";

export default function VideoEditingServicePage() {
  const [isContactOpen, setIsContactOpen] = useState(false);

  return (
    <div className="relative min-h-screen bg-[#0F0F0F] text-white selection:bg-blue-500/30 selection:text-white">
      <Navbar onOpenContact={() => setIsContactOpen(true)} />

      <section className="relative pt-36 pb-20 px-6 max-w-7xl mx-auto">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-300 text-xs font-semibold uppercase tracking-wider mb-6">
          <Video className="w-4 h-4 text-blue-400" />
          <span>Agency Service — Video Editing</span>
        </div>

        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6">
          High-Impact Video Editing <br />
          <span className="bg-gradient-to-r from-blue-400 via-cyan-300 to-indigo-400 bg-clip-text text-transparent">
            That Commands Viewer Attention
          </span>
        </h1>

        <p className="text-lg text-white/70 max-w-3xl font-normal leading-relaxed mb-8">
          Turn your raw video clips into polished, high-retention content. From fast-paced Reels & Shorts to long-form YouTube masterpieces, we combine cinematic cuts with AI-assisted script storyboarding.
        </p>

        <div className="flex flex-wrap gap-4">
          <button
            onClick={() => setIsContactOpen(true)}
            className="bg-blue-600 hover:bg-blue-500 text-white font-bold px-8 py-4 rounded-xl transition-all shadow-xl shadow-blue-600/20 flex items-center gap-2"
          >
            <span>Request Video Editing</span>
            <ArrowRight className="w-4 h-4" />
          </button>
          <Link
            href="/dashboard/video-studio"
            className="glass hover:bg-white/10 text-white font-semibold px-8 py-4 rounded-xl border border-white/15 flex items-center gap-2"
          >
            <Bot className="w-5 h-5 text-purple-400" />
            <span>Plan In AI Video Studio</span>
          </Link>
        </div>
      </section>

      {/* Breakdown */}
      <section className="max-w-7xl mx-auto px-6 pb-24 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <div className="glass p-8 rounded-2xl border border-white/10 space-y-4">
          <Film className="w-8 h-8 text-blue-400" />
          <h3 className="text-xl font-bold">Short-Form Vertical Content</h3>
          <p className="text-white/60 text-sm">Optimized for Instagram Reels, YouTube Shorts & TikTok. Fast cuts, subtitles, sound effects, and custom visual graphics.</p>
        </div>

        <div className="glass p-8 rounded-2xl border border-white/10 space-y-4">
          <Award className="w-8 h-8 text-purple-400" />
          <h3 className="text-xl font-bold">YouTube Long-Form Editing</h3>
          <p className="text-white/60 text-sm">Comprehensive narrative editing, sound design, color grading, B-roll integration, and clickable thumbnail suggestions.</p>
        </div>

        <div className="glass p-8 rounded-2xl border border-white/10 space-y-4">
          <Clock className="w-8 h-8 text-pink-400" />
          <h3 className="text-xl font-bold">Ad Creatives & Promo Videos</h3>
          <p className="text-white/60 text-sm">High-converting direct response video ads designed to maximize click-through rate and audience engagement.</p>
        </div>
      </section>

      <Footer onOpenContact={() => setIsContactOpen(true)} />
      <ContactModal isOpen={isContactOpen} onClose={() => setIsContactOpen(false)} defaultService="Video Editing" />
    </div>
  );
}
