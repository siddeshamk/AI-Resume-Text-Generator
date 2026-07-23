import requests

OLLAMA_URL = "http://localhost:11434/api/generate"
MODEL_NAME = "qwen2.5:1.5b"


def analyze_resume(resume_text: str):
    prompt = f"""
You are an expert ATS Resume Analyzer.

Analyze the following resume.

Return ONLY valid JSON.

{{
  "ats_score": 0,
  "skills": [],
  "missing_skills": [],
  "strengths": [],
  "suggestions": [],
  "summary": ""
}}

Resume:

{resume_text}
"""

    response = requests.post(
        OLLAMA_URL,
        json={
            "model": MODEL_NAME,
            "prompt": prompt,
            "stream": False
        }
    )

    response.raise_for_status()

    return response.json()["response"]