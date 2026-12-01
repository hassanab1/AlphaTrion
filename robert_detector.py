import os
import ctypes
import re

# Fix for Intel MKL symbol error on Linux/Windows
try:
      ctypes.CDLL('libmkl_rt.so', mode=ctypes.RTLD_GLOBAL)
except:
      try:
            ctypes.CDLL('libmkl_rt.dll', mode=ctypes.RTLD_GLOBAL)
      except:
            pass

os.environ["KMP_DUPLICATE_LIB_OK"] = "TRUE"

import torch
from transformers import RobertaForSequenceClassification, RobertaTokenizer

# Set up paths dynamically to look for the downloaded weights folder
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
MODEL_PATH = BASE_DIR  # Force it to look at the current folder directly

print("--- RoBERTa Job Scam Detector Loading ---")

try:
      # Use GPU if available, else CPU
      device = torch.device("cuda" if torch.cuda.is_available() else "cpu")
      
      # Load the newly trained RoBERTa weights from your local folder
      model = RobertaForSequenceClassification.from_pretrained(MODEL_PATH).to(device)
      tokenizer = RobertaTokenizer.from_pretrained(MODEL_PATH)
      
      model.eval()
      print("System Ready (Using RoBERTa Engine).\n")
except Exception as e:
      print(f"Error loading model assets from '{MODEL_PATH}': {e}")
      print("Make sure you unzipped and placed the 'roberta_final_weights' folder here.")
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

            # Preprocessing: Masking phone numbers to keep context clear
            clean_text = re.sub(r'(\+92|92|0)?[ \-]*3[0-9]{2}[ \-]*[0-9]{7}', '[PHONE]', str(user_input)).strip()
            
            # Tokenize (Using RoBERTa's specific configuration parameters)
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