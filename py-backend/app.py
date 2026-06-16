from __future__ import annotations

import os
from typing import Any

try:
    from dotenv import load_dotenv
except ImportError:
    def load_dotenv():
        pass

try:
    from fastapi import FastAPI
    from starlette.middleware.cors import CORSMiddleware
except ImportError:
    raise ImportError("FastAPI and Starlette are required. Install with: pip install fastapi starlette")

from db import fetch_all, execute


load_dotenv()

app = FastAPI(title="Portfolio API (FastAPI)")

CLIENT_ORIGIN = os.getenv("CLIENT_ORIGIN", "http://localhost:5173")

app.add_middleware(
    CORSMiddleware,
    allow_origins=[CLIENT_ORIGIN],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/api/health")
def health() -> dict[str, Any]:
    try:
        fetch_all("SELECT 1 AS ok")
        return {"ok": True, "db": {"connected": True}}
    except Exception as e:
        return {
            "ok": False,
            "db": {"connected": False, "error": "DB connection failed"},
        }


@app.get("/api/projects")
def get_projects() -> list[dict[str, Any]]:
    return fetch_all(
        """
        SELECT id, title, description, technologies, image_url, github_link, live_link
        FROM projects
        ORDER BY created_at DESC
        """
    )


@app.get("/api/skills")
def get_skills() -> list[dict[str, Any]]:
    return fetch_all(
        """
        SELECT id, skill_name, level, category
        FROM skills
        ORDER BY category ASC, skill_name ASC
        """
    )


@app.post("/api/contact")
def post_contact(payload: dict[str, Any]) -> dict[str, Any]:
    name = payload.get("name")
    email = payload.get("email")
    subject = payload.get("subject")
    message = payload.get("message")

    if not name or not email or not subject or not message:
        # FastAPI will return 200 unless we raise; keep behavior explicit
        return {"error": "Missing required fields"}

    last_id = execute(
        """
        INSERT INTO messages (name, email, subject, message)
        VALUES (%s, %s, %s, %s)
        """,
        (name, email, subject, message),
    )

    return {"id": last_id}

