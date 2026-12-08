"""
Deterministic Net Realization Engine for Uzhavar Thunai AI.

Engineering Principle:
Rules calculate. LLM explains. ML predicts. Demo data grounds.

This engine executes pure, transparent, deterministic arithmetic without any LLMs or non-deterministic components.
Calculates exact farmer net revenue after freight, handling, cess, storage, and post-harvest spoilage loss.
"""

from datetime import datetime, timezone
from typing import Dict, Any, List
from app.schemas.decision import NetRealizationRequest, NetRealizationResponse, CostBreakdown


class NetRealizationCalculator:
    """
    Deterministic mathematical engine calculating realistic net revenue for agricultural sales.
    Zero hallucination, 100% reproducible arithmetic.
    """

    @staticmethod
    def calculate(req: NetRealizationRequest) -> NetRealizationResponse:
        # 1. Volume & Spoilage Arithmetic
        initial_qty = float(req.quantity_kg)
        spoilage_rate = float(req.spoilage_rate)
        spoilage_qty = round(initial_qty * spoilage_rate, 2)
        effective_sale_qty = round(initial_qty - spoilage_qty, 2)
        price_per_kg = float(req.market_price_per_kg)

        # 2. Gross Realization (Actual sale volume × market price)
        gross_sale_value = round(effective_sale_qty * price_per_kg, 2)
        max_potential_gross = round(initial_qty * price_per_kg, 2)

        # 3. Transport Costs (Distance × Rate with trip base fare floor)
        raw_transport = req.transport_distance_km * req.transport_rate_per_km
        transport_cost = round(max(raw_transport, req.min_transport_trip_cost), 2)

        # 4. Handling Costs (Loading + Unloading + Direct Handling)
        loading_cost = round(initial_qty * req.loading_cost_per_kg, 2)
        unloading_cost = round(initial_qty * req.unloading_cost_per_kg, 2)
        direct_handling = round(float(req.direct_handling_cost), 2)
        total_handling_cost = round(loading_cost + unloading_cost + direct_handling, 2)

        # 5. Market / Mandi Charges (Cess % on Gross + User Fee)
        mandi_cess_amount = round(gross_sale_value * (req.mandi_cess_percent / 100.0), 2)
        market_charges = round(mandi_cess_amount + float(req.mandi_user_fee), 2)

        # 6. Storage Costs (Rate/kg/day × storage days)
        storage_cost = round(initial_qty * req.storage_rate_per_kg_day * req.storage_days, 2)

        # 7. Post-harvest Spoilage Valuation
        spoilage_loss_value = round(spoilage_qty * price_per_kg, 2)

        # 8. Total Direct Financial Deductions
        total_deductions = round(
            transport_cost + total_handling_cost + market_charges + storage_cost,
            2
        )

        # 9. Expected Net Realization (Take-home payment for the farmer)
        expected_net_realization = round(gross_sale_value - total_deductions, 2)

        # 10. Unit Realizations
        net_realization_per_kg = round(expected_net_realization / initial_qty, 2) if initial_qty > 0 else 0.0
        net_realization_per_tonne = round(net_realization_per_kg * 1000.0, 2)

        # 11. Cost Percentage of Potential Gross
        total_economic_loss = total_deductions + spoilage_loss_value
        cost_percentage = (
            round((total_economic_loss / max_potential_gross) * 100.0, 2)
            if max_potential_gross > 0
            else 0.0
        )

        # 12. Transparent Step-by-Step Calculation Trace
        calculation_trace: List[str] = [
            f"1. Harvest Volume: {initial_qty:,.2f} kg of {req.crop} ({req.quality_grade}) at {req.farmer_location}.",
            f"2. Spoilage Estimation: {spoilage_rate * 100:.1f}% estimated loss = {spoilage_qty:,.2f} kg spoiled.",
            f"3. Effective Salable Quantity: {initial_qty:,.2f} kg - {spoilage_qty:,.2f} kg = {effective_sale_qty:,.2f} kg.",
            f"4. Gross Sale Value: {effective_sale_qty:,.2f} kg × ₹{price_per_kg:.2f}/kg at {req.target_market} = ₹{gross_sale_value:,.2f}.",
            f"5. Logistics Freight: {req.transport_distance_km:.1f} km × ₹{req.transport_rate_per_km:.2f}/km (Min Base Fare: ₹{req.min_transport_trip_cost:.2f}) = ₹{transport_cost:,.2f}.",
            f"6. Handling & Labour: Loading (₹{loading_cost:,.2f}) + Unloading (₹{unloading_cost:,.2f}) + Direct (₹{direct_handling:,.2f}) = ₹{total_handling_cost:,.2f}.",
            f"7. Mandi & Statutory Fees: {req.mandi_cess_percent:.2f}% Cess (₹{mandi_cess_amount:,.2f}) + User/Weighing Fee (₹{req.mandi_user_fee:,.2f}) = ₹{market_charges:,.2f}.",
            f"8. Holding & Storage: {req.storage_days} days × ₹{req.storage_rate_per_kg_day:.2f}/kg/day = ₹{storage_cost:,.2f}.",
            f"9. Total Direct Costs: ₹{transport_cost:,.2f} + ₹{total_handling_cost:,.2f} + ₹{market_charges:,.2f} + ₹{storage_cost:,.2f} = ₹{total_deductions:,.2f}.",
            f"10. Net Realization: ₹{gross_sale_value:,.2f} (Gross) - ₹{total_deductions:,.2f} (Costs) = ₹{expected_net_realization:,.2f}.",
            f"11. Effective Unit Price: ₹{expected_net_realization:,.2f} / {initial_qty:,.2f} kg = ₹{net_realization_per_kg:.2f}/kg (₹{net_realization_per_tonne:,.2f}/Tonne)."
        ]

        # 13. Explicit Assumptions List
        assumptions: List[str] = [
            f"Market price of ₹{price_per_kg:.2f}/kg remains steady across the sale window at {req.target_market}.",
            f"Transport rate reflects standard local freight tariff for {req.transport_distance_km:.1f} km transit.",
            f"Post-harvest spoilage factor is {spoilage_rate * 100:.1f}% based on transit duration and holding condition.",
            "Loading/unloading and mandi weighing tariffs are applied at standard Tamil Nadu regulated market rates.",
            "Deterministic calculation performed without AI interpolation or estimation."
        ]

        return NetRealizationResponse(
            crop=req.crop,
            initial_quantity_kg=initial_qty,
            market_price_per_kg=price_per_kg,
            spoilage_quantity_kg=spoilage_qty,
            effective_sale_quantity_kg=effective_sale_qty,
            gross_sale_value=gross_sale_value,
            costs=CostBreakdown(
                transport=transport_cost,
                loading=loading_cost,
                unloading=unloading_cost,
                direct_handling=direct_handling,
                total_handling=total_handling_cost,
                market_charges=market_charges,
                storage=storage_cost,
                spoilage_loss_value=spoilage_loss_value,
            ),
            total_deductions=total_deductions,
            expected_net_realization=expected_net_realization,
            net_realization_per_kg=net_realization_per_kg,
            net_realization_per_tonne=net_realization_per_tonne,
            cost_percentage=cost_percentage,
            calculation_trace=calculation_trace,
            assumptions=assumptions,
            timestamp=datetime.now(timezone.utc).isoformat(),
        )
