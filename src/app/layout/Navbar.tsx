/* eslint-disable @next/next/no-img-element */
"use client";

import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { 
  ChevronDown, 
  ArrowRight, 
  Menu, 
  X, 
  Search, 
  ShieldCheck, 
  Code2, 
  ShoppingBag, 
  Globe, 
  Cpu, 
  Settings2,
  Sparkles
} from "lucide-react";
import Link from "next/link";
import MobileMenu from "./MobileMenu";

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<"ai" | "web" | null>(null);
  const pathname = usePathname() || "/";

  // Window resize logic to close mobile menu
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) setIsMobileMenuOpen(false);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-[100] px-4 sm:px-6 lg:px-8 pt-4 transition-all duration-300 font-sans">
      <nav 
        role="navigation" 
        className="max-w-[1200px] mx-auto flex items-center justify-between px-6 py-2 rounded-2xl transition-all duration-300 bg-[#030712]/90 backdrop-blur-xl shadow-2xl shadow-black/60 border border-white/5 relative"
      >
        
        {/* --- LOGO AREA --- */}
        <Link className="shrink-0 relative z-[210]" href="/">
          <div className="flex items-center">
            <img 
              alt="Digital Otters Logo" 
              width="140" height="38" 
              className="w-32 sm:w-36 md:w-38 h-auto object-contain" 
              src="/digital-otters-logo.png" 
              onError={(e) => { 
                (e.target as HTMLImageElement).src = "https://digitalotters.com/wp-content/uploads/2023/12/digital-otters-logo.png" 
              }}
            />
          </div>
        </Link>

        {/* Vertical Divider */}
        <div className="hidden lg:block w-px h-5 bg-white/10 mx-2"></div>

        {/* --- Desktop Navigation Links --- */}
        <ul className="hidden lg:flex items-center gap-1 text-[13.5px] font-medium h-full">
          <li>
            <NavLink label="Social Media" href="/social-media-management" active={pathname === "/social-media-management"} />
          </li>
          
          {/* ✅ AI & Search Dropdown */}
          <li 
            className="relative group h-full py-3"
            onMouseEnter={() => setActiveDropdown('ai')}
            onMouseLeave={() => setActiveDropdown(null)}
          >
            <button className={`flex items-center gap-1 px-3 transition-all cursor-pointer font-normal outline-none ${activeDropdown === 'ai' ? 'text-blue-400' : 'text-zinc-400 hover:text-zinc-200'}`}>
              AI & Search
              <ChevronDown size={14} className={`transition-transform duration-300 ${activeDropdown === 'ai' ? 'rotate-180 text-white' : ''}`} />
            </button>
            <AnimatePresence>
              {activeDropdown === 'ai' && (
                <div className="absolute top-full left-0 pt-2">
                  <DropdownContainer>
                    <DropdownLink href="/seo-services" icon={<Search size={16}/>} label="SEO Services" desc="Search Engine Optimization" />
                    <DropdownLink href="/reputation-management" icon={<ShieldCheck size={16}/>} label="Reputation Management" desc="Protect your brand online" />
                  </DropdownContainer>
                </div>
              )}
            </AnimatePresence>
          </li>
          
          {/* ✅ Web Development Dropdown */}
          <li 
            className="relative group h-full py-3"
            onMouseEnter={() => setActiveDropdown('web')}
            onMouseLeave={() => setActiveDropdown(null)}
          >
            <button className={`flex items-center gap-1 px-3 transition-all cursor-pointer font-normal outline-none ${activeDropdown === 'web' ? 'text-blue-400' : 'text-zinc-400 hover:text-zinc-200'}`}>
              Web Development
              <ChevronDown size={14} className={`transition-transform duration-300 ${activeDropdown === 'web' ? 'rotate-180 text-white' : ''}`} />
            </button>
            <AnimatePresence>
              {activeDropdown === 'web' && (
                <div className="absolute top-full left-0 pt-2">
                  <DropdownContainer isWide>
                    <DropdownLink href="/web-development" icon={<Code2 size={16}/>} label="Web Development" desc="Custom coded solutions" />
                    <DropdownLink href="/shopify-development" icon={<ShoppingBag size={16}/>} label="Shopify Development" desc="E-commerce excellence" />
                    <DropdownLink href="/wordpress-development" icon={<Globe size={16}/>} label="WordPress Development" desc="CMS based websites" />
                    <DropdownLink href="/nodejs-development" icon={<Cpu size={16}/>} label="Node JS Development" desc="Scalable backend apps" />
                    <DropdownLink href="/website-maintenance" icon={<Settings2 size={16}/>} label="Website Maintenance" desc="Keep your site updated" />
                  </DropdownContainer>
                </div>
              )}
            </AnimatePresence>
          </li>

          <li>
            <NavLink label="Paid Ads" href="/paid-ads-management" active={pathname === "/paid-ads-management"} />
          </li>
          <li>
            <NavLink label="Tools" href="https://tools.digitalotters.com/" active={pathname === "/tools"} />
          </li>
        </ul>

        {/* --- Right Side Action --- */}
        <div className="flex items-center gap-3 relative z-[210]">
          <Link href="/contact-us" className="hidden lg:inline-flex items-center gap-2 px-5 py-2 text-[12.5px] font-bold text-white bg-gradient-to-r from-blue-700 via-blue-600 to-blue-800 rounded-xl shadow-lg hover:scale-[1.02] transition-all border border-white/5">
            Get in Touch <ArrowRight size={14} />
          </Link>

          {/* Animated Hamburger Icon */}
          <button 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} 
            className="lg:hidden text-zinc-300 p-1.5 hover:bg-white/10 rounded-xl transition-all"
          >
            {isMobileMenuOpen ? <X size={24} className="text-white" /> : <Menu size={24} />}
          </button>
        </div>

        {/* --- Mobile Menu Logic --- */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <>
              <motion.div 
                initial={{ opacity: 0 }} 
                animate={{ opacity: 1 }} 
                exit={{ opacity: 0 }} 
                onClick={() => setIsMobileMenuOpen(false)} 
                className="fixed inset-0 z-[150] lg:hidden" 
              />
              <MobileMenu onClose={() => setIsMobileMenuOpen(false)} />
            </>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
}

// --- Sub-components (TypeScript Fixed) ---

function NavLink({ label, href, active }: { label: string; href: string; active: boolean }) {
  return (
    <Link 
      href={href} 
      className={`px-3 py-1.5 whitespace-nowrap transition-all duration-200 font-normal ${active ? 'text-white' : 'text-zinc-400 hover:text-zinc-200'}`}
    >
      {label}
    </Link>
  );
}

function DropdownContainer({ children, isWide = false }: { children: React.ReactNode, isWide?: boolean }) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 10, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 10, scale: 0.95 }}
      className={`relative ${isWide ? 'w-72' : 'w-64'} bg-[#030712] border border-white/10 rounded-2xl shadow-2xl p-2 z-[220] backdrop-blur-3xl`}
    >
      <div className="flex flex-col gap-1">{children}</div>
    </motion.div>
  );
}

function DropdownLink({ href, label, icon, desc }: { href: string; label: string; icon: React.ReactNode; desc: string }) {
  return (
    <Link href={href} className="flex items-center gap-3 p-3 rounded-xl hover:bg-white/5 transition-all group">
      <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center text-zinc-400 group-hover:bg-blue-600 group-hover:text-white transition-all shadow-sm">
        {icon}
      </div>
      <div className="flex flex-col">
        <span className="text-[13px] font-bold text-zinc-200 group-hover:text-white transition-colors leading-none">{label}</span>
        <span className="text-[10px] text-zinc-500 group-hover:text-zinc-400 transition-colors mt-1 leading-tight">{desc}</span>
      </div>
    </Link>
  );
}