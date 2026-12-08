#!/usr/bin/env python3
"""Bundle the room into one self-contained HTML file.

Inlines the stylesheet and all four scripts so the whole site is a single file
you can drop on any host — Artifacts, GitHub Pages, Netlify, a USB stick.
Google Fonts stays as a link; everything else travels with the file.

    python build.py            -> dist/index.html   (standalone page)
    python build.py --fragment -> dist/artifact.html (no <html>/<head>/<body>,
                                  for hosts that supply their own skeleton)
"""
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent
DIST = ROOT / "dist"


def read(rel):
    return (ROOT / rel).read_text(encoding="utf-8")


def guard(js):
    """A literal </script> inside JS would close the tag early."""
    return js.replace("</script>", "<\\/script>")


def build(fragment=False):
    html = read("index.html")

    # check for local references while the markup is still just markup —
    # once the scripts are inlined this would match string literals in the JS
    local = [
        r
        for r in re.findall(r'(?:src|href)="(?!https?:|data:|#|mailto:)([^"]+)"', html)
        if r not in ("css/style.css",) and not r.startswith("js/")
    ]
    if local:
        raise SystemExit(f"index.html references files the bundle won't carry: {local}")

    # stylesheet -> <style>
    html = re.sub(
        r'<link rel="stylesheet" href="css/style\.css">',
        "<style>\n" + read("css/style.css") + "\n</style>",
        html,
    )

    # each <script src="js/x.js"> -> inline
    def inline(m):
        return "<script>\n" + guard(read(m.group(1))) + "\n</script>"

    html = re.sub(r'<script src="(js/[^"]+)"></script>', inline, html)

    if fragment:
        # strip the skeleton; keep <title>, the font link, <style> and the body
        head = re.search(r"<head>(.*?)</head>", html, re.S).group(1)
        body = re.search(r"<body>(.*?)</body>", html, re.S).group(1)
        keep = "\n".join(
            m.group(0)
            for m in re.finditer(
                r"<title>.*?</title>|<link[^>]+fonts\.googleapis[^>]*>|<style>.*?</style>",
                head,
                re.S,
            )
        )
        html = keep + "\n" + body.strip() + "\n"

    DIST.mkdir(exist_ok=True)
    out = DIST / ("artifact.html" if fragment else "index.html")
    out.write_text(html, encoding="utf-8")
    print(f"{out.relative_to(ROOT)}  {len(html.encode('utf-8')) / 1024:.0f} KB")


if __name__ == "__main__":
    build(fragment="--fragment" in sys.argv)
