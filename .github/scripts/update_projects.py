#!/usr/bin/env python3
"""Update the projects list in projetos.html from public GitHub repos."""

from __future__ import annotations

import html
import json
import os
import re
import sys
import urllib.error
import urllib.parse
import urllib.request
from pathlib import Path

USERNAME = os.environ.get("GITHUB_USERNAME", "diogorsousa")
EXCLUDE_REPOS = {f"{USERNAME}.github.io".lower()}
TARGET_PATH = Path(__file__).resolve().parents[2] / "projetos.html"

START_MARKER = "<!-- PROJECTS:START -->"
END_MARKER = "<!-- PROJECTS:END -->"

ARROW_ICON = (
    '<svg class="arrow" width="18" height="18" viewBox="0 0 24 24" fill="none" '
    'stroke="currentColor" stroke-width="1.75" stroke-linecap="round" '
    'stroke-linejoin="round" aria-hidden="true">'
    '<line x1="7" y1="17" x2="17" y2="7"/>'
    '<polyline points="7 7 17 7 17 17"/>'
    "</svg>"
)


def fetch_repos(username: str) -> list[dict]:
    url = (
        f"https://api.github.com/users/{urllib.parse.quote(username)}"
        "/repos?per_page=100&type=owner&sort=pushed"
    )
    headers = {
        "Accept": "application/vnd.github+json",
        "User-Agent": f"{username}-bio-updater",
    }
    token = os.environ.get("GITHUB_TOKEN")
    if token:
        headers["Authorization"] = f"Bearer {token}"

    req = urllib.request.Request(url, headers=headers)
    try:
        with urllib.request.urlopen(req, timeout=20) as resp:
            data = json.loads(resp.read().decode("utf-8"))
    except urllib.error.HTTPError as exc:
        print(f"GitHub API error ({exc.code}): {exc.reason}", file=sys.stderr)
        sys.exit(1)

    if not isinstance(data, list):
        print(f"Unexpected GitHub API response: {data}", file=sys.stderr)
        sys.exit(1)

    repos = [
        r
        for r in data
        if not r.get("fork")
        and not r.get("archived")
        and not r.get("private")
        and r.get("name", "").lower() not in EXCLUDE_REPOS
    ]
    repos.sort(key=lambda r: r.get("pushed_at") or "", reverse=True)
    return repos


def normalize_url(raw: str) -> str:
    url = raw.strip()
    if not url:
        return ""
    if not re.match(r"^https?://", url, re.IGNORECASE):
        url = "https://" + url
    return url


def format_display_url(url: str) -> str:
    parsed = urllib.parse.urlparse(url)
    path = parsed.path.rstrip("/")
    return f"{parsed.netloc}{path}"


def render_project_item(repo: dict) -> str:
    name = html.escape(repo["name"])
    description = (repo.get("description") or "").strip()
    homepage = normalize_url(repo.get("homepage") or "")
    target_url = homepage if homepage else repo["html_url"]
    display_url = html.escape(format_display_url(target_url))
    href = html.escape(target_url, quote=True)

    desc_html = (
        f'\n                        <p class="project-desc">{html.escape(description)}</p>'
        if description
        else ""
    )

    return (
        '                <div class="list-item">\n'
        f'                    <a class="project-link" href="{href}" target="_blank" rel="noopener noreferrer">\n'
        '                        <div class="project-header">\n'
        f'                            <p class="item-title">{name}</p>\n'
        f'                            {ARROW_ICON}\n'
        f'                        </div>{desc_html}\n'
        f'                        <p class="project-url">{display_url}</p>\n'
        '                    </a>\n'
        '                </div>'
    )


def render_projects(repos: list[dict]) -> str:
    if not repos:
        return (
            '                <p class="projects-empty" data-i18n="projects.empty">'
            "Sem projetos públicos de momento.</p>"
        )
    return "\n".join(render_project_item(repo) for repo in repos)


def main() -> None:
    if not TARGET_PATH.exists():
        print(f"File not found: {TARGET_PATH}", file=sys.stderr)
        sys.exit(1)

    content = TARGET_PATH.read_text(encoding="utf-8")
    if START_MARKER not in content or END_MARKER not in content:
        print(
            f"Missing {START_MARKER} / {END_MARKER} markers in {TARGET_PATH}",
            file=sys.stderr,
        )
        sys.exit(1)

    repos = fetch_repos(USERNAME)
    rendered = render_projects(repos)
    pattern = re.compile(
        re.escape(START_MARKER) + r".*?" + re.escape(END_MARKER),
        re.DOTALL,
    )
    replacement = f"{START_MARKER}\n{rendered}\n                {END_MARKER}"
    updated = pattern.sub(replacement, content, count=1)

    if updated != content:
        TARGET_PATH.write_text(updated, encoding="utf-8")
        print(f"Updated {TARGET_PATH.name} with {len(repos)} project(s).")
    else:
        print(f"No changes ({len(repos)} project(s) already up to date).")


if __name__ == "__main__":
    main()
