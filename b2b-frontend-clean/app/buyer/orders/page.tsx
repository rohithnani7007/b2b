"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Package, ArrowLeft } from "lucide-react";

/* =========================
   API
========================= */
async function getMyOrders() {
  const token = localStorage.getItem("token");

  const res = await fetch("http://localhost:5001/api/orders/my", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error("Failed to fetch orders");
  }

  return res.json();
}

export default function BuyerOrdersPage() {
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getMyOrders()
      .then(setOrders)
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#020617] text-white">
        Loading orders...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#020617] text-slate-200 p-8">
      {/* HEADER */}
      <div className="flex items-center gap-4 mb-10">
        <Link
          href="/buyer/dashboard"
          className="p-2 rounded-full hover:bg-white/10 transition"
        >
          <ArrowLeft />
        </Link>
        <h1 className="text-3xl font-black uppercase">
          My <span className="text-indigo-500">Orders</span>
        </h1>
      </div>

      {/* ORDERS */}
      {orders.length === 0 ? (
        <div className="text-center text-slate-400 mt-20">
          No orders placed yet.
        </div>
      ) : (
        <div className="space-y-6 max-w-4xl mx-auto">
          {orders.map((order) => (
            <div
              key={order._id}
              className="bg-white/5 border border-white/10 rounded-3xl p-6 flex justify-between items-center"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-indigo-500/20 flex items-center justify-center">
                  <Package className="text-indigo-400" />
                </div>
                <div>
                  <p className="text-sm font-bold">
                    ORDER-{order._id.slice(-6)}
                  </p>
                  <p className="text-xs text-slate-400">
                    {new Date(order.createdAt).toLocaleString()}
                  </p>
                </div>
              </div>

              <div className="text-right">
                <p className="text-sm font-black">
                  ₹{order.totalAmount.toLocaleString()}
                </p>
                <p
                  className={`text-[10px] font-black uppercase ${
                    order.status === "placed"
                      ? "text-amber-400"
                      : order.status === "verified"
                      ? "text-emerald-400"
                      : "text-indigo-400"
                  }`}
                >
                  {order.status}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
