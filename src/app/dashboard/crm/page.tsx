"use client";

import React, { useState } from "react";
import { Users, Search, Plus, Mail, Bot, Check, FileText } from "lucide-react";
import { initialLeads, Lead } from "@/lib/store";

export default function LeadsCRM() {
  const [leads, setLeads] = useState<Lead[]>(initialLeads);
  const [search, setSearch] = useState("");
  const [aiDraft, setAiDraft] = useState<string | null>(null);
  const [activeLead, setActiveLead] = useState<Lead | null>(null);

  const filteredLeads = leads.filter(
    (l) =>
      l.name.toLowerCase().includes(search.toLowerCase()) ||
      l.company.toLowerCase().includes(search.toLowerCase()) ||
      l.email.toLowerCase().includes(search.toLowerCase())
  );

  const handleGenerateFollowup = async (lead: Lead) => {
    setActiveLead(lead);
    setAiDraft("Generating personalized AI email follow-up...");

    try {
      const res = await fetch("/api/ai/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "crm-followup",
          inputs: { leadName: lead.name, company: lead.company, service: lead.service },
        }),
      });

      const data = await res.json();
      setAiDraft(data.data || "Subject: Following up on your Nuvixo video editing enquiry...");
    } catch {
      setAiDraft(`Subject: Nuvixo Video Editing Enquiry — Hi ${lead.name},\n\nFollowing up on your interest in ${lead.service} for ${lead.company}.`);
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/15 border border-purple-500/30 text-purple-300 text-xs font-semibold">
            <Users className="w-3.5 h-3.5 text-purple-400" />
            <span>Built-in Lead CRM</span>
          </div>
          <h1 className="text-3xl font-extrabold text-white">Leads & CRM</h1>
          <p className="text-white/60 text-sm">Manage website enquiries, client status, budget ranges, and AI follow-ups.</p>
        </div>
      </div>

      {/* Search & Filter */}
      <div className="glass p-4 rounded-2xl border border-white/10 flex items-center gap-3">
        <Search className="w-4 h-4 text-white/50" />
        <input
          type="text"
          placeholder="Search by name, company, or email..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="bg-transparent border-none text-xs text-white focus:outline-none w-full"
        />
      </div>

      {/* Leads Table */}
      <div className="glass rounded-3xl border border-white/10 overflow-hidden">
        <table className="w-full text-left text-xs">
          <thead className="bg-white/5 border-b border-white/10 text-white/60 uppercase text-[10px] tracking-wider">
            <tr>
              <th className="p-4">Lead Name</th>
              <th className="p-4">Company</th>
              <th className="p-4">Service</th>
              <th className="p-4">Budget</th>
              <th className="p-4">Status</th>
              <th className="p-4">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {filteredLeads.map((lead) => (
              <tr key={lead.id} className="hover:bg-white/5 transition-all">
                <td className="p-4 font-bold text-white">
                  {lead.name}
                  <p className="text-[10px] text-white/40 font-normal">{lead.email}</p>
                </td>
                <td className="p-4 text-white/80">{lead.company}</td>
                <td className="p-4 text-white/80">{lead.service}</td>
                <td className="p-4 text-white/80 font-mono">{lead.budget}</td>
                <td className="p-4">
                  <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-purple-500/20 text-purple-300 border border-purple-500/30">
                    {lead.status}
                  </span>
                </td>
                <td className="p-4">
                  <button
                    onClick={() => handleGenerateFollowup(lead)}
                    className="px-3 py-1.5 rounded-lg bg-blue-500/20 hover:bg-blue-500/30 text-blue-300 font-semibold text-[11px] flex items-center gap-1.5 transition-all border border-blue-500/30"
                  >
                    <Bot className="w-3.5 h-3.5" />
                    <span>AI Follow-up</span>
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* AI Followup Modal / Drawer */}
      {aiDraft && activeLead && (
        <div className="glass p-6 rounded-3xl border border-blue-500/30 space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Bot className="w-4 h-4 text-blue-400" />
              <span>AI Follow-up Draft for {activeLead.name} ({activeLead.company})</span>
            </h3>
            <button onClick={() => setAiDraft(null)} className="text-xs text-white/50 hover:text-white">
              Close
            </button>
          </div>

          <textarea
            value={aiDraft}
            onChange={(e) => setAiDraft(e.target.value)}
            className="w-full min-h-[160px] bg-zinc-950 border border-white/10 rounded-xl p-4 text-xs font-mono text-white/90 focus:outline-none"
          />

          <p className="text-[10px] text-white/50">Human approval required before sending email to {activeLead.email}.</p>
        </div>
      )}
    </div>
  );
}
