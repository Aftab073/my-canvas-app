from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import time

app = FastAPI(
    title="Canvas App Mock API",
    description="A lightweight mock backend used for streaming-like responses.",
)

# CORS for frontend (Vite)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class QueryRequest(BaseModel):
    query: str

@app.post("/query")
async def process_query(request: QueryRequest):
    """
    This mock endpoint simulates a small delay and returns
    a fake streamed response for the frontend.
    """
    query = request.query.strip()

    if not query:
        return {"response": "No query provided."}

    # Simulated processing
    time.sleep(0.5)

    response_text = (
        f"📥 Query Received: {query}\n\n"
        "🧪 Mock API Response:\n"
        "- Processing is successful.\n"
        "- This is a dummy simulated streamed output.\n"
        "- Everything is working correctly.\n\n"
        "✔️ End of mock response."
    )

    return {"response": response_text}
