"use client";
import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Send, CheckCircle2, ShieldCheck } from "lucide-react";

type ModalProps = {
  isOpen: boolean;
  onClose: () => void;
  productTitle: string;
  type: "enquiry" | "contact";
};

export default function EnquiryModal({ isOpen, onClose, productTitle, type }: ModalProps) {
  const [isSubmitted, setIsSubmitted] = React.useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      onClose();
    }, 3000);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
          />

          {/* Modal Card */}
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            className="relative w-full max-w-xl bg-white rounded-[2.5rem] shadow-2xl overflow-hidden"
          >
            {!isSubmitted ? (
              <div className="p-8 md:p-12">
                <button onClick={onClose} className="absolute top-6 right-6 text-slate-400 hover:text-slate-900 transition-colors">
                  <X size={24} />
                </button>

                <div className="mb-8">
                  <span className="text-orange-500 font-bold text-xs uppercase tracking-widest">
                    {type === "enquiry" ? "Request for Quote" : "Direct Message"}
                  </span>
                  <h2 className="text-2xl font-black text-slate-900 mt-2">
                    Connect with Supplier
                  </h2>
                  <p className="text-slate-500 text-sm mt-1">Ref: {productTitle}</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-slate-700 uppercase">Quantity</label>
                      <input required type="number" placeholder="e.g. 500" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 outline-none focus:border-orange-500 transition-all" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-slate-700 uppercase">Unit</label>
                      <select className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 outline-none focus:border-orange-500 transition-all">
                        <option>Pieces</option>
                        <option>Sets</option>
                        <option>Tons</option>
                      </select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-700 uppercase">Requirements</label>
                    <textarea 
                      required
                      rows={4} 
                      placeholder="Describe your specifications, shipping destination, and any customization needed..."
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 outline-none focus:border-orange-500 transition-all"
                    />
                  </div>

                  <div className="bg-blue-50 p-4 rounded-2xl flex items-start gap-3 border border-blue-100">
                    <ShieldCheck className="text-blue-600 shrink-0" size={20} />
                    <p className="text-[11px] text-blue-800 leading-relaxed font-medium">
                      Your inquiry will be protected by **Modus Trade Assurance**. We ensure your data is shared only with the verified manufacturer.
                    </p>
                  </div>

                  <button type="submit" className="w-full bg-orange-500 hover:bg-orange-600 text-white py-4 rounded-xl font-black uppercase text-sm tracking-widest shadow-lg shadow-orange-500/20 transition-all flex items-center justify-center gap-2">
                    <Send size={18} /> Send Inquiry Now
                  </button>
                </form>
              </div>
            ) : (
              /* Success State */
              <motion.div 
                initial={{ opacity: 0 }} 
                animate={{ opacity: 1 }} 
                className="p-16 text-center space-y-4"
              >
                <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6">
                  <CheckCircle2 size={40} />
                </div>
                <h2 className="text-3xl font-black text-slate-900">Enquiry Sent!</h2>
                <p className="text-slate-500 max-w-xs mx-auto">
                  The supplier has been notified. You will receive a response in your **Message Center** within 24 hours.
                </p>
              </motion.div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}