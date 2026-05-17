/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import React from "react";
import { motion } from "framer-motion";
import { 
  Share2, Target, Search, Code2, ShieldCheck, Server, Check, ArrowRight 
} from "lucide-react";

const services = [
  {
    title: "Social Media Marketing Services",
    intro: "Our expert social media management services help businesses grow with targeted strategies and engagement-driven content.",
    subhead: "Creative Social Media Management Services:",
    features: ["Facebook Management", "Instagram Management", "X Management", "LinkedIn Management", "TikTok Management", "Snapchat Management", "YouTube Management"],
    btnText: "Get Social Media Quote",
    icon: <Share2 size={24} />,
    gradient: "from-blue-500 to-amber-400",
    delay: 0.1,
  },
  {
    title: "Pay Per Click (PPC) Management",
    intro: "Our Result Oriented Services providing advertising services on Google, Facebook, Instagram, LinkedIn, and TikTok.",
    subhead: "Paid Advertisement PPC Management Services:",
    features: ["Facebook Ads Management", "Instagram Ads Management", "X Ads Management", "LinkedIn Ads Management", "TikTok Ads Management", "Snapchat Ads Management", "YouTube Ads Management"],
    btnText: "Get PPC Management Quote",
    icon: <Target size={24} />,
    gradient: "from-amber-500 to-blue-500",
    delay: 0.15,
  },
  {
    title: "Search Engine Optimization - SEO",
    intro: "We offer White-hat SEO services designed to keep your website or mobile app on the first page of Google and Bing.",
    subhead: "Result-Oriented SEO Services:",
    features: ["Local SEO", "Technical SEO", "Link Building", "Enterprise SEO", "Ecommerce SEO", "International SEO", "Google Listing SEO"],
    btnText: "Get SEO Optimization Quote",
    icon: <Search size={24} />,
    gradient: "from-blue-400 to-cyan-600",
    delay: 0.2,
  },
  {
    title: "Website Development",
    intro: "Delivering top-tier web development services tailored for e-commerce brands, with rapid delivery and SEO optimization.",
    subhead: "Web Development Services:",
    features: ["WordPress Development", "PHP Development", "Laravel Development", "Node Development", "Shopify Development", "Magento Development"],
    btnText: "Get Web Development Quote",
    icon: <Code2 size={24} />,
    gradient: "from-emerald-400 to-blue-500",
    delay: 0.25,
  },
  {
    title: "Website Maintenance",
    intro: "We ensure an experience free of frustration and errors with advanced security and premium support.",
    subhead: "Malware Cleaning Services:",
    features: ["Website Maintenance", "Website Malware Removal", "Blacklist Removal", "Brute Force Protection", "Vulnerabilities Scanning", "Behavioral Analysis"],
    btnText: "Get Web Maintenance Quote",
    icon: <ShieldCheck size={24} />,
    gradient: "from-blue-600 to-amber-500",
    delay: 0.3,
  },
  {
    title: "Domains & Hosting",
    intro: "We promise to keep your brand online 24/7 with lightning-fast, secure, scalable and transparent pricing web hosting.",
    subhead: "Web Hosting, Domains & Cloud:",
    features: ["Domain Registration", "Premium Domain Names", "Lightening Fast Hosting", "Secure Cloud Hosting", "Deployment Services", "Backup Services"],
    btnText: "Buy Web Hosting & Domains",
    icon: <Server size={24} />,
    gradient: "from-amber-400 to-cyan-500",
    delay: 0.35,
  },
];

export default function Services() {
  return (
    <section className="py-24 bg-white font-sans relative overflow-hidden">
      
      {/* --- 1. Background Grid & Animated Efforts --- */}
      <div className="absolute inset-0 opacity-[0.35] pointer-events-none bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:32px_32px]"></div>
      
      {/* Bluish Effort Orb */}
      <motion.div 
        animate={{ scale: [1, 1.2, 1], opacity: [0.15, 0.3, 0.15], x: [0, 40, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-0 left-[-10%] w-[600px] h-[600px] bg-blue-400 rounded-full blur-[140px] pointer-events-none"
      />
      
      {/* Yellowish Effort Orb */}
      <motion.div 
        animate={{ scale: [1.2, 1, 1.2], opacity: [0.1, 0.2, 0.1], y: [0, -40, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="absolute bottom-0 right-[-5%] w-[600px] h-[600px] bg-amber-300/40 rounded-full blur-[130px] pointer-events-none"
      />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* --- 2. Header Section with Animated Bluish/Yellowish Shades --- */}
        <div className="text-center mb-16">
          <motion.div 
            initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            className="inline-flex items-center gap-2 bg-slate-50 border border-slate-200 px-4 py-1.5 rounded-full mb-4 shadow-sm"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse"></span>
            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-slate-500">Premium Solutions</span>
          </motion.div>
          
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#0f1b3d] tracking-tight mb-6">
            Services designed to <br />
            {/* ✅ Animated Heading (Bluish & Yellowish Shades like Hero) */}
            <motion.span 
              animate={{ 
                backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] 
              }}
              transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
              className="bg-[length:200%_auto] bg-clip-text text-transparent bg-gradient-to-r from-blue-600 via-[#fbbf24] to-blue-600"
            >
              scale your brand
            </motion.span>
          </h2>
        </div>

        {/* --- 3. Services Grid --- */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <ServiceCard key={index} {...service} />
          ))}
        </div>

      </div>
    </section>
  );
}

function ServiceCard({ icon, title, intro, subhead, features, btnText, gradient, delay }: any) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
      className="group relative h-full"
    >
      {/* Back Hover Glow (Using Card's Unique Gradient) */}
      <div className={`absolute -inset-0.5 bg-gradient-to-r ${gradient} rounded-[2.2rem] blur-[8px] opacity-0 group-hover:opacity-100 transition duration-500`}></div>
      
      {/* Main Card Body */}
      <div className="relative h-full bg-white border border-slate-100 rounded-[2rem] p-8 shadow-sm hover:shadow-2xl transition-all duration-300 group-hover:-translate-y-2 flex flex-col">
        
        {/* Icon Box with Theme Colors */}
        <div className={`w-14 h-14 rounded-2xl bg-slate-50 flex items-center justify-center mb-6 text-white bg-gradient-to-br ${gradient} shadow-lg shadow-blue-500/10 group-hover:scale-110 transition-transform duration-500`}>
          {icon}
        </div>
        
        {/* ✅ Card Title (Stable - No Animation) */}
        <h3 className="text-[20px] font-bold text-[#0f1b3d] mb-4 leading-tight tracking-tight">
          {title}
        </h3>
        
        <p className="text-[13px] text-gray-500 leading-relaxed font-normal mb-6">
          {intro}
        </p>

        {/* Detailed Features List from Screenshot */}
        <div className="space-y-4 mb-8">
          <p className="text-[11px] font-black text-slate-800 uppercase tracking-tighter border-b border-slate-50 pb-2">
            {subhead}
          </p>
          <ul className="space-y-2.5">
            {features.map((feature: string, idx: number) => (
              <li key={idx} className="flex items-center gap-2.5 text-[13px] text-slate-600 group/item">
                <div className={`flex-shrink-0 w-4 h-4 rounded-full bg-gradient-to-r ${gradient} flex items-center justify-center shadow-sm`}>
                  <Check size={10} className="text-white" strokeWidth={4} />
                </div>
                <span className="font-medium group-hover/item:text-slate-950 transition-colors">{feature}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Professional Button with Shine effect */}
        <button className="mt-auto group/btn relative w-full overflow-hidden rounded-xl bg-[#01203d] py-3.5 px-6 text-[12px] font-bold text-white transition-all duration-300 hover:scale-[1.02] active:scale-95 shadow-xl">
           {/* Moving Shine Sweep */}
           <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent skew-x-[-20deg] -translate-x-full group-hover/btn:translate-x-full transition-transform duration-700"></div>
           
           <span className="relative z-10 flex items-center justify-center gap-2">
              {btnText}
              <ArrowRight size={14} className="group-hover/btn:translate-x-1 transition-transform" />
           </span>
        </button>

      </div>
    </motion.div>
  );
}