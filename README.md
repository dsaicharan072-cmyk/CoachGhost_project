# CoachGhost 👻
### AI-Powered Opponent Scouting for Amateur & Semi-Pro Sports

> Paste a YouTube link. Get a locker-room ready scouting report in 90 seconds.

---

## What It Does

CoachGhost runs a **4-agent AI crew** that watches your opponent's match footage and produces
a complete tactical scouting report — the kind professional clubs pay thousands for.

### The Agent Pipeline

```
Video URL(s)
    │
    ▼
[Agent 1] Video Scout       ← Gemini 1.5 Flash    (video understanding)
    │  raw tactical events
    ▼
[Agent 2] Pattern Analyst   ← Claude 3.5 Haiku    (pattern recognition)
    │  non-obvious weaknesses
    ▼
[Agent 3] Tactical Writer   ← Claude 3.5 Sonnet   (streamed report)
    │  human-readable report
    ▼
[Agent 4] HF Validator      ← BART-large-MNLI     (quality scoring)
    │
    ▼
Scouting Report (streamed live to UI)
```

LangChain memory stores opponent history across sessions for longitudinal analysis.

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Agent orchestration | Custom async pipeline (CrewAI-inspired) |
| Video analysis | Google Gemini 1.5 Flash API |
| Pattern analysis | Anthropic Claude 3.5 Haiku |
| Report writing | Anthropic Claude 3.5 Sonnet (streaming) |
| Quality scoring | HuggingFace BART-large-MNLI |
| Memory | LangChain ConversationSummaryMemory + local JSON |
| Backend | FastAPI + SSE streaming |
| Frontend | React + Vite |

---

## Setup

### 1. Clone and install backend

```bash
cd backend
cp .env.example .env
# Fill in ANTHROPIC_API_KEY and GEMINI_API_KEY

pip install -r requirements.txt
uvicorn main:app --reload --port 8000
```

### 2. Install and run frontend

```bash
cd frontend
npm install
npm run dev
# Opens at http://localhost:5173
```

### 3. Get your free API keys

| Service | Free tier | Link |
|---------|-----------|------|
| Anthropic Claude | $5 free credit | console.anthropic.com |
| Google Gemini | Free tier available | aistudio.google.com |
| HuggingFace | Inference API free tier | huggingface.co |

---

## How to Use

1. Enter the **opponent team name** and your sport
2. Paste 1-2 **YouTube links** of their recent matches
3. Click **Run scouting crew**
4. Watch 4 AI agents work in real-time
5. Get a **complete scouting report** with:
   - Formation & pressing style
   - Top 5 vulnerabilities to exploit
   - Key player to neutralise
   - Set piece threats
   - 3 concrete tactical instructions
   - Confidence score
6. **Download** as Markdown for your coaching staff

---

## Project Structure

```
coachghost/
├── backend/
│   ├── main.py              # FastAPI app + SSE endpoints
│   ├── agents/
│   │   ├── crew.py          # 4-agent orchestration
│   │   └── memory.py        # LangChain + JSON memory
│   ├── data/                # Opponent history (auto-created)
│   ├── requirements.txt
│   └── .env.example
└── frontend/
    ├── src/
    │   ├── App.jsx           # Main layout
    │   ├── components/
    │   │   ├── ScoutForm.jsx      # Input form
    │   │   ├── AgentTimeline.jsx  # Live agent progress
    │   │   └── ReportViewer.jsx   # Streamed report + stats
    │   └── hooks/
    │       └── useScoutStream.js  # SSE stream hook
    └── package.json
```

---

## Hackathon Pitch

**The problem:** Every amateur coach shows up to a match hoping for the best.
Professional clubs spend £500–£5000 per scouting report.

**The solution:** CoachGhost democratises professional-grade scouting.
Any coach with a YouTube link gets the same intelligence as a Premier League analyst.

**Why now:** Gemini's native video understanding + Claude's tactical reasoning =
the first time this is actually possible at near-zero cost.

**Revenue model:** £9/month per coach. 500k coaches in the UK alone.

---

Built with ❤️ at hackathon speed.
