# SPDX-FileCopyrightText: 2026 Azhar Momin
# SPDX-License-Identifier: MIT

import json
import os
import re
import sys
import urllib.request
from urllib.error import URLError

BASE_URL = "https://azharmomin.dev"


def parse_frontmatter(file_path):
    with open(file_path, "r", encoding="utf-8") as f:
        content = f.read()

    match = re.search(r"^(?:\+\+\+|---)\n(.*?)\n(?:\+\+\+|---)", content, re.DOTALL)
    if not match:
        return {}

    fm_text = match.group(1)

    def extract_field(field_name):
        m = re.search(
            rf'^{field_name}\s*[:=]\s*[\'"](.*?)[\'"]', fm_text, re.MULTILINE
        )
        return m.group(1) if m else None

    def extract_tags():
        m = re.search(r"^tags\s*[:=]\s*\[(.*?)\]", fm_text, re.MULTILINE)
        if not m:
            return []
        return re.findall(r'[\'"](.*?)[\'"]', m.group(1))

    return {
        "title": extract_field("title"),
        "description": extract_field("description") or extract_field("summary"),
        "banner": extract_field("banner"),
        "tags": extract_tags(),
    }


def main():
    api_key = os.environ.get("BUTTONDOWN_API_KEY")

    if not api_key:
        print("Error: BUTTONDOWN_API_KEY is not set.")
        sys.exit(1)

    if len(sys.argv) < 2:
        print("Error: You must provide a path to a markdown file.")
        print("Usage: python send_newsletter.py src/content/blog/my-post.md")
        sys.exit(1)

    post_path = sys.argv[1]

    if not os.path.exists(post_path):
        print(f"Error: Post path '{post_path}' does not exist.")
        sys.exit(1)

    print(f"Parsing post: {post_path}")
    fm = parse_frontmatter(post_path)

    title = fm.get("title", "New Blog Post")
    description = fm.get("description", "")
    banner = fm.get("banner", "")
    tags = fm.get("tags", [])

    hashtags = " ".join(
        [
            f"[#{tag.replace(' ', '')}]({BASE_URL}/tags/{tag.lower().replace(' ', '-')}/)"
            for tag in tags
        ]
    )

    slug = os.path.basename(post_path).replace(".md", "")
    post_url = f"{BASE_URL}/posts/{slug}/"

    markdown_lines = [f"# {title}\n"]

    if banner and banner.startswith("http", "/"):
        banner_url = f"{BASE_URL}{banner}" if banner.startswith("/") else banner
        markdown_lines.append(f"![Banner Image]({banner_url})\n")

    markdown_lines.append("Hi there! I just published a new article on my blog.\n")

    if description:
        markdown_lines.append(f"> *{description}*\n")
    else:
        markdown_lines.append("Dive in to read the full technical breakdown and details.\n")

    if hashtags:
        markdown_lines.append(f"{hashtags}\n")

    markdown_lines.append("---\n")
    markdown_lines.append(f"**[Click here to read the full post!]({post_url})**")

    body = "\n".join(markdown_lines)

    data = {"subject": f"New Post: {title}", "body": body, "status": "draft"}

    req = urllib.request.Request(
        "https://api.buttondown.email/v1/emails",
        data=json.dumps(data).encode("utf-8"),
    )
    req.add_header("Authorization", f"Token {api_key}")
    req.add_header("Content-Type", "application/json")

    print("Sending to Buttondown...")
    try:
        with urllib.request.urlopen(req) as response:
            res = json.loads(response.read())
            print("Success! Draft created.")
            print("Draft ID:", res.get("id"))
    except URLError as e:
        print("Failed to create email.")
        if hasattr(e, "read"):
            print("Error:", e.read().decode("utf-8"))
        else:
            print("Reason:", e.reason)
        sys.exit(1)


if __name__ == "__main__":
    main()
