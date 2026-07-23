from fastapi import APIRouter, UploadFile, File
import os
import shutil
import json

from app.database.database import load_history, save_history
from app.services.resume_parser import extract_resume_text
from app.services.ollama_service import analyze_resume

router = APIRouter()

UPLOAD_FOLDER = "uploads"
os.makedirs(UPLOAD_FOLDER, exist_ok=True)


@router.post("/upload")
async def upload_resume(file: UploadFile = File(...)):
    # Save uploaded resume
    filepath = os.path.join(UPLOAD_FOLDER, file.filename)

    with open(filepath, "wb") as buffer:
        shutil.copyfileobj(file.file, buffer)

    # Extract text from resume
    resume_text = extract_resume_text(filepath)

    # Analyze using Ollama
    analysis_text = analyze_resume(resume_text)

    try:
        analysis = json.loads(analysis_text)
    except json.JSONDecodeError:
        return {
            "error": "Ollama did not return valid JSON.",
            "raw_response": analysis_text
        }

    # Save analysis history
    history = load_history()

    history.append({
        "filename": file.filename,
        "ats_score": analysis.get("ats_score", 0),
        "summary": analysis.get("summary", ""),
        "skills": analysis.get("skills", []),
        "missing_skills": analysis.get("missing_skills", []),
        "strengths": analysis.get("strengths", []),
        "suggestions": analysis.get("suggestions", [])
    })

    save_history(history)

    return {
        "filename": file.filename,
        "analysis": analysis
    }