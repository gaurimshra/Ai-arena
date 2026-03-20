from dotenv import load_dotenv
from fastapi import APIRouter
from pydantic import BaseModel, Field

from backend.core import generate_text


load_dotenv()

router = APIRouter()


class ChatRequest(BaseModel):
    message: str = Field(..., min_length=1)


@router.post("/chat")
def chat(data: ChatRequest):
    reply = generate_text(
        prompt=data.message,
        fallback="I can help with fitness, meal planning, and recovery guidance.",
    )
    return {"reply": reply}
