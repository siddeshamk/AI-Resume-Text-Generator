export default function AnalysisModal({ analysis, onClose }) {
  if (!analysis) return null;

  const renderList = (title, items = []) => (
    <div className="mt-6">
      <h3 className="text-xl font-semibold mb-2">{title}</h3>

      {items.length === 0 ? (
        <p className="text-gray-500">None</p>
      ) : (
        <ul className="list-disc pl-6 space-y-1">
          {items.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>
      )}
    </div>
  );

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">

      <div className="bg-white rounded-2xl shadow-2xl w-11/12 max-w-4xl p-8 max-h-[90vh] overflow-y-auto">

        <div className="flex justify-between items-center">

          <h2 className="text-3xl font-bold">
            {analysis.filename}
          </h2>

          <button
            onClick={onClose}
            className="text-3xl hover:text-red-600"
          >
            ×
          </button>

        </div>

        <div className="mt-6">

          <h3 className="font-semibold text-lg">
            ATS Score
          </h3>

          <p className="text-blue-600 text-4xl font-bold">
            {analysis.ats_score}%
          </p>

        </div>

        <div className="mt-6">

          <h3 className="text-xl font-semibold">
            Summary
          </h3>

          <p className="mt-2">
            {analysis.summary}
          </p>

        </div>

        {renderList("Skills", analysis.skills)}
        {renderList("Missing Skills", analysis.missing_skills)}
        {renderList("Strengths", analysis.strengths)}
        {renderList("Suggestions", analysis.suggestions)}

      </div>

    </div>
  );
}