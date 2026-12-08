from fastapi import APIRouter, HTTPException, Depends, status
from typing import List, Optional
from datetime import datetime, timezone
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select

from app.schemas.farmer import FarmerCreate, FarmerUpdate, FarmerResponse
from app.db.models.farmer import Farmer
from app.db.session import get_db

router = APIRouter()

# In-memory prototype store for seamless execution across environments
_PROTOTYPE_FARMERS_STORE = {
    "DEMO-FARMER-MADURAI-01": FarmerResponse(
        id=1,
        farmer_id="DEMO-FARMER-MADURAI-01",
        full_name="Murugan Palanisamy",
        phone_identifier="+91 98420-XXXXX",
        state="Tamil Nadu",
        district="Madurai",
        village="Paravai",
        preferred_language="ta-IN",
        crops="Tomato,Chilli,Brinjal",
        quantity_range_kg=2000.0,
        quality_grade="Grade A",
        risk_preference="medium",
        storage_availability=False,
        is_verified=True,
        verification_status="Prototype Verified",
        verification_disclaimer="Prototype Verification — Demonstrative purpose for SIH 2026, not a government identity check",
        role="FARMER",
        profile_completion_pct=100,
        created_at=datetime.now(timezone.utc),
        updated_at=datetime.now(timezone.utc),
    ),
    "DEMO-FPO-DINDIGUL-01": FarmerResponse(
        id=2,
        farmer_id="DEMO-FPO-DINDIGUL-01",
        full_name="Dindigul Vegetable Growers FPO",
        phone_identifier="+91 94430-XXXXX",
        state="Tamil Nadu",
        district="Dindigul",
        village="Oddanchatram",
        preferred_language="ta-IN",
        crops="Tomato,Shallots,Drumstick",
        quantity_range_kg=25000.0,
        quality_grade="Grade A",
        risk_preference="low",
        storage_availability=True,
        is_verified=True,
        verification_status="Prototype Verified",
        verification_disclaimer="Prototype Verification — Demonstrative purpose for SIH 2026, not a government identity check",
        role="FPO",
        profile_completion_pct=100,
        created_at=datetime.now(timezone.utc),
        updated_at=datetime.now(timezone.utc),
    ),
    "DEMO-BUYER-CHENNAI-01": FarmerResponse(
        id=3,
        farmer_id="DEMO-BUYER-CHENNAI-01",
        full_name="Southern Fresh Agri Retailers Ltd",
        phone_identifier="+91 98840-XXXXX",
        state="Tamil Nadu",
        district="Chennai",
        village="Koyambedu",
        preferred_language="en-IN",
        crops="Tomato,Onion,Potato",
        quantity_range_kg=10000.0,
        quality_grade="Grade A",
        risk_preference="low",
        storage_availability=True,
        is_verified=True,
        verification_status="Prototype Verified",
        verification_disclaimer="Prototype Verification — Demonstrative purpose for SIH 2026, not a government identity check",
        role="BUYER",
        profile_completion_pct=100,
        created_at=datetime.now(timezone.utc),
        updated_at=datetime.now(timezone.utc),
    ),
}


@router.get("/farmers", response_model=List[FarmerResponse], summary="List Prototype Farmer Profiles")
async def list_farmers(role: Optional[str] = None):
    """Returns all registered prototype profiles, optionally filtered by role (FARMER, FPO, BUYER)."""
    profiles = list(_PROTOTYPE_FARMERS_STORE.values())
    if role:
        profiles = [p for p in profiles if p.role.upper() == role.upper()]
    return profiles


@router.get("/farmers/{farmer_id}", response_model=FarmerResponse, summary="Get Farmer Profile by ID")
async def get_farmer_profile(farmer_id: str):
    """Retrieves a specific farmer profile by prototype farmer ID."""
    if farmer_id in _PROTOTYPE_FARMERS_STORE:
        return _PROTOTYPE_FARMERS_STORE[farmer_id]
    raise HTTPException(
        status_code=status.HTTP_404_NOT_FOUND,
        detail=f"Farmer with ID '{farmer_id}' not found.",
    )


@router.post("/farmers", response_model=FarmerResponse, status_code=status.HTTP_201_CREATED, summary="Create Prototype Profile")
async def create_farmer_profile(farmer: FarmerCreate):
    """Creates a new prototype farmer / FPO / buyer profile with Prototype Verification."""
    if farmer.farmer_id in _PROTOTYPE_FARMERS_STORE:
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail=f"Farmer ID '{farmer.farmer_id}' already exists.",
        )

    new_id = len(_PROTOTYPE_FARMERS_STORE) + 1
    new_profile = FarmerResponse(
        id=new_id,
        farmer_id=farmer.farmer_id,
        full_name=farmer.full_name,
        phone_identifier=farmer.phone_identifier,
        state=farmer.state,
        district=farmer.district,
        village=farmer.village,
        preferred_language=farmer.preferred_language,
        crops=farmer.crops,
        quantity_range_kg=farmer.quantity_range_kg,
        quality_grade=farmer.quality_grade,
        risk_preference=farmer.risk_preference,
        storage_availability=farmer.storage_availability,
        is_verified=farmer.is_verified,
        verification_status=farmer.verification_status,
        verification_disclaimer="Prototype Verification — Demonstrative purpose for SIH 2026, not a government identity check",
        role=farmer.role.upper(),
        profile_completion_pct=100,
        created_at=datetime.now(timezone.utc),
        updated_at=datetime.now(timezone.utc),
    )
    _PROTOTYPE_FARMERS_STORE[farmer.farmer_id] = new_profile
    return new_profile


@router.patch("/farmers/{farmer_id}", response_model=FarmerResponse, summary="Update Prototype Profile")
async def update_farmer_profile(farmer_id: str, updates: FarmerUpdate):
    """Updates fields on an existing prototype farmer profile."""
    if farmer_id not in _PROTOTYPE_FARMERS_STORE:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Farmer with ID '{farmer_id}' not found.",
        )

    existing = _PROTOTYPE_FARMERS_STORE[farmer_id]
    update_data = updates.model_dump(exclude_unset=True)
    
    updated_dict = existing.model_dump()
    for key, value in update_data.items():
        if value is not None:
            updated_dict[key] = value
    updated_dict["updated_at"] = datetime.now(timezone.utc)

    updated_profile = FarmerResponse(**updated_dict)
    _PROTOTYPE_FARMERS_STORE[farmer_id] = updated_profile
    return updated_profile
