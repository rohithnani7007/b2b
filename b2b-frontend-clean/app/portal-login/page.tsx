"use client";
import { useRouter } from "next/navigation";
import { User, Factory, ChevronRight } from "lucide-react";
import { motion } from "framer-motion";

export default function PortalLoginPage() {
  const router = useRouter();

  return (
    <div className="min-h-screen bg-[#f8fafc] flex flex-col items-center justify-center p-6 font-sans overflow-hidden">
      
      {/* Brand Header Section */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }} 
        animate={{ opacity: 1, y: 0 }}
        className="mb-12 flex flex-col items-center text-center"
      >
        <div className="bg-white p-4 rounded-3xl shadow-xl mb-6 border border-slate-50">
          <img src="https://cdn-icons-png.flaticon.com/512/931/931949.png" className="w-14 h-14" alt="Sinbad Logo" />
        </div>
        <h1 className="text-5xl font-black text-[#001d3d] tracking-tighter leading-none">Sinbad</h1>
        <p className="text-[12px] font-bold uppercase tracking-[0.4em] text-[#0077b6] mt-2">Intelligent Trade</p>
        <div className="h-1 w-12 bg-blue-100 rounded-full mt-6" />
      </motion.div>

      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-[500px] space-y-5"
      >
        <p className="text-center text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-2">Select your entry point</p>

        {/* Buyer Portal Card */}
        <motion.button
          whileHover={{ scale: 1.02, x: 8 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => router.push("/buyer-login")}
          className="w-full bg-white p-8 rounded-[2.5rem] shadow-[0_15px_40px_rgba(0,29,61,0.04)] border border-slate-100 flex items-center justify-between group transition-all"
        >
          <div className="flex items-center gap-6">
            <div className="w-16 h-16 bg-[#001d3d] rounded-2xl flex items-center justify-center text-white shadow-lg shadow-blue-900/20 group-hover:rotate-3 transition-transform">
              <User size={30} />
            </div>
            <div className="text-left">
              <h3 className="text-2xl font-black text-[#001d3d] leading-none mb-1">Buyer Portal</h3>
              <p className="text-[10px] font-bold text-[#0077b6] uppercase tracking-widest">Marketplace Access</p>
            </div>
          </div>
          <div className="w-12 h-12 rounded-full bg-slate-50 flex items-center justify-center text-slate-300 group-hover:bg-[#001d3d] group-hover:text-white transition-all shadow-inner">
            <ChevronRight size={24} />
          </div>
        </motion.button>

        {/* Supplier Portal Card */}
        <motion.button
          whileHover={{ scale: 1.02, x: 8 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => router.push("/supplier-login")}
          className="w-full bg-white p-8 rounded-[2.5rem] shadow-[0_15px_40px_rgba(0,119,182,0.04)] border border-slate-100 flex items-center justify-between group transition-all"
        >
          <div className="flex items-center gap-6">
            <div className="w-16 h-16 bg-[#0077b6] rounded-2xl flex items-center justify-center text-white shadow-lg shadow-blue-500/20 group-hover:-rotate-3 transition-transform">
              <Factory size={30} />
            </div>
            <div className="text-left">
              <h3 className="text-2xl font-black text-[#001d3d] leading-none mb-1">Supplier Portal</h3>
              <p className="text-[10px] font-bold text-[#0077b6] uppercase tracking-widest">Inventory Management</p>
            </div>
          </div>
          <div className="w-12 h-12 rounded-full bg-slate-50 flex items-center justify-center text-slate-300 group-hover:bg-[#0077b6] group-hover:text-white transition-all shadow-inner">
            <ChevronRight size={24} />
          </div>
        </motion.button>

        {/* Support Section */}
        <div className="mt-12 text-center pt-8">
          <p className="text-xs font-bold text-slate-400">
            Forgot your access details? 
            <button className="text-[#0077b6] ml-2 hover:underline uppercase tracking-widest text-[10px] font-black">Help Center</button>
          </p>
          <p className="mt-10 text-[9px] font-bold text-slate-300 uppercase tracking-[0.4em]">
            Sinbad Intelligent Trade Connect • 2026
          </p>
        </div>
      </motion.div>
    </div>
  );
}