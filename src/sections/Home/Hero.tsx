/* eslint-disable react/no-unescaped-entities */
/* eslint-disable @next/next/no-img-element */
"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-24 sm:pt-28 lg:pt-32 pb-16 overflow-hidden bg-[#030712] font-sans text-white">
      
      {/* --- 1. Background Animated Efforts --- */}
      <motion.div 
        animate={{ scale: [1, 1.1, 1], opacity: [0.15, 0.25, 0.15] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-[-5%] left-[-5%] w-[300px] md:w-[600px] h-[300px] md:h-[600px] bg-blue-600/20 rounded-full blur-[100px] md:blur-[140px] pointer-events-none z-0"
      />
      <motion.div 
        animate={{ scale: [1, 1.2, 1], opacity: [0.1, 0.18, 0.1], x: [0, -20, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-[-5%] right-[-5%] w-[350px] md:w-[550px] h-[350px] md:h-[550px] bg-amber-500/20 rounded-full blur-[100px] md:blur-[130px] pointer-events-none z-0"
      />

      {/* Grid Pattern */}
      <div className="absolute inset-0 z-0 opacity-[0.08] pointer-events-none bg-[linear-gradient(to_right,#ffffff10_1px,transparent_1px),linear-gradient(to_bottom,#ffffff10_1px,transparent_1px)] bg-[size:30px_30px] md:bg-[size:45px_45px]"></div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8 w-full z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          
          {/* --- 2. Left Content Area --- */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="flex flex-col items-center lg:items-start text-center lg:text-left relative z-20"
          >
            {/* Animated Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 mb-6 backdrop-blur-md">
              <Sparkles size={14} className="text-amber-400 animate-pulse" />
              <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-gray-400">Strategic Digital Growth</span>
            </div>

            {/* Heading with Moving Shades */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-black leading-[1.15] lg:leading-[1.1] tracking-tight mb-8">
              <motion.span 
                animate={{ backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }}
                transition={{ duration: 7, repeat: Infinity, ease: "linear" }}
                className="bg-[length:200%_auto] bg-clip-text text-transparent bg-gradient-to-r from-[#bef264] via-[#22d3ee] to-[#fbbf24]"
              >
                Digital Marketing, Web Dev <br className="hidden sm:block" /> & Cloud Solutions
              </motion.span>
            </h1>

            <p className="text-sm sm:text-base md:text-lg text-slate-400 leading-relaxed font-normal mb-10 max-w-xl">
              We engineer <span className="text-white font-medium">high-impact</span> digital solutions. 
              Our agency blends creative excellence with 
              <span className="text-amber-400 font-medium"> performance-led</span> strategies to scale your business.
            </p>

            {/* --- REFINED STABLE BUTTON --- */}
            <div className="relative group">
              <Link href="https://digitalotters.com/contact-us/">
                <div className="relative z-30">
                  <div className="absolute -inset-1.5 bg-gradient-to-r from-blue-600 via-cyan-400 to-amber-500 rounded-2xl blur-lg opacity-30 group-hover:opacity-100 transition-opacity duration-500"></div>
                  
                  <motion.button
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.96 }}
                    className="relative flex items-center gap-4 sm:gap-6 bg-[#080808] border border-white/20 text-white font-bold py-4 md:py-5 px-8 md:px-10 rounded-2xl overflow-hidden shadow-2xl transition-all duration-300 group-hover:border-white/40 cursor-pointer"
                  >
                    <motion.div 
                      initial={{ x: "-100%" }}
                      whileHover={{ x: "100%" }}
                      transition={{ duration: 0.8, ease: "easeInOut" }}
                      className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent skew-x-[-30deg] pointer-events-none"
                    />

                    <span className="text-sm sm:text-base md:text-lg tracking-tight relative z-10 leading-none">
                      Get a Free Proposal
                    </span>

                    <div className="relative flex items-center justify-center w-8 h-8 md:w-10 md:h-10 rounded-xl bg-white/5 border border-white/10 overflow-hidden group-hover:bg-amber-400 transition-all duration-500 group-hover:rotate-[360deg]">
                      <ArrowRight size={18} className="text-amber-400 group-hover:text-black transition-colors duration-300" />
                    </div>
                  </motion.button>
                </div>
              </Link>
            </div>
          </motion.div>

          {/* --- 3. Right Content Area (Stable Tech Frame) --- */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.2 }}
            className="relative flex justify-center lg:justify-end z-10"
          >
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[110%] h-[110%] bg-gradient-to-br from-blue-500/10 via-amber-500/10 to-transparent rounded-full blur-[80px] md:blur-[100px] animate-pulse pointer-events-none"></div>

            <div className="relative max-w-[320px] sm:max-w-[450px] md:max-w-[550px]">
              <motion.div 
                animate={{ rotate: 360 }}
                transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
                className="absolute -inset-6 md:-inset-10 border border-dashed border-white/10 rounded-[3rem] md:rounded-[4.5rem] z-0 pointer-events-none hidden sm:block"
              />

              <div className="relative z-10 p-2 md:p-3 rounded-[2.5rem] md:rounded-[3.5rem] bg-white/5 border border-white/10 shadow-2xl backdrop-blur-sm overflow-hidden group">
                <div className="relative rounded-[2rem] md:rounded-[3rem] bg-[#030712]/60 overflow-hidden">
                    <img 
                      src="/hero-otters.png" 
                      alt="Digital Otters Group" 
                      className="w-full h-auto drop-shadow-[0_20px_40px_rgba(0,0,0,0.6)] transform transition-transform duration-700 hover:scale-105"
                      onError={(e) => { e.currentTarget.src = "https://www.digitalotters.com/wp-content/uploads/2024/03/otters-group.png" }}
                    />
                </div>
                <div className="absolute top-4 left-4 md:top-6 md:left-6 w-2 md:w-2.5 h-2 md:h-2.5 rounded-full bg-blue-500 shadow-[0_0_12px_#3b82f6]"></div>
                <div className="absolute bottom-6 right-6 md:bottom-10 md:right-6 w-2 md:w-2.5 h-2 md:h-2.5 rounded-full bg-amber-400 shadow-[0_0_12px_#fbbf24]"></div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>

      {/* Bottom Vignette */}
      <div className="absolute bottom-0 left-0 right-0 h-32 md:h-40 bg-gradient-to-t from-[#030712] via-[#030712]/80 to-transparent z-[20] pointer-events-none"></div>
    </section>
  );
}