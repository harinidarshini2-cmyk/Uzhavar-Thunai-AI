import pytest
from httpx import AsyncClient, ASGITransport
from app.main import app


@pytest.mark.asyncio
async def test_root_endpoint():
    transport = ASGITransport(app=app)
    async with AsyncClient(transport=transport, base_url="http://test") as client:
        response = await client.get("/")
        assert response.status_code == 200
        data = response.json()
        assert data["project"] == "UZHAVAR THUNAI AI"
        assert data["status"] == "online"
        assert "SIH26132" in data["problem_statement"]


@pytest.mark.asyncio
async def test_health_endpoint():
    transport = ASGITransport(app=app)
    async with AsyncClient(transport=transport, base_url="http://test") as client:
        response = await client.get("/api/v1/health")
        assert response.status_code == 200
        data = response.json()
        assert data["status"] == "healthy"
        assert data["version"] == "1.0.0"
        assert "database" in data
        assert data["architecture"]["frontend"] == "Next.js + TypeScript + Tailwind CSS"
        assert data["architecture"]["backend"] == "Python FastAPI"
        assert data["architecture"]["database"] == "PostgreSQL"
