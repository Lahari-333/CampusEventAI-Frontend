"use client";

import { QRCodeSVG } from "qrcode.react";
export default function TicketsPage() {
  return (
    <main className="min-h-screen bg-slate-900 text-white p-10">

      <h1 className="text-4xl font-bold mb-8">
        My Tickets
      </h1>

      <div className="bg-slate-800 p-6 rounded-xl max-w-xl">

        <h2 className="text-2xl font-bold">
          AI Workshop 2026
        </h2>

        <p className="mt-3">
          Ticket ID: EVT12345
        </p>

        <p className="mt-2">
          Status: Confirmed ✅
        </p>

        <p className="mt-2">
          Venue: Seminar Hall
        </p>

        <p className="mt-2">
          Date: June 25
        </p>
<div className="mt-6 bg-white p-4 inline-block rounded">
  <QRCodeSVG value="EVT12345" size={180} />
</div>
      </div>

    </main>
  );
}