/* eslint-disable react-hooks/set-state-in-effect */
/* eslint-disable @next/next/no-img-element */
"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";

const partners = [
  { name: "LinkedIn", src: "/linkedin.png" },
  { name: "Twitter", src: "/twitter.png" },
  { name: "Meta", src: "/meta.png" },
  { name: "Snapchat", src: "/snapchat.png" },
  { name: "Bing", src: "/bing.png" },
  { name: "TikTok", src: "/tiktok.png" },
];

const marqueeLogos = [...partners, ...partners];

export default function Partners() {
  const [mounted, setMounted] = useState(false);

  // Client-side hydration safety
  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <section className="py-24 bg-[#030712] relative overflow-hidden font-sans">
      
      {/* --- 1. Background Animated Efforts --- */}
      <motion.div 
        animate={{ 
          scale: [1, 1.1, 1],
          opacity: [0.15, 0.25, 0.15],
          x: [-20, 20, -20]
        }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-[-10%] left-[-5%] w-[600px] h-[600px] bg-blue-600 rounded-full blur-[140px] pointer-events-none z-0"
      />

      <motion.div 
        animate={{ 
          scale: [1.1, 1, 1.1],
          opacity: [0.1, 0.2, 0.1],
          y: [-20, 20, -20]
        }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] bg-amber-500 rounded-full blur-[130px] pointer-events-none z-0"
      />

      {/* Subtle Grid */}
      <div className="absolute inset-0 z-0 opacity-[0.06] pointer-events-none bg-[linear-gradient(to_right,#ffffff10_1px,transparent_1px),linear-gradient(to_bottom,#ffffff10_1px,transparent_1px)] bg-[size:40px_40px]"></div>

      <div className="relative max-w-7xl mx-auto px-6 relative z-10">
        
        {/* --- 2. Header Section --- */}
        <div className="text-center mb-20">
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 bg-white/5 border border-white/10 px-4 py-1.5 rounded-full mb-5"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse"></span>
            <span className="text-[11px] font-bold uppercase tracking-[0.25em] text-gray-400">Global Partners</span>
          </motion.div>

          <motion.h2 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight mb-6"
          >
            Officially{" "}
            <motion.span 
              animate={{ backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }}
              transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
              className="bg-[length:200%_auto] bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-[#fbbf24] to-blue-400"
            >
              Partnered with
            </motion.span>
          </motion.h2>
          
          <motion.p 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-sm sm:text-base text-slate-500 max-w-3xl mx-auto leading-relaxed font-normal"
          >
            Our direct collaborations with leading platforms ensure your marketing campaigns 
            leverage the latest tools for maximum performance.
          </motion.p>
        </div>

        {/* --- 3. LOGO SLIDER (Cleaned Classes) --- */}
        <div className="relative w-full overflow-hidden before:absolute before:left-0 before:top-0 before:z-10 before:h-full before:w-32 before:bg-gradient-to-r before:from-[#030712] before:to-transparent after:absolute after:right-0 after:top-0 after:z-10 after:h-full after:w-32 after:bg-gradient-to-l after:after:from-[#030712] after:to-transparent">
          
          <motion.div 
            className="flex w-max gap-12 sm:gap-20 items-center py-4"
            animate={{ x: ["0%", "-50%"] }}
            transition={{ 
              duration: 25, 
              repeat: Infinity, 
              ease: "linear" 
            }}
          >
            {marqueeLogos.map((partner, index) => (
              <div 
                key={index} 
                className="w-28 sm:w-40 flex-shrink-0 flex items-center justify-center group relative px-4"
              >
                <img 
                  src={partner.src} 
                  alt={partner.name}
                  className="max-w-full h-10 sm:h-12 object-contain opacity-40 grayscale-[40%] transition-all duration-500 group-hover:opacity-100 group-hover:grayscale-0 group-hover:scale-110 cursor-pointer"
                />
                
                <div className="absolute inset-0 bg-white/5 blur-2xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10"></div>
              </div>
            ))}
          </motion.div>
        </div>

      </div>

      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#030712] via-[#030712]/50 to-transparent z-[5] pointer-events-none"></div>
    </section>
  );
}