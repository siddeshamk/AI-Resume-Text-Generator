import json
import os

DB_FILE = "app/database/history.json"

os.makedirs("app/database", exist_ok=True)

if not os.path.exists(DB_FILE):
    with open(DB_FILE, "w") as f:
        json.dump([], f)


def load_history():
    with open(DB_FILE, "r") as f:
        return json.load(f)


def save_history(data):
    with open(DB_FILE, "w") as f:
        json.dump(data, f, indent=4)