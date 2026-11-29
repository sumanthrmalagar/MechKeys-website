#!/usr/bin/env python3
"""Generate the dark variant of the project's signal-path diagram.

The source SVG is the one shipped with the app (Paper palette). This keeps the
same diagram and swaps its surface and ink colors for the website dark theme.
"""

from __future__ import annotations

import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "public" / "images" / "signal-path.svg"
DEST = ROOT / "public" / "images" / "signal-path-dark.svg"

REPLACEMENTS = {
    "#f4efe6": "#17120e",  # canvas
    "#fffbf4": "#241d17",  # node fill
    "#c9bda9": "#4a3c31",  # node stroke
    "#2b2621": "#f2eadf",  # primary text
    "#6b6258": "#b9aa98",  # muted text / arrows
    "#a94f2c": "#e08a62",  # rust accent
    "rgba(43,38,33,0.02)": "rgba(242,234,223,0.03)",
    "rgba(43,38,33,0.14)": "rgba(242,234,223,0.16)",
    "rgba(169,79,44,0.08)": "rgba(224,138,98,0.12)",
}


def main() -> None:
    if not SRC.is_file():
        sys.exit(f"Missing source diagram: {SRC}")

    source = SRC.read_text(encoding="utf-8")
    dark = source
    for old, new in REPLACEMENTS.items():
        dark = dark.replace(old, new)

    if dark == source:
        sys.exit("No color replacements were applied; check the source palette.")

    DEST.write_text(dark, encoding="utf-8")
    print(f"Wrote {DEST}")


if __name__ == "__main__":
    main()
