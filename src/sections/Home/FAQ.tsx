/* eslint-disable @next/next/no-img-element */
"use client";

import React from "react";
import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";

// ✅ YAHAN APNI IMAGES KA NAAM CHANGE KAREIN
const industries = [
  { name: "Automobile", src: "/auto-mobile_1_11zon.webp", delay: 0.1 }, // public/auto-icon.png
  { name: "Corporate", src: "/corporate_2_11zon.webp", delay: 0.15 },
  { name: "Finance", src: "/finance_4_11zon.webp", delay: 0.2 },
  { name: "Non-Profit", src: "/media-publications_5_11zon.webp", delay: 0.25 },
  { name: "Healthcare", src: "/medical_6_11zon.webp", delay: 0.3 },
  { name: "Real Estate", src: "/real-estate_8_11zon.webp", delay: 0.35 },
  { name: "Ecommerce", src: "/e-commerce.webp", delay: 0.4 },
];

export default function Industries() {
  return (
    <section className="py-24 bg-[#030712] relative overflow-hidden font-sans">
      
      {/* Background Animated Efforts */}
      <motion.div 
        animate={{ scale: [1, 1.1, 1], opacity: [0.15, 0.25, 0.15] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-[-10%] left-[-5%] w-[600px] h-[600px] bg-blue-600 rounded-full blur-[140px] pointer-events-none z-0"
      />
      <motion.div 
        animate={{ scale: [1.2, 1, 1.2], opacity: [0.1, 0.18, 0.1] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="absolute bottom-[-10%] right-[-5%] w-[550px] h-[550px] bg-amber-500 rounded-full blur-[130px] pointer-events-none z-0"
      />

      {/* Grid Pattern */}
      <div className="absolute inset-0 z-0 opacity-[0.08] pointer-events-none bg-[linear-gradient(to_right,#ffffff10_1px,transparent_1px),linear-gradient(to_bottom,#ffffff10_1px,transparent_1px)] bg-[size:40px_40px]"></div>

      <div className="relative max-w-6xl mx-auto px-6 relative z-10">
        
        {/* Header Section */}
        <div className="text-center mb-20">
          <motion.div 
            initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            className="inline-flex items-center gap-2 bg-white/5 border border-white/10 px-4 py-1.5 rounded-full mb-5 backdrop-blur-md"
          >
            <Sparkles size={14} className="text-amber-400 animate-pulse" />
            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-gray-400">Targeted Sectors</span>
          </motion.div>
          
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight mb-6 leading-tight">
            Industries We Serve <br /> with our{" "}
            <motion.span 
              animate={{ backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }}
              transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
              className="bg-[length:200%_auto] bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-[#fbbf24] to-blue-400"
            >
              Services
            </motion.span>
          </h2>
        </div>

        {/* --- 3D Icon Grid --- */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-8 gap-y-12">
          {industries.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: item.delay }}
              className="flex flex-col items-center group cursor-pointer"
            >
              <div className="relative mb-6">
                {/* Back Shadow/Glow */}
                <div className="absolute inset-0 bg-blue-600/20 blur-xl rounded-2xl group-hover:bg-amber-500/30 transition-all duration-500"></div>
                
                {/* 3D Box Container (Blue Box) */}
                <div className="relative w-20 h-20 bg-gradient-to-br from-blue-700 to-blue-900 rounded-[1.5rem] border-b-4 border-r-4 border-blue-950 shadow-2xl flex items-center justify-center transform group-hover:rotate-12 group-hover:-translate-y-2 transition-all duration-500">
                  
                  {/* ✅ YAHAN AAPKI IMAGE LOAD HOGI */}
                  <img 
                    src={item.src} 
                    alt={item.name} 
                    className="w-10 h-10 object-contain drop-shadow-[0_0_8px_rgba(255,255,255,0.3)] group-hover:scale-110 transition-transform duration-500"
                    // Agar image na mile toh ye chota sa gear icon dikhayega backup ke liye
                    onError={(e) => { e.currentTarget.src = "https://cdn-icons-png.flaticon.com/512/126/126472.png" }} 
                  />

                  {/* Reflection Effect */}
                  <div className="absolute top-1 left-2 w-full h-full bg-white/5 rounded-[1.2rem] pointer-events-none"></div>
                </div>
              </div>

              {/* Industry Name */}
              <h3 className="text-[14px] font-bold text-slate-300 group-hover:text-white transition-colors tracking-wide uppercase">
                {item.name}
              </h3>
              
              <div className="mt-2 w-1 h-1 rounded-full bg-blue-600 group-hover:w-8 group-hover:bg-amber-400 transition-all duration-500"></div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}