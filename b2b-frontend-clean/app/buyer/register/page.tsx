"use client";
import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Loader2 } from "lucide-react";

export default function BuyerRegister() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => router.push("/login?role=buyer"), 1500); // Redirects to Login with Role
  };

  return (
    <div className="min-h-screen bg-[#050a14] flex items-center justify-center p-6">
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="max-w-md w-full bg-[#0a0f18] border border-white/10 p-10 rounded-[3rem]">
        <h2 className="text-3xl font-black text-white italic mb-8">BUYER <span className="text-blue-500">SIGNUP</span></h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input required type="text" placeholder="Contact Name" className="w-full bg-white/5 border border-white/5 rounded-2xl px-6 py-4 text-white focus:border-blue-500 outline-none transition-all" />
          <input required type="text" placeholder="Company Name" className="w-full bg-white/5 border border-white/5 rounded-2xl px-6 py-4 text-white focus:border-blue-500 outline-none transition-all" />
          <input required type="email" placeholder="Work Email" className="w-full bg-white/5 border border-white/5 rounded-2xl px-6 py-4 text-white focus:border-blue-500 outline-none transition-all" />
          <button disabled={loading} className="w-full bg-blue-600 py-5 rounded-2xl font-black uppercase text-[10px] tracking-[0.3em] text-white mt-4 shadow-xl flex justify-center items-center gap-2">
            {loading ? <Loader2 className="animate-spin" size={16} /> : "Finalize Registration"}
          </button>
        </form>
      </motion.div>
    </div>
  );
}