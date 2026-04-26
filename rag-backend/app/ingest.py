import uuid
from pypdf import PdfReader

from chunker import chunk_text
from embedder import get_embedding
from qdrant_service import create_collection, upload_points

PDF_PATH="C:\\Users\\risha\\Downloads\\Ramayana.of.Valmiki.by.Hari.Prasad.Shastri.pdf"

def extract_text(pdf_path):
    reader = PdfReader(pdf_path)
    text=""
    for page in reader.pages:
        text += page.extract_text()
    return text
def ingest_pdf():
    print("Reading PDF..")
    text=extract_text(PDF_PATH)
    print("Chunking text..")
    chunks=chunk_text(text)
    print(f"Total chunks:{len(chunks)}")
    
    print("Creating embeddings..")
    embeddings=[get_embedding(chunk) for chunk in chunks]
    
    print("Creating Qdrant collection..")
    create_collection(vector_size=len(embeddings[0]))
    
    points=[]
    for i,chunk in enumerate(chunks):
        points.append({
            "id": str(uuid.uuid4()),
            "vector": embeddings[i],
            "payload": {
                "text": chunk,
                "source": "internal_pdf",
                "chunk_id": i
            }
        })
    print("Uploading points to Qdrant..")
    upload_points(points)
    print("Ingestion complete!")
if __name__=="__main__":    ingest_pdf()
    