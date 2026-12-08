import logging
from typing import AsyncGenerator
from sqlalchemy.ext.asyncio import AsyncSession, create_async_engine, async_sessionmaker
from sqlalchemy import text
from app.core.config import settings

logger = logging.getLogger("uzhavar_thunai.db")

# Async Engine for PostgreSQL
engine = create_async_engine(
    settings.ASYNC_DATABASE_URI,
    echo=settings.DEBUG,
    future=True,
    pool_pre_ping=True,
)

# Async Session Factory
AsyncSessionLocal = async_sessionmaker(
    bind=engine,
    class_=AsyncSession,
    autocommit=False,
    autoflush=False,
    expire_on_commit=False,
)


async def get_db() -> AsyncGenerator[AsyncSession, None]:
    """Dependency for obtaining async DB session."""
    async with AsyncSessionLocal() as session:
        try:
            yield session
        finally:
            await session.close()


async def check_db_connection() -> dict:
    """Utility to test PostgreSQL database connection health."""
    try:
        async with engine.connect() as conn:
            result = await conn.execute(text("SELECT 1"))
            scalar = result.scalar()
            return {
                "status": "connected" if scalar == 1 else "unexpected_result",
                "database": settings.POSTGRES_DB,
                "server": f"{settings.POSTGRES_SERVER}:{settings.POSTGRES_PORT}",
                "driver": "asyncpg",
                "error": None,
            }
    except Exception as e:
        logger.warning(f"PostgreSQL Connection check failed: {str(e)}")
        return {
            "status": "disconnected",
            "database": settings.POSTGRES_DB,
            "server": f"{settings.POSTGRES_SERVER}:{settings.POSTGRES_PORT}",
            "driver": "asyncpg",
            "error": str(e),
        }
