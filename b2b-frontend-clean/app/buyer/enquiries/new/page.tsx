"use client";
import React, { useState } from "react";
import { motion } from "framer-motion";
import { 
  Send, 
  Plus, 
  Trash2, 
  FileText, 
  Info, 
  ShieldCheck,
  PackagePlus,
  ArrowRight
} from "lucide-react";
import { useRouter } from "next/navigation";

export default function NewBuyerEnquiry() {
  const router = useRouter();
  const [items, setItems] = useState([{ name: "", qty: "", specs: "" }]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const addItem = () => setItems([...items, { name: "", qty: "", specs: "" }]);
  
  const removeItem = (index: number) => {
    const newItems = items.filter((_, i) => i !== index);
    setItems(newItems);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate sending to Admin
    setTimeout(() => {
      router.push("/buyer/dashboard"); // Redirect after submission
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] flex flex-col items-center p-8">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-4xl w-full"
      >
        {/* HEADER */}
        <div className="mb-10 flex justify-between items-end">
          <div>
            <h1 className="text-4xl font-black text-slate-900 italic tracking-tighter uppercase">
              Submit <span className="text-blue-600">Requirement</span>
            </h1>
            <p className="text-slate-500 text-xs font-bold uppercase tracking-[0.2em] mt-2">
              Our Admin Team will match you with verified factories
            </p>
          </div>
          <div className="flex items-center gap-2 px-4 py-2 bg-blue-50 border border-blue-100 rounded-xl">
            <ShieldCheck size={16} className="text-blue-600" />
            <span className="text-[10px] font-black uppercase text-blue-700 tracking-widest">Trade Assurance Protected</span>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8">
          {/* GENERAL INFO SECTION */}
          <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-200">
            <h3 className="text-sm font-black uppercase tracking-widest text-slate-400 mb-6 flex items-center gap-2">
              <Info size={16} /> General Project Info
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-4">Enquiry Title</label>
                <input required type="text" placeholder="e.g. Infrastructure Project Delta - Phase 1" className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-6 py-4 text-sm font-bold focus:border-blue-500 outline-none transition-all" />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-4">Target Delivery Date</label>
                <input required type="date" className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-6 py-4 text-sm font-bold focus:border-blue-500 outline-none transition-all" />
              </div>
            </div>
          </div>

          {/* ITEM SPECIFICATIONS SECTION */}
          <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-200">
            <div className="flex justify-between items-center mb-8">
              <h3 className="text-sm font-black uppercase tracking-widest text-slate-400 flex items-center gap-2">
                <PackagePlus size={16} /> Item Requirements
              </h3>
              <button 
                type="button"
                onClick={addItem}
                className="flex items-center gap-2 text-blue-600 font-black text-[10px] uppercase tracking-widest hover:text-blue-700 transition-all"
              >
                <Plus size={14} /> Add Another Item
              </button>
            </div>

            <div className="space-y-6">
              {items.map((item, index) => (
                <div key={index} className="p-6 bg-slate-50 rounded-[2rem] border border-slate-100 relative group">
                  {items.length > 1 && (
                    <button 
                      type="button"
                      onClick={() => removeItem(index)}
                      className="absolute -top-2 -right-2 w-8 h-8 bg-white border border-slate-200 rounded-full flex items-center justify-center text-slate-400 hover:text-rose-500 shadow-sm transition-all"
                    >
                      <Trash2 size={14} />
                    </button>
                  )}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="space-y-1">
                      <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest ml-2">Product Name</label>
                      <input placeholder="e.g. Steel Rods" className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-sm font-bold outline-none focus:border-blue-500" />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest ml-2">Quantity</label>
                      <input placeholder="e.g. 5000 Units" className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-sm font-bold outline-none focus:border-blue-500" />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest ml-2">Technical Specs</label>
                      <input placeholder="e.g. ASTM A615" className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-sm font-bold outline-none focus:border-blue-500" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* SUBMIT BUTTON */}
          <button 
            disabled={isSubmitting}
            className="w-full bg-slate-900 py-6 rounded-[2rem] font-black uppercase text-xs tracking-[0.4em] text-white shadow-2xl hover:bg-blue-600 transition-all flex justify-center items-center gap-3 disabled:opacity-50"
          >
            {isSubmitting ? "Dispatching to Admin..." : "Submit to Modus Concierge"}
            <Send size={18} />
          </button>
        </form>
      </motion.div>
    </div>
  );
}