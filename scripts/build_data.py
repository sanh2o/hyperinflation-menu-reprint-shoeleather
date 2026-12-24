#!/usr/bin/env python3
"""Generate web/data/study.json for hyperinflation-menu-reprint-shoeleather."""
import json
from pathlib import Path

OUT = Path(__file__).resolve().parent.parent / "web" / "data" / "study.json"
PAYLOAD = {
  "schema": "hyperinfl-v1",
  "regimes": [
    {
      "id": "normal",
      "label": "Normal (0.3%/mo ≈ 3.7%/yr)",
      "pi_mo": 0.3
    },
    {
      "id": "high",
      "label": "High (2%/mo ≈ 27%/yr)",
      "pi_mo": 2.0
    },
    {
      "id": "severe",
      "label": "Severe (10%/mo ≈ 214%/yr)",
      "pi_mo": 10.0
    },
    {
      "id": "cagan",
      "label": "Hyperinflation (50%/mo)",
      "pi_mo": 50.0
    },
    {
      "id": "extreme",
      "label": "Extreme (200%/mo)",
      "pi_mo": 200.0
    }
  ]
}


def main() -> None:
    OUT.parent.mkdir(parents=True, exist_ok=True)
    OUT.write_text(json.dumps(PAYLOAD, ensure_ascii=False, separators=(",", ":")) + "\n", encoding="utf-8")
    print(f"Wrote {OUT.name} ({OUT.stat().st_size} bytes)")


if __name__ == "__main__":
    main()
