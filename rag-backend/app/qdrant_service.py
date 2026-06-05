from qdrant_client import QdrantClient
from qdrant_client.models import VectorParams, Distance
from config import QDRANT_URL, COLLECTION_NAME
# Disable compatibility check to avoid server version lookup warnings
client= QdrantClient(url=QDRANT_URL, timeout=60, check_compatibility=False)
def create_collection(vector_size):
    client.recreate_collection(
        collection_name=COLLECTION_NAME,
        vectors_config=VectorParams(size=vector_size, distance=Distance.COSINE)
    )
def upload_points(points, batch_size=50):
    for i in range(0, len(points), batch_size):
        batch = points[i:i+batch_size]
        client.upsert(
            collection_name=COLLECTION_NAME,
            points=batch
        )