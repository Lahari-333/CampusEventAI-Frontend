"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const router = useRouter();

  const login = async () => {
    const res = await fetch("https://campuseventai-backend.onrender.com/login")
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          username,
          password,
        }),
      }
    );

    const user = await res.json();
if (user) {

  localStorage.setItem("role", user.role);

  if (user.role === "ADMIN") {

    localStorage.setItem("admin", "true");

    router.push("/dashboard");

  } 
  if (user.role === "ADMIN") {
    router.push("/dashboard");
}
else if (user.role === "ORGANIZER") {
    router.push("/organizer");
}
else {
    router.push("/");
}

} else {

  alert("User does not exist or password is incorrect");

}
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-gray-100">
      <div className="bg-white p-8 rounded shadow w-96">

        <h1 className="text-3xl font-bold mb-6 text-black">
          Login
        </h1>

        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) =>
            setUsername(e.target.value)
          }
          className="border p-2 w-full mb-4 text-black"
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) =>
            setPassword(e.target.value)
          }
          className="border p-2 w-full mb-4 text-black"
        />

        <button
          onClick={login}
          className="bg-blue-600 text-white w-full py-2 rounded"
        >
          Login
        </button>

      </div>
    </div>
  );
}