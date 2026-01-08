"use client";
import React, { useState, useMemo } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  ArrowRight,
  ShieldCheck,
  ChevronLeft,
  Plus,
  MapPin
} from "lucide-react";

/* ======================================================
   SYNCHRONIZED PRODUCTS (Matches Discover Page Data)
====================================================== */
const DISCOVER_PRODUCTS = [
  { id: 1, name: "Premium Egyptian Cotton Fabric", category: "Textiles", grade: "600 TC Giza", leadTime: "10 Days", img: "https://images.unsplash.com/photo-1528460033278-a6ba57020470?w=800", supplier: "Silk Road Manufacturers", price: "$8.75", moq: "100 Units" },
  { id: 2, name: "Pure Ceylon Cinnamon Bulks", category: "Agriculture", grade: "Alba Grade", leadTime: "7 Days", img: "https://images.unsplash.com/photo-1599940824399-b87987cb971a?w=800", supplier: "Ceylon Spices Hub", price: "$19.80", moq: "50 Units" },
  { id: 3, name: "Solar Panel Inverters (5kW)", category: "Energy", grade: "98.4% Eff.", leadTime: "15 Days", img: "https://images.unsplash.com/photo-1509391366360-fe5bb658582b?w=800", supplier: "VoltTech Industries", price: "$375.00", moq: "10 Units" },
  { id: 4, name: "Organic Arabica Green Coffee", category: "Agriculture", grade: "Highland A1", leadTime: "12 Days", img: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800", supplier: "Highland Beans", price: "$6.40", moq: "500kg" },
  { id: 5, name: "Industrial LED High-Bay Lights", category: "Electronics", grade: "IP65/30klm", leadTime: "5 Days", img: "https://images.unsplash.com/photo-1565814636199-ae8133055c1c?w=800", supplier: "Lumina Industrial", price: "$42.00", moq: "50 Units" },
  { id: 6, name: "Raw Mulberry Silk Yarn", category: "Textiles", grade: "Grade 6A", leadTime: "14 Days", img: "https://images.unsplash.com/photo-1615484477771-31c1279c1f58?w=800", supplier: "Hangzhou Silks", price: "$45.00", moq: "20kg" },
  { id: 7, name: "CNC Precision Lathe Machine", category: "Machinery", grade: "Fanuc Ctrl", leadTime: "45 Days", img: "https://images.unsplash.com/photo-1513828583688-c52646db42da?w=800", supplier: "PrecisionTools AG", price: "$12,400", moq: "1 Unit" },
  { id: 8, name: "Lithium-Ion Battery Packs", category: "Energy", grade: "LiFePO4", leadTime: "20 Days", img: "https://images.unsplash.com/photo-1593941707882-a5bba14938c7?w=800", supplier: "NeoEnergy Corp", price: "$85.00", moq: "100 Units" },
  { id: 9, name: "Cold Pressed Olive Oil", category: "Agriculture", grade: "Extra Virgin", leadTime: "10 Days", img: "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=800", supplier: "Mediterranean Groves", price: "$9.20", moq: "200L" },
  { id: 10, name: "Recycled Denim Rolls", category: "Textiles", grade: "12oz Eco", leadTime: "8 Days", img: "https://images.unsplash.com/photo-1582733711386-2131a1fe3932?w=800", supplier: "EcoWeave Solutions", price: "$12.50", moq: "50 Rolls" },
  { id: 11, name: "Hydraulic Excavator Parts", category: "Machinery", grade: "Boron Steel", leadTime: "18 Days", img: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=800", supplier: "IronWorks Global", price: "$240.00", moq: "15 Units" },
  { id: 12, name: "Madagascar Vanilla Beans", category: "Agriculture", grade: "Gourmet Black", leadTime: "6 Days", img: "https://images.unsplash.com/photo-1626120032224-65f21796eeed?w=800", supplier: "Island Spice Co.", price: "$120.00", moq: "5kg" },
  { id: 13, name: "Automated Packaging System", category: "Machinery", grade: "SUS304/60ppm", leadTime: "60 Days", img: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=800", supplier: "PackFlow Systems", price: "$8,900", moq: "1 Unit" },
  { id: 14, name: "Smartphone Logic Boards", category: "Electronics", grade: "8GB LPDDR5", leadTime: "25 Days", img: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800", supplier: "Shenzhen Tech", price: "$18.50", moq: "1000 Units" },
  { id: 15, name: "Industrial Air Compressors", category: "Machinery", grade: "10 Bar/500L", leadTime: "14 Days", img: "https://images.unsplash.com/photo-1597430302648-24d69b4d0b8e?w=800", supplier: "AirForce Pneumatics", price: "$1,250", moq: "5 Units" },
];

export default function BuyerProductsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [visibleCount, setVisibleCount] = useState(8);

  // Syncing category list with discover page categories
  const categories = ["All", "Textiles", "Agriculture", "Electronics", "Machinery", "Energy"];

  const filtered = useMemo(() => {
    return DISCOVER_PRODUCTS.filter(p => {
      const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCat = activeCategory === "All" || p.category === activeCategory;
      return matchesSearch && matchesCat;
    });
  }, [searchQuery, activeCategory]);

  const visibleProducts = filtered.slice(0, visibleCount);

  return (
    <div className="min-h-screen bg-[#fcfcfd] text-slate-900">

      {/* ================= HEADER ================= */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-xl border-b border-slate-200 px-6 py-4">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-6">
            <Link
              href="/buyer/dashboard"
              className="p-2 hover:bg-slate-100 rounded-full transition-colors"
            >
              <ChevronLeft size={20} />
            </Link>

            <h1 className="text-2xl font-black uppercase tracking-tighter">
              Factory <span className="text-blue-600">Direct</span>
            </h1>
          </div>

          <div className="relative w-full md:w-96">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
            <input
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search components, textiles, machinery..."
              className="w-full bg-slate-100 rounded-2xl py-3 pl-12 pr-4 text-sm focus:ring-2 ring-blue-500/20 outline-none"
            />
          </div>
        </div>

        {/* CATEGORY FILTERS */}
        <div className="max-w-7xl mx-auto mt-4 flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => {
                setActiveCategory(cat);
                setVisibleCount(8);
              }}
              className={`px-6 py-2 rounded-full text-[11px] font-bold uppercase tracking-widest whitespace-nowrap transition-all ${
                activeCategory === cat
                  ? "bg-slate-900 text-white shadow-lg shadow-slate-900/20"
                  : "bg-slate-100 text-slate-500 hover:bg-slate-200"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </header>

      {/* ================= GRID ================= */}
      <main className="max-w-7xl mx-auto p-6 md:p-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          <AnimatePresence mode="popLayout">
            {visibleProducts.map(product => (
              <motion.div
                key={product.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="group bg-white rounded-3xl border border-slate-200 overflow-hidden hover:shadow-xl transition-all flex flex-col"
              >
                <div className="h-56 overflow-hidden relative">
                  <img
                    src={product.img}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-md px-3 py-1 rounded-full flex items-center gap-1 border border-white/20">
                    <span className="text-[9px] font-black text-slate-900 uppercase">{product.price}</span>
                  </div>
                </div>

                <div className="p-6 flex flex-col flex-1">
                  <span className="text-[10px] font-black text-blue-600 uppercase tracking-widest mb-2">
                    {product.category}
                  </span>

                  <h2 className="font-bold mb-4 group-hover:text-blue-600 line-clamp-2 min-h-[3rem]">
                    {product.name}
                  </h2>

                  <div className="grid grid-cols-2 gap-4 mb-6">
                    <div className="bg-slate-50 p-2 rounded-xl">
                      <p className="text-[8px] uppercase text-slate-400 font-bold mb-1">Quality/Spec</p>
                      <p className="text-[10px] font-black text-slate-700">{product.grade}</p>
                    </div>
                    <div className="bg-slate-50 p-2 rounded-xl">
                      <p className="text-[8px] uppercase text-slate-400 font-bold mb-1">Min Order</p>
                      <p className="text-[10px] font-black text-slate-700">{product.moq}</p>
                    </div>
                  </div>

                  <Link href={`/buyer/products/${product.id}`} className="mt-auto">
                    <button className="w-full bg-slate-900 text-white py-4 rounded-2xl text-xs font-black uppercase hover:bg-blue-600 transition-all flex items-center justify-center gap-2">
                      Negotiate Quote <ArrowRight size={16} />
                    </button>
                  </Link>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* LOAD MORE */}
        {visibleCount < filtered.length && (
          <div className="flex flex-col items-center mt-20 gap-4">
            <button
              onClick={() => setVisibleCount(prev => prev + 8)}
              className="px-12 py-5 bg-white border rounded-full text-xs font-black uppercase tracking-widest hover:shadow-lg transition-all flex items-center gap-3 border-slate-200"
            >
              <Plus size={18} /> Load More Products
            </button>
            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">
              Showing {visibleProducts.length} of {filtered.length}
            </p>
          </div>
        )}

        {/* EMPTY STATE */}
        {filtered.length === 0 && (
          <div className="text-center py-20">
            <p className="text-slate-400 font-bold uppercase tracking-widest text-sm">No products found matching your search</p>
          </div>
        )}
      </main>
    </div>
  );
}