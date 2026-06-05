from qdrant_client import QdrantClient
from .embedder import get_embedding
from .config import QDRANT_URL, COLLECTION_NAME

# Disable compatibility check to avoid server version lookup warnings
client=QdrantClient(url=QDRANT_URL, timeout=60, check_compatibility=False)
def search_similar_chunks(query, limit=3):
    query_vector = get_embedding(query)
    response = client.query_points(
        collection_name=COLLECTION_NAME,
        query=query_vector,
        limit=limit
    )

    chunks = []
    for point in response.points:
        chunks.append(point.payload["text"])
    return chunks
