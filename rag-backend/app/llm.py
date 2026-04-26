import os
from pyexpat import model
from openai import OpenAI
from dotenv import load_dotenv
load_dotenv()

api_key = os.getenv("OPEN_AI_API_KEY")
client = OpenAI(api_key=api_key)


def generate_answer(query, chunks):
    context = "\n\n".join(chunks)

    prompt = f"""
    You are a helpful knowledge assistant.

    Context:
    {context}

    Question:
    {"What are the key ideas in the PDF?"}

    Answer clearly and accurately.
    """

    response = client.chat.completions.create(
        model="gpt-4.1-mini",
        messages=[
            {
                "role": "user",
                "content": prompt
            }
        ]
    )

    return response.choices[0].message.content