from typing import Dict, List, Optional
from pydantic import BaseModel, Field


class LanguageConfig(BaseModel):
    code: str = Field(..., description="Standard IETF language tag (e.g., 'ta-IN')")
    locale: str = Field(..., description="Locale identifier")
    name: str = Field(..., description="English name of the language")
    native_name: str = Field(..., description="Endonym / native name in own script")
    script: str = Field(..., description="Script identifier (e.g., 'Tamil', 'Devanagari', 'Gujarati', 'Latin')")
    text_input: bool = Field(default=True, description="Whether text input/parsing is enabled")
    voice_input: bool = Field(default=False, description="Voice STT status (Implemented in Milestone 4)")
    voice_output: bool = Field(default=False, description="Voice TTS status (Implemented in Milestone 4)")
    status: str = Field(default="text-ready", description="Operational readiness state")
    voice_note: str = Field(
        default="Voice — Coming in Milestone 4",
        description="Explicit voice readiness disclaimer"
    )
    fallback_language: str = Field(default="en-IN", description="Fallback language code")
    enabled: bool = Field(default=True, description="Whether language is active")


class LanguageRegistry:
    """
    Pluggable registry for Indian and international agricultural languages.
    Adding new languages (Marathi, Telugu, Kannada, Malayalam, Bengali, Odia, Punjabi, etc.)
    only requires registering a LanguageConfig rather than changing business or calculation logic.
    """

    def __init__(self):
        self._languages: Dict[str, LanguageConfig] = {}
        self._initialize_default_languages()

    def _initialize_default_languages(self):
        # 1. Tamil (Primary Southern Agrarian Language)
        self.register(
            LanguageConfig(
                code="ta-IN",
                locale="ta_IN",
                name="Tamil",
                native_name="தமிழ்",
                script="Tamil",
                text_input=True,
                voice_input=False,
                voice_output=False,
                status="text-ready",
                fallback_language="en-IN",
            )
        )

        # 2. English (Pan-India Institutional & Urban Market Language)
        self.register(
            LanguageConfig(
                code="en-IN",
                locale="en_IN",
                name="English",
                native_name="English",
                script="Latin",
                text_input=True,
                voice_input=False,
                voice_output=False,
                status="text-ready",
                fallback_language="en-IN",
            )
        )

        # 3. Hindi (Pan-India & Central/Northern Mandis)
        self.register(
            LanguageConfig(
                code="hi-IN",
                locale="hi_IN",
                name="Hindi",
                native_name="हिन्दी",
                script="Devanagari",
                text_input=True,
                voice_input=False,
                voice_output=False,
                status="text-ready",
                fallback_language="en-IN",
            )
        )

        # 4. Gujarati (Western Agrarian & Cash Crop Mandis)
        self.register(
            LanguageConfig(
                code="gu-IN",
                locale="gu_IN",
                name="Gujarati",
                native_name="ગુજરાતી",
                script="Gujarati",
                text_input=True,
                voice_input=False,
                voice_output=False,
                status="text-ready",
                fallback_language="en-IN",
            )
        )

    def register(self, config: LanguageConfig):
        """Registers or updates a language configuration in the registry."""
        self._languages[config.code] = config

    def get(self, code: str) -> Optional[LanguageConfig]:
        """Retrieves language configuration by standard code or short code."""
        if code in self._languages:
            return self._languages[code]
        # Match short code prefix if full locale not matched (e.g. 'ta' -> 'ta-IN')
        for full_code, cfg in self._languages.items():
            if full_code.startswith(f"{code}-") or full_code.split("-")[0] == code:
                return cfg
        return None

    def list_all(self, enabled_only: bool = True) -> List[LanguageConfig]:
        """Returns all configured languages."""
        if enabled_only:
            return [l for l in self._languages.values() if l.enabled]
        return list(self._languages.values())


# Global singleton instance
language_registry = LanguageRegistry()
