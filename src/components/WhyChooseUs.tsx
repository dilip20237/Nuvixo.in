"use client";

import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { CheckCircle, Layers, Film, Play, Sparkles } from "lucide-react";
import { siteConfig } from "@/config/site";

export default function WhyChooseUs() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="py-24 bg-[#0C0C0C] relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/3 right-10 w-[400px] h-[400px] bg-blue-500/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div ref={ref} className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Left Column (Content) */}
          <div className="lg:col-span-6 space-y-8">
            <div className="space-y-4">
              <span className="text-[10px] md:text-xs font-semibold uppercase tracking-[0.2em] text-blue-500">
                {siteConfig.whyChooseUs.subtitle}
              </span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold tracking-tight">
                {siteConfig.whyChooseUs.title}
              </h2>
              <p className="text-sm md:text-base text-white/50 leading-relaxed">
                {siteConfig.whyChooseUs.description}
              </p>
            </div>

            {/* Checklist */}
            <div className="space-y-6">
              {siteConfig.whyChooseUs.benefits.map((benefit, index) => (
                <motion.div
                  key={benefit.title}
                  initial={{ opacity: 0, x: -30 }}
                  animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="flex items-start gap-4"
                >
                  <div className="mt-1 bg-blue-500/10 border border-blue-500/30 p-1.5 rounded-lg text-blue-400">
                    <CheckCircle className="w-5 h-5" />
                  </div>
                  <div className="space-y-1">
                    <h4 className="text-lg font-bold text-white">{benefit.title}</h4>
                    <p className="text-sm text-white/50 leading-relaxed">{benefit.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right Column (Video Timeline Editor Graphic Mockup) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-6 w-full flex justify-center"
          >
            <div className="w-full aspect-[4/3] glass rounded-3xl p-6 border border-white/10 relative overflow-hidden flex flex-col justify-between shadow-2xl">
              
              {/* Decorative timeline elements */}
              <div className="flex items-center justify-between border-b border-white/5 pb-4 mb-4">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500" />
                  <div className="w-3 h-3 rounded-full bg-green-500" />
                  <span className="text-[10px] font-bold text-white/30 uppercase tracking-widest ml-2">{siteConfig.name} EDITOR V1</span>
                </div>
                <div className="flex items-center gap-1 bg-white/5 border border-white/10 px-2 py-1 rounded-md text-[10px] text-white/50">
                  <Sparkles className="w-3 h-3 text-blue-400" />
                  <span>AI Rendering Engine</span>
                </div>
              </div>

              {/* Main Graphic Center */}
              <div className="flex-1 bg-[#090909] rounded-xl border border-white/5 p-4 flex flex-col justify-between relative overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(#ffffff04_1px,transparent_1px)] [background-size:12px_12px]" />
                
                {/* Media frame */}
                <div className="relative aspect-video w-full max-w-sm mx-auto rounded-lg overflow-hidden border border-white/5 flex items-center justify-center bg-[#151515] shadow-lg">
                  <div className="absolute top-2 left-2 bg-black/60 text-[8px] font-bold text-white/80 px-1.5 py-0.5 rounded uppercase tracking-widest">PREVIEW</div>
                  <Play className="w-10 h-10 text-white/80 fill-white/20 transition-all duration-300 hover:scale-110" />
                </div>

                {/* Simulated Tracks */}
                <div className="space-y-2 mt-4 relative z-10">
                  
                  {/* Track 1: Video Track */}
                  <div className="flex gap-2 items-center text-[10px]">
                    <div className="w-10 text-white/40 font-mono text-[9px] uppercase">Video</div>
                    <div className="flex-1 h-6 bg-blue-500/20 border border-blue-500/30 rounded-md flex items-center justify-between px-3 text-blue-400">
                      <span>Clip_01_Startup_Intro.mp4</span>
                      <Film className="w-3.5 h-3.5" />
                    </div>
                  </div>

                  {/* Track 2: Audio Track */}
                  <div className="flex gap-2 items-center text-[10px]">
                    <div className="w-10 text-white/40 font-mono text-[9px] uppercase">Audio</div>
                    <div className="flex-grow h-6 bg-purple-500/20 border border-purple-500/30 rounded-md flex items-center justify-between px-3 text-purple-400">
                      <span>Cinematic_SFX_Track.wav</span>
                      <Layers className="w-3.5 h-3.5" />
                    </div>
                    <div className="w-12 h-6 bg-purple-500/10 border border-purple-500/20 rounded-md" />
                  </div>
                </div>
              </div>

            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
