from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.models import QueryRequest, QueryResponse
from app.retriever import search_similar_chunks
from app.llm import generate_answer

app = FastAPI()

# CORS CONFIGURATION
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/health")
def health():
    return {"status": "ok"}

try:
    @app.post("/ask",response_model=QueryResponse)
    def ask_question(request:QueryRequest):
        chunks=search_similar_chunks(request.query)
        answer=generate_answer(request.query,chunks)
        return QueryResponse(answer=answer,chunks=chunks)
except Exception as e:
    print(f"Error setting up /ask endpoint: {e}")