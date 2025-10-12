from fastapi import FastAPI
from app.auth.routes import router as auth_router
from app.upload.routes import router as upload_router
from app.scan.routes import router as scan_router
from app.resume.routes import router as resume_router
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(title="Resume Scanner MongoDB")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth_router, prefix="/auth", tags=["auth"])
app.include_router(upload_router, prefix="/upload", tags=["upload"])
app.include_router(scan_router, prefix="/scan", tags=["scan"])
app.include_router(resume_router, prefix="/resume", tags=["resume"])