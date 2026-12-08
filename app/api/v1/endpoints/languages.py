from fastapi import APIRouter
from typing import List
from app.core.languages import language_registry, LanguageConfig

router = APIRouter()


@router.get("/languages", response_model=List[LanguageConfig], summary="Get Configured Languages")
async def get_supported_languages():
    """
    Returns the pluggable registry of configured languages.
    Voice support fields (voice_input, voice_output) are explicitly flagged as false
    until Milestone 4 is reached.
    """
    return language_registry.list_all()
