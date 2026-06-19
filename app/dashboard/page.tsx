"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function Dashboard() {

  const router = useRouter();

  const [registrations, setRegistrations] = useState<any[]>([]);

  useEffect(() => {

    const admin = localStorage.getItem("admin");

    if (!admin) {
      router.push("/login");
    }

    fetch("https://campuseventai-backend.onrender.com/registrations")
      .then((res) => res.json())
      .then((data) => setRegistrations(data))
      .catch((err) => console.error(err));

  }, []);

  const logout = () => {
    localStorage.removeItem("admin");
    router.push("/login");
  };

  return (
    <div className="min-h-screen bg-gray-100 p-10">

      <div className="flex justify-between items-center mb-8">

        <h1 className="text-4xl font-bold text-black">
          Admin Dashboard
        </h1>

        <button
          onClick={logout}
          className="bg-red-600 text-white px-4 py-2 rounded"
        >
          Logout
        </button>

      </div>

      <h2 className="text-2xl font-bold text-black mb-4">
        Event Registrations
      </h2>

      {registrations.map((reg) => (

        <div
          key={reg.id}
          className="bg-white p-4 rounded shadow mb-4"
        >
          <p className="text-black">
            <b>Name:</b> {reg.studentName}
          </p>

          <p className="text-black">
            <b>Email:</b> {reg.email}
          </p>

          <p className="text-black">
            <b>Event ID:</b> {reg.eventId}
          </p>
        </div>

      ))}

    </div>
  );
}