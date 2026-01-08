"use client";

import { useParams, useSearchParams } from "next/navigation";

export default function NegotiationPage() {
  const { enquiryId } = useParams();
  const params = useSearchParams();
  const role = params.get("role");

  if (!role) {
    return (
      <p className="p-10 text-red-600">
        ❌ Role missing in URL (?role=buyer or ?role=admin)
      </p>
    );
  }

  return (
    <main className="max-w-4xl mx-auto px-6 py-12">

      <h1 className="text-2xl font-bold mb-2">
        Negotiation – {enquiryId}
      </h1>

      <p className="text-gray-600 mb-6">
        Logged in as: <b>{role}</b>
      </p>

      <div className="border rounded-xl p-6 h-96 mb-4">
        <p className="text-gray-500">
          Chat will appear here
        </p>
      </div>

      <div className="flex gap-3">
        <input
          className="flex-1 border rounded-lg px-4 py-3"
          placeholder="Type message..."
        />
        <button className="bg-blue-600 text-white px-6 rounded-lg font-bold">
          Send
        </button>
      </div>

    </main>
  );
}
