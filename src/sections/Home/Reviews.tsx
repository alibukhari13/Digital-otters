/* eslint-disable react-hooks/set-state-in-effect */
"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Newspaper } from "lucide-react";

const logos = [
  { name: "Business Insider", src: "/business-insider.png" },
  { name: "Vocal", src: "/Vocal.png" },
  { name: "IB Times", src: "/IB-times.png" },
  { name: "Mangobaaz", src: "/mangobaaz.png" },
  { name: "Economy", src: "/economy.png" },
  { name: "Digital Journal", src: "/logo.png" },
];

// Seamless loop ke liye array ko bada kiya
const marqueeLogos = [...logos, ...logos, ...logos];

export default function Publications() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <section className="py-24 bg-white relative overflow-hidden font-sans">
      
      {/* --- 1. Background Animated Efforts (Bluish & Yellowish) --- */}
      <motion.div 
        animate={{ 
            x: [0, 40, 0],
            y: [0, 20, 0],
            opacity: [0.2, 0.35, 0.2] 
        }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-0 left-[-5%] w-[500px] h-[500px] bg-blue-100/50 rounded-full blur-[140px] pointer-events-none"
      />
      <motion.div 
        animate={{ 
            x: [0, -30, 0],
            y: [0, -40, 0],
            opacity: [0.15, 0.3, 0.15] 
        }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="absolute bottom-0 right-[-5%] w-[550px] h-[550px] bg-yellow-100/40 rounded-full blur-[130px] pointer-events-none"
      />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* --- 2. Header Section --- */}
        <div className="text-center mb-16">
          <motion.div 
            initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            className="inline-flex items-center gap-2 bg-slate-50 border border-slate-200 px-4 py-1.5 rounded-full mb-5 shadow-sm"
          >
            <Newspaper size={14} className="text-blue-600" />
            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-slate-500">Mentions & Media</span>
          </motion.div>
          
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight mb-6">
            As Seen On{" "}
            <motion.span 
              animate={{ backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }}
              transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
              className="bg-[length:200%_auto] bg-clip-text text-transparent bg-gradient-to-r from-blue-600 via-[#fbbf24] to-blue-600"
            >
              Top Publications
            </motion.span>
          </h2>
          
          <motion.p 
            initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }}
            className="text-sm sm:text-base text-slate-500 max-w-3xl mx-auto leading-relaxed font-normal"
          >
            Our expertise has been recognized by industry leaders. We empower businesses with results that get noticed globally.
          </motion.p>
        </div>

        {/* --- 3. ULTRA-SMOOTH INFINITE SLIDER --- */}
        <div className="relative mt-12 w-full overflow-hidden 
          {/* Side Fading Masks */}
          before:absolute before:left-0 before:top-0 before:z-10 before:h-full before:w-32 before:bg-gradient-to-r before:from-white before:to-transparent 
          after:absolute after:right-0 after:top-0 after:z-10 after:h-full after:w-32 after:bg-gradient-to-l after:after:from-white after:to-transparent">
          
          <motion.div 
            className="flex w-max gap-16 sm:gap-28 items-center py-4 will-change-transform"
            animate={{ x: ["0%", "-33.33%"] }} // Updated for triple-length array
            transition={{ 
              duration: 40, // Higher number = Smoother/Slower movement
              repeat: Infinity, 
              ease: "linear",
            }}
          >
            {marqueeLogos.map((logo, index) => (
              <div 
                key={index} 
                className="w-32 sm:w-44 flex-shrink-0 flex items-center justify-center group relative"
              >
                <img 
                  src={logo.src} 
                  alt={logo.name}
                  className="max-w-full h-10 sm:h-12 object-contain transition-all duration-500 group-hover:scale-110 cursor-pointer"
                />
                
                {/* Subtle Glow on Hover */}
                <div className="absolute inset-0 bg-blue-400/5 blur-2xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity -z-10"></div>
              </div>
            ))}
          </motion.div>
        </div>

      </div>
    </section>
  );
}