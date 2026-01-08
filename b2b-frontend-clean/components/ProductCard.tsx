"use client";

import Link from "next/link";
import { ShieldCheck, Star, MapPin, MessageSquare } from "lucide-react";

export type Product = {
  id: number;
  slug: string;
  title: string;
  minOrder: string;
  price: string;
  image: string;
  location: string;
  rating: number;
  years: number;
};

export default function ProductCard({
  id,
  slug,
  title,
  minOrder,
  price,
  image,
  location,
  rating,
  years,
}: Product) {
  return (
    <div className="group flex flex-col rounded-2xl border border-slate-200 bg-white overflow-hidden transition-all hover:shadow-xl hover:border-orange-200 h-full">

      {/* IMAGE */}
      <div className="relative h-48 bg-slate-100 overflow-hidden">
        <img
          src={image}
          alt={title}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
        />

        {/* BADGES */}
        <div className="absolute top-3 left-3 flex flex-col gap-1">
          <span className="flex items-center gap-1 text-[10px] font-bold bg-white/90 px-2 py-1 rounded text-blue-700">
            <ShieldCheck size={12} />
            VERIFIED
          </span>
          <span className="text-[10px] font-bold bg-orange-500 px-2 py-1 rounded text-white w-fit">
            {years}+ YRS
          </span>
        </div>
      </div>

      {/* CONTENT */}
      <div className="p-4 flex flex-col flex-1">
        <div className="flex items-baseline gap-1">
          <span className="text-lg font-bold text-slate-900">{price}</span>
          <span className="text-xs text-slate-500">/ unit</span>
        </div>

        <h3 className="mt-1 text-sm font-semibold text-slate-700 line-clamp-2 min-h-[40px] group-hover:text-orange-600 transition">
          {title}
        </h3>

        <p className="mt-2 text-xs font-medium text-slate-500">
          Min Order: <span className="text-slate-900">{minOrder}</span>
        </p>

        <div className="mt-auto">
          <div className="my-3 border-t border-slate-100" />

          <div className="flex items-center justify-between text-xs text-slate-500">
            <div className="flex items-center gap-1">
              <MapPin size={12} />
              {location}
            </div>

            <div className="flex items-center gap-1 font-semibold text-slate-700">
              <Star size={12} className="fill-orange-400 text-orange-400" />
              {rating}
            </div>
          </div>

          {/* BUYER ACTION */}
          <Link
            href={`/buyer/products/${id}`}
            className="mt-4 w-full py-2 rounded-xl text-xs font-bold
                       flex items-center justify-center gap-2
                       bg-slate-100 border border-slate-200
                       hover:bg-orange-600 hover:text-white
                       transition-all"
          >
            <MessageSquare size={14} />
            Contact Supplier
          </Link>
        </div>
      </div>
    </div>
  );
}
