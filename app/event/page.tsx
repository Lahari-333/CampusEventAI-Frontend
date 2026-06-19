"use client";

import { useState, useEffect } from "react";

export default function EventPage() {
  const [seats, setSeats] = useState(100);
  const [booked, setBooked] = useState(false);
  const [ticketId, setTicketId] = useState("");

  useEffect(() => {
    const savedSeats = localStorage.getItem("seats");

    if (savedSeats) {
      setSeats(Number(savedSeats));
    }
  }, []);

  const reserveSeat = () => {
    if (seats > 0) {
      const newSeats = seats - 1;

      setSeats(newSeats);
      setBooked(true);

      localStorage.setItem(
        "seats",
        newSeats.toString()
      );

      const generatedTicketId =
        "EVT" + Math.floor(Math.random() * 100000);

      setTicketId(generatedTicketId);

      localStorage.setItem(
        "ticketId",
        generatedTicketId
      );
    }
  };

  return (
    <main className="min-h-screen bg-slate-900 text-white">
      <img
        src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3"
        alt="AI Workshop"
        className="w-full h-96 object-cover"
      />

      <div className="p-10">
        <h1 className="text-5xl font-bold mb-4">
          AI Workshop 2026
        </h1>

        <p className="text-gray-400 text-xl mb-6">
          June 25 • Seminar Hall
        </p>

        <p className="text-lg mb-4">
          Seats Left: {seats}
        </p>

        {booked && (
          <div className="bg-green-600 p-4 rounded-lg mb-4">
            ✅ Ticket Reserved Successfully!
            <br />
            Ticket ID: {ticketId}
          </div>
        )}

        <p className="text-lg mb-8">
          Join us for an exciting Artificial Intelligence workshop
          where students will learn Machine Learning, Deep Learning,
          Generative AI and real-world AI applications.
        </p>

        <button
          onClick={reserveSeat}
          disabled={seats === 0}
          className="bg-blue-600 px-8 py-4 rounded-lg text-xl"
        >
          {seats > 0 ? "Reserve Spot" : "Sold Out"}
        </button>
      </div>
    </main>
  );
}