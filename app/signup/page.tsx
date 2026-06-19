"use client";

import { useState } from "react";

export default function Signup() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
const [role, setRole] = useState("USER");
  const signup = async () => {
    const res = await fetch("https://campuseventai-backend.onrender.com/signup"), {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
  username,
  password,
  role,
}),
    });

    if (res.ok) {
      alert("Signup Successful ✅");
      setUsername("");
      setPassword("");
    }
  };
<select
  value={role}
  onChange={(e) => setRole(e.target.value)}
  className="border p-2 w-full mb-4 text-black"
>
  <option value="USER">
    Student
  </option>

  <option value="ORGANIZER">
    Organizer
  </option>
</select>
  return (
    <div className="min-h-screen flex justify-center items-center bg-gray-100">
      <div className="bg-white p-8 rounded shadow w-96">
        <h1 className="text-3xl font-bold mb-6 text-black">
          Signup
        </h1>

        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          className="border p-2 w-full mb-4 text-black"
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="border p-2 w-full mb-4 text-black"
        />
<select
  value={role}
  onChange={(e) => setRole(e.target.value)}
  className="border p-2 w-full mb-4 text-black"
>
  <option value="USER">Student</option>
  <option value="ORGANIZER">Organizer</option>
</select>
        <button
          onClick={signup}
          className="bg-green-600 text-black px-4 py-2 rounded w-full"
        >
          Signup
        </button>
      </div>
    </div>
  );
}