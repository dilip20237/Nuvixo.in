"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Play, Sparkles, X, ArrowUpRight, Video, Megaphone, PenTool, Bot, Layers, TrendingUp } from "lucide-react";
import { siteConfig } from "@/config/site";

interface HeroProps {
  onOpenContact?: () => void;
  onOpenBook?: () => void;
}

export default function Hero({ onOpenContact, onOpenBook }: HeroProps) {
  const [showVideo, setShowVideo] = useState(false);

  return (
    <section id="home" className="relative min-h-screen pt-32 pb-20 flex flex-col justify-center overflow-hidden">
      {/* Background glow animations */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-tr from-blue-600/15 via-purple-600/15 to-transparent rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-[350px] h-[350px] bg-purple-500/10 rounded-full blur-[120px] pointer-events-none" />

      {/* Grid Pattern Background */}
      <div className="absolute inset-0 bg-[radial-gradient(#ffffff0a_1px,transparent_1px)] [background-size:20px_20px] pointer-events-none opacity-70" />

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center z-10">
        
        {/* Left Column (Content) */}
        <div className="lg:col-span-7 space-y-8 text-left">
          
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-gradient-to-r from-blue-500/10 via-purple-500/10 to-blue-500/10 border border-purple-500/30 text-xs font-semibold text-purple-300 shadow-lg shadow-purple-500/5"
          >
            <Sparkles className="w-4 h-4 text-purple-400 animate-pulse" />
            <span>AI Marketing Software + Expert Agency Services</span>
          </motion.div>

          {/* Master Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-5xl md:text-6xl xl:text-7xl font-extrabold tracking-tight leading-[1.08]"
          >
            Turn Ideas Into <br className="hidden md:inline" />
            <span className="bg-gradient-to-r from-white via-blue-200 to-purple-400 bg-clip-text text-transparent">
              Growth With AI.
            </span>
          </motion.h1>

          {/* Master Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg md:text-xl text-white/70 max-w-2xl font-normal leading-relaxed"
          >
            Nuvixo combines AI-powered marketing tools with expert video editing, digital marketing, and content creation to help businesses create, publish, and grow.
          </motion.p>

          {/* 3 Master CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-wrap gap-4 pt-2"
          >
            <Link
              href="/dashboard"
              className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white font-bold px-7 py-4 rounded-xl transition-all duration-300 transform hover:scale-[1.02] shadow-xl shadow-purple-600/20 flex items-center gap-2"
            >
              <Bot className="w-5 h-5" />
              <span>Start Creating</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>

            <Link
              href="/services"
              className="glass hover:bg-white/10 text-white font-semibold px-7 py-4 rounded-xl transition-all duration-300 border border-white/15 hover:border-white/30 transform hover:scale-[1.02] flex items-center gap-2"
            >
              <Layers className="w-5 h-5 text-blue-400" />
              <span>Explore Services</span>
            </Link>

            <button
              onClick={onOpenBook || onOpenContact}
              className="glass hover:bg-white/10 text-white/90 hover:text-white font-semibold px-6 py-4 rounded-xl transition-all duration-300 border border-white/10 hover:border-white/20 transform hover:scale-[1.02] flex items-center gap-2"
            >
              <span>Book a Consultation</span>
            </button>
          </motion.div>

          {/* Key Agency Pillars */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="grid grid-cols-3 gap-4 pt-8 border-t border-white/10"
          >
            <Link href="/services/video-editing" className="group flex items-center gap-3 p-2.5 rounded-xl hover:bg-white/5 transition-all">
              <div className="p-2.5 rounded-lg bg-blue-500/10 border border-blue-500/20 text-blue-400 group-hover:scale-110 transition-transform">
                <Video className="w-4 h-4" />
              </div>
              <div>
                <p className="text-xs font-bold text-white group-hover:text-blue-400 transition-colors">Video Editing</p>
                <p className="text-[10px] text-white/50">Reels, Shorts & YouTube</p>
              </div>
            </Link>

            <Link href="/services/digital-marketing" className="group flex items-center gap-3 p-2.5 rounded-xl hover:bg-white/5 transition-all">
              <div className="p-2.5 rounded-lg bg-purple-500/10 border border-purple-500/20 text-purple-400 group-hover:scale-110 transition-transform">
                <Megaphone className="w-4 h-4" />
              </div>
              <div>
                <p className="text-xs font-bold text-white group-hover:text-purple-400 transition-colors">Digital Marketing</p>
                <p className="text-[10px] text-white/50">Strategy & Campaigns</p>
              </div>
            </Link>

            <Link href="/services/content-creation" className="group flex items-center gap-3 p-2.5 rounded-xl hover:bg-white/5 transition-all">
              <div className="p-2.5 rounded-lg bg-pink-500/10 border border-pink-500/20 text-pink-400 group-hover:scale-110 transition-transform">
                <PenTool className="w-4 h-4" />
              </div>
              <div>
                <p className="text-xs font-bold text-white group-hover:text-pink-400 transition-colors">Content Creation</p>
                <p className="text-[10px] text-white/50">Hooks, Scripts & Ideas</p>
              </div>
            </Link>
          </motion.div>

        </div>

        {/* Right Column (Interactive AI Platform Preview Mockup) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="lg:col-span-5 flex justify-center w-full"
        >
          <div className="relative w-full glass rounded-3xl p-5 border border-purple-500/20 shadow-2xl shadow-purple-900/10 overflow-hidden space-y-4">
            
            {/* Top Bar Header */}
            <div className="flex items-center justify-between pb-3 border-b border-white/10">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500/80" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                <div className="w-3 h-3 rounded-full bg-green-500/80" />
                <span className="text-xs font-semibold text-white/60 ml-2">Nuvixo AI Marketing Platform</span>
              </div>
              <span className="text-[10px] px-2 py-0.5 rounded bg-blue-500/20 text-blue-300 font-mono">v2.4 Live</span>
            </div>

            {/* AI Prompt & Generation Preview */}
            <div className="bg-black/60 rounded-xl p-4 border border-white/10 space-y-3">
              <div className="flex items-center justify-between text-xs text-white/60">
                <span className="flex items-center gap-1.5 text-purple-400 font-medium">
                  <Sparkles className="w-3.5 h-3.5" /> AI Content Studio
                </span>
                <span className="text-[10px] text-white/40">Powered by Claude 3.5</span>
              </div>
              <div className="text-xs font-mono text-white/80 bg-white/5 p-2.5 rounded-lg border border-white/5">
                Input: "Create 3 viral video hooks for a tech SaaS product launch on Instagram Reels."
              </div>

              {/* Output Preview */}
              <div className="space-y-2 pt-1">
                <div className="p-2.5 rounded-lg bg-purple-500/10 border border-purple-500/20 text-xs space-y-1">
                  <span className="text-[10px] uppercase font-bold text-purple-400">Hook #1 (High Retention)</span>
                  <p className="text-white/90 text-xs">"Stop scrolling if you spend more than 3 hours on content creation every week..."</p>
                </div>
                <div className="p-2.5 rounded-lg bg-blue-500/10 border border-blue-500/20 text-xs space-y-1">
                  <span className="text-[10px] uppercase font-bold text-blue-400">Hook #2 (Curiosity)</span>
                  <p className="text-white/90 text-xs">"How we combined AI automation with professional video editors to 5x client reach..."</p>
                </div>
              </div>
            </div>

            {/* Dashboard Quick Stats */}
            <div className="grid grid-cols-2 gap-3">
              <div className="p-3 rounded-xl bg-white/5 border border-white/10 flex items-center justify-between">
                <div>
                  <p className="text-[10px] uppercase font-bold text-white/50">Active Workflows</p>
                  <p className="text-lg font-extrabold text-white">4 Automated</p>
                </div>
                <TrendingUp className="w-5 h-5 text-emerald-400" />
              </div>

              <div className="p-3 rounded-xl bg-white/5 border border-white/10 flex items-center justify-between">
                <div>
                  <p className="text-[10px] uppercase font-bold text-white/50">Calendar Items</p>
                  <p className="text-lg font-extrabold text-white">12 Scheduled</p>
                </div>
                <Link href="/dashboard" className="text-xs font-semibold text-purple-400 hover:text-purple-300">
                  View →
                </Link>
              </div>
            </div>

            {/* Interactive Launch Button */}
            <Link
              href="/dashboard"
              className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all shadow-lg shadow-purple-600/20"
            >
              <Bot className="w-4 h-4" />
              <span>Open Full AI Dashboard</span>
            </Link>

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
