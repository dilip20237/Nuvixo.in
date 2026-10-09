"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Sparkles,
  Bot,
  Video,
  Calendar,
  Zap,
  Target,
  Users,
  BarChart3,
  Plus,
  ArrowUpRight,
  Clock,
  CheckCircle2,
  AlertCircle,
  FileText,
  ChevronRight,
} from "lucide-react";
import { initialCalendar, initialLeads, initialWorkflows, initialProjects } from "@/lib/store";

export default function DashboardOverview() {
  const [calendarItems] = useState(initialCalendar);
  const [leads] = useState(initialLeads);
  const [workflows] = useState(initialWorkflows);
  const [projects] = useState(initialProjects);

  return (
    <div className="space-y-8">
      {/* Header Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-gradient-to-r from-purple-950/40 via-blue-950/30 to-zinc-950 p-6 md:p-8 rounded-3xl border border-purple-500/20 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl pointer-events-none" />

        <div className="space-y-2 z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/15 border border-purple-500/30 text-purple-300 text-[10px] uppercase font-bold tracking-wider">
            <Sparkles className="w-3.5 h-3.5 text-purple-400" />
            <span>Nuvixo AI Marketing Command Center</span>
          </div>
          <h1 className="text-2xl md:text-4xl font-extrabold text-white">Welcome to Nuvixo Studio</h1>
          <p className="text-white/60 text-xs md:text-sm max-w-xl">
            Create AI marketing content, generate 30-day strategies, plan video storyboards, and manage your agency deliverables.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 z-10">
          <Link
            href="/dashboard/studio"
            className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 text-white font-bold px-5 py-3 rounded-xl text-xs uppercase tracking-wider flex items-center gap-2 transition-all shadow-lg shadow-purple-600/20"
          >
            <Sparkles className="w-4 h-4" />
            <span>Generate Content</span>
          </Link>
          <Link
            href="/dashboard/video-studio"
            className="glass hover:bg-white/10 text-white font-bold px-5 py-3 rounded-xl text-xs uppercase tracking-wider flex items-center gap-2 transition-all border border-white/10"
          >
            <Video className="w-4 h-4 text-blue-400" />
            <span>Video Studio</span>
          </Link>
        </div>
      </div>

      {/* Demo Data Notice */}
      <div className="p-3.5 rounded-xl bg-blue-500/10 border border-blue-500/20 text-xs text-blue-300 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <AlertCircle className="w-4 h-4 text-blue-400 shrink-0" />
          <span>Demo Data Mode Active. Connect live CRM, Calendar & Anthropic Claude API key in Settings to sync live business metrics.</span>
        </div>
        <Link href="/dashboard/settings" className="font-bold underline hover:text-white shrink-0 ml-2">
          Settings →
        </Link>
      </div>

      {/* Quick Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <div className="glass p-5 rounded-2xl border border-white/10 space-y-2">
          <div className="flex items-center justify-between text-white/50 text-xs">
            <span className="font-semibold uppercase tracking-wider">Scheduled Content</span>
            <Calendar className="w-4 h-4 text-blue-400" />
          </div>
          <p className="text-3xl font-extrabold text-white">{calendarItems.length} Posts</p>
          <p className="text-[11px] text-emerald-400 font-medium">Next scheduled for Oct 12</p>
        </div>

        <div className="glass p-5 rounded-2xl border border-white/10 space-y-2">
          <div className="flex items-center justify-between text-white/50 text-xs">
            <span className="font-semibold uppercase tracking-wider">Active Leads</span>
            <Users className="w-4 h-4 text-purple-400" />
          </div>
          <p className="text-3xl font-extrabold text-white">{leads.length} Enquiries</p>
          <p className="text-[11px] text-purple-300 font-medium">1 Qualified, 1 Proposal Sent</p>
        </div>

        <div className="glass p-5 rounded-2xl border border-white/10 space-y-2">
          <div className="flex items-center justify-between text-white/50 text-xs">
            <span className="font-semibold uppercase tracking-wider">Automated Workflows</span>
            <Zap className="w-4 h-4 text-yellow-400" />
          </div>
          <p className="text-3xl font-extrabold text-white">{workflows.filter((w) => w.isActive).length} Active</p>
          <p className="text-[11px] text-white/60">Lead follow-up & content automation</p>
        </div>

        <div className="glass p-5 rounded-2xl border border-white/10 space-y-2">
          <div className="flex items-center justify-between text-white/50 text-xs">
            <span className="font-semibold uppercase tracking-wider">Agency Projects</span>
            <Video className="w-4 h-4 text-pink-400" />
          </div>
          <p className="text-3xl font-extrabold text-white">{projects.length} Active</p>
          <p className="text-[11px] text-pink-300 font-medium">Reels batch at 75% progress</p>
        </div>
      </div>

      {/* Main Grid: Left Column (AI Apps & Calendar), Right Column (Leads & Workflows) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column (8 cols) */}
        <div className="lg:col-span-8 space-y-8">
          
          {/* Quick AI Tools Cards */}
          <div className="space-y-4">
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-purple-400" />
              <span>AI Software Tools</span>
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Link href="/dashboard/studio" className="glass p-5 rounded-2xl border border-purple-500/20 hover:border-purple-500/50 transition-all group space-y-3">
                <div className="p-3 rounded-xl bg-purple-500/10 border border-purple-500/20 text-purple-400 w-fit group-hover:scale-110 transition-transform">
                  <Sparkles className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-white group-hover:text-purple-300">AI Content Studio</h3>
                  <p className="text-xs text-white/60 mt-1">Hooks, scripts, captions, hashtags & ad copy.</p>
                </div>
                <span className="text-[11px] text-purple-400 font-semibold flex items-center gap-1 pt-1">
                  Launch App <ChevronRight className="w-3.5 h-3.5" />
                </span>
              </Link>

              <Link href="/dashboard/strategist" className="glass p-5 rounded-2xl border border-blue-500/20 hover:border-blue-500/50 transition-all group space-y-3">
                <div className="p-3 rounded-xl bg-blue-500/10 border border-blue-500/20 text-blue-400 w-fit group-hover:scale-110 transition-transform">
                  <Bot className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-white group-hover:text-blue-300">AI Marketing Strategist</h3>
                  <p className="text-xs text-white/60 mt-1">Generate 11-step 30-day marketing plans.</p>
                </div>
                <span className="text-[11px] text-blue-400 font-semibold flex items-center gap-1 pt-1">
                  Create Strategy <ChevronRight className="w-3.5 h-3.5" />
                </span>
              </Link>

              <Link href="/dashboard/video-studio" className="glass p-5 rounded-2xl border border-pink-500/20 hover:border-pink-500/50 transition-all group space-y-3">
                <div className="p-3 rounded-xl bg-pink-500/10 border border-pink-500/20 text-pink-400 w-fit group-hover:scale-110 transition-transform">
                  <Video className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-white group-hover:text-pink-300">AI Video Studio</h3>
                  <p className="text-xs text-white/60 mt-1">Scene storyboards & video editing briefs.</p>
                </div>
                <span className="text-[11px] text-pink-400 font-semibold flex items-center gap-1 pt-1">
                  Open Studio <ChevronRight className="w-3.5 h-3.5" />
                </span>
              </Link>
            </div>
          </div>

          {/* Scheduled Content Calendar Widget */}
          <div className="glass p-6 rounded-2xl border border-white/10 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-bold text-white flex items-center gap-2">
                <Calendar className="w-5 h-5 text-blue-400" />
                <span>Upcoming Scheduled Content</span>
              </h2>
              <Link href="/dashboard/calendar" className="text-xs font-semibold text-blue-400 hover:underline">
                View Calendar →
              </Link>
            </div>

            <div className="space-y-3">
              {calendarItems.map((item) => (
                <div key={item.id} className="p-4 rounded-xl bg-white/5 border border-white/5 flex items-center justify-between gap-4">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] uppercase font-bold px-2 py-0.5 rounded bg-blue-500/20 text-blue-300">
                        {item.platform}
                      </span>
                      <span className="text-[10px] uppercase font-bold px-2 py-0.5 rounded bg-white/10 text-white/70">
                        {item.type}
                      </span>
                      <span className="text-xs text-white/50">{item.date}</span>
                    </div>
                    <p className="text-sm font-semibold text-white">{item.title}</p>
                  </div>

                  <span
                    className={`text-xs font-bold px-3 py-1 rounded-full ${
                      item.status === "Scheduled"
                        ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/30"
                        : "bg-yellow-500/20 text-yellow-300 border border-yellow-500/30"
                    }`}
                  >
                    {item.status}
                  </span>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Right Column (4 cols) */}
        <div className="lg:col-span-4 space-y-8">
          
          {/* Recent Leads Widget */}
          <div className="glass p-6 rounded-2xl border border-white/10 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-bold text-white flex items-center gap-2">
                <Users className="w-5 h-5 text-purple-400" />
                <span>Recent Enquiries / Leads</span>
              </h2>
              <Link href="/dashboard/crm" className="text-xs font-semibold text-purple-400 hover:underline">
                CRM →
              </Link>
            </div>

            <div className="space-y-3">
              {leads.map((lead) => (
                <div key={lead.id} className="p-3.5 rounded-xl bg-white/5 border border-white/5 space-y-1">
                  <div className="flex items-center justify-between">
                    <p className="text-xs font-bold text-white">{lead.name}</p>
                    <span className="text-[10px] px-2 py-0.5 rounded bg-purple-500/20 text-purple-300 font-medium">
                      {lead.status}
                    </span>
                  </div>
                  <p className="text-[11px] text-white/60">{lead.company} • {lead.service}</p>
                  <p className="text-[10px] text-white/40">{lead.email}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Active Workflows Widget */}
          <div className="glass p-6 rounded-2xl border border-white/10 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-bold text-white flex items-center gap-2">
                <Zap className="w-5 h-5 text-yellow-400" />
                <span>Active Workflows</span>
              </h2>
              <Link href="/dashboard/automation" className="text-xs font-semibold text-yellow-400 hover:underline">
                Automation →
              </Link>
            </div>

            <div className="space-y-2.5">
              {workflows.map((wf) => (
                <div key={wf.id} className="p-3 rounded-xl bg-white/5 border border-white/5 flex items-center justify-between">
                  <div>
                    <p className="text-xs font-semibold text-white">{wf.name}</p>
                    <p className="text-[10px] text-white/50">Trigger: {wf.trigger}</p>
                  </div>
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" title="Workflow Active" />
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
