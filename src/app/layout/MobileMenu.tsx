"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  ChevronDown, 
  ArrowRight, 
  Search, 
  ShieldCheck, 
  Code2, 
  ShoppingBag, 
  Globe, 
  Cpu, 
  Settings2,
  Sparkles
} from "lucide-react";
import Link from "next/link";

interface MobileMenuProps {
  onClose: () => void;
}

export default function MobileMenu({ onClose }: MobileMenuProps) {
  // Logic to handle multiple dropdowns (Accordions)
  const [activeAccordion, setActiveAccordion] = useState<"ai" | "web" | null>(null);

  const toggleAccordion = (val: "ai" | "web") => {
    setActiveAccordion(activeAccordion === val ? null : val);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: -20, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -20, scale: 0.95 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      className="absolute top-20 left-0 right-0 z-[200] px-4 lg:hidden"
    >
      {/* --- Sidebar Main Container --- */}
      <div 
        className="bg-[#030712] border border-white/10 rounded-[2.5rem] p-8 shadow-2xl shadow-black/80 
                   max-h-[85vh] overflow-y-auto scrollbar-hide [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]"
      >
        <nav className="flex flex-col gap-5">
          
          {/* 1. Social Media */}
          <Link 
            onClick={onClose} 
            href="/social-media-management" 
            className="text-zinc-200 text-lg font-medium px-2 hover:text-white transition-colors"
          >
            Social Media
          </Link>

          {/* ✅ 2. AI & Search (DROPDOWN ACCORDION) */}
          <div className="flex flex-col">
            <button 
              onClick={() => toggleAccordion("ai")}
              className={`w-full flex items-center justify-between text-lg font-medium px-2 transition-all ${activeAccordion === "ai" ? "text-blue-500" : "text-zinc-200"}`}
            >
              AI & Search
              <ChevronDown size={20} className={`transition-transform duration-300 ${activeAccordion === "ai" ? "rotate-180" : ""}`} />
            </button>
            <AnimatePresence>
              {activeAccordion === "ai" && (
                <motion.div 
                  initial={{ height: 0, opacity: 0 }} 
                  animate={{ height: "auto", opacity: 1 }} 
                  exit={{ height: 0, opacity: 0 }}
                  className="overflow-hidden flex flex-col gap-4 pl-6 pt-5"
                >
                  <MobileSubLink onClose={onClose} href="/seo" icon={<Search size={16}/>} label="SEO Services" />
                  <MobileSubLink onClose={onClose} href="/reputation" icon={<ShieldCheck size={16}/>} label="Reputation Management" />
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* ✅ 3. Web Development (DROPDOWN ACCORDION) */}
          <div className="flex flex-col">
            <button 
              onClick={() => toggleAccordion("web")}
              className={`w-full flex items-center justify-between text-lg font-medium px-2 transition-all ${activeAccordion === "web" ? "text-blue-500" : "text-zinc-200"}`}
            >
              Web Development
              <ChevronDown size={20} className={`transition-transform duration-300 ${activeAccordion === "web" ? "rotate-180" : ""}`} />
            </button>
            <AnimatePresence>
              {activeAccordion === "web" && (
                <motion.div 
                  initial={{ height: 0, opacity: 0 }} 
                  animate={{ height: "auto", opacity: 1 }} 
                  exit={{ height: 0, opacity: 0 }}
                  className="overflow-hidden flex flex-col gap-4 pl-6 pt-5"
                >
                  <MobileSubLink onClose={onClose} href="/web-dev" icon={<Code2 size={16}/>} label="Web Development" />
                  <MobileSubLink onClose={onClose} href="/shopify" icon={<ShoppingBag size={16}/>} label="Shopify Development" />
                  <MobileSubLink onClose={onClose} href="/wordpress" icon={<Globe size={16}/>} label="WordPress Development" />
                  <MobileSubLink onClose={onClose} href="/nodejs" icon={<Cpu size={16}/>} label="Node JS Development" />
                  <MobileSubLink onClose={onClose} href="/maintenance" icon={<Settings2 size={16}/>} label="Website Maintenance" />
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* 4. Paid Ads */}
          <Link 
            onClick={onClose} 
            href="/paid-ads-management" 
            className="text-zinc-200 text-lg font-medium px-2 hover:text-white transition-colors"
          >
            Paid Ads
          </Link>

          {/* 5. Tools */}
          <Link 
            onClick={onClose} 
            href="https://tools.digitalotters.com/" 
            className="text-zinc-200 text-lg font-medium px-2 hover:text-white transition-colors"
          >
            Tools
          </Link>

          {/* Divider */}
          <div className="h-px bg-white/5 my-3" />
          
          {/* ✅ CTA Button: Get in Touch */}
          <div className="px-2">
             <Link 
              href="/contact-us" 
              onClick={onClose} 
              className="flex items-center justify-center gap-2 w-full py-4 rounded-2xl text-base font-bold text-white bg-gradient-to-r from-blue-700 via-blue-600 to-blue-800 shadow-lg shadow-blue-900/20 active:scale-95 transition-all border border-white/5"
            >
              Get in Touch
              <ArrowRight size={18} />
            </Link>
          </div>

          <div className="flex justify-center pt-2">
             <div className="flex items-center gap-2 opacity-40">
                <Sparkles size={12} className="text-amber-400" />
                <span className="text-[10px] font-bold text-white uppercase tracking-[0.3em]">Built for Growth</span>
             </div>
          </div>
        </nav>
      </div>
    </motion.div>
  );
}

// --- Sub-component for Mobile Dropdown Links (Refined Style) ---
function MobileSubLink({ href, label, icon, onClose }: { href: string; label: string; icon: React.ReactNode; onClose: () => void }) {
  return (
    <Link 
      href={href} 
      onClick={onClose}
      className="flex items-center gap-4 group active:opacity-70 transition-all"
    >
      <div className="w-9 h-9 rounded-xl bg-white/5 flex items-center justify-center text-zinc-400 group-hover:bg-blue-600 group-hover:text-white transition-all shadow-sm border border-white/5">
        {icon}
      </div>
      <span className="text-[15px] font-medium text-zinc-400 group-hover:text-white transition-colors">
        {label}
      </span>
    </Link>
  );
}