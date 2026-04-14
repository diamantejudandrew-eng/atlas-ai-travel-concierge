# ATLAS — AI Travel Concierge
> Built by **Arko Automation** · Powered by Groq AI (Llama 3.3 70B)

An AI-powered travel itinerary generator. Describe any destination and travel style — ATLAS generates a beautiful, personalized day-by-day travel plan in seconds.

**[Portfolio](https://github.com/diamantejudandrew-eng)** · **[Contact](mailto:diamantejudandrew@gmail.com)** · **[🚀 Live Demo](https://atlas-ai-travel-concierge.onrender.com)**

---

[![Deploy to Render](https://render.com/images/deploy-to-render-button.svg)](https://render.com/deploy?repo=https://github.com/diamantejudandrew-eng/atlas-ai-travel-concierge)

![Status](https://img.shields.io/badge/Status-Live-brightgreen?style=flat-square)
![Node](https://img.shields.io/badge/Node.js-18+-339933?style=flat-square&logo=node.js&logoColor=white)
![Groq](https://img.shields.io/badge/Groq-Llama%203.3%2070B-orange?style=flat-square)
![License](https://img.shields.io/badge/License-MIT-blue?style=flat-square)

---

## What It Does

ATLAS takes a natural language travel request — like *"A 7-day solo trip to Kyoto focused on temples and local food"* — and instantly returns:

- A day-by-day itinerary (morning / afternoon / evening)
- Thematic titles and highlights for each day
- Must-try foods and local experiences
- Practical insider tips
- Best season to visit

---

## Tech Stack

| Layer | Technology |
|---|---|
| **Frontend** | Vanilla HTML, CSS, JavaScript (no frameworks) |
| **Backend** | Node.js + Express |
| **AI Model** | Llama 3.3 70B via Groq API |
| **Design** | Cormorant Garamond + DM Sans, dark luxury editorial UI |
| **Deployment** | Runs locally, deployable to Render / Railway / Vercel |

---

## Key Features

- **Prompt engineering** — Structured system prompt that reliably returns clean JSON for rendering
- **Secure API proxy** — API key stays on the server, never exposed to the browser
- **Accordion UI** — Day-by-day itinerary with expandable morning/afternoon/evening sections
- **Travel style selector** — Cultural, Adventure, Food & Wine, Relaxation, Nature, Urban
- **Duration selector** — 3, 5, 7, or 10-day itineraries
- **Fully responsive** — Works on mobile and desktop
- **Luxury editorial design** — Custom dark theme, grain texture, animated grid background

---

## Project Structure

```
atlas/
├── server.js          ← Express backend (Groq API proxy)
├── package.json       ← Dependencies
├── .env.example       ← Environment variable template
└── public/
    └── index.html     ← Full frontend (single-page app)
```

---

## Getting Started

### Prerequisites
- Node.js 18+ — https://nodejs.org
- A free Groq API key — https://console.groq.com

### Installation

```bash
# 1. Clone the repo
git clone https://github.com/diamantejudandrew-eng/atlas-ai-travel-concierge.git
cd atlas-ai-travel-concierge

# 2. Install dependencies
npm install

# 3. Set up environment variables
cp .env.example .env
# Open .env and add your Groq API key
```

### Configuration

Open `.env` and fill in your key:

```env
GROQ_API_KEY=gsk_your_free_groq_key_here
PORT=3000
```

### Run

```bash
npm start
```

Open **http://localhost:3000** in your browser.

---

## How the AI Integration Works

The frontend sends the user's travel request to `/api/generate`. The Express server builds a structured system prompt that instructs the model to return a strict JSON schema, then forwards the request to the Groq API.

```
User Input
    ↓
Frontend (index.html)
    ↓  POST /api/generate
Express Server (server.js)
    ↓  Groq API call (Llama 3.3 70B)
AI Response (JSON)
    ↓
Rendered itinerary cards
```

The system prompt enforces a specific JSON structure so the frontend can reliably parse and render the output — a key part of making AI outputs production-ready.

---

## About Arko Automation

ATLAS is a sample project built under the **Arko Automation** brand — focused on building practical, AI-powered tools and workflow automation systems using Claude, Groq, Make.com, n8n, and Power Automate.

---

## License

MIT — free to use, modify, and deploy.
