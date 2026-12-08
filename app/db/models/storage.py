from sqlalchemy import Column, String, Float, Boolean
from app.db.base import Base


class ColdStorage(Base):
    __tablename__ = "cold_storage_facilities"

    facility_name = Column(String(200), nullable=False)
    district = Column(String(100), index=True, nullable=False)
    address = Column(String(300), nullable=True)
    total_capacity_tonnes = Column(Float, nullable=False)
    available_capacity_tonnes = Column(Float, nullable=False)
    daily_rate_per_kg_inr = Column(Float, default=0.15)
    temperature_range = Column(String(50), default="2-8°C")
    supported_crops = Column(String(255), default="Tomato,Chilli,Banana,Potato")
    has_controlled_atmosphere = Column(Boolean, default=False)
