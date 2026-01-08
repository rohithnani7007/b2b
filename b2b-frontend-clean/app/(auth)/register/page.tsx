"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  ShieldCheck,
  User,
  Mail,
  Phone,
  ArrowRight,
  Loader2,
} from "lucide-react";
import { motion } from "framer-motion";

export default function SupplierRegisterPage() {
  const router = useRouter();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
  });

  const [loading, setLoading] = useState(false);

  /* ==========================================================
      SUBMIT REGISTRATION
      Ensures the supplier is saved with 'pending_basic' status
  ========================================================== */
  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch("http://localhost:5001/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          role: "supplier",
          status: "pending_basic", // CRITICAL: This allows Admin to see the new request
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || "Registration failed");
      }

      alert(
        "Registration Successful! Your request is now pending Admin approval. You will receive an email once verified."
      );

      router.replace("/");
    } catch (err: any) {
      console.error("Registration Error:", err);
      alert(err.message || "An error occurred during registration.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#f0f4f8] flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-[520px]"
      >
        <div className="bg-white rounded-[2.5rem] shadow-xl border border-slate-100 overflow-hidden">
          {/* HEADER */}
          <div className="text-center p-8 pb-4">
            <div className="inline-flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-white shadow rounded-xl flex items-center justify-center border">
                <img
                  src="https://cdn-icons-png.flaticon.com/512/931/931949.png"
                  className="w-8 h-8"
                  alt="Sinbad"
                />
              </div>
              <div className="text-left">
                <h1 className="text-3xl font-black text-[#001d3d]">Sinbad</h1>
                <p className="text-[9px] font-bold uppercase tracking-[0.3em] text-[#0077b6]">
                  Intelligent Trade
                </p>
              </div>
            </div>

            <h2 className="text-slate-400 font-bold text-xs uppercase tracking-widest">
              Supplier Registration
            </h2>
          </div>

          {/* FORM */}
          <form onSubmit={handleRegister} className="p-8 pt-4 space-y-4">
            <Input
              icon={<User size={18} />}
              placeholder="Full Name"
              required
              value={formData.name}
              onChange={(v: string) => setFormData({ ...formData, name: v })}
            />

            <Input
              icon={<Mail size={18} />}
              type="email"
              placeholder="Email Address"
              required
              value={formData.email}
              onChange={(v: string) => setFormData({ ...formData, email: v })}
            />

            <Input
              icon={<Phone size={18} />}
              type="tel"
              placeholder="Phone Number"
              required
              value={formData.phone}
              onChange={(v: string) => setFormData({ ...formData, phone: v })}
            />

            <div className="flex items-center gap-3 p-3 bg-blue-50 rounded-xl">
              <ShieldCheck size={18} className="text-[#0077b6]" />
              <p className="text-[10px] font-bold text-slate-500 uppercase">
                Admin approval required before login
              </p>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-5 rounded-2xl bg-[#001d3d] text-white font-black uppercase text-xs tracking-widest flex items-center justify-center gap-2 transition-all hover:bg-[#003566] disabled:opacity-50"
            >
              {loading ? (
                <Loader2 className="animate-spin" size={18} />
              ) : (
                <>
                  Submit for Approval <ArrowRight size={16} />
                </>
              )}
            </button>

            <p className="text-center text-xs text-slate-400">
              Already approved?{" "}
              <Link
                href="/supplier-login"
                className="text-[#0077b6] font-black underline"
              >
                Supplier Login
              </Link>
            </p>
          </form>
        </div>
      </motion.div>
    </div>
  );
}

/* =========================
    REUSABLE INPUT COMPONENT
========================= */
function Input({ icon, placeholder, required, onChange, type = "text", value }: any) {
  return (
    <div className="relative">
      <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
        {icon}
      </span>
      <input
        type={type}
        value={value}
        placeholder={placeholder}
        required={required}
        className="w-full pl-12 pr-4 py-4 rounded-xl bg-slate-50 border border-transparent focus:border-[#0077b6] focus:bg-white outline-none font-semibold transition-all"
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  );
}