export default function SuggestionsCard({
  suggestions = [],
}) {
  return (
    <div className="rounded-2xl bg-white p-6 shadow-lg">

      <h2 className="mb-4 text-2xl font-bold">
        Suggestions
      </h2>

      <ul className="space-y-3">

        {suggestions.length === 0 ? (
          <li>No suggestions.</li>
        ) : (
          suggestions.map((item, index) => (
            <li key={index}>
              • {item}
            </li>
          ))
        )}

      </ul>

    </div>
  );
}