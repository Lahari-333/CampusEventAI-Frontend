"use client";

import { useEffect, useState } from "react";

export default function EventDetails({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const [event, setEvent] = useState<any>(null);

  const [studentName, setStudentName] = useState("");
  const [email, setEmail] = useState("");

  const [eventId, setEventId] = useState("");

  useEffect(() => {
    const loadEvent = async () => {
      const resolvedParams = await params;

      setEventId(resolvedParams.id);

      fetch(`https://campuseventai-backend.onrender.com/events/${resolvedParams.id}`)
        .then((res) => res.json())
        .then((data) => setEvent(data))
        .catch((err) => console.error(err));
    };

    loadEvent();
  }, [params]);

  const register = async () => {
    if (!studentName || !email) {
      alert("Please fill all fields");
      return;
    }

await fetch("https://campuseventai-backend.onrender.com/register", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        studentName,
        email,
        eventId,
      }),
    });

    alert("Registration Successful ✅");

    setStudentName("");
    setEmail("");
  };

  if (!event) {
    return (
      <div className="p-10 text-center text-xl">
        Loading...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 p-10">
      <div className="max-w-xl mx-auto bg-white p-8 rounded-lg shadow-lg">

        <h1 className="text-3xl font-bold mb-6 text-black">
          Event Details
        </h1>

        <p className="text-xl text-black mb-3">
          <strong>Name:</strong> {event.event}
        </p>

        <p className="text-xl text-black mb-3">
          <strong>Location:</strong> {event.location}
        </p>

        <p className="text-xl text-black mb-6">
          <strong>Date:</strong> {event.date}
        </p>

        <h2 className="text-2xl font-bold mb-4 text-black">
          Register For Event
        </h2>

        <input
          type="text"
          placeholder="Student Name"
          value={studentName}
          onChange={(e) => setStudentName(e.target.value)}
          className="border p-2 w-full mb-4 text-black"
        />

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="border p-2 w-full mb-4 text-black"
        />

        <button
          onClick={register}
          className="bg-green-600 text-white px-4 py-2 rounded"
        >
          Register
        </button>

        <br />

        <a
          href="/"
          className="inline-block mt-6 bg-blue-500 text-white px-4 py-2 rounded"
        >
          Back
        </a>

      </div>
    </div>
  );
}