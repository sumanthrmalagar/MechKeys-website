#!/usr/bin/env python3
"""Encode the normalized demo WAVs into small, browser-friendly MP3s.

Source: preview/audio/<pack>/<Code>.wav (generated from the app's licensed packs)
Dest:   public/audio/<pack>/<Code>.mp3
"""

from __future__ import annotations

import shutil
import subprocess
import sys
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "preview" / "audio"
DEST = ROOT / "public" / "audio"
FFMPEG = shutil.which("ffmpeg")

if not FFMPEG:
    sys.exit("ffmpeg not found on PATH")


def encode(wav: Path) -> tuple[Path, int]:
    relative = wav.relative_to(SRC)
    out = DEST / relative.with_suffix(".mp3")
    out.parent.mkdir(parents=True, exist_ok=True)
    subprocess.run(
        [
            FFMPEG, "-y", "-hide_banner", "-loglevel", "error",
            "-i", str(wav),
            "-ac", "1", "-ar", "44100",
            "-codec:a", "libmp3lame", "-b:a", "96k",
            "-map_metadata", "-1",
            str(out),
        ],
        check=True,
    )
    return out, out.stat().st_size


def main() -> None:
    wavs = sorted(SRC.glob("*/*.wav"))
    if not wavs:
        sys.exit(f"No WAVs found in {SRC}")

    DEST.mkdir(parents=True, exist_ok=True)
    total = 0
    with ThreadPoolExecutor(max_workers=4) as pool:
        for index, (out, size) in enumerate(pool.map(encode, wavs), 1):
            total += size
            if index % 100 == 0 or index == len(wavs):
                print(f"{index}/{len(wavs)}  {total / (1024 * 1024):.2f} MB")

    mp3s = list(DEST.glob("*/*.mp3"))
    print(f"\nEncoded {len(mp3s)} files into {DEST}")
    print(f"Total: {sum(p.stat().st_size for p in mp3s) / (1024 * 1024):.2f} MB")


if __name__ == "__main__":
    main()
