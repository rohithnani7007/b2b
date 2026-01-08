"use client";

import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, MessageSquare, Loader2, BadgeCheck, ShieldCheck, Clock, Box } from "lucide-react";
import { useState } from "react";

/* SYNCHRONIZED PRODUCT SOURCE */
const PRODUCTS = [
  { id: 1, name: "Premium Egyptian Cotton Fabric", price: 8.75, category: "Textiles", grade: "600 TC Giza", leadTime: "10 Days", img: "https://images.unsplash.com/photo-1528460033278-a6ba57020470?w=800" },
  { id: 2, name: "Pure Ceylon Cinnamon Bulks", price: 19.80, category: "Agriculture", grade: "Alba Grade", leadTime: "7 Days", img: "https://images.unsplash.com/photo-1599940824399-b87987cb971a?w=800" },
  { id: 3, name: "Solar Panel Inverters (5kW)", price: 375.00, category: "Energy", grade: "98.4% Eff.", leadTime: "15 Days", img: "https://images.unsplash.com/photo-1509391366360-fe5bb658582b?w=800" },
  { id: 4, name: "Organic Arabica Green Coffee", price: 6.40, category: "Agriculture", grade: "Highland A1", leadTime: "12 Days", img: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800" },
  { id: 5, name: "Industrial LED High-Bay Lights", price: 42.00, category: "Electronics", grade: "IP65/30klm", leadTime: "5 Days", img: "https://images.unsplash.com/photo-1565814636199-ae8133055c1c?w=800" },
  { id: 6, name: "Raw Mulberry Silk Yarn", price: 45.00, category: "Textiles", grade: "Grade 6A", leadTime: "14 Days", img: "https://images.unsplash.com/photo-1615484477771-31c1279c1f58?w=800" },
  { id: 7, name: "CNC Precision Lathe Machine", price: 12400, category: "Machinery", grade: "Fanuc Ctrl", leadTime: "45 Days", img: "https://images.unsplash.com/photo-1513828583688-c52646db42da?w=800" },
  { id: 8, name: "Lithium-Ion Battery Packs", price: 85.00, category: "Energy", grade: "LiFePO4", leadTime: "20 Days", img: "https://images.unsplash.com/photo-1593941707882-a5bba14938c7?w=800" },
  { id: 9, name: "Cold Pressed Olive Oil", price: 9.20, category: "Agriculture", grade: "Extra Virgin", leadTime: "10 Days", img: "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=800" },
  { id: 10, name: "Recycled Denim Rolls", price: 12.50, category: "Textiles", grade: "12oz Eco", leadTime: "8 Days", img: "https://images.unsplash.com/photo-1582733711386-2131a1fe3932?w=800" },
  { id: 11, name: "Hydraulic Excavator Parts", price: 240.00, category: "Machinery", grade: "Boron Steel", leadTime: "18 Days", img: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=800" },
  { id: 12, name: "Madagascar Vanilla Beans", price: 120.00, category: "Agriculture", grade: "Gourmet Black", leadTime: "6 Days", img: "https://images.unsplash.com/photo-1626120032224-65f21796eeed?w=800" },
  { id: 13, name: "Automated Packaging System", price: 8900, category: "Machinery", grade: "SUS304/60ppm", leadTime: "60 Days", img: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=800" },
  { id: 14, name: "Smartphone Logic Boards", price: 18.50, category: "Electronics", grade: "8GB LPDDR5", leadTime: "25 Days", img: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800" },
  { id: 15, name: "Industrial Air Compressors", price: 1250, category: "Machinery", grade: "10 Bar/500L", leadTime: "14 Days", img: "https://images.unsplash.com/photo-1597430302648-24d69b4d0b8e?w=800" },
];

export default function ProductDetailPage() {
  const params = useParams();
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const productId =
    typeof params.productId === "string" ? Number(params.productId) : NaN;

  const product = PRODUCTS.find((p) => p.id === productId);

  async function requestQuote() {
    if (!product) return;
    setIsSubmitting(true);

    try {
      const token = localStorage.getItem("token");
      if (!token) {
        alert("Please login first");
        router.push("/login");
        return;
      }

      const res = await fetch("http://localhost:5001/api/rfq/create", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          productId: String(product.id),
          productName: product.name,
          initialPrice: product.price,
        }),
      });

      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.message || "RFQ failed");
      }

      const rfq = await res.json();
      router.push(`/buyer/rfq/${rfq._id}`);
    } catch (err: any) {
      alert(err.message || "Something went wrong");
    } finally {
      setIsSubmitting(false);
    }
  }

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center text-slate-600 bg-[#fcfcfd] font-bold">
        Product not found
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#fcfcfd] p-4 md:p-12">
      {/* NAVIGATION */}
      <div className="max-w-6xl mx-auto mb-8">
        <Link
          href="/buyer/products"
          className="inline-flex items-center gap-2 text-[11px] font-black uppercase tracking-widest text-slate-400 hover:text-blue-600 transition-colors"
        >
          <ArrowLeft size={16} /> Back to Products
        </Link>
      </div>

      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
        {/* LEFT: IMAGE SECTION */}
        <div className="space-y-6">
          <div className="relative group overflow-hidden rounded-[2.5rem] bg-white border border-slate-200 shadow-sm">
            <img
              src={product.img}
              alt={product.name}
              className="w-full h-[500px] object-cover"
            />
            <div className="absolute top-6 left-6 flex flex-col gap-2">
               <span className="bg-white/90 backdrop-blur-md px-4 py-2 rounded-full text-[10px] font-black uppercase tracking-widest flex items-center gap-2 shadow-sm border border-slate-100">
                  <BadgeCheck size={14} className="text-blue-600" /> Verified Supplier
               </span>
            </div>
          </div>
          
          <div className="grid grid-cols-4 gap-4">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="aspect-square bg-white border border-slate-100 rounded-2xl shadow-sm hover:border-blue-200 transition-colors cursor-pointer" />
            ))}
          </div>
        </div>

        {/* RIGHT: DETAILS SECTION */}
        <div className="flex flex-col h-full bg-white border border-slate-200 rounded-[2.5rem] p-10 shadow-sm">
          <div className="flex items-center gap-2 mb-4">
             <span className="text-[10px] font-black uppercase text-blue-600 tracking-[0.2em] bg-blue-50 px-3 py-1 rounded-lg">
                {product.category}
             </span>
             <span className="text-slate-300 text-[10px] font-black uppercase tracking-widest">• Global Supply</span>
          </div>

          <h1 className="text-4xl font-black text-slate-900 mb-6 leading-tight">
            {product.name}
          </h1>

          <div className="grid grid-cols-2 gap-6 mb-10">
            <div className="space-y-6">
               <div className="flex items-start gap-3">
                  <div className="p-2 bg-slate-50 rounded-lg text-slate-400">
                    <ShieldCheck size={18} />
                  </div>
                  <div>
                    <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Quality Grade</p>
                    <p className="text-sm font-bold text-slate-800">{product.grade}</p>
                  </div>
               </div>
               <div className="flex items-start gap-3">
                  <div className="p-2 bg-slate-50 rounded-lg text-slate-400">
                    <Clock size={18} />
                  </div>
                  <div>
                    <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Lead Time</p>
                    <p className="text-sm font-bold text-slate-800">{product.leadTime}</p>
                  </div>
               </div>
            </div>

            <div className="space-y-6">
               <div className="flex items-start gap-3">
                  <div className="p-2 bg-slate-50 rounded-lg text-slate-400">
                    <Box size={18} />
                  </div>
                  <div>
                    <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Minimum Order</p>
                    <p className="text-sm font-bold text-slate-800">Variable (RFQ Required)</p>
                  </div>
               </div>
            </div>
          </div>

          <div className="mt-auto pt-10 border-t border-slate-100">
            <div className="flex items-end justify-between mb-8">
              <div>
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Target Base Price</p>
                <h3 className="text-4xl font-black text-slate-900">
                  ${product.price.toLocaleString()}
                  <span className="text-sm text-slate-400 ml-2">/ Unit</span>
                </h3>
              </div>
            </div>

            <button
              onClick={requestQuote}
              disabled={isSubmitting}
              className="w-full bg-slate-900 text-white py-6 rounded-[1.5rem] font-black uppercase tracking-widest flex items-center justify-center gap-3 hover:bg-blue-600 transition-all shadow-xl shadow-slate-900/10 disabled:bg-slate-300"
            >
              {isSubmitting ? (
                <Loader2 className="animate-spin" size={20} />
              ) : (
                <MessageSquare size={20} />
              )}
              {isSubmitting ? "Processing RFQ..." : "Initiate Negotiation"}
            </button>
            <p className="text-center mt-4 text-[10px] text-slate-400 font-bold uppercase tracking-wider">
              Terms & Conditions apply to official RFQ submissions
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}