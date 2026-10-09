"use client";

import React, { useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ContactModal from "@/components/ContactModal";
import { CheckCircle2, Sparkles, Bot, Layers, ArrowRight } from "lucide-react";

export default function PricingPage() {
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null);

  const handlePlanClick = (planName: string) => {
    setSelectedPlan(planName);
    setIsContactOpen(true);
  };

  const plans = [
    {
      name: "Free Trial",
      price: "$0",
      description: "Explore basic AI content generation and planning tools.",
      features: [
        "10 Free AI Content Studio generations",
        "1 AI Marketing Strategy outline",
        "Access to Content Calendar demo",
        "Community support & docs",
      ],
      cta: "Try AI Platform",
      href: "/dashboard",
      isPopular: false,
    },
    {
      name: "Creator",
      price: "$49",
      period: "/month",
      description: "For creators & founders producing short-form videos and hooks.",
      features: [
        "Unlimited AI Content Studio access",
        "AI Video Studio script & storyboard generator",
        "Monthly Content Calendar planner",
        "30 Saved AI Generations history",
        "Discounted Video Editing service requests",
      ],
      cta: "Get Creator Access",
      href: "#",
      isPopular: true,
    },
    {
      name: "Growth",
      price: "$149",
      period: "/month",
      description: "For scaling brands requiring active strategy & automated workflows.",
      features: [
        "Everything in Creator plan",
        "AI Marketing Strategist (Unlimited strategies)",
        "Automation Studio workflow engine",
        "Campaign Manager & Lead CRM",
        "Priority Agency Video Editing turnaround",
      ],
      cta: "Start Growth Plan",
      href: "#",
      isPopular: false,
    },
    {
      name: "Agency / Enterprise",
      price: "Custom",
      description: "Full-service dedicated video editing, strategy & custom AI integration.",
      features: [
        "Full Agency Video Editing (Reels, Shorts, YouTube)",
        "Dedicated Marketing Strategist & Account Manager",
        "Custom Workflow Automations & CRM setup",
        "Multi-user team collaboration",
        "Guaranteed SLA & turnaround times",
      ],
      cta: "Book Agency Call",
      href: "#",
      isPopular: false,
    },
  ];

  return (
    <div className="relative min-h-screen bg-[#0F0F0F] text-white selection:bg-purple-500/30 selection:text-white">
      <Navbar onOpenContact={() => setIsContactOpen(true)} />

      <section className="pt-36 pb-16 px-6 max-w-7xl mx-auto text-center">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-300 text-xs font-semibold uppercase tracking-wider mb-6">
          <Sparkles className="w-4 h-4 text-purple-400" />
          <span>Configurable Plans & Agency Options</span>
        </div>

        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6">
          Transparent Plans Built For <br />
          <span className="bg-gradient-to-r from-blue-400 via-purple-300 to-pink-400 bg-clip-text text-transparent">
            Creators, Brands & Agencies
          </span>
        </h1>

        <p className="text-lg text-white/70 max-w-2xl mx-auto font-normal">
          Choose an AI SaaS tier or request customized video editing and digital marketing agency packages.
        </p>
      </section>

      {/* Pricing Cards */}
      <section className="max-w-7xl mx-auto px-6 pb-24 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {plans.map((plan, idx) => (
          <div
            key={idx}
            className={`glass p-8 rounded-3xl border flex flex-col justify-between relative transition-all hover:scale-[1.02] ${
              plan.isPopular ? "border-purple-500/50 shadow-xl shadow-purple-900/20 bg-purple-950/10" : "border-white/10"
            }`}
          >
            {plan.isPopular && (
              <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-gradient-to-r from-purple-500 to-blue-500 text-white text-[10px] uppercase font-bold tracking-widest py-1 px-3 rounded-full shadow-md">
                Most Popular
              </span>
            )}

            <div className="space-y-6">
              <div>
                <h3 className="text-xl font-bold text-white">{plan.name}</h3>
                <p className="text-xs text-white/60 mt-1">{plan.description}</p>
              </div>

              <div className="flex items-baseline gap-1">
                <span className="text-4xl font-extrabold text-white">{plan.price}</span>
                {plan.period && <span className="text-xs text-white/60 font-medium">{plan.period}</span>}
              </div>

              <ul className="space-y-3 pt-2 text-xs text-white/80">
                {plan.features.map((feat, fIdx) => (
                  <li key={fIdx} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-purple-400 shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-8">
              {plan.href.startsWith("/") ? (
                <Link
                  href={plan.href}
                  className="w-full py-3.5 px-4 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-1.5 transition-all"
                >
                  <span>{plan.cta}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              ) : (
                <button
                  onClick={() => handlePlanClick(plan.name)}
                  className={`w-full py-3.5 px-4 rounded-xl font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-1.5 transition-all ${
                    plan.isPopular
                      ? "bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 text-white shadow-lg shadow-purple-600/20"
                      : "bg-white hover:bg-white/90 text-black"
                  }`}
                >
                  <span>{plan.cta}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>
        ))}
      </section>

      <Footer onOpenContact={() => setIsContactOpen(true)} />
      <ContactModal isOpen={isContactOpen} onClose={() => setIsContactOpen(false)} defaultService={selectedPlan ? `Pricing Plan: ${selectedPlan}` : undefined} />
    </div>
  );
}
