"use client";

import React from "react";
import { motion } from "framer-motion";
import { siteConfig } from "@/config/site";

export default function TrustedBy() {
  return (
    <section className="py-12 border-y border-white/5 bg-[#0C0C0C]/50 overflow-hidden relative">
      {/* Visual background fade on edges */}
      <div className="absolute top-0 bottom-0 left-0 w-24 bg-gradient-to-r from-[#0F0F0F] to-transparent z-10 pointer-events-none" />
      <div className="absolute top-0 bottom-0 right-0 w-24 bg-gradient-to-l from-[#0F0F0F] to-transparent z-10 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        <p className="text-[10px] md:text-xs font-semibold text-center uppercase tracking-[0.2em] text-white/40 mb-8">
          {siteConfig.trustedBy.title}
        </p>

        {/* Ticker Row */}
        <div className="flex w-full overflow-hidden">
          <motion.div
            animate={{
              x: [0, -1000],
            }}
            transition={{
              ease: "linear",
              duration: 25,
              repeat: Infinity,
            }}
            className="flex gap-20 whitespace-nowrap pr-20"
          >
            {/* Render Twice for Loop */}
            {[...siteConfig.trustedBy.brands, ...siteConfig.trustedBy.brands, ...siteConfig.trustedBy.brands].map((brand, idx) => (
              <div
                key={idx}
                className="flex items-center justify-center text-lg md:text-xl font-black tracking-widest text-white/20 hover:text-white/60 transition-colors duration-300 cursor-default"
              >
                {brand.logo}
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
