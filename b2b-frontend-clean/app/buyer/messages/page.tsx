"use client";
import React, { useState } from "react";
import { Send, ShieldCheck, Headset, Paperclip } from "lucide-react";

export default function BuyerAdminChat() {
  const [msg, setMsg] = useState("");
  const [chat, setChat] = useState([
    { role: "admin", text: "Welcome to Modus Concierge. I've received your request for 5,000 Steel Rods. Checking factory availability now.", time: "10:00 AM" },
    { role: "buyer", text: "Thanks. Please ensure they meet the ISO 9001 standards.", time: "10:05 AM" }
  ]);

  const send = (e: React.FormEvent) => {
    e.preventDefault();
    if(!msg) return;
    setChat([...chat, { role: "buyer", text: msg, time: "10:10 AM" }]);
    setMsg("");
  };

  return (
    <div className="flex h-screen bg-slate-50">
      <div className="flex-1 flex flex-col max-w-4xl mx-auto bg-white shadow-xl">
        {/* Header */}
        <div className="p-6 border-b flex justify-between items-center bg-slate-900 text-white">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center"><Headset size={20}/></div>
            <div>
              <p className="text-sm font-black uppercase italic">Modus Admin Concierge</p>
              <p className="text-[10px] text-blue-400 font-bold tracking-widest uppercase">Verified Mediator</p>
            </div>
          </div>
          <ShieldCheck className="text-blue-500" />
        </div>

        {/* Chat Body */}
        <div className="flex-1 overflow-y-auto p-8 space-y-6">
          {chat.map((c, i) => (
            <div key={i} className={`flex ${c.role === "buyer" ? "justify-end" : "justify-start"}`}>
              <div className={`max-w-md p-4 rounded-2xl ${c.role === "buyer" ? "bg-blue-600 text-white rounded-tr-none" : "bg-slate-100 text-slate-800 rounded-tl-none"}`}>
                <p className="text-sm font-medium">{c.text}</p>
                <p className={`text-[9px] mt-2 font-bold ${c.role === "buyer" ? "text-blue-200" : "text-slate-400"}`}>{c.time}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Input */}
        <form onSubmit={send} className="p-6 border-t flex gap-4 bg-white">
          <button type="button" className="text-slate-400 hover:text-blue-600"><Paperclip size={20}/></button>
          <input value={msg} onChange={(e)=>setMsg(e.target.value)} placeholder="Message Admin..." className="flex-1 bg-slate-100 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
          <button className="bg-blue-600 text-white p-3 rounded-xl hover:bg-blue-700 transition-all"><Send size={20}/></button>
        </form>
      </div>
    </div>
  );
}