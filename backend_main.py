from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import re
import unicodedata

# Import Deep Learning Libraries
import torch
from transformers import AutoTokenizer, AutoModelForSequenceClassification

app = FastAPI(title="Freelance Job Authenticity Checker")

# CORS setup for Vite frontend connection
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173", 
        "http://127.0.0.1:5173",
        "http://localhost:3000", 
        "http://127.0.0.1:3000"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ── Model Initialization ────────────────────────────────────────────────────────

# Define paths to your fine-tuned model directories
DISTILBERT_PATH = "./distilBERT" 
ROBERTA_PATH    = "./ReBERTa"

print("--> Loading Deep Learning Models into RAM...")

# 1. Load DistilBERT Pipeline
try:
    print("--> Loading DistilBERT Model and Tokenizer...")
    distil_tokenizer = AutoTokenizer.from_pretrained(DISTILBERT_PATH)
    distil_model = AutoModelForSequenceClassification.from_pretrained(DISTILBERT_PATH)
    distil_model.eval() # Put model in evaluation mode
    print("--> DistilBERT loaded successfully!")
except Exception as e:
    print(f"Error loading DistilBERT model: {e}")

# 2. Load RoBERTa Pipeline
try:
    print("--> Loading RoBERTa Model and Tokenizer...")
    roberta_tokenizer = AutoTokenizer.from_pretrained(ROBERTA_PATH)
    roberta_model = AutoModelForSequenceClassification.from_pretrained(ROBERTA_PATH)
    roberta_model.eval() # Put model in evaluation mode
    print("--> RoBERTa loaded successfully!")
except Exception as e:
    print(f"Error loading RoBERTa model: {e}")
    print(f"Ensure ROBERTA_PATH points to the directory containing weights.")

# ── Text Cleaning ──────────────────────────────────────────────────────────────

def clean_text(text: str) -> str:
    # 1. FIXED ORDER: Standardize smart/curly apostrophes FIRST (While they still exist in unicode)
    # Prevents web-copied string structures like "We’re" from breaking down into "Were"
    text = text.replace("’", "'").replace("`", "'").replace("“", '"').replace("”", '"')

    # 2. Handle Emojis and basic non-ASCII clearing
    text = text.encode("ascii", "ignore").decode("ascii")
    text = unicodedata.normalize("NFKD", text)
    text = "".join(c for c in text if ord(c) < 128)
    
    # 3. Capture and preserve financial/budget context before stripping symbols
    text = re.sub(r"\$\s*([0-9\.,]+)", r" [money] \1 ", text)

    # 4. Strict Phone Regex using explicit word boundaries (\b)
    phone_pattern = r"\b(?:\+?92|0)?[ \-]*3[0-9]{2}[ \-]*[0-9]{7}\b|\b\d{4}[ \-]*\d{7}\b"
    text = re.sub(phone_pattern, " [phone_number] ", text)
    
    # 5. Remove special characters (keep alphanumerics, spaces, basic punctuation, and custom brackets)
    text = re.sub(r"[^a-zA-Z0-9\s.,!?;:()\[\]\-']", " ", text)
    
    # 6. Normalize structural line breaks and extra whitespaces
    text = re.sub(r"\n+", " ", text)
    text = re.sub(r"\s+", " ", text).strip()
    
    # 7. Convert all text to lowercase for the WordPiece alignment layer
    return text.lower()

# ── API ────────────────────────────────────────────────────────────────────────

class JobRequest(BaseModel):
    text: str
    model_type: str = "distilbert" # Dynamic selection key from dropdown ("distilbert" or "roberta")


@app.post("/predict")
async def check_job(req: JobRequest):
    if not req.text.strip():
        return {"result": "Please provide a job description to analyze."}

    # 1. Preprocess the incoming frontend text
    cleaned = clean_text(req.text)
    
    # ── DEBUG LINE ────────────────────────────────────────────────────────────
    print("\n" + "="*40 + " DEBUG: CLEANED TEXT " + "="*40)
    print(cleaned)
    print(f"Model Chosen for Inference: {req.model_type.upper()}")
    print("="*101 + "\n")
    # ──────────────────────────────────────────────────────────────────────────
    
    # 2. Select variables dynamically based on user dropdown option
    selected_model = req.model_type.lower()
    if selected_model == "roberta":
        current_tokenizer = roberta_tokenizer
        current_model = roberta_model
    else:
        # Default fallback to DistilBERT
        current_tokenizer = distil_tokenizer
        current_model = distil_model

    # 3. Tokenize text matching the chosen architecture
    inputs = current_tokenizer(
        cleaned, 
        padding=True, 
        truncation=True, 
        max_length=512, 
        return_tensors="pt"
    )
    
    # 4. Compute deep learning model predictions
    with torch.no_grad():
        outputs = current_model(**inputs)
        # Apply Softmax to get probability scores between 0 and 1
        probabilities = torch.nn.functional.softmax(outputs.logits, dim=-1)
    
    # Extract tensor values as plain Python floats
    prob_real = float(probabilities[0][0])
    prob_fake = float(probabilities[0][1])
    
    # 5. Classification mapping logic
    is_fake = prob_fake > prob_real
    confidence_score = prob_fake if is_fake else prob_real
    confidence_percentage = round(confidence_score * 100, 2)

    # 6. Build response text containing model tag labels
    model_label = "RoBERTa" if selected_model == "roberta" else "DistilBERT"
    if is_fake:
        result = f"Warning: This job looks FAKE (Confidence: {confidence_percentage}%). Be careful before proceeding. [Analyzed via {model_label}]"
    else:
        result = f"This job appears to be REAL (Confidence: {confidence_percentage}%). You can proceed safely. [Analyzed via {model_label}]"

    return {
        "result": result,
        "is_fake": is_fake,
        "confidence": confidence_percentage
    }


@app.get("/")
async def root():
    return {"message": "Freelance Job Authenticity Checker API with Multi-Model Support is running."}