from pathlib import Path
from typing import Optional

from fastapi import FastAPI, HTTPException, Query
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import FileResponse
from fastapi.staticfiles import StaticFiles

try:
    from .data.portfolio_data import (
        ACHIEVEMENTS,
        EXPLORING_TOPICS,
        FEATURED_PROJECTS,
        PROFILE,
        SKILL_GROUPS,
    )
    from .schemas import (
        AchievementSchema,
        HealthResponse,
        PortfolioResponse,
        ProjectSchema,
        SkillGroupSchema,
    )
except ImportError:
    from data.portfolio_data import (
        ACHIEVEMENTS,
        EXPLORING_TOPICS,
        FEATURED_PROJECTS,
        PROFILE,
        SKILL_GROUPS,
    )
    from schemas import (
        AchievementSchema,
        HealthResponse,
        PortfolioResponse,
        ProjectSchema,
        SkillGroupSchema,
    )

BACKEND_DIR = Path(__file__).resolve().parent
BASE_DIR = BACKEND_DIR.parent
PUBLIC_DIR = BASE_DIR / "public"
DIST_DIR = BASE_DIR / "dist"
RESUME_CANDIDATES = (
    BACKEND_DIR / "static" / "Adit_Prasad_Resume.pdf",
    PUBLIC_DIR / "Adit_Prasad_Resume.pdf",
)

app = FastAPI(
    title="Adit Prasad Portfolio API",
    description="Python FastAPI backend serving verified portfolio data, project case studies, skills, and resume downloads.",
    version="1.0.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://127.0.0.1:3000",
        "http://localhost:3000",
        "http://127.0.0.1:5173",
        "http://localhost:5173",
        "http://127.0.0.1:4173",
        "http://localhost:4173",
    ],
    allow_credentials=False,
    allow_methods=["GET"],
    allow_headers=["*"],
)


@app.get("/api/health", response_model=HealthResponse, tags=["System"])
def health_check() -> HealthResponse:
    """Return service health status."""
    return HealthResponse(
        status="ok",
        service="adit-prasad-portfolio-api",
        version="1.0.0",
    )


@app.get("/api/portfolio", response_model=PortfolioResponse, tags=["Portfolio"])
def get_portfolio() -> PortfolioResponse:
    """Return the complete portfolio snapshot."""
    return PortfolioResponse(
        profile=PROFILE,
        exploring=EXPLORING_TOPICS,
        skills=SKILL_GROUPS,
        projects=FEATURED_PROJECTS,
        achievements=ACHIEVEMENTS,
    )


@app.get("/api/projects", response_model=list[ProjectSchema], tags=["Projects"])
def list_projects() -> list[dict]:
    """List all featured engineering case studies."""
    return FEATURED_PROJECTS


@app.get("/api/projects/{project_id}", response_model=ProjectSchema, tags=["Projects"])
def get_project(project_id: str) -> dict:
    """Return a single project case study by ID."""
    for project in FEATURED_PROJECTS:
        if project["id"] == project_id:
            return project
    raise HTTPException(status_code=404, detail=f"Project '{project_id}' not found.")


@app.get("/api/skills", response_model=list[SkillGroupSchema], tags=["Skills"])
def list_skills(
    category: Optional[str] = Query(default=None, description="Optional skill group ID"),
    applied_only: bool = Query(default=False, description="Only include project-applied skills"),
) -> list[dict]:
    """Filter technical skills by category and verification tier."""
    groups = SKILL_GROUPS
    if category:
        groups = [group for group in groups if group["id"] == category]
        if not groups:
            raise HTTPException(status_code=404, detail=f"Skill category '{category}' not found.")

    if not applied_only:
        return groups

    filtered = []
    for group in groups:
        verified_skills = [s for s in group["skills"] if s["tier"] == "verified"]
        if verified_skills:
            filtered.append({**group, "skills": verified_skills})
    return filtered


@app.get("/api/achievements", response_model=list[AchievementSchema], tags=["Achievements"])
def list_achievements() -> list[dict]:
    """List verified hackathon placements and leadership roles."""
    return ACHIEVEMENTS


@app.get("/api/resume", tags=["Resume"])
def download_resume() -> FileResponse:
    """Serve the verified resume PDF."""
    resume_path = next((candidate for candidate in RESUME_CANDIDATES if candidate.is_file()), None)
    if not resume_path:
        raise HTTPException(status_code=404, detail="Resume PDF not found.")
    return FileResponse(
        path=resume_path,
        media_type="application/pdf",
        filename="Adit_Prasad_Resume.pdf",
    )


if DIST_DIR.is_dir():
    assets_dir = DIST_DIR / "assets"
    if assets_dir.is_dir():
        app.mount("/assets", StaticFiles(directory=str(assets_dir)), name="assets")

    images_dir = DIST_DIR / "images"
    if images_dir.is_dir():
        app.mount("/images", StaticFiles(directory=str(images_dir)), name="images")

    @app.get("/Adit_Prasad_Resume.pdf", include_in_schema=False)
    def serve_dist_resume() -> FileResponse:
        resume_file = DIST_DIR / "Adit_Prasad_Resume.pdf"
        if not resume_file.is_file():
            resume_file = PUBLIC_DIR / "Adit_Prasad_Resume.pdf"
        if not resume_file.is_file():
            raise HTTPException(status_code=404, detail="Resume file not found.")
        return FileResponse(path=resume_file, media_type="application/pdf")

    @app.get("/favicon.svg", include_in_schema=False)
    def serve_dist_favicon() -> FileResponse:
        favicon_file = DIST_DIR / "favicon.svg"
        if not favicon_file.is_file():
            favicon_file = PUBLIC_DIR / "favicon.svg"
        if not favicon_file.is_file():
            raise HTTPException(status_code=404, detail="Favicon not found.")
        return FileResponse(path=favicon_file, media_type="image/svg+xml")

    @app.get("/", include_in_schema=False)
    def serve_spa_root() -> FileResponse:
        return FileResponse(DIST_DIR / "index.html")
