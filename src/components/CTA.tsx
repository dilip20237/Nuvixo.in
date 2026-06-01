"use client";

import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Calendar, MessageSquare } from "lucide-react";
import { siteConfig } from "@/config/site";

interface CTAProps {
  onOpenContact: () => void;
  onOpenBook: () => void;
}

export default function CTA({ onOpenContact, onOpenBook }: CTAProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="contact" className="py-28 bg-[#0F0F0F] relative overflow-hidden flex items-center justify-center">
      {/* Massive radial backgrounds */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-500/10 rounded-full blur-[160px] pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-purple-500/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-5xl mx-auto px-6 relative z-10 w-full">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
          transition={{ duration: 0.8 }}
          className="glass rounded-3xl p-12 md:p-16 border border-white/10 text-center relative overflow-hidden flex flex-col items-center"
        >
          {/* Animated background stars pattern */}
          <div className="absolute inset-0 bg-[radial-gradient(#ffffff04_1px,transparent_1px)] [background-size:20px_20px] pointer-events-none" />

          {/* Heading */}
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-white leading-tight max-w-2xl font-sans whitespace-pre-line">
            {siteConfig.cta.title}
          </h2>

          {/* Subtext */}
          <p className="text-sm md:text-base text-white/60 mt-6 max-w-md font-normal leading-relaxed">
            {siteConfig.cta.description}
          </p>

          {/* Interactive buttons */}
          <div className="flex flex-wrap justify-center gap-4 mt-10">
            <button
              onClick={onOpenBook}
              className="bg-white hover:bg-white/95 text-black font-semibold px-8 py-4 rounded-xl transition-all duration-300 transform hover:scale-[1.02] flex items-center gap-2 shadow-lg shadow-white/5"
            >
              <Calendar className="w-4 h-4" />
              <span>Book a Strategy Call</span>
            </button>
            <button
              onClick={onOpenContact}
              className="glass hover:bg-white/5 text-white font-semibold px-8 py-4 rounded-xl transition-all duration-300 border border-white/10 hover:border-white/20 transform hover:scale-[1.02] flex items-center gap-2"
            >
              <MessageSquare className="w-4 h-4 text-blue-400" />
              <span>Contact Us</span>
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
