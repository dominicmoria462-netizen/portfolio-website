from __future__ import annotations

import os
from contextlib import contextmanager
from typing import Iterator, Any

import mysql.connector
from dotenv import load_dotenv


load_dotenv()

DB_HOST = os.getenv("DB_HOST")
DB_PORT = int(os.getenv("DB_PORT", "3306"))
DB_USER = os.getenv("DB_USER")
DB_PASSWORD = os.getenv("DB_PASSWORD", "")
DB_NAME = os.getenv("DB_NAME")


def _require_env() -> None:
    missing = []
    for k, v in [
        ("DB_HOST", DB_HOST),
        ("DB_USER", DB_USER),
        ("DB_NAME", DB_NAME),
    ]:
        if not v:
            missing.append(k)
    if missing:
        raise RuntimeError(
            "Missing required environment variables: " + ", ".join(missing)
        )


@contextmanager
def get_conn() -> Iterator[Any]:
    _require_env()
    conn = mysql.connector.connect(
        host=DB_HOST,
        port=DB_PORT,
        user=DB_USER,
        password=DB_PASSWORD,
        database=DB_NAME,
        autocommit=True,
    )
    try:
        yield conn
    finally:
        try:
            conn.close()
        except Exception:
            pass


def fetch_all(query: str, params: tuple[Any, ...] = ()) -> list[dict[str, Any]]:
    with get_conn() as conn:
        cur = conn.cursor(dictionary=True)
        cur.execute(query, params)
        rows = cur.fetchall()
        cur.close()
        return list(rows)


def execute(query: str, params: tuple[Any, ...] = ()) -> int:
    with get_conn() as conn:
        cur = conn.cursor()
        cur.execute(query, params)
        last_id = cur.lastrowid
        cur.close()
        return int(last_id) if last_id is not None else 0

