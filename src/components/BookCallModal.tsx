"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Calendar, ExternalLink } from "lucide-react";
import { siteConfig } from "@/config/site";

interface BookCallModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function BookCallModal({ isOpen, onClose }: BookCallModalProps) {
  const { calUsername, calEventSlug } = siteConfig.contact;
  const calUrl =
    calUsername
      ? `https://cal.com/${calUsername}/${calEventSlug}?embed=true&theme=dark&layout=month_view`
      : null;

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#0F0F0F]/80 backdrop-blur-md"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: "spring", duration: 0.5 }}
            className="relative w-full max-w-2xl glass rounded-2xl overflow-hidden border border-white/10 shadow-2xl z-10 bg-[#161616]/95 flex flex-col"
            style={{ maxHeight: "90vh" }}
          >
            {/* Glow */}
            <div className="absolute -top-24 -right-24 w-48 h-48 bg-blue-500/20 rounded-full blur-3xl pointer-events-none" />

            {/* Header */}
            <div className="flex justify-between items-center p-6 border-b border-white/5 flex-shrink-0">
              <div>
                <h3 className="text-xl font-bold text-white font-sans">
                  Book a Discovery Strategy Call
                </h3>
                <p className="text-xs text-white/50 mt-1">
                  Free 15-minute alignment call with a NUVIXO expert.
                </p>
              </div>
              <button
                onClick={onClose}
                aria-label="Close"
                className="text-white/60 hover:text-white p-2 rounded-full hover:bg-white/5 transition-all duration-200"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Cal.com embed or setup placeholder */}
            <div className="flex-1 overflow-hidden" style={{ minHeight: "520px" }}>
              {calUrl ? (
                <iframe
                  id="cal-booking-iframe"
                  src={calUrl}
                  title="Book a Discovery Strategy Call"
                  width="100%"
                  height="100%"
                  frameBorder="0"
                  style={{ minHeight: "520px", border: "none", background: "transparent" }}
                  allow="camera; microphone; fullscreen"
                />
              ) : (
                /* Setup placeholder shown until cal.com username is configured */
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex flex-col items-center justify-center h-full py-16 px-8 text-center gap-6"
                >
                  <div className="w-20 h-20 rounded-2xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center">
                    <Calendar className="w-10 h-10 text-blue-400" />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-white mb-2">
                      Cal.com Not Configured Yet
                    </h4>
                    <p className="text-sm text-white/50 max-w-sm leading-relaxed">
                      Create your free scheduling page at{" "}
                      <a
                        href="https://cal.com"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-400 hover:text-blue-300 underline underline-offset-2"
                      >
                        cal.com
                      </a>
                      , then add your username and event slug to{" "}
                      <code className="text-white/70 text-xs bg-white/5 px-1.5 py-0.5 rounded">
                        site.ts
                      </code>
                      .
                    </p>
                  </div>

                  <div className="w-full max-w-xs bg-white/5 border border-white/10 rounded-xl p-4 text-left space-y-2">
                    <p className="text-xs font-semibold text-white/70 uppercase tracking-wider">
                      In site.ts, set:
                    </p>
                    <pre className="text-xs text-blue-300 leading-relaxed">
{`calUsername: "your-username",
calEventSlug: "discovery-call",`}
                    </pre>
                  </div>

                  <a
                    href="https://cal.com/signup"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 bg-white hover:bg-white/90 text-black text-sm font-semibold px-6 py-3 rounded-xl transition-all duration-300"
                  >
                    <span>Create Free Cal.com Account</span>
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </motion.div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
