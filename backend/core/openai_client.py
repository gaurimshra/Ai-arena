import os
from hashlib import sha256

from openai import OpenAI


DEFAULT_MODEL = os.getenv("OPENAI_MODEL", "gpt-4o-mini")
DEFAULT_EMBEDDING_MODEL = os.getenv("OPENAI_EMBEDDING_MODEL", "text-embedding-3-small")


def _get_client() -> OpenAI | None:
    api_key = os.getenv("OPENAI_API_KEY")
    if not api_key:
        return None
    return OpenAI(api_key=api_key)


def generate_text(prompt: str, fallback: str) -> str:
    client = _get_client()
    if client is None:
        return fallback

    try:
        response = client.chat.completions.create(
            model=DEFAULT_MODEL,
            messages=[
                {
                    "role": "system",
                    "content": (
                        "You are a fitness assistant. Return concise, practical plans "
                        "that are safe for general wellness use."
                    ),
                },
                {"role": "user", "content": prompt},
            ],
        )
        message = response.choices[0].message.content
        return message.strip() if message else fallback
    except Exception:
        return fallback


def _local_embedding(text: str, dimensions: int = 32) -> list[float]:
    values = [0.0] * dimensions
    for index, token in enumerate(text.lower().split()):
        digest = sha256(f"{index}:{token}".encode("utf-8")).digest()
        for slot in range(dimensions):
            values[slot] += digest[slot] / 255.0
    norm = sum(value * value for value in values) ** 0.5
    if norm == 0:
        return values
    return [value / norm for value in values]


def embed_text(text: str) -> list[float]:
    client = _get_client()
    if client is None:
        return _local_embedding(text)

    try:
        response = client.embeddings.create(model=DEFAULT_EMBEDDING_MODEL, input=text)
        return response.data[0].embedding
    except Exception:
        return _local_embedding(text)
