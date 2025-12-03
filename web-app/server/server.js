const express = require('express');     // creates the backend server.
const axios = require('axios');        // used to call your FastAPI ML API.
const cors = require('cors');           // allows your frontend (React) to access this backend without blocking.
const mongoose = require('mongoose');
require('dotenv').config(); 

const app = express();          // Creates an express application.
const PORT = process.env.PORT;

const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/sentiment_history';           
const ML_SERVICE_URL = process.env.ML_API_URL || "http://127.0.0.1:8000/predict_sentiment"; 

// --- Database Connection ---
mongoose.connect(MONGO_URI)
  .then(() => console.log('MongoDB connection successful!'))
  .catch(err => console.error('MongoDB connection error:', err));

// --- Data Schema ---
const AnalysisSchema = new mongoose.Schema({
    text: { type: String, required: true },
    sentiment_label: { type: String, required: true },
    sentiment_score: { type: Number, required: true },
    confidence: { type: Number, required: true },
    timestamp: { type: Date, default: Date.now }
});

const Analysis = mongoose.model('Analysis', AnalysisSchema);


// Middleware
app.use(cors());            // Allows requests from your React frontend (browser).
app.use(express.json());    // Parses JSON body (e.g. { "text": "hello" }).

// --- 1. Analysis Endpoint (Save History) ---
app.post('/api/analyze', async (req, res) => {      // Your React frontend will send text to this URL.
    const { text } = req.body;          // Reads the "text" sent by frontend.

    if (!text) {
        return res.status(400).json({ error: 'Text input is required.' });
    }

    try {
        // 1. Call Python ML Service
        const mlResponse = await axios.post(ML_SERVICE_URL, { text });      // This makes Express act like a gateway / middleware.
        const analysisData = mlResponse.data;

        // 2. Save result to MongoDB
        const newAnalysis = new Analysis(analysisData);
        await newAnalysis.save();
        console.log('Analysis saved to DB:', analysisData.text.substring(0, 30) + '...');

        // 3. Respond to the React client
        res.json(analysisData);
    } catch (error) {
        console.error('Error in /api/analyze:', error.message);
        res.status(503).json({ 
            error: 'Service Unavailable. Check if ML service and MongoDB are running.',
            detail: error.message
        });
    }
});

// --- 2. History Endpoint (Fetch History) ---
app.get('/api/history', async (req, res) => {
    try {
        // Fetch all analysis records, sorted by timestamp descending (newest first)
        const history = await Analysis.find().sort({ timestamp: -1 });
        res.json(history);
    } catch (error) {
        console.error('Error fetching history:', error.message);
        res.status(500).json({ error: 'Could not retrieve analysis history.' });
    }
});

// Starts Express server.
app.listen(PORT, () => {
    console.log(`Express server running on http://localhost:${PORT}`);
});

// RUN COMMANDS:(inside M:\Resume project\fullstack-ml-project\web-app\server)
// node server.js
