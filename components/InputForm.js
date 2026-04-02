"use client";

export default function InputForm({ idea, setIdea, analyze }) {
  return (
    <div className="bg-white p-5 rounded shadow">
      <textarea
        className="w-full border p-3 rounded"
        placeholder="Enter your product idea..."
        value={idea}
        onChange={(e) => setIdea(e.target.value)}
      />
      <button
        onClick={analyze}
        className="bg-blue-600 text-white px-4 py-2 mt-3 rounded"
      >
        Analyze
      </button>
    </div>
  );
}