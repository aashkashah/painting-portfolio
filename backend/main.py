import json
from pathlib import Path

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import FileResponse
from fastapi.staticfiles import StaticFiles

BASE_DIR = Path(__file__).parent
IMAGES_DIR = BASE_DIR / "images"
PAINTINGS_FILE = BASE_DIR / "paintings.json"

app = FastAPI(title="Painting Portfolio API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_methods=["GET"],
    allow_headers=["*"],
)

app.mount("/images", StaticFiles(directory=IMAGES_DIR), name="images")


def load_paintings() -> list[dict]:
    with open(PAINTINGS_FILE) as f:
        return json.load(f)


@app.get("/paintings")
def get_paintings():
    return load_paintings()


@app.get("/paintings/{painting_id}")
def get_painting(painting_id: str):
    paintings = load_paintings()
    match = next((p for p in paintings if p["id"] == painting_id), None)
    if match is None:
        raise HTTPException(status_code=404, detail="Painting not found")
    return match
