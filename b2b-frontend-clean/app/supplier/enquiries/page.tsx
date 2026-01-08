"use client";
import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Send, CheckCheck, Paperclip, MoreVertical, 
  ShieldCheck, PackageSearch, FileText 
} from "lucide-react";

interface Message {
  id: number;
  text: string;
  sender: "admin" | "supplier";
  time: string;
}

export default function SupplierEnquiryChat() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState("");
  const [isMounted, setIsMounted] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  // IMPORTANT: This ID must match an ID in the Admin's sidebar list
  const ENQUIRY_ID = "ORD-1234"; 
  const STORAGE_KEY = `sup_${ENQUIRY_ID}`;

  // 1. LIVE SYNC LOGIC
  useEffect(() => {
    setIsMounted(true);
    const syncChat = () => {
      if (typeof window !== "undefined") {
        const rawData = localStorage.getItem(STORAGE_KEY);
        if (rawData) {
          setMessages(JSON.parse(rawData));
        } else {
          const initialMessages: Message[] = [
            { id: 1, text: "Hello! We have a priority requirement for Steel Rods. Can you handle a 15-day timeline?", sender: "admin", time: "11:00 AM" }
          ];
          setMessages(initialMessages);
          localStorage.setItem(STORAGE_KEY, JSON.stringify(initialMessages));
        }
      }
    };

    window.addEventListener("storage", (e) => {
      if (e.key === STORAGE_KEY) syncChat();
    });

    syncChat();
    return () => window.removeEventListener("storage", syncChat);
  }, [STORAGE_KEY]);

  // 2. AUTO-SCROLL
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  // 3. SEND MESSAGE
  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim()) return;

    // Get latest data to avoid overwriting Admin replies
    const latestData = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");

    const newMessage: Message = {
      id: Date.now(),
      text: inputValue,
      sender: "supplier",
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    const updatedChat = [...latestData, newMessage];
    setMessages(updatedChat);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedChat));
    
    // Alert the Admin Master Portal tab
    window.dispatchEvent(new Event("storage"));
    setInputValue("");
  };

  if (!isMounted) return null;

  return (
    <div className="min-h-screen bg-[#f8fafc] flex flex-col h-screen overflow-hidden font-sans">
      {/* Top Header */}
      <div className="p-6 bg-white border-b flex justify-between items-center shadow-sm relative z-30">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-orange-600 rounded-2xl flex items-center justify-center text-white font-black shadow-lg shadow-orange-600/20">
            ZM
          </div>
          <div>
            <h1 className="text-xl font-black uppercase italic tracking-tighter leading-none">
              Enquiry <span className="text-orange-600">{ENQUIRY_ID}</span>
            </h1>
            <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mt-1">
              Vendor Channel • Active Negotiation
            </p>
          </div>
        </div>
        <div className="flex gap-3">
           <button className="flex items-center gap-2 px-4 py-2 bg-slate-100 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-slate-200 transition-all text-slate-600">
             <FileText size={14} /> RFQ Details
           </button>
           <button className="p-2 text-slate-400 hover:text-slate-600">
             <MoreVertical size={20} />
           </button>
        </div>
      </div>

      <div className="flex flex-1 overflow-hidden">
        {/* Left Side: Requirements Summary */}
        <div className="w-80 border-r bg-white p-6 overflow-y-auto hidden lg:block relative z-20 shadow-xl">
          <div className="flex items-center gap-2 mb-6">
            <ShieldCheck size={18} className="text-blue-600" />
            <h3 className="text-[10px] font-black uppercase text-slate-800 tracking-widest">Verified Specs</h3>
          </div>
          
          <div className="p-5 bg-slate-50 border border-slate-100 rounded-[2rem] mb-4 shadow-inner">
            <div className="flex items-center gap-2 mb-3 text-orange-600">
              <PackageSearch size={18} />
              <span className="text-xs font-black uppercase tracking-tight">Grade 40 Steel</span>
            </div>
            <div className="space-y-3">
              <div>
                <p className="text-[9px] font-bold text-slate-400 uppercase">Quantity</p>
                <p className="text-sm font-bold text-slate-700">5,000 Units</p>
              </div>
              <div>
                <p className="text-[9px] font-bold text-slate-400 uppercase">Delivery Window</p>
                <p className="text-sm font-bold text-slate-700 italic">15 Days (Urgent)</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: Chat Interface */}
        <div className="flex-1 flex flex-col bg-[#efeae2] relative">
          <div className="absolute inset-0 opacity-[0.05] pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]" />

          <div ref={scrollRef} className="flex-1 p-8 overflow-y-auto space-y-4 relative z-10 scroll-smooth">
            <div className="flex justify-center mb-8">
              <span className="px-4 py-1.5 bg-white/90 backdrop-blur-md border border-slate-200 rounded-full text-[9px] font-black text-slate-500 uppercase tracking-[0.2em] shadow-sm">
                Secure Mediation Channel
              </span>
            </div>

            <AnimatePresence initial={false}>
              {messages.map((msg) => (
                <motion.div 
                  key={msg.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className={`flex ${msg.sender === 'supplier' ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`max-w-md p-4 rounded-2xl shadow-sm relative ${
                    msg.sender === 'supplier' 
                    ? 'bg-[#d9fdd3] text-slate-800 rounded-tr-none border border-[#c1e8ba]' 
                    : 'bg-white text-slate-800 rounded-tl-none border border-slate-200'
                  }`}>
                    <p className="text-[13px] font-medium leading-relaxed">{msg.text}</p>
                    <div className="flex items-center justify-end gap-1 mt-1 opacity-50">
                      <span className="text-[9px] font-bold uppercase tracking-tighter">{msg.time}</span>
                      {msg.sender === 'supplier' && <CheckCheck size={12} className="text-blue-500" />}
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* Chat Input */}
          <div className="p-6 bg-[#f0f2f5] border-t relative z-20">
            <form onSubmit={handleSendMessage} className="max-w-4xl mx-auto flex gap-4 items-center">
              <button type="button" className="text-slate-400 hover:text-orange-600 transition-colors">
                <Paperclip size={22} />
              </button>
              <input 
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Type your response to Modus Admin..." 
                className="flex-1 bg-white border-none rounded-xl px-6 py-4 text-sm focus:ring-2 focus:ring-orange-600/20 outline-none shadow-sm font-medium"
              />
              <button 
                type="submit"
                className="bg-orange-600 text-white p-4 rounded-full hover:bg-orange-700 transition-all shadow-lg shadow-orange-600/20 active:scale-95"
              >
                <Send size={20} />
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}