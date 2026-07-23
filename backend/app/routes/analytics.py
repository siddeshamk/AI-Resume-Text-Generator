from fastapi import APIRouter
from app.database.database import load_history

router = APIRouter()

@router.get("/")
def analytics():

    history = load_history()

    trend = []

    for item in history:
        trend.append({
            "name": item["filename"],
            "score": item["ats_score"]
        })

    return {
        "trend": trend
    }