"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Package,
  TrendingUp,
  ShieldCheck,
  ArrowUpRight,
  LayoutGrid,
  Search,
  Loader2,
  LogOut,
  MessageSquare,
} from "lucide-react";
import { io } from "socket.io-client";

/* ================= SOCKET ================= */
const socket = io("http://localhost:5001", {
  autoConnect: false,
});

/* ================= TYPES ================= */
type DashboardData = {
  stats: {
    activeOrders: number;
    totalSales: number;
    verifiedOrders: number;
  };
  recentOrders: any[];
};

export default function SupplierDashboard() {
  const router = useRouter();

  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);

  /* =========================
     AUTH + FETCH (UNCHANGED)
  ========================= */
  useEffect(() => {
    const token = localStorage.getItem("token");
    const role = localStorage.getItem("role");

    if (!token || role !== "supplier") {
      router.replace("/supplier-login");
      return;
    }

    const fetchDashboard = async () => {
      try {
        const res = await fetch("http://localhost:5001/api/supplier/dashboard", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        if (res.status === 401 || res.status === 403) {
          localStorage.clear();
          router.replace("/supplier-login");
          return;
        }

        const json = await res.json();

        setData({
          stats: {
            activeOrders: json?.stats?.activeOrders ?? 0,
            totalSales: json?.stats?.totalSales ?? 0,
            verifiedOrders: json?.stats?.verifiedOrders ?? 0,
          },
          recentOrders: Array.isArray(json?.recentOrders)
            ? json.recentOrders
            : [],
        });
      } catch (err) {
        console.error("SUPPLIER DASHBOARD ERROR:", err);
        setData({
          stats: { activeOrders: 0, totalSales: 0, verifiedOrders: 0 },
          recentOrders: [],
        });
      } finally {
        setLoading(false);
      }
    };

    fetchDashboard();
  }, [router]);

  /* =========================
     REAL-TIME UPDATES
  ========================= */
  useEffect(() => {
    if (!data) return;

    socket.connect();

    socket.on("supplier-dashboard-update", () => {
      console.log("🔄 Supplier dashboard real-time update");
      window.location.reload();
    });

    return () => {
      socket.off("supplier-dashboard-update");
      socket.disconnect();
    };
  }, [data]);

  /* =========================
     LOADING STATE
  ========================= */
  if (loading) {
    return (
      <div className="min-h-screen bg-[#020617] flex items-center justify-center text-white">
        <Loader2 className="animate-spin text-emerald-500" size={40} />
      </div>
    );
  }

  if (!data) {
    return (
      <div className="min-h-screen bg-[#020617] flex items-center justify-center text-slate-400">
        No dashboard data available
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-[#020617] text-slate-200 p-8">
      {/* ================= NAVBAR ================= */}
      <nav className="flex justify-between items-center mb-12">
        <div>
          <h1 className="text-4xl font-black italic uppercase">
            Supplier <span className="text-emerald-500">Hub</span>
          </h1>
          <p className="text-[10px] text-slate-500 uppercase tracking-widest">
            Sales Overview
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

          <button
            onClick={() => {
              localStorage.clear();
              router.replace("/supplier-login");
            }}
            className="p-3 bg-red-500/10 border border-red-500/20 rounded-xl text-red-400 hover:bg-red-500/20 transition"
          >
            <LogOut size={18} />
          </button>
        </div>
      </nav>

      {/* ================= STATS ================= */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        <StatCard
          icon={<Package className="text-emerald-500" />}
          label="Active Orders"
          value={data.stats.activeOrders}
        />
        <StatCard
          icon={<TrendingUp className="text-blue-500" />}
          label="Total Sales"
          value={data.stats.totalSales}
        />
        <StatCard
          icon={<ShieldCheck className="text-indigo-500" />}
          label="Verified Deals"
          value={data.stats.verifiedOrders}
        />
      </div>

      {/* ================= MAIN ================= */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* LEFT */}
        <div className="lg:col-span-2 space-y-6">
          <div className="relative overflow-hidden bg-emerald-600 rounded-[2.5rem] p-10">
            <h2 className="text-3xl font-black italic text-white mb-4">
              Manage Your Products
            </h2>
            <p className="text-emerald-100 text-sm mb-8">
              Update inventory, pricing & availability
            </p>

            <Link
              href="/supplier/products"
              className="inline-flex items-center gap-3 bg-white text-emerald-600 px-8 py-4 rounded-2xl font-black uppercase text-xs"
            >
              <Package size={18} /> Manage Products
            </Link>

            <LayoutGrid className="absolute -right-10 -bottom-10 text-white/10 w-64 h-64" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <ActionCard
              href="/supplier/orders"
              title="Incoming Orders"
              desc="View buyer orders"
              icon={<Package />}
            />
            <ActionCard
              href="/supplier/products"
              title="My Products"
              desc="Edit product catalog"
              icon={<TrendingUp />}
            />
            <ActionCard
              href="/supplier/chat"
              title="Chat with Admin"
              desc="Support & enquiries"
              icon={<MessageSquare />}
            />
          </div>
        </div>

        {/* RIGHT */}
        <div className="bg-white/5 border border-white/10 rounded-[2.5rem] p-8">
          <h3 className="text-[10px] font-black uppercase tracking-widest text-slate-500 mb-6">
            Recent Orders
          </h3>

          {data.recentOrders.length === 0 ? (
            <p className="text-slate-500 text-xs">No recent orders</p>
          ) : (
            <div className="space-y-6">
              {data.recentOrders.map((order) => (
                <ActivityItem
                  key={order._id}
                  title={`ORDER-${order._id.slice(-6)}`}
                  status={order.status}
                  time={new Date(order.createdAt).toLocaleString()}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </main>
  );
}

/* ================= COMPONENTS ================= */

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
          <div className="text-emerald-500">{icon}</div>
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
        <p className="text-[10px] uppercase font-black text-emerald-400">
          {status}
        </p>
      </div>
      <span className="text-[9px] text-slate-600 uppercase">{time}</span>
    </div>
  );
}
