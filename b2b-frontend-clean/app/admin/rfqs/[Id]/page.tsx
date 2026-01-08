"use client";

import React, { useState, useEffect, useRef } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { Send, ArrowLeft, ShieldCheck, User, Loader2 } from "lucide-react";
import { getSocket } from "../../../lib/socket";

export default function AdminRFQChatPage() {
  const params = useParams();
  const rfqId = params.id as string;
  const [message, setMessage] = useState("");
  const [chatHistory, setChatHistory] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const bottomRef = useRef<HTMLDivElement>(null);

  // 1. Initial Load of History
  useEffect(() => {
    if (!rfqId) return;
    const token = localStorage.getItem("token");

    fetch(`http://localhost:5001/api/messages/${rfqId}`, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => res.json())
      .then((data) => setChatHistory(data))
      .catch(() => console.error("❌ Failed to load messages"))
      .finally(() => setLoading(false));
  }, [rfqId]);

  // 2. Real-Time Socket Connection
  useEffect(() => {
    if (!rfqId) return;
    const socket = getSocket();

    // Join the specific room for this RFQ
    socket.emit("join-rfq", rfqId);

    // Listen for new messages
    socket.on("new-message", (msg) => {
      // Only add message if it belongs to this RFQ (Extra safety)
      if (msg.rfqId === rfqId) {
        setChatHistory((prev) => [...prev, msg]);
      }
    });

    return () => {
      socket.off("new-message");
    };
  }, [rfqId]);

  // 3. Auto Scroll
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chatHistory]);

  // 4. Send Message Function
  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim()) return;

    const token = localStorage.getItem("token");
    try {
      const res = await fetch("http://localhost:5001/api/messages", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ rfqId, text: message }),
      });

      if (res.ok) {
        setMessage(""); // Just clear input; socket handles adding to UI
      }
    } catch (err) {
      alert("Error sending message");
    }
  };

  return (
    <div className="flex flex-col h-screen bg-[#f8fafc]">
      {/* HEADER */}
      <header className="bg-[#0a192f] text-white p-6 shadow-xl">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link href="/admin/dashboard" className="p-2 hover:bg-white/10 rounded-xl transition-all">
              <ArrowLeft size={20} />
            </Link>
            <div>
              <h1 className="text-xl font-black uppercase tracking-tight">Chat <span className="text-orange-500">Support</span></h1>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">ID: {rfqId.slice(-8)}</p>
            </div>
          </div>
          <div className="flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/20 px-4 py-2 rounded-xl text-emerald-500">
            <ShieldCheck size={16} /> <span className="text-[10px] font-black uppercase">Encrypted</span>
          </div>
        </div>
      </header>

      {/* CHAT AREA */}
      <main className="flex-1 overflow-y-auto p-6 space-y-4 max-w-5xl w-full mx-auto">
        {loading ? (
          <div className="flex justify-center py-20"><Loader2 className="animate-spin text-slate-300" /></div>
        ) : (
          chatHistory.map((msg, idx) => (
            <div key={idx} className={`flex ${msg.senderRole === "admin" ? "justify-end" : "justify-start"}`}>
              <div className={`max-w-[75%] p-4 rounded-2xl shadow-sm ${
                msg.senderRole === "admin" ? "bg-orange-500 text-white rounded-br-none" : "bg-white border text-slate-800 rounded-bl-none"
              }`}>
                <p className="text-sm font-medium">{msg.text}</p>
                <p className="text-[8px] mt-2 font-black uppercase opacity-50">
                  {new Date(msg.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </p>
              </div>
            </div>
          ))
        )}
        <div ref={bottomRef} />
      </main>

      {/* INPUT BAR */}
      <footer className="p-6 bg-white border-t border-slate-100">
        <form onSubmit={handleSend} className="max-w-5xl mx-auto flex gap-4">
          <input
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Type your reply..."
            className="flex-1 bg-slate-50 rounded-2xl px-6 py-4 outline-none border-2 border-transparent focus:border-orange-500/20 transition-all font-medium"
          />
          <button type="submit" className="bg-[#0a192f] text-white px-8 rounded-2xl hover:bg-orange-600 transition-all shadow-lg">
            <Send size={18} />
          </button>
        </form>
      </footer>
    </div>
  );
}