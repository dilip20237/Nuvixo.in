"use client";

import React, { useState } from "react";
import { Zap, Play, Pause, CheckCircle2, Clock, ShieldCheck, ChevronRight, Activity } from "lucide-react";
import { initialWorkflows, WorkflowItem } from "@/lib/store";

export default function AutomationStudio() {
  const [workflows, setWorkflows] = useState<WorkflowItem[]>(initialWorkflows);

  const toggleWorkflow = (id: string) => {
    setWorkflows(
      workflows.map((wf) => (wf.id === id ? { ...wf, isActive: !wf.isActive } : wf))
    );
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="space-y-2">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-yellow-500/15 border border-yellow-500/30 text-yellow-300 text-xs font-semibold">
          <Zap className="w-3.5 h-3.5 text-yellow-400" />
          <span>Marketing Workflow Engine</span>
        </div>
        <h1 className="text-3xl font-extrabold text-white">Automation Studio</h1>
        <p className="text-white/60 text-sm">
          Automate repetitive marketing workflows, lead follow-ups, content drafting, and approval pipelines safely.
        </p>
      </div>

      {/* Workflows List */}
      <div className="space-y-6">
        {workflows.map((wf) => (
          <div key={wf.id} className="glass p-6 rounded-3xl border border-white/10 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-3 border-b border-white/10">
              <div className="space-y-1">
                <div className="flex items-center gap-3">
                  <h3 className="text-lg font-bold text-white">{wf.name}</h3>
                  <span
                    className={`text-[10px] font-bold uppercase px-2.5 py-0.5 rounded-full ${
                      wf.isActive
                        ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/30"
                        : "bg-white/10 text-white/50"
                    }`}
                  >
                    {wf.isActive ? "Active" : "Paused"}
                  </span>
                </div>
                <p className="text-xs text-yellow-400 font-medium">Trigger: {wf.trigger}</p>
              </div>

              <div className="flex items-center gap-4">
                <div className="text-right hidden sm:block">
                  <p className="text-[11px] text-white/50">Executions: {wf.executionCount}</p>
                  <p className="text-[10px] text-white/40">Last run: {wf.lastRun}</p>
                </div>

                <button
                  onClick={() => toggleWorkflow(wf.id)}
                  className={`p-2.5 rounded-xl border text-xs font-bold transition-all flex items-center gap-1.5 ${
                    wf.isActive
                      ? "bg-amber-500/10 text-amber-300 border-amber-500/30 hover:bg-amber-500/20"
                      : "bg-emerald-500/10 text-emerald-300 border-emerald-500/30 hover:bg-emerald-500/20"
                  }`}
                >
                  {wf.isActive ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                  <span>{wf.isActive ? "Pause Workflow" : "Enable Workflow"}</span>
                </button>
              </div>
            </div>

            {/* Steps Visual List */}
            <div className="space-y-2">
              <p className="text-xs font-bold uppercase tracking-wider text-white/50">Workflow Execution Pipeline:</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {wf.actions.map((action, stepIdx) => (
                  <div key={stepIdx} className="p-3 rounded-xl bg-white/5 border border-white/5 flex items-start gap-2.5">
                    <span className="w-5 h-5 rounded-full bg-purple-500/20 text-purple-300 text-[10px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                      {stepIdx + 1}
                    </span>
                    <p className="text-xs text-white/80">{action}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
