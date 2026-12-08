import asyncio
import logging
from app.db.session import engine
from app.db.base import Base
# Import all models to ensure they are registered on Base.metadata
import app.db.models  # noqa: F401

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger("uzhavar_thunai.init_db")


async def init_models():
    """Initializes all PostgreSQL database tables asynchronously."""
    logger.info("Connecting to PostgreSQL and creating tables...")
    try:
        async with engine.begin() as conn:
            await conn.run_sync(Base.metadata.create_all)
        logger.info("Successfully verified/created all database tables in PostgreSQL!")
    except Exception as e:
        logger.error(f"Failed to initialize tables: {e}")
        raise


if __name__ == "__main__":
    asyncio.run(init_models())
