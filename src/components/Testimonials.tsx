"use client";

import React, { useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { siteConfig } from "@/config/site";

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % siteConfig.testimonials.items.length);
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + siteConfig.testimonials.items.length) % siteConfig.testimonials.items.length);
  };

  return (
    <section className="py-24 bg-[#0C0C0C] relative overflow-hidden">
      {/* Background radial glow */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[450px] h-[450px] bg-purple-500/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <span className="text-[10px] md:text-xs font-semibold uppercase tracking-[0.2em] text-blue-500">
            {siteConfig.testimonials.subtitle}
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold tracking-tight">
            {siteConfig.testimonials.title}
          </h2>
          <p className="text-sm md:text-base text-white/50">
            {siteConfig.testimonials.description}
          </p>
        </div>

        {/* Desktop Grid Layout */}
        <div
          ref={containerRef}
          className="hidden md:grid grid-cols-3 gap-8"
        >
          {siteConfig.testimonials.items.map((t, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="glass p-8 rounded-2xl border border-white/5 relative flex flex-col justify-between hover:border-white/10 transition-all duration-300"
            >
              <Quote className="absolute top-6 right-6 w-8 h-8 text-white/[0.03] pointer-events-none" />
              
              <div className="space-y-6">
                {/* Rating stars */}
                <div className="flex gap-1">
                  {[...Array(t.stars)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-blue-500 text-blue-500" />
                  ))}
                </div>

                {/* Quote */}
                <p className="text-sm text-white/80 leading-relaxed font-normal italic">
                  "{t.quote}"
                </p>
              </div>

              {/* Author Info */}
              <div className="flex items-center gap-4 mt-8 pt-6 border-t border-white/5">
                <div className="w-10 h-10 rounded-full bg-blue-500/10 border border-blue-500/30 flex items-center justify-center text-blue-400 font-bold text-sm">
                  {t.avatar}
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white">{t.author}</h4>
                  <p className="text-xs text-white/40">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Mobile Slider Layout */}
        <div className="md:hidden flex flex-col items-center">
          <div className="w-full glass p-8 rounded-2xl border border-white/5 relative flex flex-col justify-between min-h-[250px]">
            <Quote className="absolute top-6 right-6 w-8 h-8 text-white/[0.03] pointer-events-none" />
            
            <div className="space-y-6">
              {/* Rating stars */}
              <div className="flex gap-1">
                {[...Array(siteConfig.testimonials.items[activeIndex].stars)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-blue-500 text-blue-500" />
                ))}
              </div>

              {/* Quote */}
              <p className="text-sm text-white/80 leading-relaxed font-normal italic">
                "{siteConfig.testimonials.items[activeIndex].quote}"
              </p>
            </div>

            {/* Author Info */}
            <div className="flex items-center gap-4 mt-8 pt-6 border-t border-white/5">
              <div className="w-10 h-10 rounded-full bg-blue-500/10 border border-blue-500/30 flex items-center justify-center text-blue-400 font-bold text-sm">
                {siteConfig.testimonials.items[activeIndex].avatar}
              </div>
              <div className="text-left">
                <h4 className="text-sm font-bold text-white">{siteConfig.testimonials.items[activeIndex].author}</h4>
                <p className="text-xs text-white/40">{siteConfig.testimonials.items[activeIndex].role}</p>
              </div>
            </div>
          </div>

          {/* Slider Pagination Controls */}
          <div className="flex items-center gap-4 mt-6">
            <button
              onClick={handlePrev}
              className="p-3 bg-white/5 hover:bg-white/10 rounded-full border border-white/10 text-white/80 hover:text-white transition-all"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <div className="flex gap-1.5">
              {siteConfig.testimonials.items.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setActiveIndex(index)}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    activeIndex === index ? "w-6 bg-blue-500" : "bg-white/20"
                  }`}
                />
              ))}
            </div>
            <button
              onClick={handleNext}
              className="p-3 bg-white/5 hover:bg-white/10 rounded-full border border-white/10 text-white/80 hover:text-white transition-all"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>
    </section>
  );
}
