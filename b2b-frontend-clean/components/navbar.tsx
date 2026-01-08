"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, User, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header 
      className={`fixed top-0 w-full z-[100] transition-all duration-300 ${
        scrolled ? "bg-white/90 backdrop-blur-md py-3 shadow-sm" : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6">
        <nav className="flex items-center justify-between">

          {/* BRAND LOGO - Restricted Size to prevent it from being big */}
          <Link href="/" className="flex items-center gap-3">
            <div className="w-10 h-10 flex-shrink-0 bg-white p-2 rounded-xl shadow-sm border border-slate-100 flex items-center justify-center">
              <img 
                src="https://cdn-icons-png.flaticon.com/512/931/931949.png" 
                className="w-full h-full object-contain" 
                alt="Sinbad" 
              />
            </div>
            <div className="flex flex-col leading-none">
              <span className="text-xl font-black tracking-tighter text-[#001d3d]">Sinbad</span>
              <span className="text-[7px] font-bold uppercase tracking-[0.3em] text-[#0077b6]">Intelligent Trade</span>
            </div>
          </Link>

          {/* THE 3 LINES (CORNER MENU) */}
          <button 
            onClick={() => setMenuOpen(!menuOpen)}
            className="w-10 h-10 rounded-xl bg-white border border-slate-100 flex items-center justify-center text-[#001d3d] hover:bg-slate-50 transition-all shadow-sm"
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>

        </nav>
      </div>

      {/* DROPDOWN MENU */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.95 }}
            className="absolute top-full right-6 w-64 bg-white rounded-3xl shadow-2xl border border-slate-100 p-5 mt-2 overflow-hidden"
          >
            <div className="flex flex-col gap-3">
              <Link 
                href="/portal-login" 
                onClick={() => setMenuOpen(false)}
                className="flex items-center justify-between p-4 bg-slate-50 hover:bg-slate-100 rounded-2xl transition-colors group"
              >
                <span className="text-sm font-bold text-[#001d3d]">Portal Login</span>
                <User size={16} className="text-[#0077b6]" />
              </Link>

              <Link 
                href="/register" 
                onClick={() => setMenuOpen(false)}
                className="flex items-center justify-between p-4 bg-[#001d3d] text-white rounded-2xl hover:bg-[#003566] transition-all"
              >
                <span className="text-sm font-bold">Join Platform</span>
                <ArrowRight size={16} />
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}