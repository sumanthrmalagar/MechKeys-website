#!/usr/bin/env python3
"""Verify the production keyboard data, pack data, and public audio stay in sync."""

from __future__ import annotations

import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
KEYBOARD = ROOT / "src" / "data" / "keyboard.ts"
PACKS = ROOT / "src" / "data" / "packs.ts"
AUDIO = ROOT / "public" / "audio"
IMAGES = ROOT / "public" / "images"

keys = re.findall(r"code: '([^']+)'", KEYBOARD.read_text(encoding="utf-8"))
packs = re.findall(r"^    id: '([^']+)'", PACKS.read_text(encoding="utf-8"), re.M)

problems: list[str] = []

if len(keys) != len(set(keys)):
    problems.append("Duplicate key codes in keyboard.ts")
if not packs:
    problems.append("No pack ids found in packs.ts")

for pack in packs:
    folder = AUDIO / pack
    files = {file.stem for file in folder.glob("*.mp3")}
    for code in keys:
        if code not in files:
            problems.append(f"missing audio: {pack}/{code}.mp3")
    for extra in sorted(files - set(keys)):
        problems.append(f"extra audio: {pack}/{extra}.mp3")

expected_images = {
    "settings-sound-pack.png",
    "pack-manager.png",
    "categories.png",
    "automation.png",
    "signal-path.svg",
    "signal-path-dark.svg",
}
for image in expected_images:
    if not (IMAGES / image).is_file():
        problems.append(f"missing image: images/{image}")

print(f"Keys: {len(keys)} · Packs: {len(packs)} · Audio pairs: {len(packs) * len(keys)}")
print(f"Images: {len(expected_images)} checked")
if problems:
    print(f"FAIL ({len(problems)})")
    for problem in problems[:30]:
        print(f"  ! {problem}")
    sys.exit(1)
print("OK")
