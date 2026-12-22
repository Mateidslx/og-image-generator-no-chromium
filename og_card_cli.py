#!/usr/bin/env python3
"""Zero-dependency CLI to generate 1200x630 Open Graph PNG/SVG cards without Chromium."""
from __future__ import annotations

import argparse
import base64
import json
import os
from pathlib import Path
import sys
import urllib.error
import urllib.request

HOST = "dynamic-og-image-social-card-generator-api.p.rapidapi.com"


def generate_card(title: str, subtitle: str, tag: str, brand: str, template: str, accent: str, out_path: Path) -> None:
    api_key = os.environ.get("RAPIDAPI_KEY", "").strip()
    if not api_key:
        raise SystemExit("Set RAPIDAPI_KEY from https://rapidapi.com/MateiDeSaintLeger/api/dynamic-og-image-social-card-generator-api")

    endpoint = "/v2/og/render-svg" if out_path.suffix.lower() == ".svg" else "/v2/og/render-png"
    payload = {
        "title": title,
        "subtitle": subtitle,
        "tag": tag,
        "brand": brand,
        "template": template,
        "accent_color": accent,
    }
    if endpoint.endswith("png"):
        payload["output"] = "base64"

    req = urllib.request.Request(
        f"https://{HOST}{endpoint}",
        data=json.dumps(payload).encode("utf-8"),
        headers={
            "Content-Type": "application/json",
            "X-RapidAPI-Key": api_key,
            "X-RapidAPI-Host": HOST,
            "User-Agent": "og-image-generator-no-chromium/1.0",
        },
        method="POST",
    )
    try:
        with urllib.request.urlopen(req, timeout=20) as resp:
            data = json.loads(resp.read().decode("utf-8"))
    except urllib.error.HTTPError as exc:
        detail = exc.read().decode("utf-8", errors="replace")[:300]
        raise SystemExit(f"API error HTTP {exc.code}: {detail}") from exc
    except (urllib.error.URLError, TimeoutError, json.JSONDecodeError) as exc:
        raise SystemExit(f"Request failed: {exc}") from exc

    if endpoint.endswith("svg"):
        if "svg_xml" not in data:
            raise SystemExit("Unexpected API response: missing svg_xml")
        out_path.write_text(data["svg_xml"], encoding="utf-8")
    else:
        if "image_base64" not in data:
            raise SystemExit("Unexpected API response: missing image_base64")
        out_path.write_bytes(base64.b64decode(data["image_base64"]))
    print(f"Saved {out_path} ({data.get('render_ms')} ms)")


def main() -> None:
    parser = argparse.ArgumentParser(description="Generate 1200x630 Open Graph PNG/SVG cards without headless Chrome.")
    parser.add_argument("--title", required=True)
    parser.add_argument("--subtitle", default="")
    parser.add_argument("--tag", default="RELEASE")
    parser.add_argument("--brand", default="example.com")
    parser.add_argument("--template", default="obsidian-dev", choices=["editorial-light", "obsidian-dev", "saas-clean", "changelog", "quote"])
    parser.add_argument("--accent", default="#38BDF8")
    parser.add_argument("--out", default="og-card.png")
    args = parser.parse_args()
    generate_card(args.title, args.subtitle, args.tag, args.brand, args.template, args.accent, Path(args.out))


if __name__ == "__main__":
    main()
