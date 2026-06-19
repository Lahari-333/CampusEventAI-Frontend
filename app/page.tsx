"use client";

import { useEffect, useState } from "react";

export default function Home() {
  const [events, setEvents] = useState<any[]>([]);

  useEffect(() => {
    fetch("https://campuseventai-backend.onrender.com/events")
      .then((res) => res.json())
      .then((data) => setEvents(data))
      .catch((err) => console.error(err));
  }, []);

  return (
    <main className="min-h-screen bg-gray-200 p-10">
      <h1 className="text-5xl font-bold text-center text-black mb-10">
        Campus Events
      </h1>

      {events.map((event) => (
        <div
          key={event.id}
          className="bg-white p-6 rounded-xl shadow-lg mb-6"
        >
          <h2 className="text-3xl font-bold text-black mb-4">
            {event.event}
          </h2>

          <p className="text-xl text-black mb-2">
            📍 Location: {event.location}
          </p>

          <p className="text-xl text-black mb-4">
            📅 Date: {event.date}
          </p>

          <button
            onClick={() =>
              (window.location.href = `/registrations/${event.id}`)
            }
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg"
          >
            Register
          </button>
        </div>
      ))}
    </main>
  );
}