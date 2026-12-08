import pytest
from httpx import AsyncClient, ASGITransport
from app.main import app
from app.schemas.decision import NetRealizationRequest
from app.engines.deterministic.net_realization import NetRealizationCalculator


def test_deterministic_calculator_madurai_demo():
    """
    Validates deterministic arithmetic for the standard SIH Demo Scenario:
    Crop: Tomato, 2000 kg, Grade A, Madurai -> Madurai Mattuthavani
    Market Price: ₹28.0/kg, Spoilage: 3% (60 kg loss -> 1940 kg effective)
    Distance: 15 km @ ₹22/km (Calculated ₹330 -> Min Fare ₹400 floor)
    Loading: ₹0.20/kg (₹400), Unloading: ₹0.15/kg (₹300) -> Handling: ₹700
    Mandi Cess: 1% of Gross (₹543.20) + ₹50 User fee = ₹593.20
    Storage: 0 days = ₹0
    Total Deductions: 400 + 700 + 593.20 + 0 = ₹1,693.20
    Gross: 1940 * 28 = ₹54,320.00
    Net: 54,320 - 1693.20 = ₹52,626.80 (₹26.31/kg)
    """
    req = NetRealizationRequest(
        crop="Tomato",
        quantity_kg=2000.0,
        quality_grade="Grade A",
        farmer_location="Madurai",
        target_market="Madurai Mattuthavani",
        market_price_per_kg=28.0,
        transport_distance_km=15.0,
        transport_rate_per_km=22.0,
        min_transport_trip_cost=400.0,
        loading_cost_per_kg=0.20,
        unloading_cost_per_kg=0.15,
        direct_handling_cost=0.0,
        mandi_cess_percent=1.0,
        mandi_user_fee=50.0,
        storage_days=0,
        storage_rate_per_kg_day=0.15,
        spoilage_rate=0.03,
    )

    res1 = NetRealizationCalculator.calculate(req)
    res2 = NetRealizationCalculator.calculate(req)

    # 1. Determinism assertion: Same input -> Exactly same output
    assert res1.model_dump() == res2.model_dump()

    # 2. Arithmetic validations
    assert res1.initial_quantity_kg == 2000.0
    assert res1.spoilage_quantity_kg == 60.0
    assert res1.effective_sale_quantity_kg == 1940.0
    assert res1.gross_sale_value == 54320.00
    assert res1.costs.transport == 400.0  # Min base fare applied
    assert res1.costs.total_handling == 700.0
    assert res1.costs.market_charges == 593.20
    assert res1.costs.storage == 0.0
    assert res1.total_deductions == 1693.20
    assert res1.expected_net_realization == 52626.80
    assert res1.net_realization_per_kg == 26.31
    assert res1.net_realization_per_tonne == 26310.00
    assert len(res1.calculation_trace) >= 10
    assert len(res1.assumptions) >= 4


def test_deterministic_calculator_with_storage_and_long_distance():
    """Validates calculation with holding storage and long-distance freight."""
    req = NetRealizationRequest(
        crop="Tomato",
        quantity_kg=5000.0,
        quality_grade="Grade A",
        farmer_location="Madurai",
        target_market="Chennai Koyambedu",
        market_price_per_kg=36.0,
        transport_distance_km=460.0,
        transport_rate_per_km=35.0,
        min_transport_trip_cost=1000.0,
        loading_cost_per_kg=0.20,
        unloading_cost_per_kg=0.15,
        mandi_cess_percent=1.0,
        mandi_user_fee=100.0,
        storage_days=3,
        storage_rate_per_kg_day=0.15,  # 5000 * 0.15 * 3 = 2250
        spoilage_rate=0.05,            # 250 kg spoiled -> 4750 kg sold
    )

    res = NetRealizationCalculator.calculate(req)
    assert res.spoilage_quantity_kg == 250.0
    assert res.effective_sale_quantity_kg == 4750.0
    assert res.gross_sale_value == 4750.0 * 36.0  # 171,000.00
    assert res.costs.transport == 460.0 * 35.0    # 16,100.00
    assert res.costs.storage == 2250.00
    assert res.expected_net_realization > 0
    assert res.net_realization_per_kg < 36.0


@pytest.mark.asyncio
async def test_net_realization_api_endpoint():
    """Tests POST /api/v1/decision/net-realization endpoint."""
    transport = ASGITransport(app=app)
    async with AsyncClient(transport=transport, base_url="http://test") as client:
        payload = {
            "crop": "Tomato",
            "quantity_kg": 2000.0,
            "market_price_per_kg": 28.0,
            "transport_distance_km": 15.0,
            "transport_rate_per_km": 22.0,
            "storage_days": 0,
            "spoilage_rate": 0.03,
        }
        response = await client.post("/api/v1/decision/net-realization", json=payload)
        assert response.status_code == 200
        data = response.json()
        assert data["crop"] == "Tomato"
        assert data["expected_net_realization"] == 52626.80
        assert data["net_realization_per_kg"] == 26.31
        assert "calculation_trace" in data


@pytest.mark.asyncio
async def test_net_realization_validation_errors():
    """Tests Pydantic input validation on invalid parameters."""
    transport = ASGITransport(app=app)
    async with AsyncClient(transport=transport, base_url="http://test") as client:
        # Invalid quantity (<= 0)
        res1 = await client.post(
            "/api/v1/decision/net-realization",
            json={"crop": "Tomato", "quantity_kg": 0, "market_price_per_kg": 28.0}
        )
        assert res1.status_code == 422

        # Invalid spoilage rate (> 1.0)
        res2 = await client.post(
            "/api/v1/decision/net-realization",
            json={"crop": "Tomato", "quantity_kg": 1000, "market_price_per_kg": 28.0, "spoilage_rate": 1.5}
        )
        assert res2.status_code == 422
