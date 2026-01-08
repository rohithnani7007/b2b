"use client";

import { useEffect, useState } from "react";
import { getSocket } from "../../lib/socket"; // change path if no alias

export default function SupplierAdminChat() {
  const [messages, setMessages] = useState<any[]>([]);
  const [text, setText] = useState("");

  /* =========================
     LOAD CHAT + SOCKET
  ========================= */
  useEffect(() => {
    // 🛑 Ensure client-side only
    if (typeof window === "undefined") return;

    const supplierId = localStorage.getItem("userId");
    const token = localStorage.getItem("token");

    if (!supplierId || !token) return;

    /* ---------- Fetch old messages ---------- */
    fetch(`http://localhost:5001/api/admin-supplier-chat/${supplierId}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) setMessages(data);
      })
      .catch(console.error);

    /* ---------- Socket ---------- */
    const socket = getSocket();

    // Join supplier-admin room
    socket.emit("join-room", `admin_supplier_${supplierId}`);

    // Listen for new messages
    socket.on("admin-supplier-message", (msg) => {
      setMessages((prev) => [...prev, msg]);
    });

    // Cleanup
    return () => {
      socket.off("admin-supplier-message");
    };
  }, []);

  /* =========================
     SEND MESSAGE
  ========================= */
  const sendMessage = async () => {
    if (!text.trim()) return;

    const supplierId = localStorage.getItem("userId");
    const token = localStorage.getItem("token");

    if (!supplierId || !token) return;

    await fetch("http://localhost:5001/api/admin-supplier-chat", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        supplierId,
        text,
      }),
    });

    setText("");
  };

  return (
    <div className="min-h-screen bg-slate-100 p-6">
      <h1 className="text-xl font-black mb-4">Chat with Admin</h1>

      <div className="h-[400px] overflow-y-auto bg-white rounded-lg p-4 border">
        {messages.length === 0 ? (
          <p className="text-slate-400 text-sm">No messages yet</p>
        ) : (
          messages.map((m) => (
            <div
              key={m._id}
              className={`mb-2 ${
                m.senderRole === "supplier" ? "text-right" : "text-left"
              }`}
            >
              <span className="inline-block px-3 py-2 bg-slate-200 rounded-lg text-sm">
                {m.text}
              </span>
            </div>
          ))
        )}
      </div>

      <div className="flex gap-2 mt-4">
        <input
          className="flex-1 border rounded px-3 py-2"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Type your message…"
        />
        <button
          onClick={sendMessage}
          className="bg-black text-white px-4 py-2 rounded"
        >
          Send
        </button>
      </div>
    </div>
  );
}
