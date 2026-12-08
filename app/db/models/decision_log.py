from sqlalchemy import Column, String, Float, Integer, ForeignKey, JSON
from app.db.base import Base


class DecisionAuditLog(Base):
    """Immutable audit trail of farmer queries, recommendations, and explainability reasoning."""
    __tablename__ = "decision_audit_logs"

    farmer_id = Column(Integer, ForeignKey("farmers.id"), nullable=True)
    query_text = Column(String(500), nullable=False)
    query_language = Column(String(10), default="ta")
    crop = Column(String(100), nullable=False)
    quantity_kg = Column(Float, nullable=False)
    quality_grade = Column(String(50), default="Grade A")
    farmer_location = Column(String(100), nullable=False)
    
    # Recommended decision outputs (WHERE, WHEN, HOW MUCH, HOW, WHY)
    recommended_destination = Column(String(200), nullable=False)
    recommended_time_window = Column(String(100), nullable=False)
    recommended_channel_type = Column(String(100), nullable=False)
    expected_gross_price_per_kg = Column(Float, nullable=False)
    estimated_net_realization_inr = Column(Float, nullable=False)
    risk_score = Column(Float, default=0.0)
    cost_breakdown_json = Column(JSON, nullable=True)
    explanation_ta = Column(String(2000), nullable=True)
    explanation_en = Column(String(2000), nullable=True)

    # Post-sale outcome calibration
    actual_sold_destination = Column(String(200), nullable=True)
    actual_realized_price_per_kg = Column(Float, nullable=True)
    actual_net_realization_inr = Column(Float, nullable=True)
    farmer_satisfaction_rating = Column(Integer, nullable=True)
