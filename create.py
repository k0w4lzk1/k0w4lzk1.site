#!/usr/bin/env python3
"""
create.py — scaffold a new blog post template

Usage:
    python create.py                  # interactive prompts
    python create.py "My Post Title"  # title as arg, rest prompted
"""

import argparse
import os
import re
import sys
from datetime import date

POSTS_DIR = os.path.join(os.path.dirname(__file__), "content", "posts")
IMAGES_DIR = os.path.join(os.path.dirname(__file__), "public", "images")


def slugify(title: str) -> str:
    s = title.lower().strip()
    s = re.sub(r"[^\w\s-]", "", s)
    s = re.sub(r"[\s_]+", "-", s)
    s = re.sub(r"-+", "-", s)
    return s.strip("-")


def prompt(label: str, default: str = "") -> str:
    hint = f" [{default}]" if default else ""
    val = input(f"  {label}{hint}: ").strip()
    return val if val else default


def main():
    parser = argparse.ArgumentParser(description="Scaffold a new post.")
    parser.add_argument("title", nargs="?", help="Post title")
    args = parser.parse_args()

    print("\n── New post ──────────────────────────────────")

    title = args.title or prompt("Title")
    if not title:
        print("Error: title is required.")
        sys.exit(1)

    slug = prompt("Slug", slugify(title))
    ctf = prompt("CTF name (leave blank if not a CTF writeup)")
    description = prompt("Description (one-liner)")
    read = prompt("Estimated read time (mins)", "5")
    image_path = f"/images/{slug}/logo.png"
    image = prompt("Hero image path", image_path)
    author=prompt("Challenge Author name")
    today = date.today().isoformat()

    # ── build frontmatter ──────────────────────────────
    fm_lines = [
        "---",
        f'title: "{title}"',
    ]
    if ctf:
        fm_lines.append(f'CTF: "{ctf}"')
    fm_lines += [
        f'date: "{today}"',
        f'description: "{description}"',
        f"read: {read}",
        f"image: {image}",
        "---",
    ]

    # ── build body ─────────────────────────────────────
    if ctf:
        body = f"""
### **Author:** {author}
#### CTF Name : {ctf}
#### No. of solves / Points :
#### **Challenge Description** :

## Handout

<!-- Describe the challenge files / setup -->

## Routes

<!-- Key endpoints or attack surface -->

## Initial Thoughts

<!-- First impressions, what you noticed -->

## Exploitation

<!-- Step-by-step breakdown -->

```python
# exploit code here
```

## Solve Script

```python
# final solve
```
"""
    else:
        body = f"""
## Overview

<!-- What is this post about? -->

## Background

<!-- Any context the reader needs -->

## The Interesting Bit

<!-- Main content -->

## Takeaways

<!-- What you learned / key points -->
"""

    content = "\n".join(fm_lines) + body

    # ── write file ─────────────────────────────────────
    out_path = os.path.join(POSTS_DIR, f"{slug}.md")
    if os.path.exists(out_path):
        overwrite = input(f"\n  {slug}.md already exists. Overwrite? [y/N] ").strip().lower()
        if overwrite != "y":
            print("Aborted.")
            sys.exit(0)

    os.makedirs(POSTS_DIR, exist_ok=True)
    with open(out_path, "w") as f:
        f.write(content)

    # ── create images dir ──────────────────────────────
    img_dir = os.path.join(IMAGES_DIR, slug)
    os.makedirs(img_dir, exist_ok=True)

    print(f"\n  ✓  content/posts/{slug}.md")
    print(f"  ✓  public/images/{slug}/  (drop your images here)")
    print(f"\n  Start writing:\n    $EDITOR content/posts/{slug}.md\n")


if __name__ == "__main__":
    main()
