"use client";
import React, { useEffect, useState, useCallback } from "react";
import {
  Users,
  Factory,
  FileText,
  MessageSquare,
  LogOut,
  Loader2,
  CheckCircle,
  Clock,
  ShieldCheck,
  Search,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

type DashboardData = {
  rfqs: any[];
  buyers: any[];
  suppliers: any[];
};

export default function AdminDashboardPage() {
  const [activeTab, setActiveTab] =
    useState<"rfqs" | "buyers" | "suppliers">("suppliers");
  const [data, setData] = useState<DashboardData>({
    rfqs: [],
    buyers: [],
    suppliers: [],
  });
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");

  const fetchData = useCallback(async () => {
    const token = localStorage.getItem("token");
    setLoading(true);

    try {
      const res = await fetch(
        "http://localhost:5001/api/admin/suppliers",
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      if (!res.ok) throw new Error("Failed to fetch suppliers");

      const suppliers = await res.json();

      setData({
        rfqs: [],
        buyers: [],
        suppliers: Array.isArray(suppliers) ? suppliers : [],
      });
    } catch (err) {
      console.error("Admin dashboard fetch error:", err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const approveSupplier = async (supplierId: string) => {
    const token = localStorage.getItem("token");
    try {
      const res = await fetch(
        `http://localhost:5001/api/admin/supplier/${supplierId}/approve`,
        {
          method: "POST",
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      if (res.ok) fetchData();
    } catch (err) {
      console.error("Approve supplier error:", err);
    }
  };

  const logout = () => {
    localStorage.clear();
    window.location.replace("/admin-login");
  };

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-[#001d3d]">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
          className="mb-4"
        >
          <Loader2 className="text-[#0077b6]" size={48} />
        </motion.div>
        <p className="text-white font-bold tracking-widest uppercase text-xs animate-pulse">
          Syncing Database...
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f8fafc] flex overflow-hidden">
      {/* SIDEBAR */}
      <aside className="w-80 bg-[#001d3d] text-white flex flex-col p-8 h-screen">
        <div className="mb-12 flex items-center gap-3">
          <div className="w-10 h-10 bg-[#0077b6] rounded-xl flex items-center justify-center">
            <ShieldCheck size={24} />
          </div>
          <div>
            <span className="text-2xl font-black">SINBAD</span>
            <div className="text-[10px] font-black uppercase text-[#0077b6]">
              Admin Portal
            </div>
          </div>
        </div>

        <nav className="flex flex-col gap-3 flex-1">
          <NavButton
            active={activeTab === "rfqs"}
            onClick={() => setActiveTab("rfqs")}
            icon={<FileText size={20} />}
            label="RFQs"
            count={data.rfqs.length}
          />
          <NavButton
            active={activeTab === "buyers"}
            onClick={() => setActiveTab("buyers")}
            icon={<Users size={20} />}
            label="Buyers"
            count={data.buyers.length}
          />
          <NavButton
            active={activeTab === "suppliers"}
            onClick={() => setActiveTab("suppliers")}
            icon={<Factory size={20} />}
            label="Suppliers"
            count={data.suppliers.length}
          />
        </nav>

        <button
          onClick={logout}
          className="flex items-center gap-3 p-4 text-slate-400 hover:text-red-400 font-black uppercase text-xs"
        >
          <LogOut size={18} /> Exit Dashboard
        </button>
      </aside>

      {/* MAIN */}
      <main className="flex-1 flex flex-col h-screen overflow-hidden">
        <header className="bg-white border-b p-8">
          <div className="flex items-center gap-4 bg-slate-100 px-6 py-3 rounded-2xl w-96">
            <Search size={18} className="text-slate-400" />
            <input
              type="text"
              placeholder="Search suppliers..."
              className="bg-transparent outline-none text-sm font-bold w-full"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-10">
          <h2 className="text-4xl font-black text-[#001d3d] mb-8">
            Supplier Requests
          </h2>

          <div className="grid gap-4">
            <AnimatePresence>
              {data.suppliers
                .filter((s) =>
                  (s.name || s.email || "")
                    .toLowerCase()
                    .includes(searchQuery.toLowerCase())
                )
                .map((supplier) => (
                  <motion.div
                    key={supplier._id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-white p-8 rounded-3xl flex justify-between items-center"
                  >
                    <div>
                      <p className="font-black text-xl">
                        {supplier.name || supplier.email}
                      </p>
                      <p className="text-sm text-slate-500">
                        {supplier.email}
                      </p>

                      {supplier.status === "pending" ? (
                        <span className="inline-flex items-center gap-1 mt-2 bg-amber-50 text-amber-600 px-3 py-1 rounded-full text-xs font-black">
                          <Clock size={12} /> Pending
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 mt-2 bg-emerald-50 text-emerald-600 px-3 py-1 rounded-full text-xs font-black">
                          <CheckCircle size={12} /> Approved
                        </span>
                      )}
                    </div>

                    <div className="flex gap-4">
                      {supplier.status === "pending" && (
                        <button
                          onClick={() => approveSupplier(supplier._id)}
                          className="bg-emerald-500 text-white px-8 py-4 rounded-2xl text-xs font-black uppercase"
                        >
                          Approve
                        </button>
                      )}
                      <button className="bg-[#001d3d] text-white px-8 py-4 rounded-2xl text-xs font-black uppercase flex items-center gap-2">
                        <MessageSquare size={16} /> Chat
                      </button>
                    </div>
                  </motion.div>
                ))}
            </AnimatePresence>
          </div>
        </div>
      </main>
    </div>
  );
}

function NavButton({ active, onClick, icon, label, count }: any) {
  return (
    <button
      onClick={onClick}
      className={`flex items-center justify-between p-4 rounded-2xl font-black transition-all ${
        active
          ? "bg-white text-[#001d3d]"
          : "text-slate-400 hover:text-white hover:bg-white/5"
      }`}
    >
      <div className="flex items-center gap-4">
        {icon} <span className="uppercase text-xs">{label}</span>
      </div>
      {count > 0 && (
        <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#0077b6] text-white">
          {count}
        </span>
      )}
    </button>
  );
}
