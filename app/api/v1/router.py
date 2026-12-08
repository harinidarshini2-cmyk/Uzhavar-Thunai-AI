from fastapi import APIRouter
from app.api.v1.endpoints import health, languages, farmers, decision

api_v1_router = APIRouter()

# Register all Milestone 1 & 2 endpoint routers
api_v1_router.include_router(health.router, tags=["Health & System"])
api_v1_router.include_router(languages.router, tags=["Multilingual Registry"])
api_v1_router.include_router(farmers.router, tags=["Farmer Profiles & Verification"])
api_v1_router.include_router(decision.router, tags=["Deterministic Decision Engine"])
