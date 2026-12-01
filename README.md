# AlphaTrion -- Freelance Job Authenticity Verification Engine

**An AI-powered system designed to identify potentially fraudulent
freelance job postings using fine-tuned Transformer-based deep learning
models.**

AlphaTrion is a multi-model job authenticity verification system that
analyzes freelance job descriptions and predicts whether a listing is
legitimate or potentially fraudulent. It uses two fine-tuned Transformer
architectures, DistilBERT and RoBERTa, to perform text classification
and provide confidence-based predictions.

The project aims to help freelancers make more informed decisions and
recognize suspicious job opportunities before engaging with them.

## Key Features

-   **Dual AI Model Architecture:** Supports two independently
    fine-tuned Transformer models.
-   **DistilBERT Detection Engine:** Uses a lightweight Transformer
    architecture for job authenticity classification.
-   **RoBERTa Detection Engine:** Provides an alternative
    Transformer-based classification approach.
-   **Job Description Analysis:** Accepts job descriptions as text input
    for analysis.
-   **Confidence Score:** Returns a confidence percentage alongside the
    classification result.
-   **Interactive Web Interface:** Provides a React-based interface for
    submitting and analyzing job descriptions.
-   **Sample Job Listings:** Includes real, fake, and ambiguous sample
    descriptions for testing.
-   **Text Preprocessing:** Cleans and normalizes input text before
    model inference.

## Technology Stack

  Component             Technology
  --------------------- ---------------------------
  Frontend              React.js
  Frontend Build Tool   Vite
  Backend               Python, FastAPI
  Deep Learning         PyTorch
  NLP Framework         Hugging Face Transformers
  AI Models             DistilBERT & RoBERTa
  API Communication     REST API

## System Architecture

AlphaTrion follows a frontend-backend architecture:

1.  **User Input:** The user submits a freelance job description through
    the web interface.
2.  **Model Selection:** The user selects either DistilBERT or RoBERTa.
3.  **API Request:** The React frontend sends the input to the FastAPI
    backend.
4.  **Text Preprocessing:** The backend cleans and normalizes the
    submitted description.
5.  **Model Inference:** The selected fine-tuned Transformer model
    analyzes the text.
6.  **Classification:** The system determines whether the job appears
    real or fake.
7.  **Prediction Output:** The frontend displays the classification and
    confidence score.

## Project Structure

``` text
AlphaTrion/
│
├── backend_main.py
├── distilebert_detector.py
├── robert_detector.py
├── requirements.txt
├── .gitignore
│
└── frontend/
    ├── public/
    ├── src/
    │   ├── assets/
    │   ├── App.jsx
    │   ├── FreelanceJobChecker.jsx
    │   ├── App.css
    │   ├── index.css
    │   └── main.jsx
    │
    ├── package.json
    ├── package-lock.json
    └── vite.config.js
```

**Note:** The trained model weight directories are maintained separately
and are not included in this GitHub repository.

## AI Models

AlphaTrion integrates two fine-tuned Transformer models:

### 1. DistilBERT

A lightweight Transformer-based language model used for sequence
classification and freelance job authenticity detection.

### 2. RoBERTa

A Transformer-based language model used as an alternative classification
engine for analyzing freelance job descriptions.

Both models produce predictions using two classes:

-   **Real:** The job description is classified as legitimate.
-   **Fake:** The job description is classified as potentially
    fraudulent.

## Installation and Setup

### Prerequisites

-   Python 3.10 or later
-   Node.js and npm
-   Git
-   Trained model weight directories

### 1. Clone the Repository

``` bash
git clone https://github.com/hassanab1/AlphaTrion.git
cd AlphaTrion
```

### 2. Set Up the Python Environment

``` bash
python -m venv venv
```

Activate the environment on Windows:

``` bash
venv\Scripts\activate
```

Install backend dependencies:

``` bash
pip install -r requirements.txt
```

### 3. Add Trained Model Weights

Download the trained model directories and place them in the project
root.

The backend expects the following directory structure:

``` text
AlphaTrion/
│
├── distilBERT/
│   └── Model weights and tokenizer files
│
├── ReBERTa/
│   └── Model weights and tokenizer files
│
└── backend_main.py
```

### 4. Start the Backend

``` bash
uvicorn backend_main:app --reload
```

The backend will be available at:

``` text
http://127.0.0.1:8000
```

FastAPI documentation:

``` text
http://127.0.0.1:8000/docs
```

### 5. Set Up the Frontend

Open another terminal:

``` bash
cd frontend
npm install
```

Start the development server:

``` bash
npm run dev
```

The frontend will be available at:

``` text
http://localhost:5173
```

## API Endpoint

### POST `/predict`

Analyzes a submitted freelance job description using the selected model.

**Request Body:**

``` json
{
  "text": "Paste the freelance job description here",
  "model_type": "distilbert"
}
```

Supported model types:

-   `distilbert`
-   `roberta`

**Example Response:**

``` json
{
  "result": "This job appears to be REAL (Confidence: 95.5%).",
  "is_fake": false,
  "confidence": 95.5
}
```

The confidence value represents the selected model's predicted class
probability.

## Project Status

AlphaTrion is currently maintained as an academic Final Year Project
(FYP) prototype.

The source code is available in this repository, while the trained model
weights are stored separately.

## Future Improvements

-   Cloud deployment of the frontend and backend.
-   Integration with externally hosted model weights.
-   Improved model performance and evaluation.
-   Expanded testing with diverse freelance job descriptions.
-   Further development of job fraud detection capabilities.

## Author

**Hassan Abdurehman**

BS Artificial Intelligence

Hazara University

------------------------------------------------------------------------

*AlphaTrion -- Making Freelance Job Opportunities Safer Through
Artificial Intelligence.*
