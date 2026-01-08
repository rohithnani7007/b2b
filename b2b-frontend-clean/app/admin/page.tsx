"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";

/**
 * ADMIN GATEKEEPER
 * This page handles the root /admin route.
 * It detects if a valid admin session exists and redirects accordingly.
 */
export default function AdminRootPage() {
  const router = useRouter();

  useEffect(() => {
    // 1. Check local storage for existing session
    const token = localStorage.getItem("token");
    const role = localStorage.getItem("role");

    // 2. Real-world validation logic
    if (token && role === "admin") {
      // User is already verified, send to dashboard
      router.replace("/admin/dashboard");
    } else {
      // No session or wrong role, send to login
      router.replace("/admin/login");
    }
  }, [router]);

  return (
    <div className="min-h-screen bg-[#0a192f] flex flex-col items-center justify-center gap-4">
      {/* Visual feedback while the redirect happens */}
      <div className="w-12 h-12 bg-orange-500 rounded-2xl flex items-center justify-center shadow-lg shadow-orange-500/20">
        <Loader2 className="text-white animate-spin" size={24} />
      </div>
      
      <div className="text-center">
        <h2 className="text-white font-black text-xs uppercase tracking-[0.3em] animate-pulse">
          Modus <span className="text-orange-500">Security</span> Check
        </h2>
        <p className="text-slate-500 text-[10px] font-bold uppercase mt-2 tracking-widest">
          Verifying administrative credentials...
        </p>
      </div>
    </div>
  );
}