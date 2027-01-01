"""Generate a fresh route challenge using the browser's path finder."""

import json
from datetime import date
from pathlib import Path
from subprocess import check_output


def update(day: date):
    script = Path(__file__).with_name("build-level.js")
    raw = check_output(["node", script, day.isoformat()], encoding="utf-8")
    level = json.loads(raw)
    source = "const challenge = " + json.dumps(level, indent=2) + ";\n"
    source += "if (typeof module !== 'undefined') module.exports = challenge;\n"
    Path("level.js").write_bytes(source.encode())
    return ["level.js"], f"Set a {level['target']}-point route challenge across {level['walls']} blocked tiles"


if __name__ == "__main__":
    update(date.today())
