"use client";

import { useParams, useRouter } from "next/navigation";
import { useEffect, useState, useRef } from "react";
import {
  ChevronLeft, Send, MessageSquare,
  ShieldCheck, BadgeCheck, Loader2
} from "lucide-react";
import Link from "next/link";
import { io } from "socket.io-client";

const socket = io("http://localhost:5001", {
  withCredentials: true,
});

type RFQ = {
  _id: string;
  productName: string;
  initialPrice: number;
  finalPrice?: number;
  status: "pending" | "approved" | "rejected";
};

type Message = {
  _id: string;
  text: string;
  senderRole: "buyer" | "admin";
  createdAt: string;
};

export default function RFQDetailPage() {
  const params = useParams();
  const router = useRouter();
  const rfqId = typeof params.rfqId === "string" ? params.rfqId : null;

  const [rfq, setRfq] = useState<RFQ | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [newMessage, setNewMessage] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const scrollRef = useRef<HTMLDivElement>(null);

  // 🔥 AUTO SCROLL
  useEffect(() => {
    scrollRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // 🔥 JOIN RFQ ROOM + LISTEN
  useEffect(() => {
    if (!rfqId) return;

    console.log("🟢 Buyer joining RFQ room:", rfqId);
    socket.emit("join-rfq", rfqId);

    socket.on("new-message", (msg: Message) => {
      console.log("📩 Buyer received:", msg);
      setMessages((prev) => [...prev, msg]);
    });

    return () => {
      socket.off("new-message");
    };
  }, [rfqId]);

  // 🔥 FETCH RFQ + HISTORY (ONCE)
  useEffect(() => {
    if (!rfqId) return;

    const token = localStorage.getItem("token");
    if (!token) {
      router.push("/login");
      return;
    }

    Promise.all([
      fetch(`http://localhost:5001/api/rfq/${rfqId}`, {
        headers: { Authorization: `Bearer ${token}` },
      }).then((res) => res.json()),

      fetch(`http://localhost:5001/api/messages/${rfqId}`, {
        headers: { Authorization: `Bearer ${token}` },
      }).then((res) => res.json()),
    ])
      .then(([rfqData, msgData]) => {
        if (rfqData.message) throw new Error(rfqData.message);
        setRfq(rfqData);
        setMessages(msgData || []);
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [rfqId, router]);

  // 🔥 SEND MESSAGE
  async function sendMessage() {
    if (!newMessage.trim()) return;

    const token = localStorage.getItem("token");

    await fetch("http://localhost:5001/api/messages", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ rfqId, text: newMessage }),
    });

    setNewMessage(""); // socket will update UI
  }

  /* ================= UI BELOW (UNCHANGED) ================= */

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#fcfcfd]">
        <Loader2 className="animate-spin text-blue-600" size={32} />
      </div>
    );
  }

  if (error) return <div className="p-10 text-red-500 font-bold">{error}</div>;
  if (!rfq) return <div className="p-10">RFQ not found</div>;

  return (
    <div className="min-h-screen bg-[#fcfcfd] p-6 md:p-12">
      <div className="max-w-6xl mx-auto">

        {/* HEADER */}
        <div className="flex items-center justify-between mb-10">
          <Link href="/buyer/dashboard" className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-blue-600">
            <ChevronLeft size={16} /> Dashboard
          </Link>
          <span className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase ${
            rfq.status === 'approved'
              ? 'bg-emerald-50 text-emerald-600'
              : rfq.status === 'rejected'
              ? 'bg-red-50 text-red-600'
              : 'bg-amber-50 text-amber-600'
          }`}>
            {rfq.status}
          </span>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">

          {/* LEFT */}
          <div className="space-y-6">
            <div className="bg-white border rounded-[2.5rem] p-8">
              <h2 className="font-black mb-6 flex gap-2">
                <ShieldCheck className="text-blue-600" /> Quote Details
              </h2>
              <p className="font-bold">{rfq.productName}</p>
              <p className="text-lg font-black mt-4">${rfq.initialPrice}</p>
            </div>

            <div className="bg-blue-600 rounded-[2rem] p-8 text-white">
              <BadgeCheck className="mb-3" />
              <p className="text-sm">Your negotiation is monitored for fairness.</p>
            </div>
          </div>

          {/* CHAT */}
          <div className="lg:col-span-2 flex flex-col h-[700px] bg-white border rounded-[2.5rem] overflow-hidden">
            <div className="p-6 border-b flex gap-3">
              <MessageSquare className="text-blue-600" />
              <div>
                <h3 className="font-black uppercase">Negotiation Log</h3>
                <p className="text-xs text-slate-400">Direct line to Admin</p>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-8 space-y-6 bg-slate-50">
              {messages.map((msg) => (
                <div key={msg._id} className={`flex ${msg.senderRole === "buyer" ? "justify-end" : "justify-start"}`}>
                  <div className={`max-w-[80%] p-5 rounded-3xl ${
                    msg.senderRole === "buyer"
                      ? "bg-slate-900 text-white"
                      : "bg-white border"
                  }`}>
                    {msg.text}
                  </div>
                </div>
              ))}
              <div ref={scrollRef} />
            </div>

            <div className="p-6 border-t bg-white">
              <div className="flex gap-4 bg-slate-50 p-2 rounded-2xl">
                <input
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  placeholder="Enter your message..."
                  className="flex-1 bg-transparent px-4 py-3 outline-none"
                />
                <button onClick={sendMessage} className="bg-blue-600 text-white p-4 rounded-xl">
                  <Send size={18} />
                </button>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
