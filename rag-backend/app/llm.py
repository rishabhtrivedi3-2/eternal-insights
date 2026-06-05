import os
from pyexpat import model
import os
from google import genai
from google.genai import types

from dotenv import load_dotenv
load_dotenv()

api_key = os.environ.get("GEMINI_API_KEY")


def generate_answer(query, chunks):
    client = genai.Client(api_key=api_key)
    context = "\n\n".join(chunks)

    prompt = f"""
    You are a helpful knowledge assistant.

    Context:
    {context}

    Question:
    {query}

    Answer clearly and accurately from pdf as well as web with genuine base in simple language.
    """
    try:
        # Send request to Gemini
        response = client.models.generate_content(
            model="gemini-3.5-flash",
            contents=[
                types.Content(
                    role="user",
                    parts=[types.Part.from_text(text=prompt)],
                )
            ],
            config=types.GenerateContentConfig(
                thinking_config=types.ThinkingConfig(thinking_level="MEDIUM")
            ),
        )

        # Return the text output
        return response.text
    except Exception as e:
        print(f"Error generating answer: {e}")
        return "Sorry, I couldn't generate an answer at this time."

if __name__ == "__main__":
    test_query = "What is the capital of France?"
    test_chunks = ["France is a country in Europe.", "The capital of France is Paris."]
    print(generate_answer(test_query, test_chunks))