"use client";

import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ArrowRight } from "lucide-react";
import * as LucideIcons from "lucide-react";
import { siteConfig } from "@/config/site";

interface ServicesProps {
  onOpenContact: () => void;
}

export default function Services({ onOpenContact }: ServicesProps) {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });

  // Map icon strings to components
  const serviceItems = siteConfig.services.items.map((item) => {
    const IconComponent = (LucideIcons as any)[item.icon] || LucideIcons.HelpCircle;
    return {
      ...item,
      icon: IconComponent,
    };
  });

  return (
    <section id="services" className="py-24 relative overflow-hidden bg-[#0F0F0F]">
      {/* Glow Effects */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[400px] h-[400px] bg-blue-500/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-[350px] h-[350px] bg-purple-500/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <span className="text-[10px] md:text-xs font-semibold uppercase tracking-[0.2em] text-blue-500">
            {siteConfig.services.subtitle}
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold tracking-tight">
            {siteConfig.services.title}
          </h2>
          <p className="text-sm md:text-base text-white/50">
            {siteConfig.services.description}
          </p>
        </div>

        {/* Cards Grid */}
        <div
          ref={containerRef}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {serviceItems.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                className="group relative flex flex-col justify-between p-8 rounded-2xl glass hover:border-white/15 transition-all duration-500 hover:shadow-2xl hover:shadow-blue-500/5"
              >
                {/* Radial glow background on hover */}
                <div className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl pointer-events-none -z-10`} />

                <div className="space-y-6">
                  {/* Icon Card */}
                  <div className="w-12 h-12 bg-white/5 border border-white/10 rounded-xl flex items-center justify-center text-white group-hover:text-blue-400 group-hover:border-blue-500/30 group-hover:bg-blue-500/5 transition-all duration-300">
                    <Icon className="w-5 h-5" />
                  </div>

                  {/* Info */}
                  <div className="space-y-3">
                    <h3 className="text-xl font-bold text-white group-hover:text-blue-400 transition-colors duration-300">
                      {service.title}
                    </h3>
                    <p className="text-sm text-white/60 leading-relaxed">
                      {service.description}
                    </p>
                  </div>

                  {/* Bullet Offerings */}
                  <ul className="space-y-2 pt-4 border-t border-white/5">
                    {service.bullets.map((bullet) => (
                      <li key={bullet} className="flex items-center gap-2 text-xs text-white/50 group-hover:text-white/70 transition-all">
                        <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* CTA Link */}
                <div className="pt-8 mt-auto">
                  <button
                    onClick={onOpenContact}
                    className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-white hover:text-blue-400 transition-colors group/btn"
                  >
                    <span>Learn More</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover/btn:translate-x-1" />
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
