"use client";

import React, { useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ContactModal from "@/components/ContactModal";
import BookCallModal from "@/components/BookCallModal";
import { Video, Megaphone, PenTool, ArrowRight, CheckCircle2, Sparkles, Bot, Layers, Zap } from "lucide-react";
import { motion } from "framer-motion";

export default function ServicesPage() {
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [isBookOpen, setIsBookOpen] = useState(false);
  const [selectedService, setSelectedService] = useState<string | null>(null);

  const handleServiceClick = (serviceTitle: string) => {
    setSelectedService(serviceTitle);
    setIsContactOpen(true);
  };

  return (
    <div className="relative min-h-screen bg-[#0F0F0F] text-white selection:bg-purple-500/30 selection:text-white">
      <Navbar onOpenContact={() => setIsContactOpen(true)} />

      {/* Hero Header */}
      <section className="relative pt-36 pb-20 px-6 max-w-7xl mx-auto text-center">
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-purple-600/10 rounded-full blur-[140px] pointer-events-none" />

        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-300 text-xs font-semibold uppercase tracking-wider mb-6">
          <Sparkles className="w-3.5 h-3.5 text-purple-400" />
          <span>Professional Agency Services + AI Automation</span>
        </motion.div>

        <motion.h1 initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6">
          Services That Scale Your <br />
          <span className="bg-gradient-to-r from-blue-400 via-purple-300 to-pink-400 bg-clip-text text-transparent">
            Brand Attention & Growth
          </span>
        </motion.h1>

        <motion.p initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="text-lg text-white/70 max-w-3xl mx-auto font-normal">
          We combine human creative mastery with AI-powered marketing software to deliver high-impact video editing, digital marketing campaigns, and viral content creation.
        </motion.p>
      </section>

      {/* Services Grid */}
      <section className="max-w-7xl mx-auto px-6 pb-24 space-y-16">
        
        {/* Service 1: Video Editing */}
        <div id="video-editing" className="glass rounded-3xl p-8 md:p-12 border border-blue-500/20 relative overflow-hidden grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="absolute top-0 right-0 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
          
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 text-blue-400 text-xs uppercase font-bold tracking-wider px-3 py-1 bg-blue-500/10 rounded-full border border-blue-500/20">
              <Video className="w-4 h-4" /> Dedicated Service 01
            </div>

            <h2 className="text-3xl md:text-4xl font-extrabold text-white">Video Editing</h2>
            
            <p className="text-white/70 text-base leading-relaxed">
              Professional video editing that turns raw footage into engaging, high-retention content tailored for vertical video platforms and YouTube.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2">
              {[
                "Instagram Reels & YouTube Shorts",
                "Long-form YouTube Editing",
                "Promotional & Advertising Videos",
                "Subtitles, Captions & Sound Design",
                "Color Grading & Fast Pacing",
                "AI-assisted Storyboard Workflows",
              ].map((item, idx) => (
                <div key={idx} className="flex items-center gap-2.5 text-sm text-white/80">
                  <CheckCircle2 className="w-4 h-4 text-blue-400 shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>

            <div className="pt-4 flex flex-wrap gap-4">
              <Link
                href="/services/video-editing"
                className="bg-blue-600 hover:bg-blue-500 text-white font-bold px-6 py-3.5 rounded-xl text-sm transition-all flex items-center gap-2 shadow-lg shadow-blue-600/20"
              >
                <span>Request Video Editing</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/dashboard/video-studio"
                className="glass hover:bg-white/10 text-white font-medium px-6 py-3.5 rounded-xl text-sm border border-white/10 flex items-center gap-2"
              >
                <Bot className="w-4 h-4 text-purple-400" />
                <span>Open AI Video Studio</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 bg-zinc-950 p-6 rounded-2xl border border-white/10 space-y-4">
            <h3 className="text-sm uppercase font-bold text-white/50 tracking-wider">Deliverables Included</h3>
            <ul className="space-y-3 text-xs text-white/80">
              <li className="p-3 bg-white/5 rounded-lg border border-white/5">✓ Export-ready 4K / 1080p MP4 files</li>
              <li className="p-3 bg-white/5 rounded-lg border border-white/5">✓ Multiple Hook variations for testing</li>
              <li className="p-3 bg-white/5 rounded-lg border border-white/5">✓ Revisions based on selected package</li>
              <li className="p-3 bg-white/5 rounded-lg border border-white/5">✓ Project source files & audio stems</li>
            </ul>
          </div>
        </div>

        {/* Service 2: Digital Marketing */}
        <div id="digital-marketing" className="glass rounded-3xl p-8 md:p-12 border border-purple-500/20 relative overflow-hidden grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="absolute top-0 right-0 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />

          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 text-purple-400 text-xs uppercase font-bold tracking-wider px-3 py-1 bg-purple-500/10 rounded-full border border-purple-500/20">
              <Megaphone className="w-4 h-4" /> Dedicated Service 02
            </div>

            <h2 className="text-3xl md:text-4xl font-extrabold text-white">Digital Marketing</h2>

            <p className="text-white/70 text-base leading-relaxed">
              Data-driven marketing strategies that increase reach, optimize audience engagement, and build predictable business growth funnels.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2">
              {[
                "Social Media Marketing & Management",
                "Growth Strategy & Campaign Planning",
                "Audience & Competitor Research",
                "SEO Planning & Content Distribution",
                "Ad Campaign Strategy & Creatives",
                "AI-assisted Analytics & Reporting",
              ].map((item, idx) => (
                <div key={idx} className="flex items-center gap-2.5 text-sm text-white/80">
                  <CheckCircle2 className="w-4 h-4 text-purple-400 shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>

            <div className="pt-4 flex flex-wrap gap-4">
              <Link
                href="/services/digital-marketing"
                className="bg-purple-600 hover:bg-purple-500 text-white font-bold px-6 py-3.5 rounded-xl text-sm transition-all flex items-center gap-2 shadow-lg shadow-purple-600/20"
              >
                <span>Build My Marketing Strategy</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/dashboard/strategist"
                className="glass hover:bg-white/10 text-white font-medium px-6 py-3.5 rounded-xl text-sm border border-white/10 flex items-center gap-2"
              >
                <Bot className="w-4 h-4 text-purple-400" />
                <span>Try AI Strategist Tool</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 bg-zinc-950 p-6 rounded-2xl border border-white/10 space-y-4">
            <h3 className="text-sm uppercase font-bold text-white/50 tracking-wider">Strategy Deliverables</h3>
            <ul className="space-y-3 text-xs text-white/80">
              <li className="p-3 bg-white/5 rounded-lg border border-white/5">✓ 30-Day Content & Channel Roadmap</li>
              <li className="p-3 bg-white/5 rounded-lg border border-white/5">✓ Target Audience & Positioning Brief</li>
              <li className="p-3 bg-white/5 rounded-lg border border-white/5">✓ Campaign Ad Copy & Creative Angles</li>
              <li className="p-3 bg-white/5 rounded-lg border border-white/5">✓ Weekly KPI Execution Dashboard</li>
            </ul>
          </div>
        </div>

        {/* Service 3: Content Creation */}
        <div id="content-creation" className="glass rounded-3xl p-8 md:p-12 border border-pink-500/20 relative overflow-hidden grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="absolute top-0 right-0 w-80 h-80 bg-pink-500/10 rounded-full blur-3xl pointer-events-none" />

          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 text-pink-400 text-xs uppercase font-bold tracking-wider px-3 py-1 bg-pink-500/10 rounded-full border border-pink-500/20">
              <PenTool className="w-4 h-4" /> Dedicated Service 03
            </div>

            <h2 className="text-3xl md:text-4xl font-extrabold text-white">Content Creation</h2>

            <p className="text-white/70 text-base leading-relaxed">
              High-retention video scripts, viral hook ideas, social media captions, and full monthly content calendars powered by AI and human polish.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2">
              {[
                "Content Ideas & Topic Research",
                "High-Retention Hooks & Storytelling",
                "Short-Form & YouTube Video Scripts",
                "Social Media Captions & Copywriting",
                "Monthly Content Calendars",
                "AI First Drafts with Human Review",
              ].map((item, idx) => (
                <div key={idx} className="flex items-center gap-2.5 text-sm text-white/80">
                  <CheckCircle2 className="w-4 h-4 text-pink-400 shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>

            <div className="pt-4 flex flex-wrap gap-4">
              <Link
                href="/services/content-creation"
                className="bg-pink-600 hover:bg-pink-500 text-white font-bold px-6 py-3.5 rounded-xl text-sm transition-all flex items-center gap-2 shadow-lg shadow-pink-600/20"
              >
                <span>Create My Content</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/dashboard/studio"
                className="glass hover:bg-white/10 text-white font-medium px-6 py-3.5 rounded-xl text-sm border border-white/10 flex items-center gap-2"
              >
                <Bot className="w-4 h-4 text-purple-400" />
                <span>Open AI Content Studio</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 bg-zinc-950 p-6 rounded-2xl border border-white/10 space-y-4">
            <h3 className="text-sm uppercase font-bold text-white/50 tracking-wider">Content Deliverables</h3>
            <ul className="space-y-3 text-xs text-white/80">
              <li className="p-3 bg-white/5 rounded-lg border border-white/5">✓ Script drafts & visual direction</li>
              <li className="p-3 bg-white/5 rounded-lg border border-white/5">✓ Platform-optimized captions & hashtags</li>
              <li className="p-3 bg-white/5 rounded-lg border border-white/5">✓ Monthly Content Calendar schedule</li>
              <li className="p-3 bg-white/5 rounded-lg border border-white/5">✓ Ad Briefs & Copywriting Assets</li>
            </ul>
          </div>
        </div>

      </section>

      {/* Footer & Modals */}
      <Footer onOpenContact={() => setIsContactOpen(true)} />
      <ContactModal isOpen={isContactOpen} onClose={() => setIsContactOpen(false)} defaultService={selectedService || undefined} />
      <BookCallModal isOpen={isBookOpen} onClose={() => setIsBookOpen(false)} />
    </div>
  );
}
