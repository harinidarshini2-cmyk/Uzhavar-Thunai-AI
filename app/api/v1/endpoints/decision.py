from fastapi import APIRouter, HTTPException, status
from app.schemas.decision import NetRealizationRequest, NetRealizationResponse
from app.engines.deterministic.net_realization import NetRealizationCalculator

router = APIRouter()


@router.post(
    "/decision/net-realization",
    response_model=NetRealizationResponse,
    status_code=status.HTTP_200_OK,
    summary="Deterministic Net Realization Calculation",
)
async def calculate_net_realization(request: NetRealizationRequest):
    """
    Executes pure deterministic mathematical calculation for farmer net revenue.
    Deducts logistics freight, loading/unloading, mandi cess/user fees, storage, and spoilage loss.
    Returns complete transparent step-by-step trace and assumptions.
    """
    try:
        result = NetRealizationCalculator.calculate(request)
        return result
    except ValueError as ve:
        raise HTTPException(
            status_code=status.HTTP_422_UNPROCESSABLE_ENTITY,
            detail=f"Invalid parameter in calculation: {str(ve)}",
        )
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Error calculating net realization: {str(e)}",
        )
