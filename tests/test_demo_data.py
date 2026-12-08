import json
import os
from pathlib import Path


def test_demo_datasets_integrity():
    """Validates that all grounded prototype datasets exist, parse cleanly, and have demo disclaimers."""
    data_dir = Path(__file__).parent.parent.parent / "data"

    # 1. Mandi Datasets
    tn_mandi_path = data_dir / "mandis" / "tn_mandi_prices.json"
    assert tn_mandi_path.exists()
    with open(tn_mandi_path, "r", encoding="utf-8") as f:
        tn_data = json.load(f)
        assert "DEMO DATA" in tn_data["_dataset_disclaimer"]
        assert len(tn_data["records"]) >= 4
        assert any(r["mandi_name"].startswith("Madurai") for r in tn_data["records"])

    gujarat_mandi_path = data_dir / "mandis" / "gujarat_mandi_prices.json"
    assert gujarat_mandi_path.exists()
    with open(gujarat_mandi_path, "r", encoding="utf-8") as f:
        gu_data = json.load(f)
        assert "DEMO DATA" in gu_data["_dataset_disclaimer"]
        assert len(gu_data["records"]) >= 3

    # 2. Logistics Datasets
    freight_path = data_dir / "logistics" / "freight_tariffs.json"
    assert freight_path.exists()
    with open(freight_path, "r", encoding="utf-8") as f:
        freight_data = json.load(f)
        assert len(freight_data["vehicle_tariffs"]) >= 3

    distance_path = data_dir / "logistics" / "distance_matrix.json"
    assert distance_path.exists()
    with open(distance_path, "r", encoding="utf-8") as f:
        dist_data = json.load(f)
        assert len(dist_data["routes"]) >= 4

    # 3. Storage Datasets
    storage_path = data_dir / "storage" / "cold_storage_units.json"
    assert storage_path.exists()
    with open(storage_path, "r", encoding="utf-8") as f:
        storage_data = json.load(f)
        assert len(storage_data["facilities"]) >= 3

    # 4. Procurement Datasets
    buyer_path = data_dir / "procurement" / "buyer_tenders.json"
    assert buyer_path.exists()
    with open(buyer_path, "r", encoding="utf-8") as f:
        buyer_data = json.load(f)
        assert len(buyer_data["opportunities"]) >= 3
