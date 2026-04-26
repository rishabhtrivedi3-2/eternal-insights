from pydantic import BaseModel

class QueryRequest(BaseModel):
    query:str
class QueryResponse(BaseModel):
    answer:str
    chunks:list[str]