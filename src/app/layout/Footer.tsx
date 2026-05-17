/* eslint-disable @next/next/no-img-element */
"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { MapPin, ChevronRight } from "lucide-react";

// --- Custom Social Icons (SVGs) ---
const FacebookIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
);
const InstagramIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
);
const LinkedinIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>
);
const TwitterIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/></svg>
);

export default function Footer() {
  return (
    <footer className="relative bg-[#030712] pt-24 pb-0 overflow-hidden font-sans border-t border-white/5">
      
      {/* --- 1. Background Glow Efforts --- */}
      <motion.div 
        animate={{ opacity: [0.1, 0.2, 0.1], x: [0, 30, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-0 left-[-5%] w-[600px] h-[600px] bg-blue-600/20 rounded-full blur-[120px] pointer-events-none"
      />
      <motion.div 
        animate={{ opacity: [0.05, 0.12, 0.05], y: [0, -30, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-0 right-0 w-[500px] h-[500px] bg-amber-500/10 rounded-full blur-[100px] pointer-events-none"
      />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8 mb-20">
          
          {/* Column 1: Brand Info */}
          <div className="lg:col-span-4 space-y-8">
            <Link href="/">
              <img src="/digital-otters-logo.png" alt="Digital Otters" className="h-10 w-auto object-contain" />
            </Link>
            <p className="text-slate-400 text-[14.5px] leading-relaxed max-w-xs font-normal">
              A premier agency delivering Web, Digital Marketing, and Performance-Driven solutions for global brands.
            </p>
            <div className="flex gap-4">
              <SocialIcon icon={<FacebookIcon />} href="#" />
              <SocialIcon icon={<InstagramIcon />} href="#" />
              <SocialIcon icon={<TwitterIcon />} href="#" />
              <SocialIcon icon={<LinkedinIcon />} href="#" />
            </div>
          </div>

          {/* Column 2: Links */}
          <div className="lg:col-span-2">
            <h4 className="text-white font-bold text-[15px] mb-6 tracking-tight uppercase">Quick Links</h4>
            <ul className="space-y-4">
              <FooterLink label="About us" href="/about" />
              <FooterLink label="Corporate Profile" href="/portfolio" />
              <FooterLink label="Blogs" href="/blog" />
              <FooterLink label="Privacy Policy" href="/privacy" />
            </ul>
          </div>

          {/* Column 3: Services */}
          <div className="lg:col-span-3">
            <h4 className="text-white font-bold text-[15px] mb-6 tracking-tight uppercase">Services</h4>
            <ul className="space-y-4">
              <FooterLink label="Social Media Marketing" href="/social-media" />
              <FooterLink label="Web Development" href="/web-dev" />
              <FooterLink label="SEO Optimization" href="/seo" />
              <FooterLink label="Paid Ads (PPC)" href="/ppc" />
            </ul>
          </div>

          {/* Column 4: Badges (RESIZED) */}
          <div className="lg:col-span-3 space-y-8">
            <h4 className="text-white font-bold text-[15px] mb-6 tracking-tight uppercase">Authority</h4>
            
            <div className="flex items-center gap-5">
              {/* ✅ Semrush Badge: Increased size with better padding */}
              <div className="bg-white/5 border border-white/10 p-3 rounded-2xl backdrop-blur-md shadow-xl hover:bg-white/10 transition-colors group">
                 <img src="/semrush-verified-1.webp" alt="Semrush" className="h-20 w-auto object-contain brightness-110" />
              </div>
              <div>
                <p className="text-[11px] font-black text-emerald-500 uppercase tracking-widest leading-tight">
                  Certified <br/> Agency Partner
                </p>
                <div className="mt-2 h-0.5 w-8 bg-emerald-500/30 rounded-full"></div>
              </div>
            </div>
            
            <div className="pt-2">
              <p className="text-slate-500 text-[11px] font-bold uppercase tracking-widest mb-2">Locations</p>
              <p className="text-slate-300 text-[13px] font-medium tracking-wide">UAE | PK | USA | UK</p>
            </div>
          </div>
        </div>

        {/* --- 2. BOTTOM CHARACTER & BACKDROP (ANIMATED) --- */}
        <div className="relative mt-10 flex flex-col items-center">
          
          {/* Backdrop Huge Text */}
          <div className="w-full text-center">
            <h2 className="text-[18vw] font-black text-blue-600/[0.12] leading-none tracking-tighter uppercase select-none">
              OTTERS
            </h2>
          </div>

          {/* ✅ Otter Mascot with Advanced Animations */}
          <motion.div 
            initial={{ y: 80, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ 
              type: "spring", 
              stiffness: 100, 
              damping: 20, 
              duration: 1 
            }}
            className="absolute bottom-0 z-20 flex justify-center pointer-events-none"
          >
            {/* Subtle Floating Idle Animation */}
            <motion.div
              animate={{ y: [0, -15, 0] }}
              transition={{ 
                duration: 5, 
                repeat: Infinity, 
                ease: "easeInOut" 
              }}
            >
              <img 
                src="/otters-footer.webp" 
                alt="Otter Mascot" 
                className="w-[300px] md:w-[480px] h-auto drop-shadow-[0_-30px_60px_rgba(37,99,235,0.3)]"
              />
            </motion.div>
          </motion.div>
        </div>

        {/* --- 3. Final Copyright Bar --- */}
        <div className="relative z-30 pt-6 pb-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 bg-[#030712]">
          <p className="text-[11px] text-slate-500 font-bold uppercase tracking-widest">
            © 2026 Digital Otters. All rights reserved.
          </p>
          <div className="flex items-center gap-4 text-[10px] font-black text-slate-600 uppercase tracking-widest">
            <span className="hover:text-blue-500 transition-colors cursor-default">Built with Perfection</span>
            <div className="w-1 h-1 rounded-full bg-blue-500"></div>
            <span className="hover:text-amber-500 transition-colors cursor-default">Scale Your Brand</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

// --- Helpers ---
function FooterLink({ label, href }: { label: string; href: string }) {
  return (
    <li>
      <Link href={href} className="text-slate-500 hover:text-white text-[14px] font-medium transition-all duration-300 flex items-center gap-1 group">
        <ChevronRight size={12} className="opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all text-blue-500" />
        {label}
      </Link>
    </li>
  );
}

function SocialIcon({ icon, href }: { icon: React.ReactNode; href: string }) {
  return (
    <a href={href} target="_blank" rel="noreferrer" className="w-9 h-9 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-slate-400 hover:bg-blue-600 hover:text-white hover:-translate-y-1 transition-all duration-300">
      {icon}
    </a>
  );
}