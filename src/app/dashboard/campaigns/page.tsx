"use client";

import React, { useState } from "react";
import { Target, Plus, Calendar, DollarSign, Activity } from "lucide-react";
import { initialCampaigns, Campaign } from "@/lib/store";

export default function CampaignManager() {
  const [campaigns, setCampaigns] = useState<Campaign[]>(initialCampaigns);

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/15 border border-purple-500/30 text-purple-300 text-xs font-semibold">
            <Target className="w-3.5 h-3.5 text-purple-400" />
            <span>Campaign Management</span>
          </div>
          <h1 className="text-3xl font-extrabold text-white">Campaign Manager</h1>
          <p className="text-white/60 text-sm">Track marketing campaign objectives, channels, budgets, and KPIs.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {campaigns.map((camp) => (
          <div key={camp.id} className="glass p-6 rounded-3xl border border-white/10 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase px-3 py-1 rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/30">
                {camp.status}
              </span>
              <span className="text-xs font-semibold text-white/50">{camp.startDate} - {camp.endDate}</span>
            </div>

            <h3 className="text-xl font-bold text-white">{camp.name}</h3>
            <p className="text-xs text-white/70">{camp.objective}</p>

            <div className="p-3 rounded-xl bg-white/5 border border-white/5 space-y-2 text-xs">
              <div className="flex justify-between text-white/60">
                <span>Budget: <strong>{camp.budget}</strong></span>
                <span>Channels: <strong>{camp.channels.join(", ")}</strong></span>
              </div>
              <div className="grid grid-cols-3 gap-2 pt-1 border-t border-white/5 text-center">
                <div>
                  <p className="text-[10px] text-white/40">Views Goal</p>
                  <p className="font-bold text-white text-xs">{camp.kpis.viewsGoal}</p>
                </div>
                <div>
                  <p className="text-[10px] text-white/40">Leads Goal</p>
                  <p className="font-bold text-white text-xs">{camp.kpis.leadsGoal}</p>
                </div>
                <div>
                  <p className="text-[10px] text-white/40">Conversions</p>
                  <p className="font-bold text-white text-xs">{camp.kpis.conversionsGoal}</p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
