import os
from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
from dotenv import load_dotenv
from fastapi.middleware.cors import CORSMiddleware
from openai import OpenAI

# Load .env file
load_dotenv()
OPENAI_API_KEY = os.getenv("OPENAI_API_KEY")
if not OPENAI_API_KEY:
    raise RuntimeError("OPENAI_API_KEY not found. Set it in .env or environment variables.")

# Initialize OpenAI client
client = OpenAI(api_key=OPENAI_API_KEY)

app = FastAPI()

# Enable CORS for frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # For demo only; restrict in production
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Request model
class SymptomRequest(BaseModel):
    symptoms: str

# Triage endpoint
@app.post("/triage")
async def triage(request: SymptomRequest):
    user_input = request.symptoms

    # Explicit language-lock instruction
    prompt = f"""
    You are a multilingual healthcare triage assistant.
    The user will describe symptoms in any Indian language (e.g., Hindi, Telugu, Tamil, English).
    
    🔹 RULE: Always reply in the SAME language as the user input.
    
    Provide:
    - Possible common causes (not diagnosis)
    - Urgency level: Low / Medium / High
    - Simple self-care advice
    - Suggest doctor visit if necessary
    - Suggest a nearby hospital (demo: XYZ Clinic, ABC Hospital)

    Symptoms: {user_input}
    """

    try:
        response = client.chat.completions.create(
            model="gpt-4o-mini",
            messages=[
                {"role": "system", "content": "You are a helpful multilingual healthcare triage assistant."},
                {"role": "user", "content": prompt}
            ],
            temperature=0.3,
            max_tokens=350
        )

        result_text = response.choices[0].message.content

        return {
            "input_symptoms": user_input,
            "triage_result": result_text
        }

    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error while processing request: {str(e)}")
