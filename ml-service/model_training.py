import pandas as pd             # deals with CSV files
import re                       # for regex-based text cleaning.
import string                   # contains punctuation characters.
from sklearn.model_selection import train_test_split                # splits data into training/testing.
from sklearn.feature_extraction.text import TfidfVectorizer         # converts text to numerical form using TF-IDF.
from sklearn.svm import LinearSVC                                   # SVM classifier commonly used for text classification (fast + accurate).
from sklearn.metrics import accuracy_score, classification_report   # evaluation metrics.
from joblib import dump                                             # to save the trained model to a file.
import os                       # for file operations

DATA_FILE = "twitter_training.csv"              # Sets the dataset file name.

print("\n1. Loading CSV dataset...")

df = pd.read_csv(DATA_FILE, header=None)        # Reads the CSV file.
df.columns = ["id", "category", "sentiment", "text"]    # manually assigned column headers since it was not there in dataset

# Remove duplicates (improves accuracy!)
df.drop_duplicates(subset=["text"], inplace=True)   # Removes repeated tweets. Helps reduce noise and improves accuracy.

label_map = {"Positive": 1, "Negative": 0, "Neutral": 2}   
df["sentiment"] = df["sentiment"].map(label_map)    # Converts categories into numerical labels.
df.dropna(subset=["sentiment"], inplace=True)       # Removes rows where sentiment was not recognized (NaN).


# ------------------------------------------------
# Improved Text Cleaning
# ------------------------------------------------
def clean_text(text):
    text = str(text).lower() # str -> Converts to string → ensures no errors & .lower() → makes text case-insensitive.
    text = re.sub(r"http\S+", "", text) # Remove URLs → "http...."
    text = re.sub(r"[@#]\S+", "", text) # Remove mentions & hashtags → @user, #topic
    text = re.sub(r"\d+", "", text)                     # remove numbers
    text = re.sub(r"(.)\1{2,}", r"\1\1", text)          # reduceoooo → reduce
    text = text.translate(str.maketrans("", "", string.punctuation))    # Remove punctuation → . , ? !
    text = re.sub(r"\s+", " ", text).strip()    # Replace multiple spaces with a single space.
    return text

df["text"] = df["text"].apply(clean_text)   # Apply cleaning


# ------------------------------------------------
# Train-Test Split
# ------------------------------------------------
X = df["text"]
y = df["sentiment"]

X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.20, random_state=42, stratify=y
)       # random_state=42 → ensures reproducibility. & stratify=y → maintains equal label distribution in train/test.

print("\n2. Vectorizing text with TF-IDF...")

vectorizer = TfidfVectorizer(
    stop_words="english",                           # stop_words="english" → removes common useless words.
    ngram_range=(1, 3),     # uni + bi + tri grams & unigram ("good"), bigram ("not good"), trigram ("i love this")
    max_features=60000      # limits vocabulary size.
)

X_train_vec = vectorizer.fit_transform(X_train)         # Fit vocabulary on train data.
X_test_vec = vectorizer.transform(X_test)


# ------------------------------------------------
# USE LINEAR SVM (best for text)
# ------------------------------------------------
print("\n3. Training Linear SVM Classifier...")
#Creates a linear SVM model.
model = LinearSVC(
    C=1.2,           # stronger margin, balances margin width vs classification errors.
)

model.fit(X_train_vec, y_train) # Trains the model.


# ------------------------------------------------
# Evaluation
# ------------------------------------------------
print("\n4. Evaluating model...")

y_pred = model.predict(X_test_vec)

print("\nAccuracy:", accuracy_score(y_test, y_pred))
print("\nClassification Report:\n", classification_report(y_test, y_pred))


# ------------------------------------------------
# Save Model
# ------------------------------------------------
dump(model, "sentiment_model.pkl")      # Saves trained model.
dump(vectorizer, "tfidf_vectorizer.pkl")    # Saves TF-IDF vocabulary. These files will be used during deployment.

print("\nModel & Vectorizer Saved Successfully!")
