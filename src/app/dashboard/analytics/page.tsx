"use client";

import React from "react";
import { BarChart3, AlertCircle, TrendingUp, Users, Calendar, Video } from "lucide-react";

export default function AnalyticsDashboard() {
  return (
    <div className="space-y-8">
      <div className="space-y-1">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/15 border border-blue-500/30 text-blue-300 text-xs font-semibold">
          <BarChart3 className="w-3.5 h-3.5 text-blue-400" />
          <span>Performance Reporting</span>
        </div>
        <h1 className="text-3xl font-extrabold text-white">Analytics & Growth Dashboard</h1>
        <p className="text-white/60 text-sm">Monitor content production metrics, enquiry lead funnels, and workflow completion.</p>
      </div>

      <div className="p-4 rounded-xl bg-blue-500/10 border border-blue-500/20 text-xs text-blue-300 flex items-center gap-2">
        <AlertCircle className="w-4 h-4 text-blue-400 shrink-0" />
        <span>Live platform API credentials (Google Analytics / Meta Ads) not connected yet. Showing demo platform metrics.</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="glass p-6 rounded-3xl border border-white/10 space-y-3">
          <span className="text-xs uppercase font-bold text-white/50">Content Production</span>
          <p className="text-4xl font-extrabold text-white">42 Assets</p>
          <p className="text-xs text-emerald-400 font-medium">↑ 18% vs last month</p>
        </div>

        <div className="glass p-6 rounded-3xl border border-white/10 space-y-3">
          <span className="text-xs uppercase font-bold text-white/50">Enquiry Lead Funnel</span>
          <p className="text-4xl font-extrabold text-white">14 Enquiries</p>
          <p className="text-xs text-purple-300 font-medium">35% Conversion Rate</p>
        </div>

        <div className="glass p-6 rounded-3xl border border-white/10 space-y-3">
          <span className="text-xs uppercase font-bold text-white/50">Workflow Success Rate</span>
          <p className="text-4xl font-extrabold text-white">98.4%</p>
          <p className="text-xs text-blue-400 font-medium">113 total runs logged</p>
        </div>
      </div>
    </div>
  );
}
