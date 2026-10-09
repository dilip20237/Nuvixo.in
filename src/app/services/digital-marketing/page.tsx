"use client";

import React, { useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ContactModal from "@/components/ContactModal";
import { Megaphone, CheckCircle2, ArrowRight, Bot, Target, BarChart3, Globe } from "lucide-react";

export default function DigitalMarketingServicePage() {
  const [isContactOpen, setIsContactOpen] = useState(false);

  return (
    <div className="relative min-h-screen bg-[#0F0F0F] text-white selection:bg-purple-500/30 selection:text-white">
      <Navbar onOpenContact={() => setIsContactOpen(true)} />

      <section className="relative pt-36 pb-20 px-6 max-w-7xl mx-auto">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-300 text-xs font-semibold uppercase tracking-wider mb-6">
          <Megaphone className="w-4 h-4 text-purple-400" />
          <span>Agency Service — Digital Marketing</span>
        </div>

        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6">
          Digital Marketing & <br />
          <span className="bg-gradient-to-r from-purple-400 via-pink-300 to-blue-400 bg-clip-text text-transparent">
            Growth Strategy That Converts
          </span>
        </h1>

        <p className="text-lg text-white/70 max-w-3xl font-normal leading-relaxed mb-8">
          Accelerate your brand's growth with data-driven social media marketing, audience positioning, SEO planning, and targeted campaign strategies.
        </p>

        <div className="flex flex-wrap gap-4">
          <button
            onClick={() => setIsContactOpen(true)}
            className="bg-purple-600 hover:bg-purple-500 text-white font-bold px-8 py-4 rounded-xl transition-all shadow-xl shadow-purple-600/20 flex items-center gap-2"
          >
            <span>Build My Marketing Strategy</span>
            <ArrowRight className="w-4 h-4" />
          </button>
          <Link
            href="/dashboard/strategist"
            className="glass hover:bg-white/10 text-white font-semibold px-8 py-4 rounded-xl border border-white/15 flex items-center gap-2"
          >
            <Bot className="w-5 h-5 text-purple-400" />
            <span>Generate Strategy With AI</span>
          </Link>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 pb-24 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <div className="glass p-8 rounded-2xl border border-white/10 space-y-4">
          <Target className="w-8 h-8 text-purple-400" />
          <h3 className="text-xl font-bold">Audience & Market Research</h3>
          <p className="text-white/60 text-sm">Deep competitor analysis, customer avatars, positioning frameworks, and channel prioritization.</p>
        </div>

        <div className="glass p-8 rounded-2xl border border-white/10 space-y-4">
          <BarChart3 className="w-8 h-8 text-blue-400" />
          <h3 className="text-xl font-bold">Social Media Growth Funnels</h3>
          <p className="text-white/60 text-sm">Consistent social media publishing schedules, community engagement, and lead generation workflows.</p>
        </div>

        <div className="glass p-8 rounded-2xl border border-white/10 space-y-4">
          <Globe className="w-8 h-8 text-pink-400" />
          <h3 className="text-xl font-bold">Ad Campaign Planning</h3>
          <p className="text-white/60 text-sm">Creative briefs, copy variations, and strategy roadmaps for paid distribution on social platforms.</p>
        </div>
      </section>

      <Footer onOpenContact={() => setIsContactOpen(true)} />
      <ContactModal isOpen={isContactOpen} onClose={() => setIsContactOpen(false)} defaultService="Digital Marketing" />
    </div>
  );
}
