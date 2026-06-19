"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
export default function OrganizerPage() {
  const router = useRouter();
  const [eventName, setEventName] = useState("");
  const [venue, setVenue] = useState("");
  const [date, setDate] = useState("");

  const [events, setEvents] = useState<
    { name: string; venue: string; date: string }[]
  >([]);

  useEffect(() => {

  //const admin = localStorage.getItem("admin");

  //if (!admin) {
    //router.push("/login");
   // return;
 // }

  const savedEvents = localStorage.getItem("events");

  if (savedEvents) {
    setEvents(JSON.parse(savedEvents));
  }

}, [router]);

 const publishEvent = async () => {

  const res = await fetch("https://campuseventai-backend.onrender.com/events/add",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
  event: eventName,
  location: venue,
  date: date
}),
    }
  );

  if (res.ok) {

    alert("Event Published Successfully ✅");

    setEventName("");
    setVenue("");
    setDate("");

  } else {

    alert("Failed to publish event ❌");

  }
};
  return (
    <main className="min-h-screen bg-slate-900 text-white p-10">
      <h1 className="text-4xl font-bold mb-8">
        Organizer Dashboard
      </h1>

      <div className="bg-slate-800 p-6 rounded-xl max-w-2xl">
        <h2 className="text-2xl font-bold mb-6">
          Create New Event
        </h2>

        <input
          value={eventName}
          onChange={(e) => setEventName(e.target.value)}
          placeholder="Event Name"
          className="w-full p-3 rounded bg-slate-700 mb-4"
        />

        <input
          value={venue}
          onChange={(e) => setVenue(e.target.value)}
          placeholder="Venue"
          className="w-full p-3 rounded bg-slate-700 mb-4"
        />

        <input
          value={date}
          onChange={(e) => setDate(e.target.value)}
          placeholder="Date"
          className="w-full p-3 rounded bg-slate-700 mb-4"
        />

        <button
          onClick={publishEvent}
          className="bg-green-600 px-6 py-3 rounded"
        >
          Publish Event
        </button>
      </div>

      <div className="mt-10">
        <h2 className="text-2xl font-bold mb-4">
          Published Events
        </h2>

        {events.map((event, index) => (
          <div
            key={index}
            className="bg-slate-800 p-4 rounded mb-4"
          >
            <h3 className="text-xl font-bold">
              {event.name}
            </h3>

            <p>{event.venue}</p>

            <p>{event.date}</p>
          </div>
        ))}
      </div>
    </main>
  );
}