from sqlalchemy import Column, String, Float, Boolean, Integer
from app.db.base import Base


class Farmer(Base):
    """
    Prototype Farmer Profile & Access Management Model.
    Clearly represents Prototype Verification for SIH 2026.
    Does NOT store sensitive credentials, passwords, Aadhaar, OTPs, or bank details.
    """
    __tablename__ = "farmers"

    farmer_id = Column(String(50), unique=True, index=True, nullable=False)
    full_name = Column(String(255), nullable=False)
    phone_identifier = Column(String(20), nullable=False)  # Prototype contact identifier
    state = Column(String(100), nullable=False, default="Tamil Nadu")
    district = Column(String(100), nullable=False, default="Madurai")
    village = Column(String(100), nullable=True, default="Paravai")
    preferred_language = Column(String(10), default="ta-IN", nullable=False)
    crops = Column(String(255), default="Tomato,Chilli,Brinjal", nullable=False)
    quantity_range_kg = Column(Float, default=2000.0)
    quality_grade = Column(String(50), default="Grade A")
    risk_preference = Column(String(20), default="medium")  # 'low', 'medium', 'high'
    storage_availability = Column(Boolean, default=False)
    
    # Prototype Verification (Explicitly labelled)
    is_verified = Column(Boolean, default=True)
    verification_status = Column(String(50), default="Prototype Verified")
    verification_disclaimer = Column(
        String(255),
        default="Prototype Verification — Demonstrative purpose for SIH 2026, not a government identity check"
    )
    
    # Role Distinction
    role = Column(String(30), default="FARMER", nullable=False)  # 'FARMER', 'FPO', 'BUYER'
    profile_completion_pct = Column(Integer, default=100)
