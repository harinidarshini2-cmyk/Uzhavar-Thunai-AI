from pydantic import BaseModel, Field
from typing import Optional, Dict, Any


class DatabaseHealth(BaseModel):
    status: str
    database: str
    server: str
    driver: str
    error: Optional[str] = None


class SystemHealthResponse(BaseModel):
    project_name: str
    tagline: str
    problem_statement: str
    status: str
    version: str
    environment: str
    architecture: Dict[str, str] = Field(
        default_factory=lambda: {
            "frontend": "Next.js + TypeScript + Tailwind CSS",
            "backend": "Python FastAPI",
            "database": "PostgreSQL",
            "principle": "LLM explains, ML predicts, Rules calculate, Demo data grounds",
        }
    )
    database: DatabaseHealth
    timestamp: str
