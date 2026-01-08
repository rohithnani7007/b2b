"use client";
import React, { useMemo } from "react";
import { useParams } from "next/navigation";
import { Printer, Download, ChevronLeft, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { ALL_PRODUCTS } from "@/app/data/products";

export default function InvoicePage() {
  const params = useParams();

  // 1. DATA LOOKUP
  const orderData = useMemo(() => {
    const targetId = Number(params?.id);
    return ALL_PRODUCTS.find((p) => p.id === targetId) || ALL_PRODUCTS[0];
  }, [params?.id]);

  const invoiceNumber = `INV-MOD-${1000 + orderData.id}`;
  const date = new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });

  // 2. PRINT FUNCTION
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-12 print:bg-white print:p-0">
      {/* TOOLBAR (Hidden during print) */}
      <div className="max-w-4xl mx-auto mb-8 flex justify-between items-center print:hidden">
        <Link href="/buyer/orders" className="flex items-center gap-2 text-slate-500 hover:text-slate-900 transition-all text-xs font-bold uppercase tracking-widest">
          <ChevronLeft size={16} /> Back to Tracking
        </Link>
        <div className="flex gap-4">
          <button 
            onClick={handlePrint}
            className="flex items-center gap-2 bg-white border border-slate-200 px-6 py-2 rounded-xl text-xs font-bold uppercase hover:bg-slate-100 transition-all"
          >
            <Printer size={16} /> Print
          </button>
          <button className="flex items-center gap-2 bg-indigo-600 text-white px-6 py-2 rounded-xl text-xs font-bold uppercase hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-200">
            <Download size={16} /> Download PDF
          </button>
        </div>
      </div>

      {/* INVOICE PAPER */}
      <div className="max-w-4xl mx-auto bg-white shadow-2xl rounded-[2rem] overflow-hidden border border-slate-200 print:shadow-none print:border-none print:rounded-none">
        {/* HEADER */}
        <div className="p-12 bg-slate-900 text-white flex justify-between items-start">
          <div>
            <h1 className="text-3xl font-black italic uppercase tracking-tighter">MODUS<span className="text-indigo-500">.</span></h1>
            <p className="text-slate-400 text-xs mt-2 uppercase font-bold tracking-widest">Industrial B2B Marketplace</p>
          </div>
          <div className="text-right">
            <h2 className="text-4xl font-black uppercase tracking-tighter mb-1">Invoice</h2>
            <p className="text-indigo-400 font-bold text-sm">#{invoiceNumber}</p>
          </div>
        </div>

        <div className="p-12">
          {/* BILLING INFO */}
          <div className="grid grid-cols-2 gap-12 mb-12">
            <div>
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3">Billed To</p>
              <h3 className="font-bold text-slate-900 text-lg">Global Corp Industries</h3>
              <p className="text-slate-500 text-sm leading-relaxed mt-1">
                24th Industrial Ave, Suite 400<br />
                Bengaluru, Karnataka 560001<br />
                India
              </p>
            </div>
            <div className="text-right">
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3">Invoice Details</p>
              <p className="text-slate-900 font-bold text-sm">Date: {date}</p>
              <p className="text-slate-900 font-bold text-sm">Due: On Receipt</p>
              <p className="text-slate-900 font-bold text-sm">Payment: Bank Wire</p>
            </div>
          </div>

          {/* TABLE */}
          <div className="border border-slate-100 rounded-3xl overflow-hidden mb-12">
            <table className="w-full text-left">
              <thead className="bg-slate-50 border-b border-slate-100">
                <tr>
                  <th className="px-8 py-4 text-[10px] font-black text-slate-400 uppercase">Item Description</th>
                  <th className="px-8 py-4 text-[10px] font-black text-slate-400 uppercase text-center">Qty</th>
                  <th className="px-8 py-4 text-[10px] font-black text-slate-400 uppercase text-right">Price</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                <tr>
                  <td className="px-8 py-6">
                    <p className="font-bold text-slate-900">{orderData.name}</p>
                    <p className="text-xs text-slate-400 mt-1 uppercase tracking-tight">Grade: {orderData.grade} • SKU: {orderData.sku}</p>
                  </td>
                  <td className="px-8 py-6 text-center text-slate-900 font-bold">1 Unit</td>
                  <td className="px-8 py-6 text-right text-slate-900 font-bold">$12,450.00</td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* TOTALS */}
          <div className="flex justify-end">
            <div className="w-64 space-y-3">
              <div className="flex justify-between text-sm text-slate-500">
                <span>Subtotal</span>
                <span className="font-bold text-slate-900">$12,450.00</span>
              </div>
              <div className="flex justify-between text-sm text-slate-500">
                <span>Freight & Logistics</span>
                <span className="font-bold text-slate-900">$450.00</span>
              </div>
              <div className="pt-3 border-t border-slate-200 flex justify-between items-center">
                <span className="text-xs font-black uppercase text-slate-900">Amount Due</span>
                <span className="text-2xl font-black text-indigo-600">$12,900.00</span>
              </div>
            </div>
          </div>

          {/* FOOTER */}
          <div className="mt-20 pt-12 border-t border-slate-100 flex justify-between items-center">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center">
                <ShieldCheck size={20} />
              </div>
              <p className="text-[10px] font-bold text-slate-400 uppercase leading-tight">
                This transaction is protected by <br />
                <span className="text-slate-900">Modus Escrow Protection</span>
              </p>
            </div>
            <p className="text-[10px] font-black text-slate-300 uppercase italic">Digital Original Copy</p>
          </div>
        </div>
      </div>
    </div>
  );
}