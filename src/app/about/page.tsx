"use client";

import React, { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ContactModal from "@/components/ContactModal";
import { Sparkles, Bot, Layers, Video, ShieldCheck } from "lucide-react";

export default function AboutPage() {
  const [isContactOpen, setIsContactOpen] = useState(false);

  return (
    <div className="relative min-h-screen bg-[#0F0F0F] text-white selection:bg-purple-500/30 selection:text-white">
      <Navbar onOpenContact={() => setIsContactOpen(true)} />

      <section className="pt-36 pb-16 px-6 max-w-7xl mx-auto">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-300 text-xs font-semibold uppercase tracking-wider mb-6">
          <Sparkles className="w-4 h-4 text-purple-400" />
          <span>About Nuvixo</span>
        </div>

        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-8">
          Combining Creative Mastery <br />
          <span className="bg-gradient-to-r from-blue-400 via-purple-300 to-pink-400 bg-clip-text text-transparent">
            With AI Software Automation
          </span>
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 text-white/70 leading-relaxed text-base">
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-white">Our Mission</h2>
            <p>
              At Nuvixo, our mission is to empower brands, creators, and agency partners to create content that commands attention in today's fast-moving digital environment.
            </p>
            <p>
              We bridge the gap between AI software efficiency and human creative storytelling. Whether you use our AI Content Studio to script reels or partner with our editing team to produce 4K videos, Nuvixo provides end-to-end media execution.
            </p>
          </div>

          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-white">Why Nuvixo?</h2>
            <div className="space-y-4">
              <div className="flex items-start gap-3 p-4 rounded-xl bg-white/5 border border-white/10">
                <Bot className="w-6 h-6 text-purple-400 shrink-0 mt-1" />
                <div>
                  <h3 className="font-bold text-white text-sm">Built-in AI Platform</h3>
                  <p className="text-xs text-white/60">Generate viral hooks, marketing strategies, and video briefs in seconds.</p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-4 rounded-xl bg-white/5 border border-white/10">
                <Video className="w-6 h-6 text-blue-400 shrink-0 mt-1" />
                <div>
                  <h3 className="font-bold text-white text-sm">Professional Video Editors</h3>
                  <p className="text-xs text-white/60">Dedicated human editors handling color grading, sound design, and pacing.</p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-4 rounded-xl bg-white/5 border border-white/10">
                <ShieldCheck className="w-6 h-6 text-emerald-400 shrink-0 mt-1" />
                <div>
                  <h3 className="font-bold text-white text-sm">Transparent & Authentic</h3>
                  <p className="text-xs text-white/60">Honest deliverables, verified work, and direct communication.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer onOpenContact={() => setIsContactOpen(true)} />
      <ContactModal isOpen={isContactOpen} onClose={() => setIsContactOpen(false)} />
    </div>
  );
}
