import os
import ctypes
import torch
import re
from transformers import DistilBertForSequenceClassification, DistilBertTokenizer

try:
    ctypes.CDLL('libmkl_rt.so', mode=ctypes.RTLD_GLOBAL)
except:
    try:
        ctypes.CDLL('libmkl_rt.dll', mode=ctypes.RTLD_GLOBAL)
    except:
        pass

os.environ["KMP_DUPLICATE_LIB_OK"] = "TRUE"

# Get the path where this script is located
BASE_DIR = os.path.dirname(os.path.abspath(__file__))

print("--- Job Scam Detector Loading ---")

try:
    # Load model and tokenizer from the local folder
    model = DistilBertForSequenceClassification.from_pretrained(BASE_DIR)
    tokenizer = DistilBertTokenizer.from_pretrained(BASE_DIR)
    
    # Use GPU if available, else CPU
    device = torch.device("cuda" if torch.cuda.is_available() else "cpu")
    model.to(device)
    model.eval()
    print("System Ready.\n")
except Exception as e:
    print(f"Error loading model: {e}")
    input("Press Enter to exit...")
    exit()

def predict():
    while True:
        print("="*50)
        print("Paste the Job Description (or type 'exit' to quit):")
        user_input = input("> ")
        
        if not user_input.strip():
            continue
            
        if user_input.lower() == 'exit':
            break

        # Preprocessing: Masking phone numbers to improve generalization
        # This catches numbers like 0329 3979199, +92329..., 92 329..., etc.
        clean_text = re.sub(r'(\+92|92|0)?[ \-]*3[0-9]{2}[ \-]*[0-9]{7}', '[PHONE]', str(user_input))
        clean_text = clean_text.lower().strip()

        # Add a check for "Whatsapp" or "DM" keywords
        # if "whatsapp" in clean_text or "dm me" in clean_text or "telegram" in clean_text:
        #     print("\n[BETA FEATURE] Heuristic Check: Social Media/Chat link detected.")  
            
        # Tokenize (using 128 as discussed for your dataset)
        inputs = tokenizer(clean_text, return_tensors="pt", truncation=True, padding=True, max_length=128).to(device)
        
        # Inference
        with torch.no_grad():
            outputs = model(**inputs)
            prediction = torch.argmax(outputs.logits, dim=1).item()
        
        # Result Output
        if prediction == 1:
            print("\nRESULT: [!] SCAM / FAKE POST detected.")
        else:
            print("\nRESULT: [OK] This looks like a REAL JOB.")
        print("="*50 + "\n")

if __name__ == "__main__":
    predict()