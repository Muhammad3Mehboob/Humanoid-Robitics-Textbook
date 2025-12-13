from fastapi import APIRouter
from pydantic import BaseModel

router = APIRouter()

class TranslationRequest(BaseModel):
    text: str
    source_lang: str = "en"
    target_lang: str = "ur"

class TranslationResponse(BaseModel):
    original_text: str
    translated_text: str
    source_lang: str
    target_lang: str

@router.post("/urdu", response_model=TranslationResponse)
async def translate_to_urdu(request: TranslationRequest):
    # Placeholder for Urdu translation
    # In a real implementation, this would connect to a translation service
    return TranslationResponse(
        original_text=request.text,
        translated_text=f"URDU TRANSLATION: {request.text}",
        source_lang=request.source_lang,
        target_lang="ur"
    )