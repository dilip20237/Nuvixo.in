"use client";

import React, { useState } from "react";
import { FolderKanban, CheckCircle2, Clock } from "lucide-react";
import { initialProjects, ProjectItem } from "@/lib/store";

export default function ProjectsPage() {
  const [projects] = useState<ProjectItem[]>(initialProjects);

  return (
    <div className="space-y-8">
      <div className="space-y-1">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/15 border border-purple-500/30 text-purple-300 text-xs font-semibold">
          <FolderKanban className="w-3.5 h-3.5 text-purple-400" />
          <span>Agency Deliverables</span>
        </div>
        <h1 className="text-3xl font-extrabold text-white">Client Projects</h1>
        <p className="text-white/60 text-sm">Track video editing, content creation, and strategy deliverables.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {projects.map((p) => (
          <div key={p.id} className="glass p-6 rounded-3xl border border-white/10 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-[10px] uppercase font-bold px-2.5 py-0.5 rounded bg-purple-500/20 text-purple-300 border border-purple-500/30">
                {p.service}
              </span>
              <span className="text-xs text-white/50">{p.dueDate}</span>
            </div>

            <h3 className="text-base font-bold text-white">{p.title}</h3>
            <p className="text-xs text-white/60">Client: <strong>{p.client}</strong></p>

            <div className="space-y-1.5 pt-2">
              <div className="flex justify-between text-xs text-white/70">
                <span>Progress</span>
                <span className="font-bold">{p.progress}%</span>
              </div>
              <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-blue-500 to-purple-500" style={{ width: `${p.progress}%` }} />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
