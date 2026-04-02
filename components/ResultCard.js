export default function ResultCard({ data }) {
  if (!data) return null;

  return (
    <div className="mt-5 bg-gray-100 p-5 rounded">
      <h2 className="font-bold text-lg">Results</h2>

      <h3 className="mt-3 font-semibold">Trade-offs</h3>
      {data.tradeoffs?.map((t, i) => (
        <p key={i}>• {t.title} - {t.description}</p>
      ))}

      <h3 className="mt-3 font-semibold">Must Have</h3>
      <ul>
        {data.priorities?.must_have?.map((f, i) => (
          <li key={i}>• {f}</li>
        ))}
      </ul>

      <h3 className="mt-3 font-semibold">Architecture</h3>
      <p>{data.architecture?.type}</p>

      <h3 className="mt-3 font-semibold">Explanation</h3>
      <p>{data.explanation}</p>
    </div>
  );
}