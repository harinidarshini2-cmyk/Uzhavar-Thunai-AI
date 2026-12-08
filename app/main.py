from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from contextlib import asynccontextmanager
import logging

from app.core.config import settings
from app.api.v1.router import api_v1_router
from app.db.session import check_db_connection

# Configure Logging
logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s [%(levelname)s] %(name)s: %(message)s",
)
logger = logging.getLogger("uzhavar_thunai.main")


@asynccontextmanager
async def lifespan(app: FastAPI):
    logger.info("Initializing Uzhavar Thunai AI Backend...")
    db_status = await check_db_connection()
    logger.info(f"Database status on startup: {db_status['status']} (Server: {db_status['server']})")
    yield
    logger.info("Shutting down Uzhavar Thunai AI Backend...")


app = FastAPI(
    title=settings.PROJECT_NAME,
    version=settings.VERSION,
    description="Backend API for Uzhavar Thunai AI (AI-Powered Farmer Decision Intelligence - SIH26132)",
    openapi_url=f"{settings.API_V1_STR}/openapi.json",
    docs_url="/docs",
    redoc_url="/redoc",
    lifespan=lifespan,
)

# CORS Middleware setup
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.BACKEND_CORS_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include API v1 routes
app.include_router(api_v1_router, prefix=settings.API_V1_STR)


@app.get("/", summary="Root Status")
async def root():
    return {
        "project": "UZHAVAR THUNAI AI",
        "tagline": "AI-Powered Farmer Decision Intelligence",
        "problem_statement": "SIH26132 — Strengthening Market Linkages and Price Discovery for Farmers",
        "status": "online",
        "docs_url": "/docs",
        "health_check": f"{settings.API_V1_STR}/health",
    }
