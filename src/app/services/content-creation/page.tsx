"use client";

import React, { useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ContactModal from "@/components/ContactModal";
import { PenTool, CheckCircle2, ArrowRight, Bot, Sparkles, FileText, Calendar } from "lucide-react";

export default function ContentCreationServicePage() {
  const [isContactOpen, setIsContactOpen] = useState(false);

  return (
    <div className="relative min-h-screen bg-[#0F0F0F] text-white selection:bg-pink-500/30 selection:text-white">
      <Navbar onOpenContact={() => setIsContactOpen(true)} />

      <section className="relative pt-36 pb-20 px-6 max-w-7xl mx-auto">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-pink-500/10 border border-pink-500/30 text-pink-300 text-xs font-semibold uppercase tracking-wider mb-6">
          <PenTool className="w-4 h-4 text-pink-400" />
          <span>Agency Service — Content Creation</span>
        </div>

        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6">
          Content Creation That <br />
          <span className="bg-gradient-to-r from-pink-400 via-purple-300 to-blue-400 bg-clip-text text-transparent">
            Resonates & Drives Engagement
          </span>
        </h1>

        <p className="text-lg text-white/70 max-w-3xl font-normal leading-relaxed mb-8">
          Get high-retention video scripts, viral hook concepts, social media captions, brand storytelling, and monthly content calendars tailored to your niche.
        </p>

        <div className="flex flex-wrap gap-4">
          <button
            onClick={() => setIsContactOpen(true)}
            className="bg-pink-600 hover:bg-pink-500 text-white font-bold px-8 py-4 rounded-xl transition-all shadow-xl shadow-pink-600/20 flex items-center gap-2"
          >
            <span>Create My Content</span>
            <ArrowRight className="w-4 h-4" />
          </button>
          <Link
            href="/dashboard/studio"
            className="glass hover:bg-white/10 text-white font-semibold px-8 py-4 rounded-xl border border-white/15 flex items-center gap-2"
          >
            <Bot className="w-5 h-5 text-purple-400" />
            <span>Generate In AI Studio</span>
          </Link>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 pb-24 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <div className="glass p-8 rounded-2xl border border-white/10 space-y-4">
          <Sparkles className="w-8 h-8 text-pink-400" />
          <h3 className="text-xl font-bold">Viral Hook Generation</h3>
          <p className="text-white/60 text-sm">First 3-second hook frameworks designed to halt scrolling and boost viewer retention on vertical video feeds.</p>
        </div>

        <div className="glass p-8 rounded-2xl border border-white/10 space-y-4">
          <FileText className="w-8 h-8 text-blue-400" />
          <h3 className="text-xl font-bold">High-Retention Scriptwriting</h3>
          <p className="text-white/60 text-sm">Full video scripts for Reels, YouTube Shorts, long-form videos, and direct response video advertisements.</p>
        </div>

        <div className="glass p-8 rounded-2xl border border-white/10 space-y-4">
          <Calendar className="w-8 h-8 text-purple-400" />
          <h3 className="text-xl font-bold">Monthly Content Calendars</h3>
          <p className="text-white/60 text-sm">Structured 30-day publishing schedules covering topics, captions, platform formatting, and asset requirements.</p>
        </div>
      </section>

      <Footer onOpenContact={() => setIsContactOpen(true)} />
      <ContactModal isOpen={isContactOpen} onClose={() => setIsContactOpen(false)} defaultService="Content Creation" />
    </div>
  );
}
