"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ShoppingBag,
  Clock,
  ShieldCheck,
  ArrowUpRight,
  LayoutGrid,
  Search,
  Package,
  Loader2,
} from "lucide-react";

/* =========================
   PAGE
========================= */
export default function BuyerDashboardPage() {
  const router = useRouter();
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  /* =========================
     AUTH + FETCH
  ========================= */
  useEffect(() => {
    const token = localStorage.getItem("token");
    const role = localStorage.getItem("role");

    // 🔐 AUTH GUARD
    if (!token || role !== "buyer") {
      router.replace("/buyer-login");
      return;
    }

    const fetchDashboard = async () => {
      try {
        const res = await fetch("http://localhost:5001/api/buyer/dashboard", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
          cache: "no-store",
        });

        if (res.status === 401 || res.status === 403) {
          localStorage.clear();
          router.replace("/buyer-login");
          return;
        }

        // ✅ SAFE JSON PARSE (CRITICAL)
        const text = await res.text();
        let json;
        try {
          json = JSON.parse(text);
        } catch {
          console.error("❌ API returned non-JSON:", text);
          localStorage.clear();
          router.replace("/buyer-login");
          return;
        }

        setData(json);
      } catch (err) {
        console.error("BUYER DASHBOARD ERROR:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboard();

    // 🔄 Auto refresh (as in your original design)
    const interval = setInterval(fetchDashboard, 5000);
    return () => clearInterval(interval);
  }, [router]);

  /* =========================
     LOADING
  ========================= */
  if (loading) {
    return (
      <div className="min-h-screen bg-[#020617] flex items-center justify-center text-white">
        <Loader2 className="animate-spin text-indigo-500" size={40} />
      </div>
    );
  }

  if (!data) return null;

  return (
    <main className="min-h-screen bg-[#020617] text-slate-200 p-8">
      {/* ================= NAVBAR ================= */}
      <nav className="flex justify-between items-center mb-12">
        <div>
          <h1 className="text-4xl font-black italic uppercase">
            Buyer <span className="text-indigo-500">Hub</span>
          </h1>
          <p className="text-[10px] text-slate-500 uppercase tracking-widest">
            Purchase Overview
          </p>
        </div>

        <div className="flex items-center gap-6">
          <div className="relative hidden md:block">
            <Search
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500"
              size={16}
            />
            <input
              placeholder="Search orders..."
              className="bg-white/5 border border-white/10 rounded-xl py-2 pl-10 pr-4 text-sm outline-none w-64"
            />
          </div>
          <div className="w-10 h-10 rounded-full bg-indigo-500/20 border border-indigo-500/30 flex items-center justify-center font-bold">
            B
          </div>
        </div>
      </nav>

      {/* ================= STATS ================= */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        <StatCard
          icon={<Clock className="text-amber-500" />}
          label="Active Orders"
          value={data.stats.activeOrders}
        />
        <StatCard
          icon={<ShieldCheck className="text-emerald-500" />}
          label="Verified Orders"
          value={data.stats.verifiedOrders}
        />
        <StatCard
          icon={<ShoppingBag className="text-indigo-500" />}
          label="Total Purchases"
          value={data.stats.totalOrders}
        />
      </div>

      {/* ================= MAIN ================= */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* LEFT */}
        <div className="lg:col-span-2 space-y-6">
          <div className="relative overflow-hidden bg-indigo-600 rounded-[2.5rem] p-10">
            <h2 className="text-3xl font-black italic text-white mb-4">
              Browse Industrial Products
            </h2>
            <p className="text-indigo-100 text-sm mb-8">
              View suppliers, pricing & order instantly
            </p>

            {/* 🔗 SAME LINK AS BEFORE */}
            <Link
              href="/buyer/products"
              className="inline-flex items-center gap-3 bg-white text-indigo-600 px-8 py-4 rounded-2xl font-black uppercase text-xs"
            >
              <ShoppingBag size={18} /> Browse Products
            </Link>

            <LayoutGrid className="absolute -right-10 -bottom-10 text-white/10 w-64 h-64" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <ActionCard
              href="/buyer/orders"
              title="My Orders"
              desc="Track your purchases"
              icon={<Package />}
            />
            <ActionCard
              href="/buyer/products"
              title="Buy Products"
              desc="Place new orders"
              icon={<ShoppingBag />}
            />
          </div>
        </div>

        {/* RIGHT */}
        <div className="bg-white/5 border border-white/10 rounded-[2.5rem] p-8">
          <h3 className="text-[10px] font-black uppercase tracking-widest text-slate-500 mb-6">
            Recent Orders
          </h3>

          <div className="space-y-6">
            {data.recentOrders.map((order: any) => (
              <ActivityItem
                key={order._id}
                title={`ORDER-${order._id.slice(-6)}`}
                status={order.status}
                time={new Date(order.createdAt).toLocaleString()}
              />
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}

/* =========================
   COMPONENTS
========================= */

function StatCard({ icon, label, value }: any) {
  return (
    <div className="bg-white/5 border border-white/5 rounded-3xl p-6 flex items-center gap-6">
      <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center">
        {icon}
      </div>
      <div>
        <p className="text-[10px] uppercase text-slate-500 font-black tracking-widest">
          {label}
        </p>
        <p className="text-2xl font-black italic">{value}</p>
      </div>
    </div>
  );
}

function ActionCard({ href, title, desc, icon }: any) {
  return (
    <Link href={href}>
      <div className="bg-white/5 border border-white/5 p-8 rounded-[2rem] hover:bg-white/[0.08] transition-all group">
        <div className="flex justify-between mb-4">
          <div className="text-indigo-500">{icon}</div>
          <ArrowUpRight className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-all" />
        </div>
        <h4 className="text-lg font-black italic uppercase">{title}</h4>
        <p className="text-xs text-slate-500">{desc}</p>
      </div>
    </Link>
  );
}

function ActivityItem({ title, status, time }: any) {
  return (
    <div className="flex justify-between items-center">
      <div>
        <p className="text-xs font-bold">{title}</p>
        <p className="text-[10px] uppercase font-black text-indigo-400">
          {status}
        </p>
      </div>
      <span className="text-[9px] text-slate-600 uppercase">{time}</span>
    </div>
  );
}
