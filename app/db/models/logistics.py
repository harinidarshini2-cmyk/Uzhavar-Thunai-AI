from sqlalchemy import Column, String, Float, Index
from app.db.base import Base


class DistanceMatrix(Base):
    __tablename__ = "distance_matrices"

    origin_district = Column(String(100), index=True, nullable=False)
    destination_mandi = Column(String(150), index=True, nullable=False)
    distance_km = Column(Float, nullable=False)
    estimated_transit_hours = Column(Float, nullable=False)
    road_condition_factor = Column(Float, default=1.0)  # 1.0 = normal, 1.2 = rough terrain

    __table_args__ = (
        Index("ix_origin_dest", "origin_district", "destination_mandi", unique=True),
    )


class LogisticsTariff(Base):
    __tablename__ = "logistics_tariffs"

    vehicle_type = Column(String(50), nullable=False)  # e.g., 'mini_truck_1_ton', 'truck_3_ton', 'truck_10_ton'
    min_capacity_kg = Column(Float, nullable=False)
    max_capacity_kg = Column(Float, nullable=False)
    base_fare_inr = Column(Float, default=500.0)
    per_km_rate_inr = Column(Float, nullable=False)
    loading_unloading_rate_per_kg = Column(Float, default=0.25)
