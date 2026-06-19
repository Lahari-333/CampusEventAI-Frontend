"use client";

import { useState } from "react";

export default function ProfilePage() {
  const [interest, setInterest] = useState("");

  const saveInterest = () => {
  localStorage.setItem("interest", interest);

  console.log(
    "Saved Interest:",
    localStorage.getItem("interest")
  );

  alert("Interest Saved!");
};

  return (
    <main className="min-h-screen bg-slate-900 text-white p-10">

      <h1 className="text-4xl font-bold mb-8">
        Student Profile
      </h1>

      <select
        value={interest}
        onChange={(e) => setInterest(e.target.value)}
        className="bg-slate-700 p-3 rounded"
      >
        <option value="">
          Select Interest
        </option>

        <option value="AI">
          AI
        </option>

        <option value="Hackathon">
          Hackathon
        </option>

        <option value="Music">
          Music
        </option>

        <option value="Web Development">
          Web Development
        </option>

      </select>

      <br />

      <button
        onClick={saveInterest}
        className="bg-green-600 px-6 py-3 rounded mt-6"
      >
        Save Interest
      </button>

    </main>
  );
}