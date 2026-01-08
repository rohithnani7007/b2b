"use client";
import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { 
  ShieldCheck, MapPin, Star, MessageSquare, 
  ChevronRight, Truck, Clock, Award, Send
} from "lucide-react";

// 1. Expanded Data Array (Ensure all 20 items are here or imported)
const productData = [
  { id: 1, title: "Mono Solar Panel 550W High Efficiency", minOrder: "50 pcs", price: "$85.00 - $110.00", image: "https://images.unsplash.com/photo-1509391366360-fe5bb658582b?w=800", location: "Jiangsu, CN", rating: 4.9, years: 8, supply: "50,000 pcs/month", leadTime: "15 Days" },
  { id: 2, title: "ANC Bluetooth 5.3 Wireless Headphones", minOrder: "100 pcs", price: "$12.50 - $18.00", image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800", location: "Shenzhen, CN", rating: 4.8, years: 5, supply: "200,000 units/month", leadTime: "7 Days" },
  // Add other items here...
];

export default function ProductPage({ params }: { params: { id: string } }) {
  // Logic to find product by ID from URL
  const product = productData.find((p) => p.id === parseInt(params.id)) || productData[0];
  const [activeImg, setActiveImg] = useState(product.image);
  const productId = params.id; // This is the ID used for your enquiry links

  return (
    <main className="bg-[#fcfcfc] min-h-screen pt-28 pb-20 selection:bg-orange-100">
      <div className="max-w-[1440px] mx-auto px-8">
        
        {/* BREADCRUMB */}
        <nav className="flex items-center gap-2 text-sm font-medium text-slate-500 mb-8 bg-white w-fit px-4 py-2 rounded-full border border-slate-100 shadow-sm">
          <Link href="/" className="hover:text-orange-500 transition-colors">Marketplace</Link>
          <ChevronRight size={14} />
          <span className="text-slate-900 truncate max-w-[200px]">{product.title}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* LEFT: IMAGE GALLERY */}
          <div className="lg:col-span-5 space-y-4">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="aspect-square bg-white border border-slate-200 rounded-[2.5rem] overflow-hidden shadow-sm group"
            >
              <img 
                src={activeImg} 
                alt={product.title} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
              />
            </motion.div>
            <div className="grid grid-cols-4 gap-4">
              {[1, 2, 3, 4].map((i) => (
                <button 
                  key={i}
                  onClick={() => setActiveImg(product.image)}
                  className={`aspect-square rounded-2xl overflow-hidden border-2 transition-all ${activeImg === product.image ? "border-orange-500 shadow-md" : "border-transparent hover:border-slate-200"}`}
                >
                  <img src={product.image} className="w-full h-full object-cover" alt="thumbnail" />
                </button>
              ))}
            </div>
          </div>

          {/* RIGHT: PRODUCT INFO */}
          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <span className="bg-blue-50 text-blue-700 text-[10px] font-black px-3 py-1 rounded-full border border-blue-100 flex items-center gap-1">
                  <ShieldCheck size={14}/> VERIFIED SUPPLIER
                </span>
                <span className="bg-orange-50 text-orange-600 text-[10px] font-black px-3 py-1 rounded-full border border-orange-100">
                  {product.years} YEARS EXP.
                </span>
              </div>
              
              <h1 className="text-4xl font-black text-slate-900 leading-tight tracking-tight">
                {product.title}
              </h1>

              <div className="flex items-center gap-6 text-sm">
                <div className="flex items-center gap-1 font-bold text-slate-900">
                  <Star size={16} className="fill-orange-400 text-orange-400" />
                  {product.rating} <span className="text-slate-400 font-medium">(128 Reviews)</span>
                </div>
                <div className="flex items-center gap-1 text-slate-500 font-medium">
                  <MapPin size={16} /> {product.location}
                </div>
              </div>
            </div>

            {/* PRICE CARD */}
            <div className="bg-slate-900 rounded-[2rem] p-8 text-white shadow-2xl relative overflow-hidden">
               <div className="absolute top-0 right-0 w-32 h-32 bg-orange-500/10 rounded-full blur-3xl" />
               <div className="grid grid-cols-2 gap-8 relative z-10">
                 <div>
                   <p className="text-slate-400 text-xs font-bold uppercase tracking-widest mb-2">Bulk Pricing</p>
                   <p className="text-4xl font-black text-white">{product.price}</p>
                 </div>
                 <div className="border-l border-white/10 pl-8">
                   <p className="text-slate-400 text-xs font-bold uppercase tracking-widest mb-2">Minimum Order</p>
                   <p className="text-2xl font-bold text-white">{product.minOrder}</p>
                 </div>
               </div>
            </div>

            {/* LOGISTICS TILES */}
            <div className="grid grid-cols-3 gap-4">
               {[
                 { icon: <Clock className="text-blue-500" />, label: "Lead Time", val: product.leadTime },
                 { icon: <Truck className="text-orange-500" />, label: "Shipping", val: "Global" },
                 { icon: <Award className="text-emerald-500" />, label: "Capacity", val: product.supply },
               ].map((item, i) => (
                 <div key={i} className="bg-white border border-slate-100 p-4 rounded-2xl flex items-center gap-4 shadow-sm">
                    <div className="p-2 bg-slate-50 rounded-xl">{item.icon}</div>
                    <div>
                      <p className="text-[10px] font-bold text-slate-400 uppercase">{item.label}</p>
                      <p className="text-xs font-black text-slate-900">{item.val}</p>
                    </div>
                 </div>
               ))}
            </div>

            {/* INTEGRATED CTA LOGIC - Using your Link pathing */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              

              <Link
                href={`/buyer/enquiries/new?productId=${productId}`}
                className="flex-1 flex items-center justify-center gap-3 rounded-2xl bg-[#0a192f] px-8 py-5 text-white font-black uppercase text-sm tracking-widest hover:bg-slate-800 transition-all active:scale-95 shadow-lg"
              >
                <MessageSquare size={20} className="text-blue-400" />
                Contact admin
              </Link>
            </div>

            {/* TECHNICAL SPECIFICATIONS */}
            <div className="pt-6 border-t border-slate-100">
              <h3 className="text-xl font-black text-slate-900 mb-6">Technical Details</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-4 text-sm">
                {[
                  { key: "Material", val: "Industrial Grade A+" },
                  { key: "Certification", val: "ISO 9001, CE, RoHS" },
                  { key: "Customization", val: "OEM Logo Available" },
                  { key: "Warranty", val: "24 Months" },
                ].map((spec, i) => (
                  <div key={i} className="flex justify-between py-3 border-b border-slate-50">
                    <span className="font-bold text-slate-400 uppercase text-[11px] tracking-wider">{spec.key}</span>
                    <span className="font-black text-slate-800">{spec.val}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </div>
    </main>
  );
}