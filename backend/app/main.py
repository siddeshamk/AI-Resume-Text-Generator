from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.routes.resume import router as resume_router
from app.routes.text import router as text_router
from app.routes.dashboard import router as dashboard_router   # <-- NEW
from app.routes.history import router as history_router
from app.routes.analytics import router as analytics_router

app.include_router(
    analytics_router,
    prefix="/api/analytics",
    tags=["Analytics"]
)
app.include_router(
    history_router,
    prefix="/api/history",
    tags=["History"]
)

app = FastAPI(
    title="AI Resume Analyzer & Text Generator",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(
    resume_router,
    prefix="/api/resume",
    tags=["Resume"]
)

app.include_router(
    text_router,
    prefix="/api/text",
    tags=["Text"]
)

# NEW
app.include_router(
    dashboard_router,
    prefix="/api/dashboard",
    tags=["Dashboard"]
)

@app.get("/")
def root():
    return {
        "message": "AI Resume Analyzer & Text Generator API is Running"
    }