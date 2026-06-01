"use client";

import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { siteConfig } from "@/config/site";

export default function Process() {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });

  return (
    <section className="py-24 relative overflow-hidden bg-[#0C0C0C]">
      {/* Background radial glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-blue-500/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-20 space-y-4">
          <span className="text-[10px] md:text-xs font-semibold uppercase tracking-[0.2em] text-blue-500">
            {siteConfig.process.subtitle}
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold tracking-tight">
            {siteConfig.process.title}
          </h2>
          <p className="text-sm md:text-base text-white/50">
            {siteConfig.process.description}
          </p>
        </div>

        {/* Process Timeline Grid */}
        <div
          ref={containerRef}
          className="relative grid grid-cols-1 md:grid-cols-4 gap-12"
        >
          {/* Animated Connecting Line for Desktop */}
          <div className="hidden md:block absolute top-[44px] left-[10%] right-[10%] h-0.5 bg-white/10 -z-10">
            <motion.div
              initial={{ scaleX: 0 }}
              animate={isInView ? { scaleX: 1 } : { scaleX: 0 }}
              transition={{ duration: 1.2, ease: "easeInOut" }}
              className="h-full bg-gradient-to-r from-blue-500 via-purple-500 to-blue-500 origin-left"
            />
          </div>

          {siteConfig.process.steps.map((step, index) => (
            <motion.div
              key={step.num}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="flex flex-col items-center md:items-start text-center md:text-left space-y-6 group"
            >
              {/* Step Circle Counter */}
              <div className="relative">
                <div className="w-20 h-20 rounded-full bg-zinc-900 border-2 border-white/10 flex items-center justify-center text-xl font-bold font-mono transition-all duration-300 group-hover:border-blue-500 group-hover:bg-blue-500/5 group-hover:text-blue-400 group-hover:scale-105 z-10">
                  {step.num}
                </div>
                {/* Glow ring */}
                <div className="absolute inset-0 rounded-full bg-blue-500/20 blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
              </div>

              {/* Step Text Info */}
              <div className="space-y-3">
                <h3 className="text-xl font-bold text-white group-hover:text-blue-400 transition-colors duration-300">
                  {step.title}
                </h3>
                <p className="text-sm text-white/50 leading-relaxed">
                  {step.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
