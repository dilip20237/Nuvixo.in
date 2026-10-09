"use client";

import React, { useState } from "react";
import { Calendar as CalendarIcon, Plus, Filter, CheckCircle2, Clock, Eye, Edit3, Trash2 } from "lucide-react";
import { initialCalendar, CalendarItem } from "@/lib/store";

export default function ContentCalendarPage() {
  const [items, setItems] = useState<CalendarItem[]>(initialCalendar);
  const [filterPlatform, setFilterPlatform] = useState<string>("All");
  const [filterStatus, setFilterStatus] = useState<string>("All");

  const [showAddModal, setShowAddModal] = useState(false);
  const [newItem, setNewItem] = useState<Partial<CalendarItem>>({
    title: "",
    date: "2026-10-15",
    platform: "Instagram",
    type: "Reel",
    status: "Draft",
    caption: "",
    campaign: "Q4 Growth",
  });

  const handleAddItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newItem.title) return;
    const item: CalendarItem = {
      id: `cal-${Date.now()}`,
      title: newItem.title,
      date: newItem.date || "2026-10-15",
      platform: (newItem.platform as any) || "Instagram",
      type: (newItem.type as any) || "Reel",
      status: (newItem.status as any) || "Draft",
      caption: newItem.caption || "",
      campaign: newItem.campaign || "General",
    };

    setItems([item, ...items]);
    setShowAddModal(false);
    setNewItem({ title: "", date: "2026-10-15", platform: "Instagram", type: "Reel", status: "Draft", caption: "" });
  };

  const handleStatusChange = (id: string, newStatus: CalendarItem["status"]) => {
    setItems(items.map((item) => (item.id === id ? { ...item, status: newStatus } : item)));
  };

  const filteredItems = items.filter((item) => {
    if (filterPlatform !== "All" && item.platform !== filterPlatform) return false;
    if (filterStatus !== "All" && item.status !== filterStatus) return false;
    return true;
  });

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/15 border border-blue-500/30 text-blue-300 text-xs font-semibold">
            <CalendarIcon className="w-3.5 h-3.5 text-blue-400" />
            <span>Content Schedule</span>
          </div>
          <h1 className="text-3xl font-extrabold text-white">Content Calendar</h1>
          <p className="text-white/60 text-sm">Organize, schedule, and track content publishing across platforms.</p>
        </div>

        <button
          onClick={() => setShowAddModal(true)}
          className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white font-bold px-5 py-3 rounded-xl text-xs uppercase tracking-wider flex items-center gap-2 shadow-lg shadow-purple-600/20 shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>New Calendar Entry</span>
        </button>
      </div>

      {/* Filters Bar */}
      <div className="glass p-4 rounded-2xl border border-white/10 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Filter className="w-4 h-4 text-white/50" />
          <span className="text-xs font-bold uppercase text-white/70">Filters:</span>

          <select
            value={filterPlatform}
            onChange={(e) => setFilterPlatform(e.target.value)}
            className="bg-zinc-900 border border-white/15 rounded-lg px-3 py-1.5 text-xs text-white focus:outline-none"
          >
            <option value="All">All Platforms</option>
            <option value="Instagram">Instagram</option>
            <option value="YouTube">YouTube</option>
            <option value="LinkedIn">LinkedIn</option>
            <option value="Facebook">Facebook</option>
          </select>

          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="bg-zinc-900 border border-white/15 rounded-lg px-3 py-1.5 text-xs text-white focus:outline-none"
          >
            <option value="All">All Statuses</option>
            <option value="Draft">Draft</option>
            <option value="In Review">In Review</option>
            <option value="Approved">Approved</option>
            <option value="Scheduled">Scheduled</option>
            <option value="Published">Published</option>
          </select>
        </div>

        <span className="text-xs text-white/50">{filteredItems.length} items found</span>
      </div>

      {/* Calendar List View */}
      <div className="space-y-3">
        {filteredItems.map((item) => (
          <div key={item.id} className="glass p-5 rounded-2xl border border-white/10 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:border-white/20 transition-all">
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-[10px] uppercase font-extrabold px-2.5 py-0.5 rounded bg-blue-500/20 text-blue-300 border border-blue-500/30">
                  {item.platform}
                </span>
                <span className="text-[10px] uppercase font-extrabold px-2.5 py-0.5 rounded bg-white/10 text-white/80">
                  {item.type}
                </span>
                <span className="text-xs text-white/50 flex items-center gap-1 font-mono">
                  <Clock className="w-3.5 h-3.5 text-white/40" /> {item.date}
                </span>
              </div>

              <h3 className="text-base font-bold text-white">{item.title}</h3>
              {item.caption && <p className="text-xs text-white/60 line-clamp-1">{item.caption}</p>}
            </div>

            <div className="flex items-center gap-3">
              <select
                value={item.status}
                onChange={(e) => handleStatusChange(item.id, e.target.value as any)}
                className={`text-xs font-bold px-3 py-1.5 rounded-xl border focus:outline-none cursor-pointer ${
                  item.status === "Published"
                    ? "bg-emerald-500/20 text-emerald-300 border-emerald-500/30"
                    : item.status === "Scheduled"
                    ? "bg-blue-500/20 text-blue-300 border-blue-500/30"
                    : item.status === "Approved"
                    ? "bg-purple-500/20 text-purple-300 border-purple-500/30"
                    : "bg-yellow-500/20 text-yellow-300 border-yellow-500/30"
                }`}
              >
                <option value="Draft">Draft</option>
                <option value="In Review">In Review</option>
                <option value="Approved">Approved</option>
                <option value="Scheduled">Scheduled</option>
                <option value="Published">Published</option>
              </select>
            </div>
          </div>
        ))}
      </div>

      {/* Add Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <form onSubmit={handleAddItem} className="bg-zinc-950 border border-white/15 p-6 rounded-3xl max-w-lg w-full space-y-4">
            <h2 className="text-lg font-bold text-white">Add New Content Entry</h2>

            <div className="space-y-1">
              <label className="text-xs text-white/70 font-semibold">Title *</label>
              <input
                type="text"
                required
                value={newItem.title}
                onChange={(e) => setNewItem({ ...newItem, title: e.target.value })}
                className="w-full bg-zinc-900 border border-white/15 rounded-xl px-3 py-2 text-xs text-white"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="text-xs text-white/70 font-semibold">Platform</label>
                <select
                  value={newItem.platform}
                  onChange={(e) => setNewItem({ ...newItem, platform: e.target.value as any })}
                  className="w-full bg-zinc-900 border border-white/15 rounded-xl px-3 py-2 text-xs text-white"
                >
                  <option value="Instagram">Instagram</option>
                  <option value="YouTube">YouTube</option>
                  <option value="LinkedIn">LinkedIn</option>
                  <option value="Facebook">Facebook</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-xs text-white/70 font-semibold">Scheduled Date</label>
                <input
                  type="date"
                  value={newItem.date}
                  onChange={(e) => setNewItem({ ...newItem, date: e.target.value })}
                  className="w-full bg-zinc-900 border border-white/15 rounded-xl px-3 py-2 text-xs text-white"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-xs text-white/70 font-semibold">Caption / Brief</label>
              <textarea
                rows={3}
                value={newItem.caption}
                onChange={(e) => setNewItem({ ...newItem, caption: e.target.value })}
                className="w-full bg-zinc-900 border border-white/15 rounded-xl px-3 py-2 text-xs text-white"
              />
            </div>

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setShowAddModal(false)}
                className="px-4 py-2 text-xs text-white/60 hover:text-white"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="bg-blue-600 hover:bg-blue-500 text-white font-bold px-5 py-2 rounded-xl text-xs"
              >
                Save Entry
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
