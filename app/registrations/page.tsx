"use client";

import { useEffect, useState } from "react";

export default function Registrations() {
  const [registrations, setRegistrations] = useState<any[]>([]);

  useEffect(() => {
   fetch("https://campuseventai-backend.onrender.com/registrations")
      .then((res) => res.json())
      .then((data) => setRegistrations(data));
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <h1 className="text-4xl font-bold text-center mb-8">
        My Registrations
      </h1>

      <div className="max-w-3xl mx-auto">
        {registrations.map((reg) => (
          <div
            key={reg.id}
            className="bg-white p-4 rounded shadow mb-4"
          >
            <h2 className="text-xl font-bold text-black">
              {reg.studentName}
            </h2>

            <p className="text-gray-600">
              {reg.email}
            </p>

            <p className="text-gray-600">
              Event ID: {reg.eventId}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}