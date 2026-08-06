"""
Opponent memory — persists scouting history using a local JSON store.
No paid API needed — uses local file storage only.
"""

import json
from datetime import datetime
from pathlib import Path

MEMORY_FILE = Path(__file__).parent.parent / "data" / "opponent_memory.json"


def _load_db() -> dict:
    MEMORY_FILE.parent.mkdir(parents=True, exist_ok=True)
    if MEMORY_FILE.exists():
        with open(MEMORY_FILE) as f:
            return json.load(f)
    return {}


def _save_db(db: dict):
    MEMORY_FILE.parent.mkdir(parents=True, exist_ok=True)
    with open(MEMORY_FILE, "w") as f:
        json.dump(db, f, indent=2)


class OpponentMemory:
    def get_opponent(self, team_name: str) -> dict | None:
        db = _load_db()
        return db.get(team_name.lower().strip())

    def save_opponent(self, team_name: str, sport: str, video_urls: list[str]):
        db = _load_db()
        key = team_name.lower().strip()
        entry = db.get(key, {"team_name": team_name, "sport": sport, "sessions": []})
        entry["sessions"].append({
            "date": datetime.now().isoformat(),
            "video_count": len(video_urls),
        })
        entry["last_scouted"] = datetime.now().isoformat()
        db[key] = entry
        _save_db(db)

    def delete_opponent(self, team_name: str):
        db = _load_db()
        db.pop(team_name.lower().strip(), None)
        _save_db(db)

    def list_all(self) -> list[dict]:
        db = _load_db()
        return [
            {"team_name": v["team_name"], "sport": v.get("sport", ""), "last_scouted": v.get("last_scouted", "")}
            for v in db.values()
        ]
