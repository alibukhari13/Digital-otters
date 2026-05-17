"use client";

import React from "react";
import { motion } from "framer-motion";
import { Sparkles, Check } from "lucide-react";

const reasons = [
  "Innovative Solutions",
  "Strategic Planning",
  "Creative Designs",
  "Data-Driven Approach",
  "Targeted Campaigns",
  "Scalable Packages",
  "Responsive Websites",
  "Expert Team",
  "Effective Communication",
  "Timely Delivery",
  "User-Centric Design"
];

export default function WhyChooseUs() {
  return (
    <section className="py-24 bg-white relative overflow-hidden font-sans">
      
      {/* --- 1. Background Visual Efforts (Bluish & Yellowish) --- */}
      
      {/* Blue Glow Effort (Left-Top) */}
      <motion.div 
        animate={{ 
          x: [0, 40, 0],
          y: [0, 20, 0],
          opacity: [0.2, 0.4, 0.2]
        }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-0 left-[-5%] w-[600px] h-[600px] bg-blue-100 rounded-full blur-[140px] pointer-events-none z-0"
      />

      {/* Yellow Glow Effort (Right-Bottom) */}
      <motion.div 
        animate={{ 
          x: [0, -30, 0],
          y: [0, -40, 0],
          opacity: [0.15, 0.3, 0.15]
        }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="absolute bottom-0 right-[-5%] w-[600px] h-[600px] bg-amber-50 rounded-full blur-[130px] pointer-events-none z-0"
      />

      {/* Subtle Grid Pattern on top of efforts */}
      <div className="absolute inset-0 z-0 opacity-[0.35] pointer-events-none bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:32px_32px]"></div>

      <div className="relative max-w-7xl mx-auto px-6 relative z-10">
        
        {/* --- 2. Header Section --- */}
        <div className="text-center mb-16">
          <motion.div 
            initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            className="inline-flex items-center gap-2 bg-slate-50 border border-slate-200 px-4 py-1.5 rounded-full mb-5 shadow-sm"
          >
            <Sparkles size={14} className="text-blue-600 animate-pulse" />
            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-slate-500">The Agency Advantage</span>
          </motion.div>
          
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#0f1b3d] tracking-tight mb-6 leading-tight">
            Why Choose Digital Otters <br /> as your{" "}
            {/* ✅ Blue/Yellow Animated Heading */}
            <motion.span 
              animate={{ backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }}
              transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
              className="bg-[length:200%_auto] bg-clip-text text-transparent bg-gradient-to-r from-blue-600 via-amber-500 to-blue-600"
            >
              Agency?
            </motion.span>
          </h2>
          
          <p className="text-sm sm:text-base text-slate-500 max-w-3xl mx-auto leading-relaxed font-normal">
            Expert Social Media Management, SEO Services, Paid Ads Management, and Web Development Solutions 
            tailored specifically to drive your business’s long-term success.
          </p>
        </div>

        {/* --- 3. Interactive Reason Pills (Cloud Layout) --- */}
        <div className="flex flex-wrap justify-center gap-4 max-w-5xl mx-auto">
          {reasons.map((reason, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="group relative"
            >
              {/* Back Hover Glow (Theme Colors) */}
              <div className={`absolute -inset-1 bg-gradient-to-r from-blue-400 to-cyan-400 rounded-full blur-[6px] opacity-0 group-hover:opacity-60 transition duration-300`}></div>
              
              {/* Pill Body */}
              <div className="relative bg-white border border-slate-200 px-6 py-3.5 rounded-full shadow-sm group-hover:shadow-md group-hover:border-blue-200 transition-all duration-300 flex items-center gap-3 cursor-default">
                 <div className="w-5 h-5 rounded-full bg-slate-50 border border-slate-100 flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-colors duration-300">
                    <Check size={12} strokeWidth={4} />
                 </div>
                 <span className="text-[14px] font-bold text-slate-700 group-hover:text-blue-700 transition-colors">
                   {reason}
                 </span>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}