"use client";
import { useState } from "react";

export default function Home() {
  const [idea, setIdea] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [showAbout, setShowAbout] = useState(false);

  const analyze = async () => {
    try {
      setLoading(true);

      const res = await fetch("/api/analyze", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ idea })
      });

      const data = await res.json();
      setResult(data.result);

      // smooth scroll
      setTimeout(() => {
        window.scrollTo({ top: 900, behavior: "smooth" });
      }, 300);

    } catch (err) {
      setResult({
        tradeoffs: "",
        priorities: "",
        architecture: "",
        explanation: "Error fetching result"
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col justify-center items-center bg-[radial-gradient(circle_at_top,_#0f172a,_#020617)] text-white p-6">

      {/* NAVBAR */}
      <div className="absolute top-6 left-6 right-6 flex justify-between items-center">
        <h1 className="text-lg font-semibold">
          {/* 🚀 GenAI Decision System */}
        </h1>

        <button
          onClick={() => setShowAbout(true)}
          className="bg-white/10 px-4 py-2 rounded-lg hover:bg-white/20 transition"
        >
          About
        </button>
      </div>

      {/* TITLE */}
      <h1 className="text-4xl md:text-5xl font-bold text-center mb-3">
        GenAI Product Decision & Trade-off Intelligence System
      </h1>

      <div className="h-[1px] w-40 bg-gradient-to-r from-transparent via-blue-500 to-transparent mb-6"></div>

      <p className="text-center text-gray-400 mb-8 max-w-xl">
        Analyze product decisions, trade-offs & architecture using AI instantly
      </p>

      {/* INPUT CARD */}
      <div className="w-full max-w-2xl bg-white/10 backdrop-blur-xl p-6 rounded-2xl border border-white/20 shadow-lg hover:scale-[1.02] transition">

        <textarea
          className="w-full p-4 rounded-lg bg-black/40 border border-gray-600 focus:border-blue-500 outline-none transition duration-300 focus:shadow-[0_0_20px_rgba(59,130,246,0.7)]"
          rows={3}
          placeholder="💡 Enter your product idea..."
          value={idea}
          onChange={(e) => setIdea(e.target.value)}
        />

        <button
          onClick={analyze}
          className="mt-4 w-full bg-blue-600 hover:bg-blue-700 p-3 rounded-lg font-semibold transition duration-300 hover:scale-105 active:scale-95 shadow-lg hover:shadow-blue-400/50"
        >
          {loading ? "⏳ Analyzing..." : "🚀 Analyze Decision"}
        </button>

        {/* CLEAR BUTTON */}
        <button
          onClick={() => setIdea("")}
          className="mt-2 w-full bg-gray-700 hover:bg-gray-800 p-2 rounded-lg"
        >
          Clear
        </button>

      </div>

      {/* RESULT */}
      {result && (
        <div className="w-full max-w-4xl mt-12 space-y-6">

          <div className="bg-white/10 p-5 rounded-xl border border-white/20 hover:scale-[1.02] transition">
            <h2 className="text-xl font-bold mb-2">⚖️ Trade-offs</h2>
            <p className="text-gray-300 whitespace-pre-line">
              {result.tradeoffs || "No data"}
            </p>
          </div>

          <div className="bg-white/10 p-5 rounded-xl border border-white/20 hover:scale-[1.02] transition">
            <h2 className="text-xl font-bold mb-2">📌 Priorities</h2>
            <p className="text-gray-300 whitespace-pre-line">
              {result.priorities || "No data"}
            </p>
          </div>

          <div className="bg-white/10 p-5 rounded-xl border border-white/20 hover:scale-[1.02] transition">
            <h2 className="text-xl font-bold mb-2">🏗️ Architecture</h2>
            <p className="text-gray-300 whitespace-pre-line">
              {result.architecture || "No data"}
            </p>
          </div>

          <div className="bg-white/10 p-5 rounded-xl border border-white/20 hover:scale-[1.02] transition">
            <h2 className="text-xl font-bold mb-2">🧠 Explanation</h2>
            <p className="text-gray-300 whitespace-pre-line">
              {result.explanation || "No data"}
            </p>
          </div>

        </div>
      )}

      {/* ABOUT MODAL */}
      {showAbout && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">

          <div className="bg-gray-900 p-8 rounded-2xl max-w-lg w-full border border-white/20 shadow-xl">

            <h2 className="text-2xl font-bold mb-4 text-center">
              👥 Team Members
            </h2>

            <div className="space-y-3 text-gray-300 text-center">

              <div>
                <p className="font-semibold">Ribhu Bhushan Tiwari (Project Lead)</p>
                <p className="text-sm">ribhubhushan08@gmail.com</p>
              </div>

              <div>
                <p className="font-semibold">Aditya Kumar</p>
                <p className="text-sm">@gmail.com</p>
              </div>

              <div>
                <p className="font-semibold">Gunjan</p>
                <p className="text-sm">@gmail.com</p>
              </div>

            </div>

            {/* CONTACT */}
            <div className="mt-6 text-center">
              <p className="mb-2 text-gray-400">Contact</p>

              <div className="flex justify-center gap-4">

                <a
                  href="https://github.com/ribhutiwari08"
                  target="_blank"
                  className="bg-white/10 px-3 py-2 rounded-lg hover:bg-white/20"
                >
                  GitHub
                </a>

                <a
                  href="https://www.linkedin.com/in/ribhu-bhushan-tiwari-832432262/"
                  target="_blank"
                  className="bg-white/10 px-3 py-2 rounded-lg hover:bg-white/20"
                >
                  LinkedIn
                </a>

              </div>
            </div>

            <button
              onClick={() => setShowAbout(false)}
              className="mt-6 w-full bg-blue-600 p-2 rounded-lg hover:bg-blue-700"
            >
              Close
            </button>

          </div>
        </div>
      )}

    </div>
  );
}