"use client";

import React from "react";
import { Mail, Phone, MapPin, Twitter, Youtube, Instagram, Linkedin } from "lucide-react";
import { siteConfig } from "@/config/site";

interface FooterProps {
  onOpenContact?: () => void;
}

const WhatsappIcon = () => (
  <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" xmlns="http://www.w3.org/2000/svg">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.82 9.82 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"/>
  </svg>
);

export default function Footer({ onOpenContact }: FooterProps) {
  const currentYear = new Date().getFullYear();

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  return (
    <footer className="bg-[#0A0A0A] border-t border-white/5 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
        {/* Brand Column */}
        <div className="space-y-4">
          <a href="#home" onClick={(e) => handleLinkClick(e, "#home")} className="flex items-center gap-2 text-2xl font-black tracking-widest text-white py-2">
            {siteConfig.logo ? (
              <img src={siteConfig.logo} alt={siteConfig.name} className="h-16 md:h-20 w-auto object-contain" />
            ) : (
              siteConfig.name
            )}
          </a>
          <p className="text-sm text-white/50 max-w-xs leading-relaxed">
            {siteConfig.description}
          </p>
          <div className="flex gap-4 pt-2">
            <a href={siteConfig.socials.twitter} target="_blank" rel="noopener noreferrer" className="p-2 bg-white/5 hover:bg-blue-500 rounded-full text-white/60 hover:text-white transition-all duration-300">
              <Twitter className="w-4 h-4" />
            </a>
            <a href={siteConfig.socials.youtube} target="_blank" rel="noopener noreferrer" className="p-2 bg-white/5 hover:bg-red-500 rounded-full text-white/60 hover:text-white transition-all duration-300">
              <Youtube className="w-4 h-4" />
            </a>
            <a href={siteConfig.socials.instagram} target="_blank" rel="noopener noreferrer" className="p-2 bg-white/5 hover:bg-pink-500 rounded-full text-white/60 hover:text-white transition-all duration-300">
              <Instagram className="w-4 h-4" />
            </a>
            <a href={siteConfig.socials.linkedin} target="_blank" rel="noopener noreferrer" className="p-2 bg-white/5 hover:bg-blue-600 rounded-full text-white/60 hover:text-white transition-all duration-300">
              <Linkedin className="w-4 h-4" />
            </a>
            <a href={siteConfig.socials.whatsapp} target="_blank" rel="noopener noreferrer" className="p-2 bg-white/5 hover:bg-green-500 rounded-full text-white/60 hover:text-white transition-all duration-300">
              <WhatsappIcon />
            </a>
          </div>
        </div>

        {/* Quick Links Column */}
        <div>
          <h4 className="text-xs font-semibold uppercase tracking-wider text-white mb-6">Quick Links</h4>
          <ul className="space-y-3">
            {["Home", "Services", "Work", "About", "Contact"].map((link) => (
              <li key={link}>
                <a
                  href={`#${link.toLowerCase()}`}
                  onClick={(e) => handleLinkClick(e, `#${link.toLowerCase()}`)}
                  className="text-sm text-white/50 hover:text-white transition-all"
                >
                  {link}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Services Column */}
        <div>
          <h4 className="text-xs font-semibold uppercase tracking-wider text-white mb-6">Services</h4>
          <ul className="space-y-3">
            {[
              "Video Editing",
              "Digital Marketing",
              "Content Creation",
              "Branding",
              "Social Media Engine",
            ].map((service) => (
              <li key={service}>
                <a
                  href="#services"
                  onClick={(e) => handleLinkClick(e, "#services")}
                  className="text-sm text-white/50 hover:text-white transition-all"
                >
                  {service}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact Details Column */}
        <div className="space-y-4">
          <h4 className="text-xs font-semibold uppercase tracking-wider text-white mb-6">Contact</h4>
          <ul className="space-y-4">
            <li className="flex items-center gap-3">
              <Mail className="w-4 h-4 text-blue-500" />
              <a href={`mailto:${siteConfig.contact.email}`} className="text-sm text-white/50 hover:text-white transition-all">
                {siteConfig.contact.email}
              </a>
            </li>
            <li className="flex items-center gap-3">
              <Phone className="w-4 h-4 text-blue-500" />
              <span className="text-sm text-white/50 hover:text-white transition-all">
                {siteConfig.contact.phone}
              </span>
            </li>
            <li className="flex items-start gap-3">
              <MapPin className="w-4 h-4 text-blue-500 mt-0.5" />
              <span className="text-sm text-white/50">
                {siteConfig.contact.address}
              </span>
            </li>
          </ul>
        </div>
      </div>

      {/* Copyright */}
      <div className="max-w-7xl mx-auto px-6 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-xs text-white/40">
          &copy; {currentYear} {siteConfig.name}. All rights reserved.
        </p>
        <div className="flex gap-6">
          <a href="#" className="text-xs text-white/40 hover:text-white transition-all">
            Privacy Policy
          </a>
          <a href="#" className="text-xs text-white/40 hover:text-white transition-all">
            Terms of Service
          </a>
        </div>
      </div>
    </footer>
  );
}
