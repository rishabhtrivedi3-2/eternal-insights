from fastapi import FastAPI

from .models import QueryRequest, QueryResponse
from .retriever import search_similar_chunks
from .llm import generate_answer

app = FastAPI()

@app.post("/ask",response_model=QueryResponse)
def ask_question(request:QueryRequest):
    chunks=search_similar_chunks(request.query)
    answer=generate_answer(request.query,chunks)
    return QueryResponse(answer=answer,chunks=chunks)