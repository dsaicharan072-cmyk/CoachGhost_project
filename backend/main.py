from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import StreamingResponse
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel
from typing import Optional
import asyncio
import json
import os
from pathlib import Path
from dotenv import load_dotenv

from agents.crew import run_scouting_crew
from agents.memory import OpponentMemory

load_dotenv()

app = FastAPI(title="CoachGhost API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

memory = OpponentMemory()


class ScoutRequest(BaseModel):
    team_name: str
    sport: str
    video_urls: list[str]
    our_team_name: Optional[str] = "Our Team"
    notes: Optional[str] = ""


class HistoryRequest(BaseModel):
    team_name: str


@app.get("/api/health")
def health():
    return {"status": "CoachGhost is alive", "version": "1.0.0"}


@app.post("/scout/stream")
async def scout_stream(req: ScoutRequest):
    """Stream scouting report generation via SSE."""

    async def event_generator():
        try:
            past_data = memory.get_opponent(req.team_name)

            async for chunk in run_scouting_crew(
                team_name=req.team_name,
                sport=req.sport,
                video_urls=req.video_urls,
                our_team_name=req.our_team_name,
                notes=req.notes,
                past_data=past_data,
            ):
                yield f"data: {json.dumps(chunk)}\n\n"
                await asyncio.sleep(0.01)

            memory.save_opponent(req.team_name, req.sport, req.video_urls)
            yield f"data: {json.dumps({'type': 'done'})}\n\n"

        except Exception as e:
            yield f"data: {json.dumps({'type': 'error', 'message': str(e)})}\n\n"

    return StreamingResponse(
        event_generator(),
        media_type="text/event-stream",
        headers={
            "Cache-Control": "no-cache",
            "X-Accel-Buffering": "no",
        },
    )


@app.get("/history/{team_name}")
def get_history(team_name: str):
    data = memory.get_opponent(team_name)
    if not data:
        raise HTTPException(status_code=404, detail="No history for this team")
    return data


@app.get("/opponents")
def list_opponents():
    return memory.list_all()


@app.delete("/history/{team_name}")
def delete_history(team_name: str):
    memory.delete_opponent(team_name)
    return {"status": "deleted"}


# In production Render builds the Vite app before starting FastAPI. Mounting
# that build last keeps all API routes above available under the same origin.
frontend_dist = Path(__file__).resolve().parents[1] / "frontend" / "dist"
if frontend_dist.exists():
    app.mount("/", StaticFiles(directory=frontend_dist, html=True), name="frontend")
