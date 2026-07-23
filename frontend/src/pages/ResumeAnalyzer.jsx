import { useState } from "react";
import api from "../services/api";

import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import UploadCard from "../components/UploadCard";
import ATSScoreCard from "../components/ATSScoreCard";
import SkillsCard from "../components/SkillsCard";
import SuggestionsCard from "../components/SuggestionsCard";
import Loader from "../components/Loader";
import Footer from "../components/Footer";

export default function ResumeAnalyzer() {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  async function analyzeResume() {
    if (!file) {
      alert("Please select a resume.");
      return;
    }

    const formData = new FormData();
    formData.append("file", file);

    try {
      setLoading(true);

      const response = await api.post("/api/resume/upload", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      setResult(response.data.analysis);
    } catch (error) {
      console.error(error);
      alert("Resume analysis failed.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-100">

      <Navbar />

      <Hero />

      <div className="max-w-6xl mx-auto px-6">

        <UploadCard
          setFile={setFile}
          analyzeResume={analyzeResume}
          loading={loading}
        />

        {loading && <Loader />}

        {result && (
          <div className="grid gap-6 mt-10 lg:grid-cols-2">

            <ATSScoreCard score={result.ats_score} />

            <SkillsCard
              title="Skills"
              items={result.skills}
            />

            <SkillsCard
              title="Missing Skills"
              items={result.missing_skills}
            />

            <SuggestionsCard
              suggestions={result.suggestions}
            />

          </div>
        )}

      </div>

      <Footer />

    </div>
  );
}