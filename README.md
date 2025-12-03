# 🧠 Sentiment Analyzer: SentiDex

![Python](https://img.shields.io/badge/Python-3776AB?style=for-the-badge&logo=python&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=node.js&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

## 🌟 Project Overview

**SentiDex** is an end-to-end sentiment analysis application built with a **Microservice Architecture** hosted entirely on the cloud. It accepts user text input, analyzes its sentiment (Positive, Negative, or Neutral) using a dedicated **Python ML model**, and persists the results in a MongoDB database.

### Key Features & Technical Highlights

* **Microservices Design:** Separates the **Node.js/Express API Gateway** from the specialized **Python/FastAPI ML Service** in a unified **monorepo**.
* **Full-Stack Development:** Implements a complete solution from the React frontend to the MongoDB backend.
* **DevOps & Containerization:** Ensured consistent deployment across different services (Node.js and Python) using fixed dependency versions and successfully troubleshooting environment inconsistencies on Render.
* **Asynchronous Communication:** The API Gateway uses `axios` to asynchronously communicate with the ML Service, optimizing response times.
* **Data Persistence:** Stores analysis history using **Mongoose** (MongoDB Object Data Modeling).

---

## ⚙️ Architecture & Tech Stack

This project demonstrates a clear separation of concerns across multiple language ecosystems. 

### Technology Stack

| Layer | Technology | Purpose |
| :--- | :--- | :--- |
| **Frontend** | **React.js** | Interactive UI and client-side routing. |
| **API Gateway** | **Node.js, Express.js** | Central entry point, routing, database access, and ML service orchestration. |
| **ML Service** | **Python, FastAPI, Scikit-learn** | High-performance model serving for sentiment prediction. |
| **Database** | **MongoDB Atlas** | Cloud-hosted, NoSQL database for analysis history. |
| **Deployment** | **Render, Docker** | Production deployment and environment management. |
