"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { io } from "socket.io-client";
import { 
  Plus, Search, Edit3, Trash2, 
  Package, Filter, ArrowLeft, Box
} from "lucide-react";

/* 🔴 SOCKET CONNECTION (outside component) */
const socket = io("http://localhost:5001", {
  autoConnect: false,
});

export default function AdminProductsPage() {
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("adminToken");

    /* 1️⃣ INITIAL LOAD */
    fetch("http://localhost:5001/api/products", {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) setProducts(data);
      })
      .catch((err) => console.error("Error fetching products:", err))
      .finally(() => setLoading(false));

    /* 2️⃣ SOCKET CONNECT */
    socket.connect();

    /* 3️⃣ REAL-TIME EVENTS */
    socket.on("product:added", (product) => {
      setProducts((prev) => [product, ...prev]);
    });

    socket.on("product:updated", (product) => {
      setProducts((prev) =>
        prev.map((p) => (p._id === product._id ? product : p))
      );
    });

    socket.on("product:deleted", (id) => {
      setProducts((prev) => prev.filter((p) => p._id !== id));
    });

    return () => {
      socket.off("product:added");
      socket.off("product:updated");
      socket.off("product:deleted");
      socket.disconnect();
    };
  }, []);

  /* 🗑 DELETE PRODUCT (REAL DB + REAL-TIME) */
  const deleteProduct = async (id: string) => {
    const token = localStorage.getItem("adminToken");

    await fetch(`http://localhost:5001/api/products/${id}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}` },
    });
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] flex">

      {/* SIDEBAR */}
      <aside className="w-64 bg-[#0a192f] text-white hidden lg:flex flex-col p-6 sticky top-0 h-screen">
        <div className="flex items-center gap-3 mb-10 px-2">
          <div className="w-8 h-8 bg-orange-500 rounded-lg flex items-center justify-center font-black">M</div>
          <span className="font-black tracking-tighter text-xl uppercase">
            MODUS <span className="text-orange-500">PRO</span>
          </span>
        </div>

        <nav className="space-y-2 flex-1">
          <Link href="/admin/dashboard" className="flex items-center gap-3 px-4 py-3 hover:bg-white/5 rounded-xl text-sm font-medium text-slate-400 hover:text-white">
            <Box size={18} /> Dashboard
          </Link>
          <Link href="/admin/products" className="flex items-center gap-3 px-4 py-3 bg-white/10 rounded-xl text-sm font-bold">
            <Package size={18} /> Inventory
          </Link>
        </nav>
      </aside>

      {/* MAIN CONTENT */}
      <main className="flex-1 p-8 lg:p-12 overflow-y-auto">

        {/* HEADER */}
        <div className="flex justify-between items-center mb-10">
          <div>
            <h1 className="text-3xl font-black text-slate-900">Global Inventory</h1>
            <p className="text-slate-500 font-medium mt-1">
              Manage your industrial product catalog and stock levels.
            </p>
          </div>

          <button className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-4 rounded-2xl font-black uppercase text-[10px] tracking-widest flex items-center gap-2 shadow-lg">
            <Plus size={18} /> Add New Product
          </button>
        </div>

        {/* TABLE */}
        <div className="bg-white border border-slate-200 rounded-[2.5rem] shadow-sm overflow-hidden">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50/50 text-[10px] font-black uppercase text-slate-400 tracking-[0.2em] border-b">
                <th className="px-10 py-5">Item Detail</th>
                <th className="px-8 py-5 text-center">Inquiry Price</th>
                <th className="px-8 py-5 text-center">Status</th>
                <th className="px-10 py-5 text-right">Control</th>
              </tr>
            </thead>

            <tbody className="divide-y">
              {products.length === 0 && !loading ? (
                <tr>
                  <td colSpan={4} className="p-20 text-center text-slate-400 font-bold uppercase text-xs">
                    No products found.
                  </td>
                </tr>
              ) : (
                products.map((p) => (
                  <tr key={p._id} className="hover:bg-slate-50">
                    <td className="px-10 py-6">
                      <div className="flex items-center gap-4">
                        <img
                          src={p.img || "https://via.placeholder.com/150"}
                          className="w-14 h-14 rounded-2xl object-cover"
                        />
                        <div>
                          <p className="font-black">{p.name}</p>
                          <p className="text-[10px] font-bold text-slate-400">
                            Category: {p.category || "Industrial"}
                          </p>
                        </div>
                      </div>
                    </td>

                    <td className="px-8 py-6 text-center font-black">
                      ${p.price?.toLocaleString()}
                    </td>

                    <td className="px-8 py-6 text-center">
                      <span className="px-4 py-1 rounded-full text-[9px] font-black bg-emerald-50 text-emerald-600">
                        Active
                      </span>
                    </td>

                    <td className="px-10 py-6 text-right">
                      <div className="flex justify-end gap-2">
                        <button className="p-3 hover:bg-blue-50 rounded-xl">
                          <Edit3 size={18} />
                        </button>

                        <button
                          onClick={() => deleteProduct(p._id)}
                          className="p-3 hover:bg-red-50 rounded-xl"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
}
