"use client";

import Link from "next/link";
import { ShieldCheck, ArrowRight } from "lucide-react";

const premiumProducts = [
  {
    id: 1,
    title: "High-Performance Industrial Pump",
    minOrder: "500 Units",
    price: "$12.50",
    image: "https://images.unsplash.com/photo-1581091215367-59ab6b1f6b66?w=600",
  },
  {
    id: 2,
    title: "Heavy Duty Safety Shoes",
    minOrder: "1000 Pairs",
    price: "$9.80",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600",
  },
  {
    id: 3,
    title: "Solar Panel 550W Mono PERC",
    minOrder: "50 Units",
    price: "$110.00",
    image: "https://images.unsplash.com/photo-1509391366360-fe5bb658582b?w=600",
  },
  {
    id: 4,
    title: "Industrial Ceiling Fan",
    minOrder: "2 Units",
    price: "$1200.00",
    image: "https://images.unsplash.com/photo-1558402529-d2638a7023e9?w=600",
  },
];

export default function PremiumCategories() {
  return (
    <section className="py-20 bg-[#f8fafc]">
      <div className="max-w-7xl mx-auto px-6">

        {/* HEADER */}
        <div className="flex items-center justify-between mb-10">
          <div>
            <h2 className="text-3xl font-bold text-slate-900">
              Premium Categories
            </h2>
            <p className="text-slate-600 mt-2">
              Selected bulk opportunities from top-tier suppliers
            </p>
          </div>

          <Link
            href="/buyer/products"
            className="flex items-center gap-2 text-orange-600 font-semibold hover:underline"
          >
            View All <ArrowRight size={16} />
          </Link>
        </div>

        {/* GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {premiumProducts.map((item) => (
            <Link
              key={item.id}
              href="/buyer/products"
              className="group bg-white rounded-2xl border border-slate-200 overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all"
            >
              {/* IMAGE */}
              <div className="relative h-48 bg-slate-100">
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-full w-full object-cover group-hover:scale-110 transition-transform duration-500"
                />

                <span className="absolute top-3 left-3 flex items-center gap-1 bg-white/90 text-blue-700 text-[10px] font-bold px-2 py-1 rounded">
                  <ShieldCheck size={12} />
                  VERIFIED
                </span>
              </div>

              {/* CONTENT */}
              <div className="p-5">
                <h3 className="text-base font-semibold text-slate-900 group-hover:text-orange-600 transition">
                  {item.title}
                </h3>

                <div className="flex justify-between mt-4 text-sm">
                  <div>
                    <p className="text-slate-400 text-xs">MIN. ORDER</p>
                    <p className="font-bold text-slate-800">
                      {item.minOrder}
                    </p>
                  </div>

                  <div className="text-right">
                    <p className="text-slate-400 text-xs">PRICE</p>
                    <p className="font-bold text-orange-600">
                      {item.price}
                    </p>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>

      </div>
    </section>
  );
}
