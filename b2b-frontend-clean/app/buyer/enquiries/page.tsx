"use client";
import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, CheckCheck, ShieldCheck, Headset } from "lucide-react";

interface Message {
  id: number;
  text: string;
  sender: "admin" | "buyer";
  time: string;
}

export default function BuyerEnquiryChat() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState("");
  const [isMounted, setIsMounted] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  // MUST MATCH ADMIN SIDE ID
  const ENQUIRY_ID = "ORD-1234"; 
  const STORAGE_KEY = `buy_${ENQUIRY_ID}`;

  useEffect(() => {
    setIsMounted(true);
    
    const syncChat = () => {
      if (typeof window !== "undefined") {
        const rawData = localStorage.getItem(STORAGE_KEY);
        if (rawData) {
          setMessages(JSON.parse(rawData));
        } else {
          const initial: Message[] = [
            { id: 1, text: "Hello! I'm your Modus Concierge. We've received your enquiry. How can I help?", sender: "admin", time: "10:00 AM" }
          ];
          setMessages(initial);
          localStorage.setItem(STORAGE_KEY, JSON.stringify(initial));
        }
      }
    };

    // 1. Listen for Admin replies (Other tabs)
    window.addEventListener("storage", (e) => {
      if (e.key === STORAGE_KEY) syncChat();
    });

    // 2. Listen for own messages (Same tab)
    window.addEventListener("local-chat-sync", syncChat);

    syncChat();
    return () => {
      window.removeEventListener("storage", syncChat);
      window.removeEventListener("local-chat-sync", syncChat);
    };
  }, [STORAGE_KEY]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTo({
        top: scrollRef.current.scrollHeight,
        behavior: "smooth"
      });
    }
  }, [messages]);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim()) return;

    // Get latest data to prevent race conditions
    const latestData = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");

    const newMsg: Message = {
      id: Date.now(),
      text: inputValue,
      sender: "buyer",
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    const updated = [...latestData, newMsg];
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    
    // TRIPLE TRIGGER:
    // 1. Update local state for immediate feedback
    setMessages(updated); 
    // 2. Tell Admin tab to update
    window.dispatchEvent(new Event("storage")); 
    // 3. Optional: Sync other components in same tab
    window.dispatchEvent(new Event("local-chat-sync")); 

    setInputValue("");
  };

  if (!isMounted) return null;

  return (
    <div className="h-screen bg-slate-50 flex flex-col font-sans overflow-hidden">
      {/* Header */}
      <div className="p-6 bg-indigo-900 text-white flex justify-between items-center shadow-lg shrink-0">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center border border-white/20">
            <Headset />
          </div>
          <div>
            <h1 className="text-xl font-black italic uppercase tracking-tighter">
              Procurement <span className="text-indigo-400">Concierge</span>
            </h1>
            <p className="text-[10px] font-bold text-indigo-200 uppercase tracking-widest leading-none mt-1">
              Ref: {ENQUIRY_ID} • Secure Mediation
            </p>
          </div>
        </div>
        <div className="flex flex-col items-end">
          <ShieldCheck className="text-indigo-400" size={20} />
          <span className="text-[8px] font-bold text-indigo-300 mt-1 uppercase tracking-tighter">Verified</span>
        </div>
      </div>

      {/* Chat History */}
      <div 
        ref={scrollRef} 
        className="flex-1 overflow-y-auto p-6 md:p-8 space-y-4 bg-slate-100/50"
        style={{ backgroundImage: `url('https://www.transparenttextures.com/patterns/gplay.png')` }}
      >
        <div className="flex justify-center mb-6">
          <span className="bg-white/80 border px-3 py-1 rounded-full text-[9px] font-bold text-slate-400 uppercase tracking-widest">
            Today
          </span>
        </div>

        <AnimatePresence initial={false}>
          {messages.map((m) => (
            <motion.div 
              key={m.id}
              initial={{ opacity: 0, y: 10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              className={`flex ${m.sender === 'buyer' ? 'justify-end' : 'justify-start'}`}
            >
              <div className={`max-w-[85%] md:max-w-md p-4 rounded-2xl shadow-sm border ${
                m.sender === 'buyer' 
                ? 'bg-indigo-600 text-white rounded-tr-none border-indigo-700 shadow-indigo-200' 
                : 'bg-white text-slate-800 rounded-tl-none border-slate-200 shadow-slate-200'
              }`}>
                <p className="text-sm font-medium leading-relaxed">{m.text}</p>
                <div className={`flex items-center justify-end gap-1 mt-2 ${m.sender === 'buyer' ? 'text-white/60' : 'text-slate-400'}`}>
                  <span className="text-[9px] font-bold uppercase">{m.time}</span>
                  {m.sender === 'buyer' && <CheckCheck size={12} />}
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Footer Input */}
      <div className="p-4 md:p-6 bg-white border-t border-slate-200 shrink-0">
        <form onSubmit={handleSend} className="max-w-4xl mx-auto flex gap-3">
          <input 
            value={inputValue} 
            onChange={(e) => setInputValue(e.target.value)} 
            placeholder="Type your message..." 
            className="flex-1 bg-slate-100 rounded-xl px-4 md:px-6 py-3 md:py-4 text-sm outline-none focus:ring-2 focus:ring-indigo-500/20 font-medium transition-all" 
          />
          <button 
            type="submit"
            className="bg-indigo-600 text-white p-3 md:p-4 rounded-xl hover:bg-indigo-700 shadow-lg shadow-indigo-500/20 transition-all active:scale-95"
          >
            <Send size={18} />
          </button>
        </form>
      </div>
    </div>
  );
}