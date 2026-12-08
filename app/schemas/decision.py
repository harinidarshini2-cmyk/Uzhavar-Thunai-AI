from pydantic import BaseModel, Field
from typing import Optional, List, Dict
from datetime import datetime


class FarmerDecisionContext(BaseModel):
    """
    Common, language-independent decision context schema.
    Used uniformly across all Indian languages (Tamil, Hindi, Gujarati, English, etc.)
    without requiring separate business or decision pipelines per language.
    """
    farmer_id: Optional[str] = Field(None, example="DEMO-FARMER-MADURAI-01")
    crop: str = Field(..., example="Tomato")
    quantity_kg: float = Field(..., gt=0, example=2000.0)
    quality_grade: str = Field(default="Grade A", example="Grade A")
    state: str = Field(default="Tamil Nadu", example="Tamil Nadu")
    district: str = Field(default="Madurai", example="Madurai")
    village: Optional[str] = Field(default="Paravai", example="Paravai")
    harvest_date: Optional[str] = Field(default="2026-09-06", example="2026-09-06")
    target_market: str = Field(..., example="Madurai Mattuthavani Mandi")
    storage_available: bool = Field(default=False)
    storage_days: int = Field(default=0, ge=0)
    transport_distance_km: float = Field(default=15.0, ge=0)
    transport_cost: Optional[float] = Field(None, ge=0)
    risk_tolerance: str = Field(default="medium", example="medium")


class NetRealizationRequest(BaseModel):
    """Input payload for deterministic net realization calculation."""
    farmer_id: Optional[str] = Field(None, example="DEMO-FARMER-01")
    crop: str = Field(..., example="Tomato")
    quantity_kg: float = Field(..., gt=0, description="Total harvest volume in kilograms", example=2000.0)
    quality_grade: str = Field(default="Grade A", example="Grade A")
    farmer_location: str = Field(default="Madurai", example="Madurai")
    target_market: str = Field(default="Madurai Mattuthavani", example="Madurai Mattuthavani")
    market_price_per_kg: float = Field(..., ge=0, description="Gross market/mandi price in ₹/kg", example=28.0)
    
    # Transport & Freight
    transport_distance_km: float = Field(default=15.0, ge=0, description="Distance from farm to destination in km")
    transport_rate_per_km: float = Field(default=22.0, ge=0, description="Freight charge in ₹/km")
    min_transport_trip_cost: float = Field(default=400.0, ge=0, description="Minimum trip base fare in ₹")
    
    # Handling
    loading_cost_per_kg: float = Field(default=0.20, ge=0, description="Loading charge in ₹/kg")
    unloading_cost_per_kg: float = Field(default=0.15, ge=0, description="Unloading charge in ₹/kg")
    direct_handling_cost: float = Field(default=0.0, ge=0, description="Fixed handling fee in ₹")
    
    # Mandi & Market charges
    mandi_cess_percent: float = Field(default=1.0, ge=0, le=100, description="Market commission / cess %")
    mandi_user_fee: float = Field(default=50.0, ge=0, description="Entry / weighing user fee in ₹")
    
    # Storage
    storage_days: int = Field(default=0, ge=0, description="Days held in holding/cold storage")
    storage_rate_per_kg_day: float = Field(default=0.15, ge=0, description="Storage charge in ₹/kg/day")
    
    # Spoilage / Post-harvest loss
    spoilage_rate: float = Field(
        default=0.03,
        ge=0.0,
        le=1.0,
        description="Estimated post-harvest spoilage loss fraction (e.g., 0.03 = 3%)"
    )


class CostBreakdown(BaseModel):
    transport: float
    loading: float
    unloading: float
    direct_handling: float
    total_handling: float
    market_charges: float
    storage: float
    spoilage_loss_value: float


class NetRealizationResponse(BaseModel):
    crop: str
    initial_quantity_kg: float
    market_price_per_kg: float
    spoilage_quantity_kg: float
    effective_sale_quantity_kg: float
    gross_sale_value: float
    costs: CostBreakdown
    total_deductions: float
    expected_net_realization: float
    net_realization_per_kg: float
    net_realization_per_tonne: float
    cost_percentage: float
    calculation_trace: List[str]
    assumptions: List[str]
    timestamp: str
