"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Mail, Lock, ArrowRight, Loader2, ShieldCheck, Factory, AlertCircle } from "lucide-react";
import { motion } from "framer-motion";

export default function SupplierLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMessage("");

    try {
      // Ensure the URL matches your backend configuration
      const res = await fetch("http://localhost:5001/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password, role: "supplier" }), 
      });

      const data = await res.json();

      if (!res.ok) {
        // Handle "Pending Approval" specifically if your backend sends a 403 or specific message
        throw new Error(data.message || "Login failed");
      }

      // 1. Clear old session data
      localStorage.clear();

      // 2. Set new Auth data
      localStorage.setItem("token", data.token);
      localStorage.setItem("role", "supplier");
      localStorage.setItem("userId", data.user.id);
      localStorage.setItem("userName", data.user.name);

      // 3. Navigate to the supplier workspace
      router.replace("/supplier/dashboard");

    } catch (err: any) {
      setErrorMessage(err.message);
      console.error("Login error:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] flex flex-col items-center justify-center p-6 font-sans overflow-hidden">
      
      {/* Branding Header */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }} 
        animate={{ opacity: 1, y: 0 }}
        className="mb-8 flex flex-col items-center"
      >
        <img src="https://cdn-icons-png.flaticon.com/512/931/931949.png" className="w-16 h-16 mb-2" alt="Sinbad" />
        <h1 className="text-4xl font-black text-[#001d3d] tracking-tighter">Sinbad</h1>
        <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#0077b6]">Intelligent Trade</p>
        <p className="mt-4 text-[11px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
          <Factory size={12} /> Supplier Access Portal
        </p>
      </motion.div>

      <motion.div 
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="w-full max-w-[460px] bg-white rounded-[2.5rem] p-10 shadow-2xl shadow-blue-900/5 border border-slate-100"
      >
        {/* Error Alert Display */}
        {errorMessage && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            className="mb-6 p-4 bg-red-50 border border-red-100 rounded-2xl flex items-center gap-3 text-red-600 text-xs font-bold"
          >
            <AlertCircle size={18} />
            {errorMessage}
          </motion.div>
        )}

        <form onSubmit={handleLogin} className="space-y-5">
          <div className="space-y-4">
            {/* Email Field */}
            <div className="relative group">
              <Mail className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-[#0077b6] transition-colors" size={20} />
              <input 
                type="email" 
                placeholder="Business Email" 
                required 
                className="w-full pl-16 pr-6 py-4 bg-slate-50 border border-transparent focus:border-[#0077b6]/20 focus:bg-white rounded-2xl outline-none transition-all text-sm font-semibold text-[#001d3d]" 
                onChange={(e) => setEmail(e.target.value)} 
              />
            </div>

            {/* Password Field */}
            <div className="relative group">
              <Lock className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-[#0077b6] transition-colors" size={20} />
              <input 
                type="password" 
                placeholder="Password" 
                required 
                className="w-full pl-16 pr-6 py-4 bg-slate-50 border border-transparent focus:border-[#0077b6]/20 focus:bg-white rounded-2xl outline-none transition-all text-sm font-semibold text-[#001d3d]" 
                onChange={(e) => setPassword(e.target.value)} 
              />
            </div>
          </div>

          <div className="flex justify-between items-center px-2">
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" className="w-4 h-4 rounded border-slate-200 text-[#0077b6] focus:ring-[#0077b6]" />
              <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Remember Station</span>
            </label>
            <button type="button" className="text-[10px] font-black text-[#0077b6] hover:text-[#001d3d] uppercase tracking-widest">Forgot Password?</button>
          </div>

          <button 
            disabled={loading} 
            className={`w-full py-5 rounded-2xl font-black uppercase text-[12px] tracking-[0.2em] flex items-center justify-center gap-3 transition-all ${
              loading ? "bg-slate-100 text-slate-400" : "bg-[#0077b6] text-white hover:bg-[#005f92] shadow-xl shadow-blue-500/20"
            }`}
          >
            {loading ? (
              <> <Loader2 size={18} className="animate-spin" /> Verifying... </>
            ) : (
              <> Access Dashboard <ArrowRight size={18} /> </>
            )}
          </button>
        </form>

        <div className="mt-10 pt-8 border-t border-slate-50 text-center">
          <div className="flex items-center justify-center gap-2 mb-6">
            <ShieldCheck size={16} className="text-[#0077b6]" />
            <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">Encrypted Supplier Pipeline</span>
          </div>
          
          <p className="text-xs font-bold text-slate-400">
            Wait for admin approval?{" "}
            <Link href="/supplier/register" className="text-[#0077b6] hover:underline uppercase tracking-widest text-[11px] ml-2 font-black">
              Register Here
            </Link>
          </p>
        </div>
      </motion.div>

      <p className="text-center mt-8 text-[10px] font-bold text-slate-400 uppercase tracking-[0.3em]">
        © 2026 Sinbad Platform. All rights reserved.
      </p>
    </div>
  );
}