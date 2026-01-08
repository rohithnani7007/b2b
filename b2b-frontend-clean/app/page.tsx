"use client";
import React, { useState } from "react";
import Link from "next/link";
import { 
  Search, ShieldCheck, Globe, Zap, ArrowRight, 
  X, MessageCircle, FileText, Send, UserPlus, 
  TrendingUp, CheckCircle2, Briefcase, Lock
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import DiscoverPage from "./discover"; 

export default function SinbadPlatform() {
  const [activeView, setActiveView] = useState("home"); 
  const [isChatOpen, setIsChatOpen] = useState(false);

  // Animation Variants
  const fadeInUp = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 }
  };

  const staggerContainer = {
    animate: { transition: { staggerChildren: 0.1 } }
  };

  return (
    <div className="min-h-screen bg-white text-[#001d3d] selection:bg-[#0077b6] selection:text-white">
      {/* ================= NAVIGATION ================= */}
      <nav className="fixed top-0 w-full z-[100] bg-white/80 backdrop-blur-md border-b border-slate-100 px-12 py-5 flex justify-between items-center">
        <div className="flex items-center gap-12">
          <button onClick={() => setActiveView("home")} className="flex items-center gap-2 outline-none group">
             <motion.img 
                whileHover={{ rotate: 10, scale: 1.1 }}
                src="https://cdn-icons-png.flaticon.com/512/931/931949.png" 
                className="w-9 h-9 object-contain" 
                alt="logo" 
             />
             <div className="flex flex-col leading-none text-left">
                <span className="text-2xl font-[1000] tracking-tighter text-[#001d3d]">Sinbad</span>
                <span className="text-[9px] font-bold uppercase tracking-[0.15em] text-[#0077b6]">Intelligent Trade Connect</span>
             </div>
          </button>
          
          <div className="hidden lg:flex gap-10 text-[14px] font-bold uppercase tracking-wider">
            <button 
              onClick={() => setActiveView("discover")}
              className={`flex items-center gap-2 transition-colors outline-none ${activeView === "discover" ? "text-[#0077b6]" : "text-slate-400 hover:text-[#001d3d]"}`}
            >
              <Search size={16}/> Discover
            </button>
            <Link href="/dashboard" className="text-slate-400 hover:text-[#0077b6] transition-colors">Dashboard</Link>
          </div>
        </div>

        <div className="flex items-center gap-6">
          <Link href="/portal-login" className="px-6 py-2.5 text-[11px] font-black uppercase tracking-widest text-[#0077b6] bg-[#0077b6]/5 border border-[#0077b6]/20 rounded-full hover:bg-[#0077b6] hover:text-white transition-all">
            Login
          </Link>
          <div className="flex items-center gap-3 pl-6 border-l border-slate-200">
            <div className="w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center text-slate-400">
              <UserPlus size={20} />
            </div>
            <div className="text-left hidden md:block">
              <p className="text-[13px] font-black text-[#001d3d]">Marco Polo</p>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">Buyer Account</p>
            </div>
          </div>
        </div>
      </nav>

      {/* ================= MAIN CONTENT ================= */}
      <main className="pt-24">
        <AnimatePresence mode="wait">
          {activeView === "home" ? (
            <motion.div 
              key="home" 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }} 
              exit={{ opacity: 0 }} 
              className="px-0"
            >
              {/* Hero Section */}
              <section className="pt-1 pb-24 text-center max-w-5xl mx-auto px-6">
                <motion.div 
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 text-[#0077b6] text-[12px] font-bold uppercase tracking-wider mb-10 border border-blue-100"
                >
                  <span className="w-2 h-2 rounded-full bg-[#0077b6] animate-pulse" />
                  Verified B2B Trade Ecosystem
                </motion.div>
                
                 <h1 className="text-7xl md:text-[90px] font-black text-[#001d3d] mb-8 leading-[0.95] tracking-tighter">

                  Global Sourcing, <br />

                  <span className="text-[#0077b6] italic">Intelligently Connected</span>

                </h1>

                <motion.p 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.4 }}
                  className="text-slate-500 text-xl max-w-2xl mx-auto mb-12 leading-relaxed font-medium"
                >
                  Sinbad connects verified global suppliers with serious bulk buyers through a transparent, secure platform.
                </motion.p>

                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 }}
                  className="flex justify-center gap-5"
                >
                  <button 
                    onClick={() => setActiveView("discover")}
                    className="bg-[#001d3d] text-white px-10 py-5 rounded-2xl font-black uppercase text-[13px] tracking-widest flex items-center gap-3 hover:scale-[1.05] transition-all shadow-2xl shadow-blue-900/20 active:scale-95"
                  >
                    Start Sourcing Now <ArrowRight size={20} />
                  </button>
                  <Link 
                    href="/register" 
                    className="bg-white border-2 border-slate-100 text-[#001d3d] px-10 py-5 rounded-2xl font-black uppercase text-[13px] tracking-widest hover:bg-slate-50 transition-all active:scale-95"
                  >
                    Register as Supplier
                  </Link>
                </motion.div>
              </section>

              {/* Stats Box - Enhanced UI */}
              <motion.div 
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="max-w-6xl mx-auto px-6 relative z-20 translate-y-[85px]"
              >
                <div className="bg-white rounded-[100px] py-16 shadow-[0_40px_80px_-15px_rgba(0,0,0,0.12)] flex items-center justify-around border border-slate-50">
                  <div className="text-center px-6">
                    <h3 className="text-[52px] font-[1000] text-[#001d3d] leading-none mb-1 tracking-tighter">12k+</h3>
                    <p className="text-[12px] font-bold text-slate-400 uppercase tracking-widest">Verified Suppliers</p>
                  </div>
                  <div className="h-16 w-px bg-slate-100" />
                  <div className="text-center px-6">
                    <h3 className="text-[52px] font-[1000] text-[#001d3d] leading-none mb-1 tracking-tighter">$2.4B</h3>
                    <p className="text-[12px] font-bold text-slate-400 uppercase tracking-widest">Trade Facilitated</p>
                  </div>
                  <div className="h-16 w-px bg-slate-100" />
                  <div className="text-center px-6">
                    <h3 className="text-[52px] font-[1000] text-[#001d3d] leading-none mb-1 tracking-tighter">45+</h3>
                    <p className="text-[12px] font-bold text-slate-400 uppercase tracking-widest">Countries Active</p>
                  </div>
                </div>
              </motion.div>

              {/* Dark Section - Advanced Design */}
              <section className="bg-[#001d3d] pt-56 pb-32 px-10 rounded-t-[80px] relative z-10 overflow-hidden">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full opacity-10 pointer-events-none">
                  <div className="absolute top-20 left-20 w-96 h-96 bg-[#0077b6] rounded-full blur-[150px]" />
                </div>

                <motion.h2 
                  whileInView={{ opacity: 1, y: 0 }}
                  initial={{ opacity: 0, y: 20 }}
                  className="text-center text-white text-[60px] font-[1000] mb-4 tracking-tight"
                >
                  Built for Modern Trade
                </motion.h2>
                <p className="text-center text-[#0077b6] text-xl font-bold mb-24 opacity-90">
                  Eliminating friction in global B2B procurement with technology and trust.
                </p>

                <motion.div 
                  variants={staggerContainer}
                  initial="initial"
                  whileInView="animate"
                  viewport={{ once: true }}
                  className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-6 mb-40"
                >
                  {[
                    { icon: <ShieldCheck size={32}/>, title: "Zero Trust Gap", desc: "Every supplier is rigorously verified before listing." },
                    { icon: <Zap size={32}/>, title: "Live Availability", desc: "No more guessing. See real stock levels in real-time." },
                    { icon: <Globe size={32}/>, title: "Global Reach", desc: "Connect with buyers from Venice to Shanghai seamlessly." },
                    { icon: <TrendingUp size={32}/>, title: "Data Driven", desc: "Intelligent pricing tiers and bulk negotiation tools." }
                  ].map((item, idx) => (
                    <motion.div 
                      key={idx} 
                      variants={fadeInUp}
                      whileHover={{ y: -10, backgroundColor: "rgba(255,255,255,0.08)" }}
                      className="bg-white/5 border border-white/10 p-10 rounded-[40px] text-white transition-all cursor-default group"
                    >
                      <div className="text-[#0077b6] mb-8 group-hover:scale-110 transition-transform duration-300">
                        {item.icon}
                      </div>
                      <h3 className="text-2xl font-bold mb-4 tracking-tight">{item.title}</h3>
                      <p className="text-slate-400 text-sm leading-relaxed">{item.desc}</p>
                    </motion.div>
                  ))}
                </motion.div>

                {/* The Sinbad Journey */}
                <h2 className="text-center text-white text-[54px] font-[1000] mb-24 tracking-tight">The Sinbad Journey</h2>
                <motion.div 
                  variants={staggerContainer}
                  initial="initial"
                  whileInView="animate"
                  viewport={{ once: true }}
                  className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 text-center"
                >
                  {[
                    { step: "01", title: "List / Discover", desc: "Suppliers list bulk products; Buyers discover vetted goods.", icon: <Briefcase size={28}/> },
                    { step: "02", title: "Enquiry", desc: "Structured negotiation for price, quantity, and timelines.", icon: <FileText size={28}/> },
                    { step: "03", title: "Order Blocking", desc: "Secure availability by blocking quantities mid-negotiation.", icon: <Lock size={28}/> },
                    { step: "04", title: "Execution", desc: "Secure payments and tracked global fulfillment.", icon: <CheckCircle2 size={28}/> }
                  ].map((item, idx) => (
                    <motion.div key={idx} variants={fadeInUp} className="flex flex-col items-center">
                      <motion.div 
                        whileHover={{ rotate: 5, scale: 1.1 }}
                        className="w-[90px] h-[90px] bg-white rounded-[30px] flex items-center justify-center text-[#0077b6] mb-8 shadow-[0_20px_40px_rgba(0,0,0,0.3)]"
                      >
                        {item.icon}
                      </motion.div>
                      <span className="text-[#0077b6] font-black text-[13px] mb-3 tracking-[0.3em]">{item.step}</span>
                      <h4 className="text-white text-[22px] font-bold mb-4 tracking-tight">{item.title}</h4>
                      <p className="text-slate-400 text-[14px] leading-relaxed max-w-[220px] opacity-80">{item.desc}</p>
                    </motion.div>
                  ))}
                </motion.div>
              </section>

              {/* Comparison Table */}
              <section className="py-32 bg-slate-50 flex justify-center px-6">
                <motion.div 
                  whileInView={{ opacity: 1, scale: 1 }}
                  initial={{ opacity: 0, scale: 0.95 }}
                  className="w-full max-w-4xl bg-white rounded-[50px] overflow-hidden shadow-[0_50px_100px_-20px_rgba(0,0,0,0.1)] border border-slate-100"
                >
                  <table className="w-full text-left">
                    <thead>
                      <tr className="text-white text-[13px] font-black uppercase tracking-widest">
                        <th className="bg-[#001d3d] p-10">Feature</th>
                        <th className="bg-[#001d3d] p-10 opacity-60">Traditional B2B</th>
                        <th className="bg-[#0077b6] p-10">Sinbad Trade</th>
                      </tr>
                    </thead>
                    <tbody className="text-[16px]">
                      {[
                        { f: "Communication", t: "Email / WhatsApp Chaos", s: "Structured Workflows" },
                        { f: "Pricing", t: "Manual Quotes Only", s: "Transparent Tiers" },
                        { f: "Trust", t: "Unverified Lists", s: "Verified Vetting" },
                        { f: "Audit Trail", t: "Scattered Messages", s: "Negotiation History" }
                      ].map((row, i) => (
                        <tr key={i} className="border-b border-slate-50 last:border-0 hover:bg-slate-50/50 transition-colors">
                          <td className="p-10 font-bold text-slate-700">{row.f}</td>
                          <td className="p-10 text-slate-400 italic font-medium">{row.t}</td>
                          <td className="p-10 font-black text-[#0077b6]">{row.s}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </motion.div>
              </section>

              {/* Footer */}
              <footer className="max-w-6xl mx-auto pb-20 flex flex-col items-center border-t border-slate-100 pt-20">
                <div className="flex gap-12 opacity-40 text-[11px] font-black uppercase tracking-[0.3em] text-[#001d3d] mb-8">
                   <span className="hover:text-[#0077b6] cursor-pointer transition-colors">Suppliers</span> 
                   <span className="hover:text-[#0077b6] cursor-pointer transition-colors">Buyers</span> 
                   <span className="hover:text-[#0077b6] cursor-pointer transition-colors">Verification</span> 
                   <span className="hover:text-[#0077b6] cursor-pointer transition-colors">Pricing</span>
                </div>
                <p className="text-slate-300 text-[11px] uppercase font-bold tracking-widest italic">© 2026 Sinbad Intelligent Trade Connect</p>
              </footer>
            </motion.div>
          ) : (
            <DiscoverPage key="discover" />
          )}
        </AnimatePresence>
      </main>

      {/* CHATBOT */}
      <div className="fixed bottom-10 right-10 z-[200]">
        <AnimatePresence>
          {isChatOpen && (
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="absolute bottom-24 right-0 w-[400px] bg-white rounded-[40px] shadow-[0_50px_100px_-15px_rgba(0,0,0,0.25)] border border-slate-100 overflow-hidden flex flex-col"
            >
              <div className="bg-[#001d3d] p-8 text-white flex justify-between items-center">
                <div className="flex items-center gap-4">
                  <div className="w-3 h-3 rounded-full bg-green-400 shadow-[0_0_15px_rgba(74,222,128,0.6)] animate-pulse" />
                  <div>
                    <h4 className="font-black text-sm uppercase tracking-widest">Sinbad Concierge</h4>
                    <p className="text-[10px] text-sky-300 font-bold uppercase tracking-tighter">AI Assistant Online</p>
                  </div>
                </div>
                <button onClick={() => setIsChatOpen(false)} className="hover:rotate-90 transition-transform duration-300"><X size={24}/></button>
              </div>
              <div className="h-[400px] p-8 overflow-y-auto bg-slate-50/50">
                <motion.div 
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="bg-white p-6 rounded-[30px] rounded-tl-none shadow-sm text-[15px] text-slate-600 border border-slate-100 leading-relaxed"
                >
                  Welcome to Sinbad! I can help you find verified suppliers or explain our secure order blocking process. What are you looking for today?
                </motion.div>
              </div>
              <div className="p-6 bg-white border-t border-slate-100 flex gap-3">
                <input className="flex-1 bg-slate-100 rounded-2xl px-6 py-4 text-sm outline-none focus:ring-2 ring-[#0077b6]/30 transition-all" placeholder="Type your message..." />
                <button className="bg-[#0077b6] text-white p-4 rounded-2xl hover:bg-[#001d3d] transition-all hover:scale-105 active:scale-95"><Send size={22}/></button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
        <motion.button 
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => setIsChatOpen(!isChatOpen)}
          className="w-20 h-20 bg-[#001d3d] text-white rounded-[30px] shadow-[0_20px_40px_rgba(0,0,0,0.2)] flex items-center justify-center transition-all group"
        >
          {isChatOpen ? <X size={36}/> : <MessageCircle size={36} className="group-hover:rotate-12 transition-transform"/>}
        </motion.button>
      </div>
    </div>
  );
}