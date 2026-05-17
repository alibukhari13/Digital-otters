/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @next/next/no-img-element */
"use client";

import React from "react";
import { motion } from "framer-motion";
import { Calendar, ArrowRight, Sparkles } from "lucide-react";
import Link from "next/link";

const blogPosts = [
  {
    title: "LinkedIn to Pipeline: How to Identify and Convert Hidden Website Visitors",
    date: "May 10, 2026",
    category: "STRATEGY",
    img: "/linkedin.webp",
    href: "/blog/linkedin-to-pipeline",
    gradient: "from-blue-500 to-cyan-400",
    delay: 0.1,
  },
  {
    title: "How to Push Down Negative Search Results on Google (A 2026 Guide)",
    date: "May 6, 2026",
    category: "SEO",
    img: "/how-to-use-chatgpt-for-seo-.jpg",
    href: "/blog/push-down-negative-results",
    gradient: "from-amber-400 to-orange-500",
    delay: 0.15,
  },
  {
    title: "The 5-Minute SEO Health Check: Is Your Site Ready for 2026?",
    date: "April 19, 2026",
    category: "GUIDE",
    img: "/health-check.jpg",
    href: "/blog/seo-health-check",
    gradient: "from-emerald-400 to-teal-500",
    delay: 0.2,
  },
  {
    title: "How to Use ChatGPT for SEO in 2026: Content & Technical Strategies",
    date: "April 15, 2026",
    category: "AI TECH",
    img: "/how-to-use-chatgpt-for-seo.jpg",
    href: "/blog/chatgpt-for-seo",
    gradient: "from-purple-500 to-indigo-600",
    delay: 0.25,
  },
];

export default function Resources() {
  return (
    <section className="py-24 bg-white relative overflow-hidden font-sans">
      
      {/* --- Background efforts --- */}
      <motion.div 
        animate={{ x: [0, 30, 0], y: [0, 20, 0], opacity: [0.2, 0.4, 0.2] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-0 left-[-10%] w-[500px] h-[500px] bg-blue-50 rounded-full blur-[120px] pointer-events-none"
      />
      <motion.div 
        animate={{ x: [0, -30, 0], y: [0, -40, 0], opacity: [0.15, 0.3, 0.15] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="absolute bottom-0 right-[-5%] w-[600px] h-[600px] bg-yellow-50/50 rounded-full blur-[130px] pointer-events-none"
      />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* --- Header Section --- */}
        <div className="text-center mb-16">
          <motion.div 
            initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            className="inline-flex items-center gap-2 bg-slate-50 border border-slate-200 px-4 py-1.5 rounded-full mb-4 shadow-sm"
          >
            <Sparkles size={14} className="text-blue-600" />
            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-slate-500">Industry Insights</span>
          </motion.div>
          
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight mb-6 leading-tight">
            Our Informational <br />
            <motion.span 
              animate={{ backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }}
              transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
              className="bg-[length:200%_auto] bg-clip-text text-transparent bg-gradient-to-r from-blue-600 via-amber-500 to-blue-600"
            >
              Resources
            </motion.span>
          </h2>
        </div>

        {/* --- Blog Grid --- */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {blogPosts.map((post, index) => (
            <ResourceCard key={index} {...post} />
          ))}
        </div>

        {/* --- Footer Link --- */}
        <div className="mt-16 text-center">
           <Link href="/blog" className="inline-flex items-center gap-2 text-slate-400 hover:text-blue-600 transition-all group text-xs font-bold uppercase tracking-widest">
              Browse All Articles
              <ArrowRight size={14} className="group-hover:translate-x-1.5 transition-transform" />
           </Link>
        </div>
        
      </div>
    </section>
  );
}

function ResourceCard({ title, date, category, img, href, gradient, delay }: any) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
      className="group relative h-full"
    >
      {/* 1. Subtle Back Glow */}
      <div className={`absolute -inset-0.5 bg-gradient-to-r ${gradient} rounded-[2rem] blur-[10px] opacity-0 group-hover:opacity-20 transition duration-500`}></div>
      
      {/* 2. Main Card Body */}
      <Link href={href} className="relative h-full block bg-white border border-slate-100 rounded-[2rem] p-4 pb-7 transition-all duration-500 shadow-sm hover:shadow-2xl group-hover:-translate-y-2 flex flex-col">
        
        {/* 3. Thumbnail Area (Inset Style) */}
        <div className="relative aspect-[16/10] overflow-hidden rounded-[1.5rem] mb-6 bg-slate-50 border border-slate-50 shadow-inner">
           <img 
            src={img} 
            alt={title} 
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
           />
           {/* Category Badge on Image */}
           <div className="absolute top-3 left-3">
              <span className="bg-white/90 backdrop-blur-md px-3 py-1 rounded-lg text-[9px] font-black text-slate-900 shadow-sm uppercase tracking-tighter">
                {category}
              </span>
           </div>
        </div>

        {/* 4. Content Area */}
        <div className="px-3 flex flex-col flex-grow">
          {/* Date with Icon */}
          <div className="flex items-center gap-2 mb-3 text-slate-400 font-bold text-[10px] uppercase tracking-widest">
             <Calendar size={12} className="text-blue-500" />
             {date}
          </div>

          {/* Title: 17px Semi-Bold for better look */}
          <h3 className="text-[17px] font-bold text-slate-900 leading-[1.4] group-hover:text-blue-600 transition-colors line-clamp-3 mb-6">
            {title}
          </h3>

          {/* 5. Interactive Action Link */}
          <div className="mt-auto flex items-center justify-between">
             <div className="flex items-center gap-1.5 text-[11px] font-black uppercase tracking-wider text-slate-400 group-hover:text-blue-600 transition-colors">
                Read Guide
                <ArrowRight size={13} className="group-hover:translate-x-1 transition-transform" />
             </div>
             {/* Tiny Decorative Circle */}
             <div className="w-1.5 h-1.5 rounded-full bg-slate-200 group-hover:bg-blue-400 transition-colors"></div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}