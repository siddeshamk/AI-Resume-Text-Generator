export default function UploadCard({
  setFile,
  analyzeResume,
  loading,
}) {
  return (
    <div className="rounded-3xl border-2 border-dashed border-blue-300 p-10 text-center">

      <input
        type="file"
        accept=".pdf,.doc,.docx"
        onChange={(e) => setFile(e.target.files[0])}
      />

      <button
        onClick={analyzeResume}
        className="mt-6 rounded-xl bg-blue-600 px-8 py-3 text-white hover:bg-blue-700"
      >
        {loading ? "Analyzing..." : "Analyze Resume"}
      </button>

    </div>
  );
}