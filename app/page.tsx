"use client";
import { useState, useEffect } from "react";

export default function Home() {
  const [tools, setTools] = useState([]);
  const [name, setName] = useState("");
  const [prompt, setPrompt] = useState("");

  // load saved tools
  useEffect(() => {
    const saved = localStorage.getItem("tools");
    if (saved) setTools(JSON.parse(saved));
  }, []);

  // save tools
  const saveTools = (list) => {
    setTools(list);
    localStorage.setItem("tools", JSON.stringify(list));
  };

  const addTool = () => {
    if (!name || !prompt) return;
    const newTool = {
      id: Date.now(),
      name,
      prompt,
    };
    const newList = [...tools, newTool];
    saveTools(newList);
    setName("");
    setPrompt("");
  };

  return (
    <div className="mx-auto max-w-xl p-6 space-y-4">
      <h1 className="text-2xl font-bold">Mini Opal</h1>

      <input
        className="border p-2 w-full text-black"
        placeholder="Tool name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <textarea
        className="border p-2 w-full text-black"
        placeholder="Tool prompt"
        value={prompt}
        onChange={(e) => setPrompt(e.target.value)}
      />

      <button
        className="bg-blue-600 text-white px-4 py-2 rounded"
        onClick={addTool}
      >
        Save tool
      </button>
      <div className="pt-6 space-y-2">
  <h2 className="text-xl font-bold">Templates</h2>

  <button
    className="bg-purple-600 text-white px-4 py-2 rounded"
    onClick={() => {
      setName("Instagram Caption Generator");
      setPrompt("You are an expert social media caption writer who writes engaging Instagram captions based on the user's topic.");
    }}
  >
    Instagram Caption
  </button>

  <button
    className="bg-red-600 text-white px-4 py-2 rounded"
    onClick={() => {
      setName("YouTube Title Ideas");
      setPrompt("You are an expert YouTube growth strategist. Suggest viral video titles based on the user's topic.");
    }}
  >
    YouTube Titles
  </button>

  <button
    className="bg-blue-600 text-white px-4 py-2 rounded"
    onClick={() => {
      setName("Facebook Ad Copy");
      setPrompt("You create short high converting Facebook ad copies that sell products.");
    }}
  >
    Facebook Ads
  </button>
</div>

      <div className="space-y-2 pt-4">
        {tools.map((t) => (
          <div
          key={t.id}
          onClick={() => window.location.href = `/tool/${t.id}`}
          className="p-2 border rounded cursor-pointer hover:bg-gray-100"
        >
          {t.name}
        </div>        
        ))}
      </div>
    </div>
  );
}
