"""Copy the lessons of the Python course into course/, ready to read inside this site.

Usage: python3 tools/sync_course.py ../python-course

Links between lessons become plain text, so the reader always goes forward.
"""
import json
import re
import shutil
import sys
from pathlib import Path

SOURCE = Path(sys.argv[1]) / "docs"
TARGET = Path(__file__).resolve().parent.parent / "course"
LANGS = {"pt": "pt-br", "en": "en-us"}
FENCE = re.compile(r"^\s*(`{3,}|~{3,})")
INTERNAL = re.compile(r"\[((?:[^\[\]]|\[[^\]]*\])*)\]\((?!https?:|mailto:)[^)]*\)")


def clean(text):
    text = re.sub(r"<!-- nav:start -->.*?<!-- nav:end -->", "", text, flags=re.S)
    out, fence = [], None
    for line in text.split("\n"):
        mark = FENCE.match(line)
        if mark:
            if fence is None:
                fence = mark[1]
            elif mark[1].startswith(fence):
                fence = None
        elif fence is None:
            if re.fullmatch(r"\s*<!--.*-->\s*", line):
                continue
            # Leave `inline code` alone: some lessons teach Markdown links.
            parts = re.split(r"(`[^`]*`)", line)
            if not any(re.search(r"\]\([^)]*$|\[[^\]]*$", p) for p in parts[:-1:2]):
                parts = [p if i % 2 else INTERNAL.sub(r"\1", p) for i, p in enumerate(parts)]
                line = "".join(parts)
            else:
                line = INTERNAL.sub(r"\1", line)
        out.append(line)
    return "\n".join(out).strip() + "\n"


shutil.rmtree(TARGET, ignore_errors=True)
index = {}
for lang, folder in LANGS.items():
    (TARGET / lang).mkdir(parents=True)
    for module in sorted((SOURCE / folder).glob("[0-9][0-9]-*")):
        for lesson in sorted(module.glob("[0-9][0-9]-*.md")):
            key = f"{module.name[:2]}-{lesson.name[:2]}"
            text = clean(lesson.read_text())
            (TARGET / lang / f"{key}.md").write_text(text)
            index.setdefault(key, {})[lang] = re.search(r"^# (.+)$", text, re.M)[1]
missing = [k for k, v in index.items() if len(v) != len(LANGS)]
assert not missing, f"not in every language: {missing}"
(TARGET / "index.json").write_text(json.dumps(index, ensure_ascii=False, indent=1) + "\n")
print(len(index), "lessons")
