

# 🚀 PLYM Games – Product Status Dashboard (Full Stack Clone)

A **full-stack functional clone** of the PLYM Games – Gaming Café OS coming-soon/product status dashboard.
This project was built as part of a **technical assessment** to demonstrate **frontend, backend, API integration, and system design skills**.

---

## 📌 Project Overview

This application is **not a real gaming platform.
It is a product preview / coming-soon dashboard designed to:

* Display build progress of a product
* Show planned features and their readiness
* Collect early access emails
* Present a clean, modern startup-style UI

The UI is inspired by the provided reference image and implemented with **dynamic data from backend APIs**.

---

## 🧠 Key Features

* 🎨 Pixel-close UI clone using Tailwind CSS & glassmorphism
* 📊 Live build status with progress bar
* 🧩 Dynamic feature cards loaded from backend
* 📩 Early access email collection (stored in MongoDB)
* 🔗 REST API integration between frontend & backend

---

## 🛠 Tech Stack

### Frontend

* HTML
* Tailwind CSS
* Vanilla JavaScript (Fetch API)

### Backend

* Node.js
* Express.js

### Database

* MongoDB (MongoDB Atlas)

---

## 📂 Project Structure

```
plym-games-clone/
│
├── frontend/
│   └── index.html        # Single-file frontend UI
│
├── backend/
│   ├── server.js         # Express server
│   ├── models/
│   │   ├── Feature.js
│   │   ├── BuildStatus.js
│   │   └── EarlyAccess.js
│   └── .env
│
└── README.md
```

---

## 🔌 API Endpoints

### 1️⃣ Get Build Status

```
GET /api/status
```

Response

```json
{
  "progress": 82,
  "buildState": "Under Development"
}
```

---

### 2️⃣ Get Feature Cards

```
GET /api/features
```

Response

```json
[
  {
    "title": "Café Owners",
    "description": "Live insights, revenue & systems",
    "status": "Launching soon"
  },
  {
    "title": "Players",
    "description": "Discover & book gaming cafés",
    "status": "Beta queue"
  }
]
```

---

### 3️⃣ Join Early Access

```
POST /api/early-access
```

Request Body

```json
{
  "email": "user@example.com"
}
```

Response

```json
{
  "message": "You have joined the early access list"
}
```

---

## ▶️ How to Run Locally

### Backend Setup

```bash
cd backend
npm install
node server.js
```

Create a `.env` file:

```env
MONGO_URI=your_mongodb_connection_string
PORT=5000
```

---

### Frontend Setup

* Open `frontend/index.html` in browser
  OR
* Use Live Server extension in VS Code

> Ensure backend is running on `http://localhost:5000`

---

## 🧩 System Flow (Simple Explanation)

1. Frontend loads the page
2. Fetches build status & features from backend APIs
3. Backend retrieves data from MongoDB
4. UI updates dynamically
5. User submits email → backend saves it to database

---

## 🎯 Why This Project

This project demonstrates:

* Understanding of full-stack architecture
* Clean separation of frontend & backend
* REST API usage
* UI implementation based on a design reference
* Interview-ready coding and documentation

---

## 👩‍💻 Author

Kanchi Akshitha
Full Stack Developer (MERN)
Technical Assessment Submission

