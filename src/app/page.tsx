"use client";

import React, { useState } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import TrustedBy from "@/components/TrustedBy";
import Services from "@/components/Services";
import Process from "@/components/Process";
import Portfolio from "@/components/Portfolio";
import WhyChooseUs from "@/components/WhyChooseUs";
import Results from "@/components/Results";
import Testimonials from "@/components/Testimonials";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";
import ContactModal from "@/components/ContactModal";
import BookCallModal from "@/components/BookCallModal";

export default function Home() {
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [isBookOpen, setIsBookOpen] = useState(false);

  return (
    <div className="relative min-h-screen bg-[#0F0F0F] text-white selection:bg-blue-500/30 selection:text-white">
      {/* Sticky Navigation */}
      <Navbar onOpenContact={() => setIsContactOpen(true)} />

      {/* Hero Section */}
      <Hero onOpenContact={() => setIsContactOpen(true)} />

      {/* Trusted By Brand Logos */}
      <TrustedBy />

      {/* Services Grid */}
      <Services onOpenContact={() => setIsContactOpen(true)} />

      {/* Animated Process Timeline */}
      <Process />

      {/* Work/Portfolio Gallery */}
      <Portfolio onOpenContact={() => setIsContactOpen(true)} />

      {/* Split Why Choose us Features */}
      <WhyChooseUs />

      {/* Animated Results Counters */}
      <Results />

      {/* Testimonials */}
      <Testimonials />

      {/* Bottom CTA Card */}
      <CTA
        onOpenContact={() => setIsContactOpen(true)}
        onOpenBook={() => setIsBookOpen(true)}
      />

      {/* Footer */}
      <Footer onOpenContact={() => setIsContactOpen(true)} />

      {/* Interactive Overlays */}
      <ContactModal
        isOpen={isContactOpen}
        onClose={() => setIsContactOpen(false)}
      />
      <BookCallModal
        isOpen={isBookOpen}
        onClose={() => setIsBookOpen(false)}
      />
    </div>
  );
}
