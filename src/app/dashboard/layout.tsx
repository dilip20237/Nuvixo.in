"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Sparkles,
  Bot,
  Video,
  Calendar,
  Zap,
  Target,
  Users,
  BarChart3,
  FolderKanban,
  Settings,
  Menu,
  X,
  ArrowLeft,
  ShieldCheck,
} from "lucide-react";
import { siteConfig } from "@/config/site";

const sidebarLinks = [
  { name: "Overview", href: "/dashboard", icon: LayoutDashboard },
  { name: "AI Content Studio", href: "/dashboard/studio", icon: Sparkles, badge: "Claude AI" },
  { name: "AI Marketing Strategist", href: "/dashboard/strategist", icon: Bot },
  { name: "AI Video Studio", href: "/dashboard/video-studio", icon: Video },
  { name: "Content Calendar", href: "/dashboard/calendar", icon: Calendar },
  { name: "Automation Studio", href: "/dashboard/automation", icon: Zap },
  { name: "Campaign Manager", href: "/dashboard/campaigns", icon: Target },
  { name: "Leads & CRM", href: "/dashboard/crm", icon: Users },
  { name: "Analytics", href: "/dashboard/analytics", icon: BarChart3 },
  { name: "Projects", href: "/dashboard/projects", icon: FolderKanban },
  { name: "Settings", href: "/dashboard/settings", icon: Settings },
];

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-white flex selection:bg-purple-500/30 selection:text-white">
      {/* Sidebar Desktop */}
      <aside className="hidden lg:flex flex-col w-64 border-r border-white/10 bg-[#0F0F0F]/80 backdrop-blur-md p-5 fixed top-0 bottom-0 left-0 z-30 justify-between">
        <div className="space-y-6">
          {/* Logo & Back to Site */}
          <div className="flex items-center justify-between pb-4 border-b border-white/10">
            <Link href="/" className="flex items-center gap-2">
              <span className="font-black tracking-widest text-lg bg-gradient-to-r from-white via-blue-200 to-purple-400 bg-clip-text text-transparent">
                {siteConfig.name}
              </span>
              <span className="text-[9px] uppercase tracking-widest px-1.5 py-0.5 rounded bg-purple-500/20 text-purple-300 font-bold border border-purple-500/30">
                AI Suite
              </span>
            </Link>

            <Link href="/" className="text-xs text-white/50 hover:text-white p-1 rounded hover:bg-white/5" title="Back to main website">
              <ArrowLeft className="w-4 h-4" />
            </Link>
          </div>

          {/* Navigation Links */}
          <nav className="space-y-1">
            {sidebarLinks.map((link) => {
              const Icon = link.icon;
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                    isActive
                      ? "bg-gradient-to-r from-purple-600/30 to-blue-600/30 border border-purple-500/40 text-white shadow-lg shadow-purple-600/10"
                      : "text-white/60 hover:text-white hover:bg-white/5"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Icon className={`w-4 h-4 ${isActive ? "text-purple-400" : "text-white/50"}`} />
                    <span>{link.name}</span>
                  </div>
                  {link.badge && (
                    <span className="text-[9px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded bg-purple-500/20 text-purple-300 border border-purple-500/30">
                      {link.badge}
                    </span>
                  )}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Bottom User Card / Agency CTA */}
        <div className="pt-4 border-t border-white/10 space-y-3">
          <div className="p-3 rounded-xl bg-purple-500/10 border border-purple-500/20 space-y-1.5">
            <div className="flex items-center gap-2 text-xs font-bold text-purple-300">
              <ShieldCheck className="w-4 h-4 text-purple-400" />
              <span>Agency Pro Connected</span>
            </div>
            <p className="text-[11px] text-white/60">Need custom video editing? Submit a brief directly in Video Studio.</p>
          </div>
        </div>
      </aside>

      {/* Mobile Header Bar */}
      <div className="lg:hidden fixed top-0 left-0 right-0 z-40 bg-[#0F0F0F] border-b border-white/10 px-4 py-3 flex items-center justify-between">
        <Link href="/" className="font-extrabold text-white text-base tracking-wider flex items-center gap-2">
          <span>{siteConfig.name} AI</span>
        </Link>
        <button onClick={() => setMobileOpen(!mobileOpen)} className="p-2 text-white/80 hover:text-white rounded-lg bg-white/5">
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 top-[53px] bg-[#0F0F0F] z-30 p-6 flex flex-col justify-between border-t border-white/10 overflow-y-auto">
          <nav className="space-y-1">
            {sidebarLinks.map((link) => {
              const Icon = link.icon;
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={`flex items-center justify-between px-4 py-3 rounded-xl text-sm font-semibold transition-all ${
                    isActive ? "bg-purple-600/30 text-white border border-purple-500/40" : "text-white/70 hover:bg-white/5"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Icon className="w-5 h-5 text-purple-400" />
                    <span>{link.name}</span>
                  </div>
                </Link>
              );
            })}
          </nav>
        </div>
      )}

      {/* Main Content Workspace */}
      <main className="flex-1 lg:ml-64 pt-16 lg:pt-0 p-6 lg:p-10 min-h-screen">
        {children}
      </main>
    </div>
  );
}
