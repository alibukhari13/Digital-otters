/* eslint-disable react/no-unescaped-entities */
/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @next/next/no-img-element */
"use client";

import React from "react";
import { motion } from "framer-motion";
import { TrendingUp, Globe, Sparkles } from "lucide-react";

const caseStudies = [
  {
    category: "REAL ESTATE",
    title: "Property Developer",
    stat: "312% increase",
    desc: "in qualified leads in 90 days through targeted Meta & Google campaigns.",
    img: "/PD.jpg",
    gradient: "from-blue-400 to-cyan-400",
    delay: 0.1,
  },
  {
    category: "E-COMMERCE",
    title: "UK Fashion Brand",
    stat: "4.2x ROAS",
    desc: "on Meta and Google ads sustained across 6 months of scaling.",
    img: "/ukfashion-1.jpg",
    gradient: "from-lime-400 to-emerald-400",
    delay: 0.15,
  },
  {
    category: "HEALTHCARE",
    title: "US Dental Network",
    stat: "#1 ranking",
    desc: "on 47 local keywords, doubling monthly appointment bookings.",
    img: "/ud-dental.jpg",
    gradient: "from-cyan-400 to-blue-500",
    delay: 0.2,
  },
  {
    category: "FINANCE",
    title: "US Investment Firm",
    stat: "210% increase",
    desc: "in qualified investor leads through targeted Ads and SEO strategies.",
    img: "/US-investment.jpg",
    gradient: "from-amber-400 to-orange-400",
    delay: 0.25,
  },
  {
    category: "HOSPITALITY",
    title: "UK Luxury Hotel Group",
    stat: "2M+ impressions",
    desc: "and increased direct bookings by 81% using performance-driven creatives.",
    img: "/uk-image.jpg",
    gradient: "from-blue-500 to-indigo-500",
    delay: 0.3,
  },
  {
    category: "TECHNOLOGY",
    title: "US SaaS Platform",
    stat: "43% lower CAC",
    desc: "while scaling monthly demo bookings through LinkedIn Ads and SEO.",
    img: "/US-Saas.jpg",
    gradient: "from-emerald-400 to-teal-500",
    delay: 0.35,
  },
];

export default function BrandsGrowth() {
  return (
    <section className="py-24 bg-white relative overflow-hidden font-sans">
      
      {/* --- 1. Background Animated Efforts (Bluish & Yellowish) --- */}
      <motion.div 
        animate={{ 
          x: [0, 40, 0],
          y: [0, 20, 0],
          opacity: [0.3, 0.5, 0.3]
        }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-0 left-[-10%] w-[500px] h-[500px] bg-blue-50 rounded-full blur-[120px] pointer-events-none"
      />
      
      <motion.div 
        animate={{ 
          x: [0, -30, 0],
          y: [0, -40, 0],
          opacity: [0.2, 0.4, 0.2]
        }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="absolute bottom-0 right-[-5%] w-[600px] h-[600px] bg-yellow-50 rounded-full blur-[130px] pointer-events-none"
      />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* --- 2. Header Section --- */}
        <div className="text-center mb-16">
          <motion.div 
            initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            className="inline-flex items-center gap-2 bg-slate-50 border border-slate-200 px-4 py-1.5 rounded-full mb-5"
          >
            <Sparkles size={14} className="text-blue-600" />
            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-slate-500">Case Studies</span>
          </motion.div>
          
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight mb-6">
            Brands We've{" "}
            {/* ✅ Blue/Yellow Animated Heading Effect */}
            <motion.span 
              animate={{ backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }}
              transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
              className="bg-[length:200%_auto] bg-clip-text text-transparent bg-gradient-to-r from-blue-600 via-amber-500 to-blue-600"
            >
              Helped Grow
            </motion.span>
          </h2>
          
          <p className="text-sm sm:text-base text-slate-500 max-w-2xl mx-auto leading-relaxed font-normal">
            We deliver measurable growth and revenue-focused results for brands across 25+ countries through strategic digital marketing.
          </p>
        </div>

        {/* --- 3. Case Studies Grid --- */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {caseStudies.map((item, index) => (
            <CaseStudyCard key={index} {...item} />
          ))}
        </div>
        
      </div>
    </section>
  );
}

function CaseStudyCard({ category, title, stat, desc, img, gradient, delay }: any) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
      className="group relative h-full"
    >
      {/* Back Hover Glow */}
      <div className={`absolute -inset-0.5 bg-gradient-to-r ${gradient} rounded-[2.2rem] blur-[8px] opacity-0 group-hover:opacity-20 transition duration-500`}></div>
      
      {/* Main Card (White Theme) */}
      <div className="relative h-full bg-white border border-slate-100 rounded-[2rem] overflow-hidden flex flex-col hover:shadow-2xl transition-all duration-500 group-hover:-translate-y-1.5">
        
        {/* Project Image */}
        <div className="relative h-52 overflow-hidden bg-slate-100">
           <img 
            src={img} 
            alt={title} 
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
           />
           <div className="absolute top-4 left-4">
              <span className="px-3 py-1.5 rounded-lg bg-white/90 backdrop-blur-md border border-slate-100 text-[10px] font-black tracking-widest text-slate-900 shadow-sm">
                {category}
              </span>
           </div>
        </div>

        {/* Content Area */}
        <div className="p-8 flex flex-col flex-grow">
          <h3 className="text-[19px] font-bold text-slate-900 mb-4 group-hover:text-blue-600 transition-colors">
            {title}
          </h3>
          
          <div className="flex items-start gap-3">
             <div className="mt-1">
                <TrendingUp size={18} className="text-blue-600" />
             </div>
             <p className="text-[14px] leading-relaxed text-slate-500">
               <span className="text-slate-900 font-black text-[16px]">{stat}</span> {desc}
             </p>
          </div>

          {/* Bottom Link Decoration */}
          <div className="mt-8 pt-6 border-t border-slate-50 flex justify-between items-center">
             <span className="text-[11px] font-bold text-slate-400 uppercase tracking-widest">Case Study</span>
             <div className="w-8 h-8 rounded-full bg-slate-50 text-slate-400 flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-all duration-300">
                <Globe size={14} />
             </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}