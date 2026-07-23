from fastapi import APIRouter

router = APIRouter()

@router.get("/")
def text_home():
    return {
        "message": "Text Generator API Working"
    }