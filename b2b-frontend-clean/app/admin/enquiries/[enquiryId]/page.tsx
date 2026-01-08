"use client"; // Required because we use params and potentially state

import React from "react";
import Link from "next/link";
import { ChevronLeft, User, Mail, Package, Calendar, MessageSquare } from "lucide-react";

// THE KEY: "export default" must be present
export default function EnquiryDetailPage({ params }: { params: { enquiryId: string } }) {
  const { enquiryId } = params;

  return (
    <div className="min-h-screen bg-slate-50 p-6 md:p-12">
      <div className="max-w-5xl mx-auto">
        
        {/* TOP NAVIGATION */}
        <Link 
          href="/admin/enquiries" 
          className="flex items-center gap-2 text-slate-500 hover:text-orange-600 transition-colors mb-8 w-fit"
        >
          <ChevronLeft size={20} />
          <span className="font-bold text-sm uppercase tracking-wider">Back to List</span>
        </Link>

        {/* MAIN HEADER */}
        <div className="bg-white rounded-[2rem] border border-slate-200 p-8 mb-8 shadow-sm flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <p className="text-[10px] font-black text-orange-500 uppercase tracking-[0.2em] mb-1">Enquiry Detail</p>
            <h1 className="text-3xl font-black text-slate-900">{enquiryId}</h1>
          </div>
          <div className="flex gap-3">
            <span className="px-4 py-2 bg-emerald-50 text-emerald-700 rounded-full text-xs font-bold border border-emerald-100">
              New Request
            </span>
            <span className="px-4 py-2 bg-slate-100 text-slate-600 rounded-full text-xs font-bold">
              Oct 24, 2025
            </span>
          </div>
        </div>

        {/* CONTENT GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* LEFT: MESSAGE CONTENT */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white rounded-[2rem] border border-slate-200 p-8 shadow-sm">
              <div className="flex items-center gap-2 mb-6">
                <MessageSquare size={18} className="text-slate-400" />
                <h2 className="font-black text-slate-900 uppercase text-sm tracking-widest">Buyer Message</h2>
              </div>
              <p className="text-slate-600 leading-relaxed text-lg font-medium italic bg-slate-50 p-6 rounded-2xl border border-slate-100">
                "Hello, we are interested in your industrial solar solutions. Could you please provide a bulk quotation for 500 units including shipping to our warehouse in Mumbai? We are looking for a long-term partnership."
              </p>
            </div>
          </div>

          {/* RIGHT: CONTACT SIDEBAR */}
          <div className="space-y-6">
            <div className="bg-[#0f172a] rounded-[2rem] p-8 text-white shadow-xl">
              <h2 className="font-black uppercase text-[10px] tracking-[0.2em] text-slate-400 mb-6">Sender Information</h2>
              
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-slate-800 rounded-xl flex items-center justify-center">
                    <User size={18} className="text-orange-400" />
                  </div>
                  <div>
                    <p className="text-[10px] text-slate-500 font-bold uppercase">Name</p>
                    <p className="font-bold">Rahul Vardhan</p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-slate-800 rounded-xl flex items-center justify-center">
                    <Mail size={18} className="text-blue-400" />
                  </div>
                  <div>
                    <p className="text-[10px] text-slate-500 font-bold uppercase">Email</p>
                    <p className="font-bold text-sm">rahul@industries.com</p>
                  </div>
                </div>
              </div>

              <button className="w-full mt-10 bg-orange-500 hover:bg-orange-600 text-white py-4 rounded-xl font-black uppercase text-xs tracking-widest transition-all shadow-lg shadow-orange-500/20">
                Reply Now
              </button>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}