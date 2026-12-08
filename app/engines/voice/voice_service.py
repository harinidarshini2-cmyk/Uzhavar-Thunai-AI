from dataclasses import dataclass

from app.engines.nlp.farmer_query import (
    FarmerQuery,
    parse_farmer_query,
)


@dataclass
class VoiceInput:
    transcript: str
    language: str


class VoiceService:

    @staticmethod
    def create_input(
        transcript: str,
        language: str = "en-IN",
    ) -> VoiceInput:
        return VoiceInput(
            transcript=transcript.strip(),
            language=language,
        )

    @staticmethod
    def process_voice(
        transcript: str,
        language: str = "en-IN",
    ) -> FarmerQuery:

        voice_input = VoiceService.create_input(
            transcript,
            language,
        )

        return parse_farmer_query(voice_input.transcript)