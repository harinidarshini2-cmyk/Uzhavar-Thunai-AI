from pydantic import BaseModel, Field
from typing import Optional, List
from datetime import datetime


class FarmerBase(BaseModel):
    farmer_id: str = Field(..., example="DEMO-FARMER-MADURAI-01")
    full_name: str = Field(..., example="Murugan Palanisamy")
    phone_identifier: str = Field(..., example="+91 98420-XXXXX")
    state: str = Field(default="Tamil Nadu", example="Tamil Nadu")
    district: str = Field(default="Madurai", example="Madurai")
    village: Optional[str] = Field(default="Paravai", example="Paravai")
    preferred_language: str = Field(default="ta-IN", example="ta-IN")
    crops: str = Field(default="Tomato", example="Tomato,Chilli")
    quantity_range_kg: float = Field(default=2000.0, gt=0, example=2000.0)
    quality_grade: str = Field(default="Grade A", example="Grade A")
    risk_preference: str = Field(default="medium", example="medium")
    storage_availability: bool = Field(default=False)
    role: str = Field(default="FARMER", example="FARMER")


class FarmerCreate(FarmerBase):
    is_verified: bool = Field(default=True)
    verification_status: str = Field(default="Prototype Verified")


class FarmerUpdate(BaseModel):
    full_name: Optional[str] = None
    phone_identifier: Optional[str] = None
    state: Optional[str] = None
    district: Optional[str] = None
    village: Optional[str] = None
    preferred_language: Optional[str] = None
    crops: Optional[str] = None
    quantity_range_kg: Optional[float] = Field(None, gt=0)
    quality_grade: Optional[str] = None
    risk_preference: Optional[str] = None
    storage_availability: Optional[bool] = None
    role: Optional[str] = None
    is_verified: Optional[bool] = None
    verification_status: Optional[str] = None


class FarmerResponse(FarmerBase):
    id: int
    is_verified: bool
    verification_status: str
    verification_disclaimer: str
    profile_completion_pct: int
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True
