#!/usr/bin/env python3
"""Normalize MechKeys pack audio for the website demo.

The website keyboard only needs one down-stroke sample per physical key.
This script maps every bundled pack (including category-only packs) onto the
same 62-key layout and writes preview/audio/<pack>/<Code>.wav so the browser
demo can stay dumb: one known URL per key, per pack.

Source: D:\\Projects\\MechKeys-public\\sounds\\packs (read-only)
Dest:   <website>\\preview\\audio
"""

from __future__ import annotations

import hashlib
import json
import shutil
from pathlib import Path

SRC = Path(r"D:\Projects\MechKeys-public\sounds\packs")
DEST = Path(__file__).resolve().parent.parent / "preview" / "audio"

# Physical keys shown on the 65% board, in layout order. Order matters: it
# gives fallback samples deterministic variety across the board.
KEYS = [
    "Escape", "Digit1", "Digit2", "Digit3", "Digit4", "Digit5", "Digit6",
    "Digit7", "Digit8", "Digit9", "Digit0", "Minus", "Equal", "Backspace",
    "Tab", "KeyQ", "KeyW", "KeyE", "KeyR", "KeyT", "KeyY", "KeyU", "KeyI",
    "KeyO", "KeyP", "BracketLeft", "BracketRight", "Backslash",
    "CapsLock", "KeyA", "KeyS", "KeyD", "KeyF", "KeyG", "KeyH", "KeyJ",
    "KeyK", "KeyL", "Semicolon", "Quote", "Enter",
    "ShiftLeft", "KeyZ", "KeyX", "KeyC", "KeyV", "KeyB", "KeyN", "KeyM",
    "Comma", "Period", "Slash", "ShiftRight", "ArrowUp",
    "ControlLeft", "MetaLeft", "AltLeft", "Space", "AltRight",
    "ArrowLeft", "ArrowDown", "ArrowRight",
]

SPECIAL = {
    "Space": ["Space.wav", "space.wav", "201.wav", "251.wav"],
    "Enter": ["Enter.wav", "enter.wav", "NumpadEnter.wav", "301.wav"],
    "Backspace": ["Backspace.wav", "backspace.wav", "Delete.wav", "401.wav"],
}

# Sensible same-family fallbacks before dropping to a regular key sample.
NEIGHBOUR = {
    "MetaLeft": ["ControlLeft.wav", "AltLeft.wav"],
    "MetaRight": ["ControlRight.wav", "ControlLeft.wav"],
    "AltRight": ["AltLeft.wav", "ControlLeft.wav"],
    "ShiftRight": ["ShiftLeft.wav"],
    "ShiftLeft": ["ShiftRight.wav"],
    "ControlLeft": ["AltLeft.wav"],
    "ArrowUp": ["ArrowDown.wav"],
    "ArrowDown": ["ArrowUp.wav"],
    "ArrowLeft": ["ArrowRight.wav"],
    "ArrowRight": ["ArrowLeft.wav"],
}

SAMPLE_COUNTS = {
    "alps-skcm-blue": 13,
    "aula-f75-max": 61,
    "cherry-mx-blue": 99,
    "cherry-mx-brown": 99,
    "gateron-ink-red": 12,
    "gateron-turquoise-tealios": 12,
    "gravastar-v75": 208,
    "ibm-buckling-spring": 12,
    "kailh-box-navy": 12,
    "novelkeys-cream": 12,
    "topre-purple-hybrid": 99,
}

TYPE_LABEL = {
    "clicky": "Clicky",
    "tactile": "Tactile",
    "linear": "Linear",
    "electro-capacitive": "Thock",
}

FEATURED = [
    "cherry-mx-blue",
    "cherry-mx-brown",
    "topre-purple-hybrid",
    "gravastar-v75",
    "ibm-buckling-spring",
    "kailh-box-navy",
]


def find_audio_dir(pack_dir: Path) -> Path:
    audio = pack_dir / "audio"
    return audio if audio.is_dir() else pack_dir


def index_wavs(folder: Path) -> dict[str, Path]:
    """Case-insensitive WAV index, excluding key-up samples."""
    found: dict[str, Path] = {}
    if not folder.is_dir():
        return found
    for file in folder.iterdir():
        if file.is_file() and file.suffix.lower() == ".wav" and "-up" not in file.stem:
            found[file.name.lower()] = file
    return found


def regular_pool(folder: Path, files: dict[str, Path]) -> list[Path]:
    pool: list[Path] = []
    for i in range(1, 10):
        for name in (f"{i}.wav", f"key{i}.wav"):
            if name in files:
                pool.append(files[name])
    for letter in "abcdefghijklmnopqrstuvwxyz":
        name = f"key{letter}.wav"
        if name in files:
            pool.append(files[name])
    if not pool:
        per_key = sorted(
            p for n, p in files.items()
            if n.startswith("key") or n.startswith("digit")
        )
        pool = per_key[:12]
    if not pool:
        pool = sorted(files.values())[:5]
    return pool


def stable_index(code: str, size: int) -> int:
    digest = hashlib.sha1(code.encode("utf-8")).hexdigest()
    return int(digest[:8], 16) % size


def choose_sample(code: str, files: dict[str, Path], pool: list[Path]) -> tuple[Path | None, bool]:
    """Return (file, is_direct). Tries exact, special, neighbour, regular."""
    if not pool and not files:
        return None, False

    names = [f"{code.lower()}.wav"]
    names += [n.lower() for n in SPECIAL.get(code, [])]
    names += [n.lower() for n in NEIGHBOUR.get(code, [])]

    for name in names:
        if name in files:
            return files[name], True

    if pool:
        return pool[stable_index(code, len(pool))], False
    return None, False


def main() -> None:
    DEST.mkdir(parents=True, exist_ok=True)
    manifest = []

    for pack_id in sorted(p.name for p in SRC.iterdir() if p.is_dir()):
        pack_dir = SRC / pack_id
        meta_path = pack_dir / "pack.json"
        if not meta_path.is_file():
            continue
        meta = json.loads(meta_path.read_text(encoding="utf-8"))

        audio_dir = find_audio_dir(pack_dir)
        files = index_wavs(audio_dir)
        pool = regular_pool(audio_dir, files)
        out_dir = DEST / pack_id
        out_dir.mkdir(parents=True, exist_ok=True)

        direct = 0
        for code in KEYS:
            sample, is_direct = choose_sample(code, files, pool)
            if sample is None:
                raise SystemExit(f"No audio at all for {pack_id}")
            if is_direct:
                direct += 1
            shutil.copyfile(sample, out_dir / f"{code}.wav")

        pack_type = (meta.get("type") or "").lower()
        type_label = TYPE_LABEL.get(pack_type)
        if pack_id == "gravastar-v75":
            type_label = "Creamy"
        if not type_label:
            type_label = pack_type.title() or "Switch"

        manifest.append({
            "id": pack_id,
            "name": meta.get("name") or pack_id,
            "brand": meta.get("brand") or "",
            "switch": meta.get("switch") or "",
            "type": pack_type,
            "typeLabel": type_label,
            "samples": SAMPLE_COUNTS.get(pack_id, 0),
            "author": meta.get("author") or "",
            "license": meta.get("license") or "",
            "licenseUrl": meta.get("license_url") or "",
            "source": meta.get("source") or "",
            "description": meta.get("description") or "",
            "copyright": meta.get("copyright") or "",
            "verified": bool(meta.get("verified")),
            "featured": pack_id in FEATURED,
            "directSamples": direct,
            "layoutSize": len(KEYS),
        })
        print(f"{pack_id:28} {direct:2}/{len(KEYS)} direct keys  ->  {out_dir}")

    (DEST / "packs.json").write_text(
        json.dumps(manifest, indent=2, ensure_ascii=False) + "\n",
        encoding="utf-8",
    )
    total = sum(1 for _ in DEST.rglob("*.wav"))
    size = sum(p.stat().st_size for p in DEST.rglob("*.wav")) / (1024 * 1024)
    print(f"\n{len(manifest)} packs · {total} wav files · {size:.1f} MB")
    print(f"Manifest: {DEST / 'packs.json'}")


if __name__ == "__main__":
    main()
