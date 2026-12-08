from sqlalchemy import Column, String, Float, Date, Boolean
from app.db.base import Base


class ProcurementOpportunity(Base):
    """Institutional buyers, processing units, and FPO contract procurement opportunities."""
    __tablename__ = "procurement_opportunities"

    buyer_name = Column(String(200), nullable=False)
    buyer_type = Column(String(100), nullable=False)  # 'Food Processor', 'Direct Retail Aggregator', 'FPO Tender'
    commodity = Column(String(100), index=True, nullable=False)
    quality_grade = Column(String(50), default="Grade A")
    min_volume_kg = Column(Float, nullable=False)
    offered_price_per_kg = Column(Float, nullable=False)
    delivery_location = Column(String(200), nullable=False)
    delivery_district = Column(String(100), nullable=False)
    payment_terms_days = Column(String(50), default="Immediate / 24 Hours")
    valid_until = Column(Date, nullable=False)
    is_verified_buyer = Column(Boolean, default=True)
