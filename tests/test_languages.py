import pytest
from httpx import AsyncClient, ASGITransport
from app.main import app
from app.core.languages import language_registry, LanguageConfig


def test_language_registry_defaults():
    """Validates default configured Indic and international languages."""
    langs = language_registry.list_all()
    codes = [l.code for l in langs]
    assert "ta-IN" in codes
    assert "en-IN" in codes
    assert "hi-IN" in codes
    assert "gu-IN" in codes

    tamil = language_registry.get("ta-IN")
    assert tamil is not None
    assert tamil.name == "Tamil"
    assert tamil.native_name == "தமிழ்"
    assert tamil.text_input is True
    # Explicit check: Voice status must NOT be claimed as ready in Milestone 2
    assert tamil.voice_input is False
    assert tamil.voice_output is False
    assert tamil.status == "text-ready"
    assert "Milestone 4" in tamil.voice_note


def test_pluggable_extensibility():
    """Validates that a new language can be registered dynamically without modifying core business logic."""
    marathi = LanguageConfig(
        code="mr-IN",
        locale="mr_IN",
        name="Marathi",
        native_name="मराठी",
        script="Devanagari",
        text_input=True,
        voice_input=False,
        voice_output=False,
        status="text-ready",
    )
    language_registry.register(marathi)
    retrieved = language_registry.get("mr-IN")
    assert retrieved is not None
    assert retrieved.name == "Marathi"
    assert retrieved.native_name == "मराठी"


@pytest.mark.asyncio
async def test_languages_endpoint():
    """Tests GET /api/v1/languages endpoint."""
    transport = ASGITransport(app=app)
    async with AsyncClient(transport=transport, base_url="http://test") as client:
        response = await client.get("/api/v1/languages")
        assert response.status_code == 200
        data = response.json()
        assert isinstance(data, list)
        assert len(data) >= 4
        # Verify voice fields are false
        for lang in data:
            assert lang["text_input"] is True
            assert lang["voice_input"] is False
            assert lang["voice_output"] is False
            assert lang["status"] == "text-ready"
