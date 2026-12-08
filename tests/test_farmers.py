import pytest
from httpx import AsyncClient, ASGITransport
from app.main import app


@pytest.mark.asyncio
async def test_list_farmers():
    """Tests GET /api/v1/farmers."""
    transport = ASGITransport(app=app)
    async with AsyncClient(transport=transport, base_url="http://test") as client:
        response = await client.get("/api/v1/farmers")
        assert response.status_code == 200
        data = response.json()
        assert len(data) >= 3
        # Check standard demo profile
        madurai_farmer = next((f for f in data if f["farmer_id"] == "DEMO-FARMER-MADURAI-01"), None)
        assert madurai_farmer is not None
        assert madurai_farmer["full_name"] == "Murugan Palanisamy"
        assert madurai_farmer["role"] == "FARMER"
        assert madurai_farmer["is_verified"] is True
        assert "Prototype" in madurai_farmer["verification_status"]


@pytest.mark.asyncio
async def test_filter_farmers_by_role():
    """Tests filtering profiles by FARMER, FPO, and BUYER roles."""
    transport = ASGITransport(app=app)
    async with AsyncClient(transport=transport, base_url="http://test") as client:
        res_fpo = await client.get("/api/v1/farmers?role=FPO")
        assert res_fpo.status_code == 200
        fpos = res_fpo.json()
        assert all(f["role"] == "FPO" for f in fpos)

        res_buyer = await client.get("/api/v1/farmers?role=BUYER")
        assert res_buyer.status_code == 200
        buyers = res_buyer.json()
        assert all(f["role"] == "BUYER" for f in buyers)


@pytest.mark.asyncio
async def test_create_and_update_farmer():
    """Tests creating and updating a prototype farmer profile."""
    transport = ASGITransport(app=app)
    async with AsyncClient(transport=transport, base_url="http://test") as client:
        new_farmer = {
            "farmer_id": "DEMO-FARMER-GUJARAT-01",
            "full_name": "Ramesh Patel",
            "phone_identifier": "+91 98250-XXXXX",
            "state": "Gujarat",
            "district": "Rajkot",
            "village": "Gondal",
            "preferred_language": "gu-IN",
            "crops": "Tomato,Cotton",
            "quantity_range_kg": 3500.0,
            "quality_grade": "Grade A",
            "risk_preference": "low",
            "storage_availability": True,
            "role": "FARMER",
        }
        res_create = await client.post("/api/v1/farmers", json=new_farmer)
        assert res_create.status_code == 201
        created = res_create.json()
        assert created["farmer_id"] == "DEMO-FARMER-GUJARAT-01"
        assert created["state"] == "Gujarat"
        assert "Prototype Verification" in created["verification_disclaimer"]

        # Update profile
        res_patch = await client.patch(
            "/api/v1/farmers/DEMO-FARMER-GUJARAT-01",
            json={"quantity_range_kg": 4000.0, "risk_preference": "medium"}
        )
        assert res_patch.status_code == 200
        updated = res_patch.json()
        assert updated["quantity_range_kg"] == 4000.0
        assert updated["risk_preference"] == "medium"
