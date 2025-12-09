"use client";
import { useState, useEffect } from "react";

export default function SettingsPage() {
  const [apiKey, setApiKey] = useState("");

  useEffect(() => {
    const saved = localStorage.getItem("openai_key");
    if (saved) setApiKey(saved);
  }, []);

  function save() {
    localStorage.setItem("openai_key", apiKey);
    alert("Saved!");
  }

  return (
    <div className="p-6 space-y-4 max-w-xl">
      <h1 className="text-2xl font-bold">OpenAI Settings</h1>

      <input
        className="border p-2 w-full text-black"
        placeholder="sk-..."
        value={apiKey}
        onChange={(e) => setApiKey(e.target.value)}
      />

      <button
        onClick={save}
        className="bg-green-600 text-white px-4 py-2 rounded"
      >
        Save
      </button>
    </div>
  );
}
