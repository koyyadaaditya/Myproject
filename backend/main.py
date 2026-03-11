# from fastapi import FastAPI, UploadFile, File, Form
# from fastapi.middleware.cors import CORSMiddleware
# from PyPDF2 import PdfReader
# import json
# import httpx

# app = FastAPI()

# app.add_middleware(
#     CORSMiddleware,
#     allow_origins=["*"],  # Change to frontend URL in production
#     allow_credentials=True,
#     allow_methods=["*"],
#     allow_headers=["*"],
# )

# # ✅ Your Groq API key
# import os

# groq_api_key = os.getenv("GROQ_API_KEY")
# GROQ_ENDPOINT = "https://api.groq.com/openai/v1/chat/completions"
# GROQ_MODEL ="llama-3.1-8b-instant"


# def extract_text_from_pdf(pdf_file, max_chars=6000):
#     reader = PdfReader(pdf_file)
#     text = ""
#     for page in reader.pages:
#         if len(text) > max_chars:
#             break
#         page_text = page.extract_text()
#         if page_text:
#             text += page_text + "\n"
#     return text[:max_chars]

# def build_prompt(context, difficulty):
#     instruction = {
#         "Easy": "Make questions simple and factual.",
#         "Medium": "Make questions moderately difficult and conceptual.",
#         "Hard": "Make questions analytical and challenging."
#     }.get(difficulty, "Make questions simple and factual.")

#     return f"""
# You are a helpful AI tutor. Create exactly 10 multiple-choice questions based on the following text.

# Instructions:
# 1. {instruction}
# 2. Each question must have 4 options: A, B, C, and D.
# 3. Mark the correct answer as "correct_answer": "A" (or B/C/D).
# 4. Include an explanation for each correct answer.

# Text:
# {context}

# Respond ONLY in the following JSON format:

# {{
#   "questions": [
#     {{
#       "question": "What is ...?",
#       "options": {{
#         "A": "Option A",
#         "B": "Option B",
#         "C": "Option C",
#         "D": "Option D"
#       }},
#       "correct_answer": "A",
#       "explanation": "Because ..."
#     }}
#   ]
# }}
# """

# @app.post("/generate-quiz/")
# async def generate_quiz(file: UploadFile = File(...), difficulty: str = Form(...)):
#     try:
#         # 1. Extract text from uploaded PDF
#         context = extract_text_from_pdf(file.file)
#         prompt = build_prompt(context, difficulty)

#         # 2. Call Groq API
#         headers = {
#             "Authorization": f"Bearer {GROQ_API_KEY}",
#             "Content-Type": "application/json"
#         }

#         payload = {
#             "model": GROQ_MODEL,
#             "messages": [{"role": "user", "content": prompt}],
#             "temperature": 0.3,
#             "max_tokens": 2048
#         }

#         async with httpx.AsyncClient() as client:
#             response = await client.post(GROQ_ENDPOINT, headers=headers, json=payload)

#         if response.status_code != 200:
#             return {"error": f"Groq API Error: {response.status_code} - {response.text}"}

#         output = response.json()["choices"][0]["message"]["content"]
#         json_str = output[output.find("{"):output.rfind("}")+1]

#         try:
#             quiz_data = json.loads(json_str)
#             if "questions" in quiz_data:
#                 return quiz_data
#             else:
#                 return {"error": "Parsed JSON does not contain 'questions'."}
#         except json.JSONDecodeError as e:
#             return {"error": f"JSON decode error: {str(e)}", "raw_output": output}

#     except Exception as e:
#         return {"error": f"Backend Exception: {str(e)}"}
from fastapi import FastAPI, UploadFile, File, Form
from fastapi.middleware.cors import CORSMiddleware
from PyPDF2 import PdfReader
from dotenv import load_dotenv
import json
import httpx
import os

# Load environment variables
load_dotenv()

# Get API key from .env
GROQ_API_KEY = os.getenv("GROQ_API_KEY")

GROQ_ENDPOINT = "https://api.groq.com/openai/v1/chat/completions"
GROQ_MODEL = "llama-3.1-8b-instant"

app = FastAPI()

# Allow frontend access
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # change in production
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# Extract text from PDF
def extract_text_from_pdf(pdf_file, max_chars=6000):
    reader = PdfReader(pdf_file)
    text = ""

    for page in reader.pages:
        if len(text) > max_chars:
            break

        page_text = page.extract_text()
        if page_text:
            text += page_text + "\n"

    return text[:max_chars]


# Build prompt for AI
def build_prompt(context, difficulty):

    instruction = {
        "Easy": "Make questions simple and factual.",
        "Medium": "Make questions moderately difficult and conceptual.",
        "Hard": "Make questions analytical and challenging."
    }.get(difficulty, "Make questions simple and factual.")

    return f"""
You are a helpful AI tutor. Create exactly 10 multiple-choice questions based on the following text.

Instructions:
1. {instruction}
2. Each question must have 4 options: A, B, C, and D.
3. Mark the correct answer as "correct_answer": "A" (or B/C/D).
4. Include an explanation for each correct answer.

Text:
{context}

Respond ONLY in the following JSON format:

{{
  "questions": [
    {{
      "question": "What is ...?",
      "options": {{
        "A": "Option A",
        "B": "Option B",
        "C": "Option C",
        "D": "Option D"
      }},
      "correct_answer": "A",
      "explanation": "Because ..."
    }}
  ]
}}
"""


# API Endpoint
@app.post("/generate-quiz/")
async def generate_quiz(file: UploadFile = File(...), difficulty: str = Form(...)):

    try:
        # Extract PDF text
        context = extract_text_from_pdf(file.file)

        prompt = build_prompt(context, difficulty)

        headers = {
            "Authorization": f"Bearer {GROQ_API_KEY}",
            "Content-Type": "application/json"
        }

        payload = {
            "model": GROQ_MODEL,
            "messages": [{"role": "user", "content": prompt}],
            "temperature": 0.3,
            "max_tokens": 2048
        }

        async with httpx.AsyncClient() as client:
            response = await client.post(
                GROQ_ENDPOINT,
                headers=headers,
                json=payload
            )

        if response.status_code != 200:
            return {
                "error": f"Groq API Error: {response.status_code}",
                "details": response.text
            }

        output = response.json()["choices"][0]["message"]["content"]

        # Extract JSON from AI response
        json_str = output[output.find("{"):output.rfind("}") + 1]

        try:
            quiz_data = json.loads(json_str)

            if "questions" in quiz_data:
                return quiz_data
            else:
                return {"error": "JSON format incorrect"}

        except json.JSONDecodeError:
            return {
                "error": "Failed to parse AI JSON output",
                "raw_output": output
            }

    except Exception as e:
        return {"error": str(e)}