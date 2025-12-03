from fastapi import FastAPI         # used to create the API server.
from pydantic import BaseModel      # used to define input data format (JSON schema).
from joblib import load             # used to load the saved model & vectorizer.
import numpy as np                  # used for softmax calculations for confidence score.

# Load model + vectorizer
model = load("sentiment_model.pkl")
vectorizer = load("tfidf_vectorizer.pkl")

app = FastAPI()         # Creates a FastAPI instance. This becomes the main API server.

class TextData(BaseModel):      # Defines that API POST request must contain:
    text: str                   # json: { "text": "some sentence"}
                                # Ensures validation and type-checking.

# Map numerical output -> label
label_map = {
    0: "Negative",
    1: "Positive",
    2: "Neutral"
}

@app.post("/predict_sentiment")         # Creates a POST API route at: http://localhost:8000/predict_sentiment
def predict_sentiment(data: TextData):  # It expects JSON data of type TextData.

    text = [data.text]  # Wraps input text inside a list → required because vectorizer expects a list of sentences

    # Vectorize
    text_vec = vectorizer.transform(text)   # Converts raw text into TF-IDF features.

    # Class prediction
    prediction = int(model.predict(text_vec)[0])    # Model predicts label → e.g. 1
                                                    # .predict() returns an array → extract first value. Convert to int.

    # Since LinearSVC has no predict_proba → compute pseudo confidence
    decision = model.decision_function(text_vec)    # Returns raw decision margins of SVM.
    if decision.ndim == 1:
        # binary fallback (not needed since you have 3-class)
        confidence = float(abs(decision[0]) / 10)
    else:
        # Convert decision scores → softmax-like probabilities
        exp_scores = np.exp(decision)
        probs = exp_scores / np.sum(exp_scores)
        confidence = float(np.max(probs) * 100) #Takes the highest probability as confidence.

    return {
        "text": data.text,
        "sentiment_label": label_map[prediction],
        "sentiment_score": prediction,
        "confidence": round(confidence, 2)
    }



# | Step | What Happens                     |
# | ---- | -------------------------------- |
# | 1    | Load model & vectorizer          |
# | 2    | Receive JSON `{ "text": "..." }` |
# | 3    | Convert text → TF-IDF vector     |
# | 4    | Model predicts sentiment         |
# | 5    | Compute pseudo-confidence        |
# | 6    | Return result in JSON            |

# RUN COMMANDS: 
#   .\my_ml_env\Scripts\activate
#   uvicorn prediction_api:app --reload --port 8000