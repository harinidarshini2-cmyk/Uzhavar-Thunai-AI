from app.core.config import settings
from app.db.base import Base
from app.db.models.farmer import Farmer
from app.db.models.market_price import MandiPrice
from app.db.models.logistics import DistanceMatrix, LogisticsTariff
from app.db.models.storage import ColdStorage
from app.db.models.procurement import ProcurementOpportunity
from app.db.models.decision_log import DecisionAuditLog


def test_app_settings():
    assert settings.PROJECT_NAME is not None
    assert "uzhavar_thunai" in settings.ASYNC_DATABASE_URI
    assert "postgresql+asyncpg://" in settings.ASYNC_DATABASE_URI
    assert "postgresql+psycopg2://" in settings.SYNC_DATABASE_URI


def test_database_models_metadata():
    tables = Base.metadata.tables.keys()
    expected_tables = {
        "farmers",
        "mandi_prices",
        "distance_matrices",
        "logistics_tariffs",
        "cold_storage_facilities",
        "procurement_opportunities",
        "decision_audit_logs",
    }
    for table in expected_tables:
        assert table in tables, f"Expected table '{table}' in Base metadata"
