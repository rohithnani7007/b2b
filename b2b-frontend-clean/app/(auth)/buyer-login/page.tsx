"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";

export default function BuyerLogin() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch("http://localhost:5001/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password, role: "buyer" }),
      });

      // ✅ SAFE PARSE (CRITICAL)
      const text = await res.text();
      let data;

      try {
        data = JSON.parse(text);
      } catch {
        console.error("❌ LOGIN API RETURNED NON-JSON:", text);
        throw new Error("Server error. Please try again.");
      }

      if (!res.ok) {
        throw new Error(data.message || "Login failed");
      }

      // ✅ RESET + SET AUTH (ONE SOURCE OF TRUTH)
     localStorage.clear();
localStorage.setItem("token", data.token);
localStorage.setItem("role", "buyer");
localStorage.setItem("userId", data.user._id);

router.replace("/buyer/dashboard");


    } catch (err: any) {
      alert(err.message || "Login error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6">
      <div className="w-full max-w-md bg-white rounded-[2rem] p-10 shadow-xl border border-slate-100">
        <h1 className="text-3xl font-black text-[#001d3d] mb-2 uppercase italic">
          Buyer Login
        </h1>
        <p className="text-xs font-bold text-slate-400 mb-8 tracking-widest uppercase">
          Secure Access Portal
        </p>

        <form onSubmit={handleLogin} className="space-y-4">
          <input
            type="email"
            placeholder="Email Address"
            className="w-full p-4 rounded-xl bg-slate-100 outline-none font-semibold text-black"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder="Password"
            className="w-full p-4 rounded-xl bg-slate-100 outline-none font-semibold text-black"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button
            disabled={loading}
            className="w-full py-4 bg-[#001d3d] text-white rounded-xl font-black uppercase text-xs tracking-widest hover:bg-blue-900 transition-all flex justify-center items-center gap-2"
          >
            {loading ? <Loader2 className="animate-spin" size={18} /> : "Enter Dashboard"}
          </button>
        </form>
      </div>
    </div>
  );
}
