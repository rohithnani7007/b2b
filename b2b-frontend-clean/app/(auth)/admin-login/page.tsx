"use client";

import { useState } from "react";
import { Lock, Mail, ShieldCheck, Loader2 } from "lucide-react";

export default function AdminLoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch("http://localhost:5001/api/auth/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        alert(data.message || "Invalid admin credentials");
        setLoading(false);
        return;
      }

      // ✅ 1. STORE DATA
      localStorage.setItem("token", data.token);
      localStorage.setItem("role", "admin"); // Hardcoded here to match Dashboard check
      localStorage.setItem("userId", data.admin?._id || "");

      console.log("Login successful, credentials stored.");

      // ✅ 2. USE WINDOW.LOCATION.REPLACE
      // This clears the history so you don't "Back" into the login page
      window.location.replace("/admin/dashboard");

    } catch (err) {
      console.error("Login Fetch Error:", err);
      alert("Backend not reachable. Check if server is running on port 5001.");
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0a192f] p-6">
      <div className="w-full max-w-md">
        <div className="text-center mb-10">
          <div className="inline-flex p-4 rounded-3xl bg-orange-500/10 mb-4">
            <ShieldCheck className="text-orange-500" size={40} />
          </div>
          <h1 className="text-white text-3xl font-black uppercase">
            MODUS <span className="text-orange-500">PRO</span>
          </h1>
        </div>

        <div className="bg-white rounded-[2.5rem] p-10 shadow-2xl">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="text-[10px] uppercase text-slate-400 font-bold">Authorized Email</label>
              <div className="relative mt-2">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" size={18} />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="w-full pl-12 pr-4 py-4 rounded-2xl bg-slate-50 font-bold text-black border-none focus:ring-2 focus:ring-orange-500 outline-none"
                />
              </div>
            </div>

            <div>
              <label className="text-[10px] uppercase text-slate-400 font-bold">Access Key</label>
              <div className="relative mt-2">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" size={18} />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="w-full pl-12 pr-4 py-4 rounded-2xl bg-slate-50 font-bold text-black border-none focus:ring-2 focus:ring-orange-500 outline-none"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#0a192f] hover:bg-orange-500 text-white py-5 rounded-2xl font-black uppercase tracking-widest text-xs flex justify-center transition-all disabled:opacity-50"
            >
              {loading ? <Loader2 className="animate-spin" /> : "Initialize Session"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}