"use client";
import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, User, Factory, Activity, ShieldCheck } from "lucide-react";

export default function AdminEnquiryBridge() {
  const ENQUIRY_ID = "ORD-1234"; // MUST match the Buyer/Supplier ID
  const BUY_KEY = `buy_${ENQUIRY_ID}`;
  const SUP_KEY = `sup_${ENQUIRY_ID}`;

  const [buyerMsgs, setBuyerMsgs] = useState<any[]>([]);
  const [supplierMsgs, setSupplierMsgs] = useState<any[]>([]);
  const [buyInput, setBuyInput] = useState("");
  const [supInput, setSupInput] = useState("");

  const buyScroll = useRef<HTMLDivElement>(null);
  const supScroll = useRef<HTMLDivElement>(null);

  // 1. THE CONNECTION: Listen for BOTH Buyer and Supplier
  useEffect(() => {
    const syncAll = () => {
      const bData = localStorage.getItem(BUY_KEY);
      const sData = localStorage.getItem(SUP_KEY);
      setBuyerMsgs(bData ? JSON.parse(bData) : []);
      setSupplierMsgs(sData ? JSON.parse(sData) : []);
    };

    // Listen for changes from Buyer Tab or Supplier Tab
    window.addEventListener("storage", (e) => {
      if (e.key === BUY_KEY || e.key === SUP_KEY) {
        syncAll();
      }
    });

    syncAll(); // Initial load
    return () => window.removeEventListener("storage", syncAll);
  }, [BUY_KEY, SUP_KEY]);

  // 2. AUTO-SCROLL
  useEffect(() => {
    buyScroll.current?.scrollTo({ top: buyScroll.current.scrollHeight, behavior: 'smooth' });
  }, [buyerMsgs]);

  useEffect(() => {
    supScroll.current?.scrollTo({ top: supScroll.current.scrollHeight, behavior: 'smooth' });
  }, [supplierMsgs]);

  // 3. SEND FUNCTION (Admin sending to either side)
  const sendToSide = (side: 'buy' | 'sup') => {
    const isBuy = side === 'buy';
    const text = isBuy ? buyInput : supInput;
    const key = isBuy ? BUY_KEY : SUP_KEY;

    if (!text.trim()) return;

    const currentMsgs = JSON.parse(localStorage.getItem(key) || "[]");
    const newMsg = {
      id: Date.now(),
      text,
      sender: "admin",
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    const updated = [...currentMsgs, newMsg];
    localStorage.setItem(key, JSON.stringify(updated));
    
    // Update UI immediately and notify other tabs
    isBuy ? setBuyerMsgs(updated) : setSupplierMsgs(updated);
    isBuy ? setBuyInput("") : setSupInput("");
    window.dispatchEvent(new Event("storage")); 
  };

  return (
    <div className="h-screen bg-[#020617] flex flex-col text-slate-300 font-sans">
      {/* Header */}
      <header className="p-4 bg-slate-900 border-b border-white/10 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <Activity className="text-orange-500 animate-pulse" size={18} />
          <h1 className="text-lg font-black uppercase tracking-tighter text-white">
            Enquiry Bridge: <span className="text-orange-500">{ENQUIRY_ID}</span>
          </h1>
        </div>
        <ShieldCheck className="text-emerald-500" size={20} />
      </header>

      <div className="flex flex-1 overflow-hidden">
        {/* LEFT: BUYER CHANNEL */}
        <div className="flex-1 flex flex-col border-r border-white/5 bg-indigo-950/20">
          <div className="p-3 bg-indigo-500/10 border-b border-white/5 flex items-center gap-2 px-6">
            <User size={14} className="text-indigo-400" />
            <span className="text-[10px] font-black uppercase tracking-widest text-indigo-300">Buyer Channel</span>
          </div>
          
          <div ref={buyScroll} className="flex-1 overflow-y-auto p-6 space-y-4">
            {buyerMsgs.map(m => (
              <div key={m.id} className={`flex ${m.sender === 'admin' ? 'justify-end' : 'justify-start'}`}>
                <div className={`p-3 rounded-2xl max-w-[80%] text-[12px] ${m.sender === 'admin' ? 'bg-indigo-600 text-white' : 'bg-white/10 text-white'}`}>
                  {m.text}
                </div>
              </div>
            ))}
          </div>

          <form onSubmit={(e) => { e.preventDefault(); sendToSide('buy'); }} className="p-4 bg-black/40 flex gap-2">
            <input value={buyInput} onChange={e => setBuyInput(e.target.value)} placeholder="Reply to Buyer..." className="flex-1 bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-xs outline-none focus:border-indigo-500" />
            <button className="bg-indigo-600 p-2 rounded-lg"><Send size={16}/></button>
          </form>
        </div>

        {/* RIGHT: SUPPLIER CHANNEL */}
        <div className="flex-1 flex flex-col bg-orange-950/20">
          <div className="p-3 bg-orange-500/10 border-b border-white/5 flex items-center gap-2 px-6">
            <Factory size={14} className="text-orange-400" />
            <span className="text-[10px] font-black uppercase tracking-widest text-orange-300">Supplier Channel</span>
          </div>
          
          <div ref={supScroll} className="flex-1 overflow-y-auto p-6 space-y-4">
            {supplierMsgs.map(m => (
              <div key={m.id} className={`flex ${m.sender === 'admin' ? 'justify-end' : 'justify-start'}`}>
                <div className={`p-3 rounded-2xl max-w-[80%] text-[12px] ${m.sender === 'admin' ? 'bg-orange-600 text-white' : 'bg-white/10 text-white'}`}>
                  {m.text}
                </div>
              </div>
            ))}
          </div>

          <form onSubmit={(e) => { e.preventDefault(); sendToSide('sup'); }} className="p-4 bg-black/40 flex gap-2">
            <input value={supInput} onChange={e => setSupInput(e.target.value)} placeholder="Reply to Supplier..." className="flex-1 bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-xs outline-none focus:border-orange-500" />
            <button className="bg-orange-600 p-2 rounded-lg"><Send size={16}/></button>
          </form>
        </div>
      </div>
    </div>
  );
}