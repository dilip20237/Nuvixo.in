"use client";

import { useState, useEffect } from "react";

export interface AIGeneration {
  id: string;
  title: string;
  type: "content" | "strategist" | "video";
  brandName: string;
  platform: string;
  content: string;
  createdAt: string;
}

export interface CalendarItem {
  id: string;
  title: string;
  date: string;
  platform: "Instagram" | "YouTube" | "LinkedIn" | "Facebook" | "TikTok" | "Website";
  type: "Reel" | "Short" | "Post" | "Article" | "Video" | "Ad";
  status: "Draft" | "In Review" | "Approved" | "Scheduled" | "Published";
  caption?: string;
  campaign?: string;
}

export interface Lead {
  id: string;
  name: string;
  email: string;
  company: string;
  service: "Video Editing" | "Digital Marketing" | "Content Creation" | "AI Platform";
  budget: string;
  source: string;
  status: "New" | "Contacted" | "Qualified" | "Proposal Sent" | "Won" | "Lost";
  notes: string;
  createdAt: string;
  followUpDate?: string;
}

export interface Campaign {
  id: string;
  name: string;
  objective: string;
  audience: string;
  channels: string[];
  startDate: string;
  endDate: string;
  budget: string;
  status: "Planning" | "Active" | "Paused" | "Completed";
  kpis: { viewsGoal: string; leadsGoal: string; conversionsGoal: string };
  notes: string;
}

export interface WorkflowItem {
  id: string;
  name: string;
  trigger: string;
  actions: string[];
  isActive: boolean;
  lastRun?: string;
  executionCount: number;
}

export interface ProjectItem {
  id: string;
  title: string;
  client: string;
  service: string;
  status: "In Progress" | "Review" | "Completed";
  progress: number;
  dueDate: string;
}

// Initial Mock / Demo Data (clearly structure & editable)
export const initialCalendar: CalendarItem[] = [
  {
    id: "cal-1",
    title: "Reels: 3 Mistakes Creators Make",
    date: "2026-10-12",
    platform: "Instagram",
    type: "Reel",
    status: "Scheduled",
    caption: "Stop making these video editing errors! Tap link in bio to transform your reach.",
    campaign: "Q4 Brand Sprint",
  },
  {
    id: "cal-2",
    title: "YouTube: High Retention Pacing Tutorial",
    date: "2026-10-15",
    platform: "YouTube",
    type: "Video",
    status: "Approved",
    caption: "Full 10-minute step-by-step breakdown on viral pacing.",
    campaign: "Authority Build",
  },
  {
    id: "cal-3",
    title: "LinkedIn Carousel: AI Content Workflow 2026",
    date: "2026-10-18",
    platform: "LinkedIn",
    type: "Post",
    status: "Draft",
    caption: "Here is how our agency uses AI + human editing to produce 30 posts in 3 hours.",
    campaign: "Lead Gen Sprint",
  },
  {
    id: "cal-4",
    title: "Shorts: Fast Cut Color Grading Showcase",
    date: "2026-10-22",
    platform: "YouTube",
    type: "Short",
    status: "Scheduled",
    campaign: "Q4 Brand Sprint",
  },
];

export const initialLeads: Lead[] = [
  {
    id: "lead-1",
    name: "Alex Rivera",
    email: "alex@scaleagency.io",
    company: "Scale Agency",
    service: "Video Editing",
    budget: "$2,500 - $5,000",
    source: "Website Form",
    status: "Qualified",
    notes: "Needs 15 Reels per month + color grading.",
    createdAt: "2026-10-05",
    followUpDate: "2026-10-11",
  },
  {
    id: "lead-2",
    name: "Samantha Chen",
    email: "samantha@techpulse.co",
    company: "TechPulse SaaS",
    service: "Digital Marketing",
    budget: "$5,000+",
    source: "Book A Call",
    status: "Proposal Sent",
    notes: "Wants full growth strategy & paid campaign planning.",
    createdAt: "2026-10-07",
    followUpDate: "2026-10-12",
  },
  {
    id: "lead-3",
    name: "Vikram Sharma",
    email: "vikram@chittoormedia.com",
    company: "Chittoor Media",
    service: "Content Creation",
    budget: "$1,000 - $2,500",
    source: "Instagram DM",
    status: "New",
    notes: "Looking for monthly scriptwriting and video hooks.",
    createdAt: "2026-10-09",
    followUpDate: "2026-10-10",
  },
];

export const initialCampaigns: Campaign[] = [
  {
    id: "camp-1",
    name: "Q4 Brand Growth Sprint",
    objective: "Increase brand reach & lead acquisition",
    audience: "SaaS Founders & E-commerce Brands",
    channels: ["Instagram", "YouTube", "LinkedIn"],
    startDate: "2026-10-01",
    endDate: "2026-10-31",
    budget: "$3,000",
    status: "Active",
    kpis: { viewsGoal: "1M+", leadsGoal: "50 Leads", conversionsGoal: "10 Clients" },
    notes: "Focusing heavily on 9:16 short form vertical video hook testing.",
  },
  {
    id: "camp-2",
    name: "AI SaaS Platform Teaser",
    objective: "Waitlist signups & SaaS platform engagement",
    audience: "Creators & Marketing Agencies",
    channels: ["LinkedIn", "Twitter", "Website"],
    startDate: "2026-10-15",
    endDate: "2026-11-15",
    budget: "$1,500",
    status: "Planning",
    kpis: { viewsGoal: "500K", leadsGoal: "200 Waitlist", conversionsGoal: "25 Trial Users" },
    notes: "Showcasing AI Video Studio & AI Marketing Strategist live demos.",
  },
];

export const initialWorkflows: WorkflowItem[] = [
  {
    id: "wf-1",
    name: "Workflow A: New Lead Follow-up",
    trigger: "New Website Enquiry Submitted",
    actions: [
      "Validate & save lead to CRM",
      "Assign status: 'New'",
      "Notify Nuvixo core team",
      "Generate AI email draft",
      "Set 24h follow-up reminder",
      "Require human review before sending",
    ],
    isActive: true,
    lastRun: "2026-10-09 18:30",
    executionCount: 14,
  },
  {
    id: "wf-2",
    name: "Workflow B: Content Production Pipeline",
    trigger: "New Content Request Created",
    actions: [
      "Generate AI hooks & video concept",
      "Draft scene-by-scene script",
      "Create task in Video Studio",
      "Assign editor review status",
      "Auto-add approved items to Calendar",
    ],
    isActive: true,
    lastRun: "2026-10-08 14:15",
    executionCount: 32,
  },
  {
    id: "wf-3",
    name: "Workflow C: Campaign Strategy Generator",
    trigger: "New Campaign Created",
    actions: [
      "Collect audience & goal parameters",
      "Generate 30-day AI marketing strategy",
      "Propose 5 content variations",
      "Create campaign task breakdown",
    ],
    isActive: true,
    lastRun: "2026-10-07 09:45",
    executionCount: 9,
  },
  {
    id: "wf-4",
    name: "Workflow D: Scheduled Content Reminder",
    trigger: "Content reaches scheduled publish time",
    actions: [
      "Check item status in Calendar",
      "Send push/email alert to manager",
      "Log workflow execution result",
    ],
    isActive: true,
    lastRun: "2026-10-09 10:00",
    executionCount: 58,
  },
];

export const initialProjects: ProjectItem[] = [
  {
    id: "proj-1",
    title: "15 High-Retention Instagram Reels Batch",
    client: "Tej Arts",
    service: "Video Editing",
    status: "In Progress",
    progress: 75,
    dueDate: "2026-10-15",
  },
  {
    id: "proj-2",
    title: "Brand Strategy & Launch Campaign",
    client: "Expertisor Academy",
    service: "Digital Marketing",
    status: "Review",
    progress: 90,
    dueDate: "2026-10-12",
  },
  {
    id: "proj-3",
    title: "Monthly Content Calendar & Scriptwriting",
    client: "Chittoor Page",
    service: "Content Creation",
    status: "Completed",
    progress: 100,
    dueDate: "2026-10-08",
  },
];
