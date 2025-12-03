import React, { useState } from "react";
import axios from "axios";
import { BrowserRouter as Router, Route, Routes, Link } from 'react-router-dom'; 
import History from './History'; 
import "./App.css";

const API_URL = `${process.env.REACT_APP_API_URL}/analyze`;

// Component for the main Analysis Page
const AnalysisPage = ({ inputText, setInputText, prediction, setPrediction, loading, setLoading, error, setError }) => {
    const analyzeText = async () => {
        if (!inputText.trim()) {
          setError("Please enter text.");
          return;
        }
    
        setLoading(true);
        setError("");
        setPrediction(null);
    
        try {
          const res = await axios.post(API_URL, { text: inputText });
          setPrediction(res.data);
        } catch (err) {
          console.error(err);
          setError("Failed to connect or ML analysis failed. Ensure all servers are running.");
        } finally {
          setLoading(false);
        }
    };

    const getSentimentClassName = (label) => {
        if (label === 'Positive') return 'sentiment-positive';
        if (label === 'Negative') return 'sentiment-negative';
        return '';
    };

    return (
        <>
            <div className="logo-container">
                <span className="logo-text">SM</span>
            </div>
            <Link to="/history" className="history-link">View History →</Link> {/* NEW HISTORY LINK */}
            
            <h1>
                Sentiment Analyzer <span role="img" aria-label="robot" className="emoji">🤖</span>
            </h1>

            <textarea
                rows="5"
                value={inputText}
                placeholder="Type your text here…"
                onChange={(e) => setInputText(e.target.value)}
            />

            <button onClick={analyzeText} disabled={loading || !inputText.trim()}>
                {loading ? "Analyzing..." : "Analyze"}
            </button>

            {error && <p className="error-message">{error}</p>}

            {prediction && (
                <div className="result-box">
                    <h2>Result</h2>
                    <p>
                        Sentiment:{" "}
                        <span className={getSentimentClassName(prediction.sentiment_label)}>
                            {prediction.sentiment_label}
                        </span>
                    </p>
                    <p>Confidence: <strong>{prediction.confidence}%</strong></p>
                    <p className="analyzed-text">
                        <i>"{prediction.text}"</i>
                    </p>
                </div>
            )}
        </>
    );
};


// Main App Component with Router
function App() {
    const [inputText, setInputText] = useState("");
    const [prediction, setPrediction] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    return (
        <Router>
            <div className="App">
                <Routes>
                    <Route 
                        path="/" 
                        element={
                            <AnalysisPage 
                                inputText={inputText} setInputText={setInputText}
                                prediction={prediction} setPrediction={setPrediction}
                                loading={loading} setLoading={setLoading}
                                error={error} setError={setError}
                            />
                        } 
                    />
                    <Route path="/history" element={<History />} />
                </Routes>
            </div>
        </Router>
    );
}

export default App;

// RUN COMMAND:
// npm start