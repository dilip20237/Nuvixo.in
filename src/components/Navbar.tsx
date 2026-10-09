"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowUpRight, Sparkles, LayoutDashboard } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { siteConfig } from "@/config/site";

interface NavbarProps {
  onOpenContact?: () => void;
}

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Services", href: "/services" },
  { name: "AI Platform", href: "/dashboard" },
  { name: "Portfolio", href: "/portfolio" },
  { name: "Pricing", href: "/pricing" },
  { name: "About", href: "/about" },
];

export default function Navbar({ onOpenContact }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled
          ? "bg-[#0F0F0F]/90 backdrop-blur-md border-b border-white/10 py-3.5"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 text-xl font-black tracking-widest text-white hover:opacity-90 transition-all">
          {siteConfig.logo ? (
            <img src={siteConfig.logo} alt={siteConfig.name} className="h-10 md:h-12 w-auto object-contain" />
          ) : (
            <span className="text-xl font-extrabold tracking-wider bg-gradient-to-r from-white via-blue-200 to-purple-400 bg-clip-text text-transparent">
              {siteConfig.name}
            </span>
          )}
          <span className="hidden sm:inline-block px-2 py-0.5 text-[10px] uppercase font-bold tracking-widest bg-blue-500/20 text-blue-400 border border-blue-500/30 rounded-full">
            AI Platform
          </span>
        </Link>

        {/* Desktop Nav Links */}
        <nav className="hidden md:flex items-center gap-7">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.name}
                href={link.href}
                className={`text-sm transition-colors duration-200 relative group font-medium ${
                  isActive ? "text-white font-semibold" : "text-white/70 hover:text-white"
                }`}
              >
                {link.name}
                <span
                  className={`absolute bottom-0 left-0 h-0.5 bg-gradient-to-r from-blue-500 to-purple-500 transition-all duration-300 ${
                    isActive ? "w-full" : "w-0 group-hover:w-full"
                  }`}
                />
              </Link>
            );
          })}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden md:flex items-center gap-3">
          <Link
            href="/dashboard"
            className="flex items-center gap-1.5 text-xs font-semibold text-purple-300 bg-purple-500/10 border border-purple-500/30 hover:bg-purple-500/20 px-3.5 py-2 rounded-full transition-all"
          >
            <Sparkles className="w-3.5 h-3.5 text-purple-400" />
            <span>Launch Studio</span>
          </Link>

          <button
            onClick={onOpenContact}
            className="bg-white hover:bg-white/90 text-black text-xs font-bold uppercase tracking-wider py-2.5 px-4 rounded-full transition-all duration-300 flex items-center gap-1.5 shadow-lg shadow-white/5"
          >
            <span>Get Started</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Mobile Toggle */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-white hover:text-white/80 p-1.5 transition-all rounded-lg bg-white/5"
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "100vh" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden fixed inset-0 top-[65px] bg-[#0F0F0F] z-30 flex flex-col p-6 border-t border-white/10"
          >
            <div className="flex flex-col gap-5 mt-4">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="text-xl font-bold text-white/85 hover:text-white transition-all py-1 border-b border-white/5"
                >
                  {link.name}
                </Link>
              ))}

              <Link
                href="/dashboard"
                onClick={() => setIsOpen(false)}
                className="mt-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white text-sm font-bold uppercase tracking-wider py-3 px-5 rounded-xl transition-all flex items-center justify-center gap-2"
              >
                <LayoutDashboard className="w-4 h-4" />
                <span>Open AI Dashboard</span>
              </Link>

              <button
                onClick={() => {
                  setIsOpen(false);
                  if (onOpenContact) onOpenContact();
                }}
                className="bg-white text-black text-sm font-bold uppercase tracking-wider py-3 px-5 rounded-xl transition-all flex items-center justify-center gap-1.5"
              >
                <span>Get Started</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
