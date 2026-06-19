"use client";

import { useState } from "react";

export default function VerifyPage() {
  const [ticketId, setTicketId] = useState("");
  const [result, setResult] = useState("");

  const verifyTicket = () => {
    const storedTicket =
      localStorage.getItem("ticketId");

    if (ticketId === storedTicket) {
      setResult("✅ Valid Ticket");
    } else {
      setResult("❌ Invalid Ticket");
    }
  };

  return (
    <main className="min-h-screen bg-slate-900 text-white p-10">
      <h1 className="text-4xl font-bold mb-8">
        Ticket Verification
      </h1>

      <input
        value={ticketId}
        onChange={(e) => setTicketId(e.target.value)}
        placeholder="Enter Ticket ID"
        className="w-full max-w-md p-3 rounded bg-slate-700 mb-4"
      />

      <br />

      <button
        onClick={verifyTicket}
        className="bg-green-600 px-6 py-3 rounded"
      >
        Verify Ticket
      </button>

      {result && (
        <div className="mt-6 text-2xl">
          {result}
        </div>
      )}
    </main>
  );
}