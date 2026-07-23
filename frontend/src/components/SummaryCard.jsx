export default function SummaryCard({ summary }) {
  return (
    <div className="rounded-2xl bg-white shadow-lg p-6">

      <h2 className="text-2xl font-bold mb-4">
        Resume Summary
      </h2>

      <p className="text-gray-700 leading-7">
        {summary || "No summary available."}
      </p>

    </div>
  );
}