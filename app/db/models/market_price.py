from sqlalchemy import Column, String, Float, Date, Index
from app.db.base import Base


class MandiPrice(Base):
    __tablename__ = "mandi_prices"

    mandi_name = Column(String(150), index=True, nullable=False)
    state = Column(String(100), default="Tamil Nadu", nullable=False)
    district = Column(String(100), index=True, nullable=False)
    commodity = Column(String(100), index=True, nullable=False)
    variety = Column(String(100), default="Local", nullable=False)
    grade = Column(String(50), default="Grade A", nullable=False)
    arrival_date = Column(Date, index=True, nullable=False)
    min_price_per_kg = Column(Float, nullable=False)
    max_price_per_kg = Column(Float, nullable=False)
    modal_price_per_kg = Column(Float, nullable=False)
    arrivals_tonnes = Column(Float, default=0.0)

    __table_args__ = (
        Index("ix_mandi_commodity_date", "mandi_name", "commodity", "arrival_date"),
    )
