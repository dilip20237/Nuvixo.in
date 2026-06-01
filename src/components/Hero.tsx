"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Play, Sparkles, X } from "lucide-react";
import * as LucideIcons from "lucide-react";
import { siteConfig } from "@/config/site";

interface HeroProps {
  onOpenContact: () => void;
}

export default function Hero({ onOpenContact }: HeroProps) {
  const [showVideo, setShowVideo] = useState(false);

  // Map icon strings to Lucide components dynamically
  const stats = siteConfig.hero.stats.map((stat) => {
    const IconComponent = (LucideIcons as any)[stat.icon] || LucideIcons.HelpCircle;
    return {
      ...stat,
      icon: IconComponent,
    };
  });

  const handleViewWorkClick = (e: React.MouseEvent) => {
    e.preventDefault();
    const element = document.querySelector("#work");
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;
      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  return (
    <section id="home" className="relative min-h-screen pt-32 pb-20 flex flex-col justify-center overflow-hidden">
      {/* Background glow animations */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-blue-500/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-[300px] h-[300px] bg-purple-500/5 rounded-full blur-[100px] pointer-events-none" />

      {/* Grid Pattern Background */}
      <div className="absolute inset-0 bg-[radial-gradient(#ffffff08_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none opacity-60" />

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center z-10">
        
        {/* Left Column (Content) */}
        <div className="lg:col-span-7 space-y-8 text-left">
          
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-medium text-white/80"
          >
            <Sparkles className="w-3.5 h-3.5 text-blue-400" />
            <span>{siteConfig.hero.badge}</span>
          </motion.div>

          {/* Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-5xl md:text-6xl xl:text-7xl font-extrabold tracking-tight leading-[1.05]"
          >
            {siteConfig.hero.titleFirstPart} <br className="hidden md:inline" />
            <span className="bg-gradient-to-r from-white via-white/90 to-blue-500 bg-clip-text text-transparent">
              {siteConfig.hero.titleGradientPart}
            </span>
          </motion.h1>

          {/* Subheading */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg md:text-xl text-white/60 max-w-xl font-normal leading-relaxed"
          >
            {siteConfig.description}
          </motion.p>

          {/* Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-wrap gap-4"
          >
            <button
              onClick={onOpenContact}
              className="bg-white hover:bg-white/95 text-black font-semibold px-8 py-4 rounded-xl transition-all duration-300 transform hover:scale-[1.02] shadow-lg shadow-white/5"
            >
              Get Started
            </button>
            <a
              href="#work"
              onClick={handleViewWorkClick}
              className="glass hover:bg-white/5 text-white font-semibold px-8 py-4 rounded-xl transition-all duration-300 border border-white/10 hover:border-white/20 transform hover:scale-[1.02]"
            >
              View Our Work
            </a>
          </motion.div>

          {/* Statistics Grid */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="grid grid-cols-3 gap-6 pt-10 border-t border-white/5"
          >
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <div key={index} className="space-y-1.5">
                  <div className="flex items-center gap-1.5 text-white/50">
                    <Icon className="w-4 h-4 text-blue-500" />
                    <span className="text-[10px] md:text-xs font-semibold uppercase tracking-wider">{stat.label}</span>
                  </div>
                  <p className="text-2xl md:text-3xl font-extrabold text-white">{stat.value}</p>
                </div>
              );
            })}
          </motion.div>

        </div>

        {/* Right Column (Video Mockup Card) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="lg:col-span-5 flex justify-center w-full"
        >
          <div
            onClick={() => setShowVideo(true)}
            className="relative w-full aspect-[4/5] md:aspect-square lg:aspect-[4/5] glass rounded-3xl p-3 border border-white/10 group cursor-pointer overflow-hidden shadow-2xl transition-all duration-500 hover:border-blue-500/30 hover:shadow-blue-500/5 hover:scale-[1.01]"
          >
            {/* Ambient inner glow */}
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent z-10 opacity-60 group-hover:opacity-40 transition-opacity duration-300" />

            {/* Simulated Frame */}
            <div className="relative w-full h-full rounded-2xl overflow-hidden bg-zinc-900 flex items-center justify-center">
              
              {/* Grid backdrop */}
              <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]" />

              {/* Glowing ring under play button */}
              <div className="absolute w-24 h-24 bg-blue-500/25 rounded-full blur-xl group-hover:scale-125 transition-transform duration-500" />

              {/* Play Button Icon */}
              <div className="relative z-20 w-16 h-16 rounded-full bg-white text-black flex items-center justify-center transition-all duration-300 group-hover:scale-110 shadow-xl">
                <Play className="w-6 h-6 fill-black ml-1 text-black" />
              </div>

              {/* Overlay Content */}
              <div className="absolute bottom-6 left-6 right-6 text-left z-20">
                <p className="text-xs font-semibold text-blue-400 uppercase tracking-wider mb-1">Play Agency Reel</p>
                <h3 className="text-xl font-bold text-white leading-snug">
                  See how we make content stand out
                </h3>
              </div>

              {/* Wave animations inside the mockup card */}
              <div className="absolute -bottom-10 left-0 right-0 h-24 bg-gradient-to-t from-blue-500/10 to-transparent blur-lg opacity-50 pointer-events-none" />
            </div>
          </div>
        </motion.div>

      </div>

      {/* Video Modal Overlay */}
      <AnimatePresence>
        {showVideo && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowVideo(false)}
              className="absolute inset-0 bg-black/90 backdrop-blur-md"
            />
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="relative w-full max-w-4xl aspect-video bg-zinc-950 rounded-2xl overflow-hidden border border-white/10 z-10"
            >
              <button
                onClick={() => setShowVideo(false)}
                className="absolute top-4 right-4 z-20 bg-black/60 hover:bg-black text-white p-2 rounded-full border border-white/10 transition-all duration-200"
              >
                <X className="w-5 h-5" />
              </button>
              
              <iframe
                className="w-full h-full"
                src={siteConfig.hero.videoShowreelUrl}
                title={`${siteConfig.name} Showreel`}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </section>
  );
}
