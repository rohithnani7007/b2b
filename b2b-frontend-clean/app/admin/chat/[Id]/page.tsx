"use client";

import { useEffect, useState, useRef } from "react";
import { useParams, useSearchParams } from "next/navigation";
import { Send, ArrowLeft, Loader2 } from "lucide-react";
import io from "socket.io-client";

const socket = io("http://localhost:5001");

export default function ChatTerminalPage() {
  const { id } = useParams();
  const searchParams = useSearchParams();
  const type = searchParams.get("type");
  const [messages, setMessages] = useState<any[]>([]);
  const [input, setInput] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    socket.emit("join-rfq", id);
    
    // Fetch History
    fetch(`http://localhost:5001/api/messages/${id}`)
      .then(res => res.json())
      .then(data => setMessages(data));

    socket.on("receive-message", (msg) => {
      setMessages((prev) => [...prev, msg]);
    });

    return () => { socket.off("receive-message"); };
  }, [id]);

  useEffect(() => { scrollRef.current?.scrollIntoView({ behavior: "smooth" }); }, [messages]);

  const sendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const msgData = {
      rfqId: id,
      senderId: localStorage.getItem("userId"),
      senderRole: "admin",
      text: input,
    };

    socket.emit("send-message", msgData);
    
    await fetch("http://localhost:5001/api/messages", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(msgData),
    });

    setInput("");
  };

  return (
    <div className="flex flex-col h-screen bg-[#0a192f]">
      <header className="p-6 bg-[#0d1e36] flex items-center gap-4 text-white border-b border-white/5">
        <button onClick={() => window.history.back()}><ArrowLeft /></button>
        <h1 className="font-black uppercase tracking-widest text-sm">Chat Terminal: {type}</h1>
      </header>

      <div className="flex-1 overflow-y-auto p-6 space-y-4">
        {messages.map((msg, i) => (
          <div key={i} className={`flex ${msg.senderRole === "admin" ? "justify-end" : "justify-start"}`}>
            <div className={`p-4 rounded-2xl max-w-[70%] ${msg.senderRole === "admin" ? "bg-orange-500 text-white" : "bg-white/10 text-slate-200"}`}>
              <p className="text-[10px] font-black uppercase opacity-50">{msg.senderRole}</p>
              <p className="font-medium">{msg.text}</p>
            </div>
          </div>
        ))}
        <div ref={scrollRef} />
      </div>

      <form onSubmit={sendMessage} className="p-6 bg-[#0d1e36] flex gap-4 border-t border-white/5">
        <input 
          value={input} 
          onChange={(e) => setInput(e.target.value)} 
          className="flex-1 bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white outline-none" 
          placeholder="Command..." 
        />
        <button className="bg-orange-500 text-white p-4 rounded-2xl"><Send /></button>
      </form>
    </div>
  );
}