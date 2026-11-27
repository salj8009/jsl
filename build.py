#!/usr/bin/env python3
"""Build the single-file portfolio: inline fonts (base64), CSS, UI and three.js scene."""
from base64 import b64encode
from pathlib import Path

ROOT = Path(__file__).resolve().parent
SRC = ROOT / "src"
FONTS = ROOT / "fonts"

FACES = [
    ("IBM Plex Mono", 300, "-F6qfjptAgt5VM-kVkqdyU8n3oQIwlBFgsAXHNk.woff2"),
    ("IBM Plex Mono", 400, "-F63fjptAgt5VM-kVkqdyU8n1i8q131nj-o.woff2"),
    ("IBM Plex Mono", 500, "-F6qfjptAgt5VM-kVkqdyU8n3twJwlBFgsAXHNk.woff2"),
    ("Schibsted Grotesk", "400 500", "Jqz55SSPQuCQF3t8uOwiUL-taUTtap9GayojdSFO.woff2"),
]


def fonts_css() -> str:
    chunks = []
    for family, weight, filename in FACES:
        data = b64encode((FONTS / filename).read_bytes()).decode("ascii")
        chunks.append(
            "@font-face{font-family:'%s';font-style:normal;font-weight:%s;"
            "font-display:swap;src:url(data:font/woff2;base64,%s) format('woff2')}"
            % (family, weight, data)
        )
    return "\n".join(chunks)


def main() -> None:
    html = (SRC / "index.html").read_text(encoding="utf-8")
    css = (SRC / "styles.css").read_text(encoding="utf-8")
    ui = (SRC / "ui.js").read_text(encoding="utf-8")
    scene = (SRC / "scene.js").read_text(encoding="utf-8")

    for token, value in (
        ("/*FONTS*/", fonts_css()),
        ("/*CSS*/", css),
        ("/*UI*/", ui),
        ("/*JS*/", scene),
    ):
        if token not in html:
            raise SystemExit("missing token: " + token)
        html = html.replace(token, value)

    if "/*FONTS*/" in html or "/*CSS*/" in html or "/*UI*/" in html or "/*JS*/" in html:
        raise SystemExit("unreplaced token left")

    out = ROOT / "index.html"
    out.write_text(html, encoding="utf-8")
    print(f"wrote {out} ({out.stat().st_size / 1024:.0f} KB)")


if __name__ == "__main__":
    main()
