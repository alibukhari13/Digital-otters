/* eslint-disable react/no-unescaped-entities */
/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import React from "react";
import { motion } from "framer-motion";
import { CheckCircle2, Sparkles } from "lucide-react";

const benefitData = [
  {
    title: "Digital Marketing",
    items: [
      "Digital marketing helps businesses reach a larger audience.",
      "Target specific demographics based on age, location, interests, and behavior.",
      "Digital marketing offers higher ROI with budget ads and real-time tracking.",
      "Digital marketing provides insights to measure success and optimize strategies."
    ],
    gradient: "from-blue-500 to-cyan-500",
    delay: 0.1
  },
  {
    title: "SEO Services",
    items: [
      "Our SEO services helps websites rank higher on search engines.",
      "By optimizing for relevant keywords, our SEO services attract users actively searching.",
      "Organic traffic from SEO is free, offering long-term results.",
      "Higher search rankings signal authority and reliability, building trust."
    ],
    gradient: "from-amber-400 to-yellow-600",
    delay: 0.2
  },
  {
    title: "Web Development",
    items: [
      "A well-designed website helps businesses establish credibility.",
      "Optimized website development ensures fast loading times, mobile responsiveness.",
      "An optimized website guides visitors toward actions like purchases or sign-ups.",
      "Our services can evolve with your business, supporting future growth."
    ],
    gradient: "from-emerald-400 to-teal-600",
    delay: 0.3
  },
  {
    title: "PPC Management",
    items: [
      "Our Google, Meta, & TikTok PPC services ensure top search visibility.",
      "Paid ads offer flexible budgets, so you only pay for clicks or impressions.",
      "Maximize ROI with controlled spending and targeted reach.",
      "Track ad performance in real-time, optimizing campaigns for better results."
    ],
    gradient: "from-purple-500 to-blue-600",
    delay: 0.4
  }
];

export default function Benefits() {
  return (
    <section className="py-24 bg-[#030712] relative overflow-hidden font-sans">
      
      {/* --- 1. Background Grid & Animated Efforts --- */}
      <div className="absolute inset-0 opacity-[0.08] pointer-events-none bg-[linear-gradient(to_right,#ffffff10_1px,transparent_1px),linear-gradient(to_bottom,#ffffff10_1px,transparent_1px)] bg-[size:45px_45px]"></div>
      
      {/* Bluish Effort */}
      <motion.div 
        animate={{ scale: [1, 1.2, 1], opacity: [0.15, 0.25, 0.15], x: [-20, 20, -20] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-0 left-[-5%] w-[600px] h-[600px] bg-blue-600/20 rounded-full blur-[140px] pointer-events-none"
      />
      
      {/* Yellowish Effort */}
      <motion.div 
        animate={{ scale: [1.2, 1, 1.2], opacity: [0.1, 0.18, 0.1], y: [20, -20, 20] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="absolute bottom-[-10%] right-[-5%] w-[550px] h-[550px] bg-amber-500/20 rounded-full blur-[130px] pointer-events-none"
      />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* --- 2. Header Section --- */}
        <div className="text-center mb-16">
          <motion.div 
            initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            className="inline-flex items-center gap-2 bg-white/5 border border-white/10 px-4 py-1.5 rounded-full mb-5 backdrop-blur-md"
          >
            <Sparkles size={14} className="text-amber-400" />
            <span className="text-[11px] font-bold uppercase tracking-[0.25em] text-gray-400">Growth Benefits</span>
          </motion.div>
          
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight mb-6">
            Benefits of using <br />
            {/* ✅ Blue/Yellow Animated Heading */}
            <motion.span 
              animate={{ backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }}
              transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
              className="bg-[length:200%_auto] bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-[#fbbf24] to-blue-400"
            >
              Our Services?
            </motion.span>
          </h2>
          
          <p className="text-sm sm:text-base text-slate-400 max-w-2xl mx-auto leading-relaxed font-normal">
            Digital marketing services help businesses reach a wider audience, boost brand awareness, 
            and drive sales. If your business isn't online, you're missing out.
          </p>
        </div>

        {/* --- 3. Benefits Grid --- */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {benefitData.map((benefit, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: benefit.delay }}
              className="group relative h-full"
            >
              {/* ✅ Hover Glow Effect behind card */}
              <div className={`absolute -inset-0.5 bg-gradient-to-r ${benefit.gradient} rounded-2xl blur-[10px] opacity-0 group-hover:opacity-30 transition duration-500`}></div>
              
              {/* Main Card */}
              <div className="relative h-full bg-[#080808]/80 backdrop-blur-sm border border-white/5 rounded-2xl p-6 transition-all duration-300 group-hover:border-white/20 group-hover:-translate-y-2 flex flex-col">
                
                {/* Title (Screenshot Style) */}
                <h3 className="text-[20px] font-bold text-white mb-6 leading-tight group-hover:text-blue-400 transition-colors">
                  {benefit.title}
                </h3>
                
                {/* List Items from Screenshot */}
                <ul className="space-y-5 flex-grow">
                  {benefit.items.map((item, idx) => (
                    <li key={idx} className="flex gap-3 items-start group/item">
                       <div className={`mt-1 w-4.5 h-4.5 rounded-full flex items-center justify-center bg-white/5 group-hover/item:bg-gradient-to-br ${benefit.gradient} transition-all duration-300 shrink-0`}>
                          <CheckCircle2 size={12} className="text-slate-500 group-hover/item:text-white" />
                       </div>
                       <span className="text-[13px] leading-relaxed text-slate-400 group-hover/item:text-slate-200 transition-colors font-normal">
                         {item}
                       </span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}