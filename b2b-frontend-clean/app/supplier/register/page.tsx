"use client";
import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { 
  Factory, 
  ChevronLeft, 
  Loader2, 
  CheckCircle2, 
  Globe, 
  ShieldCheck,
  ArrowRight // Added the missing import
} from "lucide-react";
import Link from "next/link";

export default function SupplierRegister() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // Simulate "Secure Factory Registration" protocol
    setTimeout(() => {
      // Redirects to login with role pre-set
      router.push("/login?role=supplier");
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-[#050a14] flex items-center justify-center p-6 relative">
      {/* Background Glow */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-orange-500/5 blur-[120px] rounded-full pointer-events-none" />

      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-2xl w-full bg-[#0a0f18] border border-white/10 p-10 md:p-14 rounded-[4rem] shadow-2xl relative"
      >
        <Link href="/register" className="absolute left-10 top-10 text-slate-500 hover:text-white transition-colors flex items-center gap-2">
          <ChevronLeft size={20} />
          <span className="text-[10px] font-black uppercase tracking-widest">Back</span>
        </Link>

        <div className="text-center mb-10">
          <div className="w-20 h-20 bg-orange-500/10 rounded-[2rem] flex items-center justify-center mx-auto mb-6 border border-orange-500/20 text-orange-500">
            <Factory size={32} />
          </div>
          <h2 className="text-4xl font-black text-white italic uppercase tracking-tighter">
            Register <span className="text-orange-500">Factory</span>
          </h2>
          <p className="text-slate-500 text-xs font-bold uppercase tracking-widest mt-2">Distribution Node Onboarding</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-4">Company Name</label>
              <input required type="text" placeholder="e.g. Zenith Manufacturing" className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white focus:border-orange-500 outline-none transition-all font-medium" />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-4">Business Email</label>
              <input required type="email" placeholder="factory@company.com" className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white focus:border-orange-500 outline-none transition-all font-medium" />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-4">Factory Location</label>
            <div className="relative">
              <Globe className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-600" size={18} />
              <input required type="text" placeholder="City, Country" className="w-full bg-white/5 border border-white/10 rounded-2xl pl-14 pr-6 py-4 text-white focus:border-orange-500 outline-none transition-all font-medium" />
            </div>
          </div>

          {/* Verification Badges */}
          <div className="p-6 bg-orange-500/5 border border-orange-500/10 rounded-3xl space-y-3">
             <div className="flex items-center gap-3 text-[10px] font-black text-slate-300 uppercase tracking-widest">
                <CheckCircle2 size={16} className="text-orange-500" /> Instant Verified Listing
             </div>
             <div className="flex items-center gap-3 text-[10px] font-black text-slate-300 uppercase tracking-widest">
                <ShieldCheck size={16} className="text-orange-500" /> Secure Trade Escrow Enabled
             </div>
          </div>

          <button 
            disabled={loading}
            className="w-full bg-orange-600 py-6 rounded-[2rem] font-black uppercase text-xs tracking-[0.3em] text-white shadow-xl shadow-orange-600/20 hover:bg-orange-700 transition-all flex justify-center items-center gap-3 active:scale-[0.98] disabled:opacity-50"
          >
            {loading ? (
              <>
                <Loader2 className="animate-spin" size={20} />
                Initializing Factory Portal...
              </>
            ) : (
              <>
                Register Factory <ArrowRight size={20} />
              </>
            )}
          </button>
        </form>
      </motion.div>
    </div>
  );
}