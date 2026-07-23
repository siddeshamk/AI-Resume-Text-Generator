from fastapi import APIRouter
from app.database.database import load_history

router = APIRouter()


@router.get("/")
def dashboard():

    history = load_history()

    total = len(history)

    average = 0

    if total:
        average = sum(item["ats_score"] for item in history) / total

    return {
        "analyses": total,
        "average_score": round(average),
        "recent": history[-5:]
    }