"use client";

import React, { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Portfolio from "@/components/Portfolio";
import ContactModal from "@/components/ContactModal";
import { Sparkles, Award } from "lucide-react";

export default function PortfolioPage() {
  const [isContactOpen, setIsContactOpen] = useState(false);

  return (
    <div className="relative min-h-screen bg-[#0F0F0F] text-white selection:bg-purple-500/30 selection:text-white">
      <Navbar onOpenContact={() => setIsContactOpen(true)} />

      <section className="pt-36 pb-12 px-6 max-w-7xl mx-auto text-center">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-300 text-xs font-semibold uppercase tracking-wider mb-6">
          <Award className="w-4 h-4 text-blue-400" />
          <span>Verified Case Studies & Client Work</span>
        </div>

        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6">
          Work That <br />
          <span className="bg-gradient-to-r from-blue-400 via-purple-300 to-pink-400 bg-clip-text text-transparent">
            Commands Attention & Gets Results
          </span>
        </h1>

        <p className="text-lg text-white/70 max-w-2xl mx-auto font-normal">
          Explore our portfolio of video editing, Instagram Reels, viral ad campaigns, and digital marketing projects.
        </p>
      </section>

      {/* Existing Portfolio Showcase */}
      <Portfolio onOpenContact={() => setIsContactOpen(true)} />

      <Footer onOpenContact={() => setIsContactOpen(true)} />
      <ContactModal isOpen={isContactOpen} onClose={() => setIsContactOpen(false)} />
    </div>
  );
}
