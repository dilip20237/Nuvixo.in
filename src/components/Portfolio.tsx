"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Play, ArrowUpRight, X, ExternalLink } from "lucide-react";
import { siteConfig } from "@/config/site";

interface PortfolioProps {
  onOpenContact: () => void;
}

// Instagram SVG icon (official gradient brand icon)
const InstagramIcon = () => (
  <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-white" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
  </svg>
);

const categories = ["All", "Reels", "YouTube", "Ads", "Branding"];

interface ProjectType {
  id: number;
  title: string;
  category: string;
  image: string;
  duration: string;
  views: string;
  link?: string;
}

export default function Portfolio({ onOpenContact }: PortfolioProps) {
  const [activeFilter, setActiveFilter] = useState("All");
  const [selectedVideo, setSelectedVideo] = useState<ProjectType | null>(null);

  const filteredProjects = siteConfig.portfolio.projects.filter((project) => {
    if (activeFilter === "All") return true;
    return project.category === activeFilter;
  });

  const handleCardClick = (project: ProjectType) => {
    if (project.link) {
      // Has a link (Instagram, YouTube, etc.) → open in new tab
      window.open(project.link, "_blank", "noopener,noreferrer");
    } else {
      // No link → open modal with showreel
      setSelectedVideo(project);
    }
  };

  const isInstagram = (project: ProjectType) =>
    project.link?.includes("instagram.com");

  return (
    <section id="work" className="py-24 bg-[#0F0F0F] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative z-10">

        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div className="space-y-4">
            <span className="text-[10px] md:text-xs font-semibold uppercase tracking-[0.2em] text-blue-500">
              {siteConfig.portfolio.subtitle}
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold tracking-tight">
              {siteConfig.portfolio.title}
            </h2>
          </div>

          {/* Filter Buttons */}
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveFilter(category)}
                className={`relative px-4 py-2 text-xs font-semibold uppercase tracking-wider rounded-lg transition-all duration-300 ${activeFilter === category ? "text-black" : "text-white/60 hover:text-white"
                  }`}
              >
                {activeFilter === category && (
                  <motion.div
                    layoutId="activeFilterBg"
                    className="absolute inset-0 bg-white rounded-lg -z-10"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Portfolio Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                className="group relative cursor-pointer"
                onClick={() => handleCardClick(project)}
              >
                {/* Thumbnail Card */}
                <div className="relative aspect-video w-full rounded-2xl glass overflow-hidden border border-white/5 group-hover:border-white/15 transition-all duration-500">
                  {/* Decorative Gradient Background */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${project.image} opacity-70 group-hover:opacity-60 transition-all duration-500 flex items-center justify-center`}>
                    {/* Simulated Screen Grid */}
                    <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-[size:16px_16px]" />
                  </div>

                  {/* Play Button Indicator */}
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 bg-white text-black rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 scale-90 group-hover:scale-100 transition-all duration-300 z-20 shadow-xl">
                    {isInstagram(project) ? (
                      <ExternalLink className="w-5 h-5 text-black" />
                    ) : (
                      <Play className="w-5 h-5 fill-black ml-0.5 text-black" />
                    )}
                  </div>

                  {/* Category Badge */}
                  <div className="absolute top-4 left-4 z-20 flex items-center gap-1.5">
                    <span className="px-2.5 py-1 bg-black/60 border border-white/10 backdrop-blur-md rounded-md text-[10px] font-bold uppercase tracking-wider text-white">
                      {project.category}
                    </span>
                    {/* Instagram Badge — only shown for IG Reels */}
                    {isInstagram(project) && (
                      <span
                        className="flex items-center gap-1 px-2 py-1 rounded-md text-[10px] font-bold text-white backdrop-blur-md"
                        style={{ background: "linear-gradient(45deg,#f09433,#e6683c,#dc2743,#cc2366,#bc1888)" }}
                      >
                        <InstagramIcon />
                        Reel
                      </span>
                    )}
                  </div>

                  {/* Duration Badge */}
                  <div className="absolute top-4 right-4 z-20">
                    <span className="px-2 py-1 bg-black/60 backdrop-blur-md rounded-md text-[10px] font-semibold text-white/90">
                      {project.duration}
                    </span>
                  </div>

                  {/* Views metric */}
                  <div className="absolute bottom-4 right-4 z-20 bg-blue-500/90 text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
                    {project.views} Views
                  </div>

                  {/* "Opens on Instagram" hint */}
                  {isInstagram(project) && (
                    <div className="absolute bottom-4 left-4 z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <span className="text-[10px] text-white/70 bg-black/60 backdrop-blur-md px-2 py-1 rounded-md">
                        Opens on Instagram ↗
                      </span>
                    </div>
                  )}
                </div>

                {/* Info Text */}
                <div className="mt-4 flex justify-between items-start">
                  <div>
                    <h3 className="text-base font-bold text-white group-hover:text-blue-400 transition-colors duration-300">
                      {project.title}
                    </h3>
                    <p className="text-xs text-white/50 mt-1 uppercase tracking-wider">
                      {project.category}
                    </p>
                  </div>
                  <div className="p-2 bg-white/5 border border-white/5 rounded-full text-white/60 group-hover:text-white group-hover:bg-white/10 transition-all duration-300">
                    <ArrowUpRight className="w-4 h-4" />
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* View More CTA */}
        <div className="mt-16 text-center">
          <button
            onClick={onOpenContact}
            className="glass hover:bg-white hover:text-black hover:border-white text-white text-xs font-bold uppercase tracking-wider py-4 px-8 rounded-xl transition-all duration-300 inline-flex items-center gap-2"
          >
            <span>View More Projects</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Video Modal Popup (for YouTube / embeddable videos only) */}
      <AnimatePresence>
        {selectedVideo && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedVideo(null)}
              className="absolute inset-0 bg-black/95 backdrop-blur-md"
            />
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="relative w-full max-w-4xl aspect-video bg-zinc-950 rounded-2xl overflow-hidden border border-white/10 z-10 shadow-2xl"
            >
              <button
                onClick={() => setSelectedVideo(null)}
                className="absolute top-4 right-4 z-20 bg-black/60 hover:bg-black text-white p-2 rounded-full border border-white/10 transition-all duration-200"
              >
                <X className="w-5 h-5" />
              </button>
              <iframe
                className="w-full h-full"
                src={selectedVideo.link || siteConfig.hero.videoShowreelUrl}
                title={selectedVideo.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
              <div className="absolute bottom-0 left-0 right-0 bg-[#0F0F0F]/90 backdrop-blur-sm border-t border-white/5 p-4 flex flex-col items-start gap-1 z-10">
                <span className="text-[10px] font-bold text-blue-500 uppercase tracking-widest">{selectedVideo.category} Project</span>
                <h4 className="text-sm font-bold text-white">{selectedVideo.title}</h4>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </section>
  );
}
