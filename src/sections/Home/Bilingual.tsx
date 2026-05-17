/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @next/next/no-img-element */
"use client";

import React from "react";
import { motion } from "framer-motion";
import { Sparkles, CheckCircle2 } from "lucide-react";

export default function UniqueSection() {
  return (
    <section className="py-24 bg-white relative overflow-hidden font-sans">
      
      {/* --- 1. Background Animated Efforts (Bluish & Yellowish) --- */}
      <motion.div 
        animate={{ 
          scale: [1, 1.2, 1],
          opacity: [0.15, 0.3, 0.15],
          x: [0, 50, 0]
        }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-0 right-[-10%] w-[600px] h-[600px] bg-blue-400 rounded-full blur-[140px] pointer-events-none"
      />
      <motion.div 
        animate={{ 
          scale: [1.2, 1, 1.2],
          opacity: [0.1, 0.25, 0.1],
          x: [0, -50, 0]
        }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="absolute bottom-0 left-[-5%] w-[600px] h-[600px] bg-amber-400 rounded-full blur-[140px] pointer-events-none"
      />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* --- 2. Left Content Area --- */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 bg-slate-50 border border-slate-200 px-4 py-1.5 rounded-full mb-6 shadow-sm">
              <Sparkles size={14} className="text-blue-600 animate-pulse" />
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-slate-500">Why Digital Otters</span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#0f1b3d] tracking-tight mb-8">
              What makes us <br />
              {/* ✅ Blue/Yellow Animated Heading Effect */}
              <motion.span 
                animate={{ backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }}
                transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
                className="bg-[length:200%_auto] bg-clip-text text-transparent bg-gradient-to-r from-blue-600 via-amber-500 to-blue-600"
              >
                Unique
              </motion.span>
            </h2>

            <div className="space-y-6 text-gray-500 text-sm sm:text-base leading-relaxed font-normal max-w-xl">
              <p>
                At the heart of <span className="text-blue-600 font-bold">Digital Otters</span> is a team of dreamers and doers who are laser-focused on delivering value to clients. We have a collective can-do attitude, the right skills to conquer challenges and the integrity to do the right thing always.
              </p>
              
              <ul className="space-y-4 pt-4">
                <FeatureItem color="bg-blue-600" text="Collective Can-Do Attitude" />
                <FeatureItem color="bg-amber-500" text="Right Skills to Conquer Challenges" />
                <FeatureItem color="bg-emerald-500" text="Integrity to do the right thing always" />
              </ul>
            </div>
          </motion.div>

          {/* --- 3. Right Content Area: Advanced Interactive Collage --- */}
          <div className="relative h-[550px] w-full flex items-center justify-center group/collage">
            
            {/* Otter 1: Dev Otter (Back Left) */}
            <FloatingImage 
              src="/dev-otters.jpg" 
              className="absolute top-0 left-0 w-[240px] z-10"
              rotate="-8deg"
              floatDuration={6}
              delay={0}
            />

            {/* Otter 2: Finance Otter (Top Right) */}
            <FloatingImage 
              src="/otter.jpg" 
              className="absolute top-10 right-0 w-[220px] z-20"
              rotate="5deg"
              floatDuration={7}
              delay={0.5}
            />

            {/* Otter 3: PR/Photo Otter (Bottom Left) */}
            <FloatingImage 
              src="/PPC.jpg" 
              className="absolute bottom-10 left-10 w-[230px] z-30"
              rotate="-4deg"
              floatDuration={5}
              delay={1}
            />

            {/* Otter 4: Happy Otter (Bottom Right - Main Focus) */}
            <FloatingImage 
              src="/PR-OTTER.jpg" 
              className="absolute bottom-0 right-4 w-[260px] z-40"
              rotate="3deg"
              floatDuration={8}
              delay={1.5}
            />

            {/* Decorative Orbiting Circles */}
            <motion.div 
               animate={{ rotate: 360 }}
               transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
               className="absolute w-[110%] h-[110%] border border-dashed border-slate-100 rounded-full -z-10 pointer-events-none"
            />
          </div>

        </div>
      </div>
    </section>
  );
}

// --- High-End Floating Image Component ---
function FloatingImage({ src, className, rotate, floatDuration, delay }: any) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      animate={{ 
        y: [0, -20, 0],
        rotate: [rotate, rotate, rotate] 
      }}
      transition={{ 
        y: { duration: floatDuration, repeat: Infinity, ease: "easeInOut", delay },
        opacity: { duration: 0.8, delay }
      }}
      whileHover={{ 
        scale: 1.1, 
        rotate: "0deg", 
        zIndex: 100,
        transition: { duration: 0.3 } 
      }}
      className={`${className} cursor-pointer group/img`}
    >
      <div className="relative p-2 bg-white rounded-[2.5rem] shadow-[0_20px_50px_rgba(0,0,0,0.15)] border border-slate-100 overflow-hidden">
         {/* Inner Glow Effect */}
         <div className="absolute inset-0 bg-gradient-to-tr from-white/20 to-transparent opacity-0 group-hover/img:opacity-100 transition-opacity" />
         
         <img 
           src={src} 
           alt="Unique Otter" 
           className="w-full h-auto rounded-[2rem] object-cover transition-transform duration-500"
         />
      </div>
    </motion.div>
  );
}

function FeatureItem({ color, text }: { color: string; text: string }) {
  return (
    <li className="flex gap-3 items-center group">
      <div className={`w-5 h-5 rounded-full ${color} flex items-center justify-center shrink-0 shadow-md transform group-hover:scale-125 transition-transform`}>
        <CheckCircle2 size={12} className="text-white" />
      </div>
      <span className="text-slate-700 font-medium group-hover:text-blue-600 transition-colors">{text}</span>
    </li>
  );
}