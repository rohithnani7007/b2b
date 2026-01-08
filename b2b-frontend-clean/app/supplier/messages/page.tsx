"use client";
import React, { useState } from "react";
import { Send, Factory, ShieldAlert, Zap } from "lucide-react";

export default function SupplierAdminChat() {
  const [msg, setMsg] = useState("");
  const [chat, setChat] = useState([
    { role: "admin", text: "A buyer needs 5,000 units by next Friday. Can your factory floor handle this volume?", time: "11:00 AM" },
    { role: "supplier", text: "Checking current production queue. We might need a 20% rush fee.", time: "11:15 AM" }
  ]);

  const send = (e: React.FormEvent) => {
    e.preventDefault();
    if(!msg) return;
    setChat([...chat, { role: "supplier", text: msg, time: "11:20 AM" }]);
    setMsg("");
  };

  return (
    <div className="flex h-screen bg-[#020617] p-4">
      <div className="flex-1 flex flex-col max-w-4xl mx-auto bg-[#0a0f18] border border-white/10 rounded-[2.5rem] overflow-hidden shadow-2xl">
        {/* Header */}
        <div className="p-6 border-b border-white/5 bg-white/[0.02] flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-orange-500 rounded-xl flex items-center justify-center text-white"><Zap size={20}/></div>
            <div>
              <p className="text-sm font-black text-white uppercase italic tracking-tighter">Modus Supply Chain Hub</p>
              <p className="text-[9px] text-orange-500 font-bold tracking-[0.2em] uppercase">Admin Connection Active</p>
            </div>
          </div>
          <ShieldAlert className="text-orange-500" size={20}/>
        </div>

        {/* Chat Body */}
        <div className="flex-1 overflow-y-auto p-8 space-y-6">
          {chat.map((c, i) => (
            <div key={i} className={`flex ${c.role === "supplier" ? "justify-end" : "justify-start"}`}>
              <div className={`max-w-md p-5 rounded-3xl ${c.role === "supplier" ? "bg-orange-600 text-white rounded-tr-none" : "bg-white/5 text-slate-300 border border-white/10 rounded-tl-none"}`}>
                <p className="text-sm font-bold leading-relaxed">{c.text}</p>
                <p className={`text-[9px] mt-3 font-black uppercase tracking-tighter ${c.role === "supplier" ? "text-orange-200" : "text-slate-500"}`}>{c.role} • {c.time}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Input */}
        <form onSubmit={send} className="p-8 border-t border-white/5 flex gap-4">
          <input value={msg} onChange={(e)=>setMsg(e.target.value)} placeholder="Respond to Admin Mediator..." className="flex-1 bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-sm text-white focus:border-orange-500 outline-none transition-all" />
          <button className="bg-orange-500 text-white px-6 rounded-2xl hover:bg-orange-600 transition-all shadow-lg shadow-orange-500/20"><Send size={20}/></button>
        </form>
      </div>
    </div>
  );
}