
from dataclasses import dataclass
from typing import Optional
import re


@dataclass
class FarmerQuery:
    language: str
    intent: str
    crop: Optional[str] = None
    quantity_kg: Optional[float] = None
    farmer_location: Optional[str] = None
    quality: Optional[str] = None


CROP_WORDS = {
    "tomato": "Tomato",
    "தக்காளி": "Tomato",
    "thakkali": "Tomato",
    "தக்காளி": "Tomato",
}

LOCATION_WORDS = {
    "madurai": "Madurai",
    "மதுரை": "Madurai",
}

INTENT_WORDS = [
    "where",
    "sell",
    "விற்க",
    "விற்றா",
    "enga",
    "engae",
    "எங்கே",
]


def detect_language(text: str) -> str:
    if re.search(r"[\u0B80-\u0BFF]", text):
        return "ta-IN"

    lower = text.lower()

    if any(word in lower for word in ["thakkali", "enga", "irukken", "irukku"]):
        return "ta-IN"

    return "en-IN"


def extract_quantity(text: str) -> Optional[float]:
    match = re.search(r"(\d+(?:\.\d+)?)\s*(?:kg|kilo|kilos|கிலோ)", text, re.IGNORECASE)

    if match:
        return float(match.group(1))

    return None


def extract_crop(text: str) -> Optional[str]:
    lower = text.lower()

    for word, crop in CROP_WORDS.items():
        if word.lower() in lower:
            return crop

    return None


def extract_location(text: str) -> Optional[str]:
    lower = text.lower()

    for word, location in LOCATION_WORDS.items():
        if word.lower() in lower:
            return location

    return None


def detect_intent(text: str) -> str:
    lower = text.lower()

    if any(word in lower for word in INTENT_WORDS):
        return "market_recommendation"

    return "general_farmer_query"


def parse_farmer_query(text: str) -> FarmerQuery:
    return FarmerQuery(
        language=detect_language(text),
        intent=detect_intent(text),
        crop=extract_crop(text),
        quantity_kg=extract_quantity(text),
        farmer_location=extract_location(text),
    )