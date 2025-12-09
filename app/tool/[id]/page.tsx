"use client";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";

export default function ToolPage() {
  const { id } = useParams();
  const [tool, setTool] = useState(null);
  const [text, setText] = useState("");
  const [output, setOutput] = useState("");

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("tools") || "[]");
    const match = saved.find((t) => t.id.toString() === id);
    setTool(match);
  }, [id]);

  async function runAI() {
    const apiKey = localStorage.getItem("openai_key");
    if (!apiKey) {
      alert("Please set your OpenAI key in settings first.");
      return;
    }
    
    const body = {
      model: "gpt-4.1-mini",
      messages: [
        { role: "system", content: tool?.prompt },
        { role: "user", content: text },
      ],
    };

    const res = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify(body),
    });

    const data = await res.json();
    const message = data.choices?.[0]?.message?.content;
    setOutput(message);
  }

  return (
    <div className="p-6 space-y-4">
     <h1 className="text-2xl font-bold">{tool?.name}</h1>
<p className="text-gray-500">{tool?.prompt}</p>
<div className="flex gap-4 mb-4">
  <button
    className="text-blue-600 underline"
    onClick={() => {
      const newName = prompt("New name:", tool?.name);
      const newPrompt = prompt("New prompt:", tool?.prompt);

      const saved = JSON.parse(localStorage.getItem("tools") || "[]");
      const updated = saved.map(t =>
        t.id.toString() === id ? { ...t, name: newName, prompt: newPrompt } : t
      );

      localStorage.setItem("tools", JSON.stringify(updated));
      alert("Updated! Reload the page.");
    }}
  >
    Edit tool
  </button>

  <button
    className="text-red-500 underline"
    onClick={() => {
      if (!confirm("Delete this tool?")) return;

      const saved = JSON.parse(localStorage.getItem("tools") || "[]");
      const updated = saved.filter(t => t.id.toString() !== id);
      localStorage.setItem("tools", JSON.stringify(updated));
      window.location.href = "/";
    }}
  >
    Delete tool
  </button>
</div>
<button
  className="text-green-500 underline"
  onClick={() => {
    navigator.clipboard.writeText(window.location.href);
    alert("Link copied!");
  }}
>
  Share tool🔗
</button>

      <textarea
        className="border p-2 w-full text-black"
        placeholder="Your input"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <button
        className="bg-purple-600 text-white px-4 py-2 rounded"
        onClick={runAI}
      >
        Run
      </button>

      <div className="p-4 border rounded">
        {output}
      </div>
    </div>
  );
}
