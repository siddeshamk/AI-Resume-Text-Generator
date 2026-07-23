from fastapi import APIRouter
from app.database.database import load_history

router = APIRouter()


@router.get("/")
def get_history():
    return load_history()