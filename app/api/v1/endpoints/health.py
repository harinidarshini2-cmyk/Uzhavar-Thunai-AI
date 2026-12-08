from fastapi import APIRouter
from datetime import datetime, timezone
from app.core.config import settings
from app.db.session import check_db_connection
from app.schemas.health import SystemHealthResponse, DatabaseHealth

router = APIRouter()


@router.get("/health", response_model=SystemHealthResponse, summary="System Health & Connectivity Check")
async def get_system_health():
    """Returns the operational health, database connectivity status, and architecture metadata."""
    db_health_raw = await check_db_connection()
    db_health = DatabaseHealth(**db_health_raw)

    return SystemHealthResponse(
        project_name=settings.PROJECT_NAME,
        tagline="AI-Powered Farmer Decision Intelligence",
        problem_statement="SIH26132 — Strengthening Market Linkages and Price Discovery for Farmers",
        status="healthy",
        version=settings.VERSION,
        environment=settings.ENVIRONMENT,
        database=db_health,
        timestamp=datetime.now(timezone.utc).isoformat(),
    )
