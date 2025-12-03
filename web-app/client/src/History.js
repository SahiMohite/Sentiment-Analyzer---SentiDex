import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css'; 

const API_HISTORY_URL = `${process.env.REACT_APP_API_URL}/history`;

const History = () => {
    const [history, setHistory] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchHistory = async () => {
            try {
                const response = await axios.get(API_HISTORY_URL);
                setHistory(response.data);
            } catch (err) {
                console.error(err);
                setError('Failed to load history. Check the Node.js server logs.');
            } finally {
                setLoading(false);
            }
        };
        fetchHistory();
    }, []);

    const formatTime = (dateString) => {
        return new Date(dateString).toLocaleString();
    };

    const getSentimentClassName = (label) => {
        // Match classes from App.css
        if (label === 'Positive') return 'sentiment-positive';
        if (label === 'Negative') return 'sentiment-negative';
        if (label === 'Neutral') return 'sentiment-neutral';
        return '';
    };

    return (
        <div className="App">
            <div className="logo-container">
                <span className="logo-text">SM</span>
            </div>
            <h1>Analysis History 📜</h1>
            
            <p><a href="/" className="back-link">← Analyze New Text</a></p>

            {loading && <p>Loading history...</p>}
            {error && <p className="error-message">{error}</p>}

            {history.length === 0 && !loading && !error && (
                <p>No analysis history found yet. Analyze some text first!</p>
            )}

            {history.length > 0 && (
                <div className="history-list">
                    {history.map((item, index) => (
                        <div key={item._id} className="result-box history-item">
                            <h3>Analysis #{history.length - index}</h3>
                            <p>
                                **Sentiment:** <span className={getSentimentClassName(item.sentiment_label)}>{item.sentiment_label}</span>
                            </p>
                            <p>
                                **Confidence:** {item.confidence}%
                            </p>
                            <p className="analyzed-text">
                                <cite>"{item.text.substring(0, 150)}{item.text.length > 150 ? '...' : ''}"</cite>
                            </p>
                            <small className="timestamp">Analyzed on: {formatTime(item.timestamp)}</small>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default History;