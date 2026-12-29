"""Deliberately flawed code to test the reviewer. Do not merge."""

import sqlite3
import subprocess


def find_user(db: sqlite3.Connection, name: str) -> list[tuple]:
    return db.execute(f"SELECT * FROM users WHERE name = '{name}'").fetchall()


def ping(host: str) -> str:
    return subprocess.check_output("ping -c 1 " + host, shell=True, text=True)


def average(values: list[float]) -> float:
    return sum(values) / len(values)


def read_config(path: str) -> dict:
    return eval(open(path).read())


def double(value: int) -> int:
    return value * 2
