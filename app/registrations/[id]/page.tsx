"use client";

import { useState } from "react";
import { useParams } from "next/navigation";

export default function RegistrationPage() {

  const params = useParams();
  const eventId = params.id;

  const [studentName, setStudentName] = useState("");
  const [email, setEmail] = useState("");

  const register = async () => {

    const res = await fetch(
      "https://campuseventai-backend.onrender.com/register",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          studentName,
          email,
          eventId,
        }),
      }
    );

    if (res.ok) {
      alert("Registration Successful 🎉");

      setStudentName("");
      setEmail("");
    }
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-gray-100">

      <div className="bg-white p-8 rounded shadow w-96">

        <h1 className="text-3xl font-bold mb-6 text-black">
          Event Registration
        </h1>

        <input
          type="text"
          placeholder="Student Name"
          value={studentName}
          onChange={(e) =>
            setStudentName(e.target.value)
          }
          className="border p-2 w-full mb-4 text-black"
        />

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) =>
            setEmail(e.target.value)
          }
          className="border p-2 w-full mb-4 text-black"
        />

        <button
          onClick={register}
          className="bg-green-600 text-white w-full py-2 rounded"
        >
          Register
        </button>

      </div>

    </div>
  );
}