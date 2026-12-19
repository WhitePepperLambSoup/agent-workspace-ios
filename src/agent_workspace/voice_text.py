"""Dictation for coding, shared by the desktop and the phones.

A recognizer writes code terms the way they sound ("use effect", "index 点 html"). Three steps
bring a dictation closer to what was meant:

1. ``vocabulary``: the words to expect (the user's own list, terms from the conversation, names in
   the workspace, common coding terms), given to recognizers that take hints.
2. ``polish``: the user's own corrections ("听错的 -> 正确的"), then spoken forms of vocabulary
   terms put back in their written form. Local and instant.
3. ``tidy_messages`` / ``accept_tidied``: one request to the conversation's model that keeps the
   last version of what the speaker corrected themself on, drops filler words and fixes terms the
   recognizer misheard. Nothing is added or answered.
"""

from __future__ import annotations

import os
import re
from collections.abc import Callable, Iterable, Sequence
from pathlib import Path
from typing import Final

MAX_USER_WORDS: Final = 300
MAX_WORD_CHARS: Final = 60
MAX_CONTEXT_CHARS: Final = 8_000
MAX_TIDY_CHARS: Final = 6_000

# Common terms of programming, the web, apps and game making. Only spelling matters here: a term
# written with capitals or punctuation ("useEffect", "Next.js") is put back when it was heard as
# separate words.
# fmt: off
CODING_TERMS: Final[tuple[str, ...]] = (
    # Languages and formats
    "Python", "JavaScript", "TypeScript", "Kotlin", "Swift", "SwiftUI", "Java", "Rust", "Go",
    "C++", "C#", "Lua", "Luau", "GDScript", "PHP", "Ruby", "Dart", "SQL", "HTML", "CSS", "JSON",
    "YAML", "TOML", "Markdown", "README", "regex", "Bash", "PowerShell", "WebAssembly",
    # Web and apps
    "React", "React Native", "Next.js", "Node.js", "Vue", "Nuxt", "Svelte", "Vite", "Tailwind",
    "Tailwind CSS", "Electron", "Expo", "Flutter", "Jetpack Compose", "UIKit", "WebView",
    "useState", "useEffect", "useRef", "useMemo", "useCallback", "props", "JSX", "TSX",
    "npm", "pnpm", "Yarn", "Bun", "Deno", "pip", "uv", "venv", "Gradle", "Xcode", "CocoaPods",
    "FastAPI", "Django", "Flask", "Express", "GraphQL", "REST API", "API", "SDK", "CLI", "URL",
    "WebSocket", "OAuth", "JWT", "CORS", "localhost", "async", "await", "Promise", "callback",
    "PostgreSQL", "MySQL", "SQLite", "MongoDB", "Redis", "Supabase", "Firebase", "Prisma",
    "Docker", "Kubernetes", "Nginx", "Vercel", "Cloudflare", "AWS", "Linux", "macOS", "iOS",
    "iPadOS", "watchOS", "Android", "Windows", "WSL", "VS Code", "Cursor", "Codex",
    # Version control
    "Git", "GitHub", "GitLab", "commit", "push", "pull request", "PR", "merge", "rebase",
    "branch", "main branch", "diff", "stash", "cherry-pick", "CI", "GitHub Actions",
    # Testing and debugging
    "pytest", "Jest", "Vitest", "Playwright", "unit test", "E2E", "lint", "ESLint", "Prettier",
    "TODO", "bug", "stack trace", "breakpoint", "refactor", "null", "undefined", "NaN",
    # Models and AI tools
    "DeepSeek", "Qwen", "GPT", "OpenAI", "Gemini", "Kimi", "GLM", "Ollama", "LLM", "MCP",
    "prompt", "token", "agent", "subagent",
    # Game making
    "Roblox", "Roblox Studio", "Unity", "Unreal Engine", "Godot", "Blender", "three.js",
    "WebGL", "shader", "sprite", "hitbox", "collider", "Rigidbody", "raycast", "NPC", "HUD",
    "FPS", "UI", "UX", "GameObject", "prefab", "tilemap", "pathfinding", "physics",
)
# fmt: on

_SKIP_DIRECTORIES: Final = frozenset(
    {
        ".git",
        ".hg",
        ".svn",
        "node_modules",
        "__pycache__",
        ".venv",
        "venv",
        "env",
        "dist",
        "build",
        "out",
        "target",
        ".gradle",
        ".idea",
        ".vscode",
        "Pods",
        "DerivedData",
        ".next",
        ".nuxt",
        "coverage",
        ".pytest_cache",
        ".mypy_cache",
        ".ruff_cache",
        "vendor",
        ".cache",
    }
)
_LATIN = re.compile(r"[A-Za-z]")
_WORD = re.compile(r"[A-Za-z][A-Za-z0-9]*|[0-9]+")
# What may stand between the spoken parts of one term: spaces, or a symbol said or written.
_JOINER = re.compile(r"\s+|\s*(?:[.\-_/]|点|杠|横杠|下划线|斜杠)\s*")
_BACKTICKED = re.compile(r"`([^`\n]{2,60})`")
_IDENTIFIER = re.compile(
    r"\b(?:[A-Za-z][\w-]*\.(?:py|js|jsx|ts|tsx|kt|swift|java|rs|go|lua|luau|cs|cpp|h|html|css"
    r"|json|ya?ml|toml|md|sh|sql|gd|vue|svelte)"  # file names
    r"|[a-z][a-z0-9]*[A-Z][A-Za-z0-9]*"  # camelCase
    r"|[A-Z][a-z0-9]+[A-Z][A-Za-z0-9]*"  # PascalCase with two parts or more
    r"|[a-z][a-z0-9]*(?:_[a-z0-9]+)+)\b"  # snake_case
)
_RULE = re.compile(r"\s*(?:->|→|=>)\s*")
_SPLIT_WORDS = re.compile(r"[\n,，、;；]+")


def _key(term: str) -> str:
    return "".join(character for character in term.casefold() if character.isalnum())


def _usable(term: str) -> bool:
    return 2 <= len(term) <= MAX_WORD_CHARS and "\n" not in term and bool(term.strip())


def parse_user_words(text: object) -> tuple[list[str], list[tuple[str, str]]]:
    """The user's list: one entry per line (or separated by commas). ``听错的 -> 正确的`` is a
    correction; anything else is a word to expect."""
    if not isinstance(text, str):
        return [], []
    words: list[str] = []
    rules: list[tuple[str, str]] = []
    for entry in _SPLIT_WORDS.split(text[: MAX_USER_WORDS * (MAX_WORD_CHARS + 8)]):
        entry = " ".join(entry.split())
        if not entry:
            continue
        parts = _RULE.split(entry, maxsplit=1)
        if len(parts) == 2:
            heard, meant = parts[0].strip(), parts[1].strip()
            if heard and meant and len(heard) <= MAX_WORD_CHARS and len(meant) <= MAX_WORD_CHARS:
                rules.append((heard, meant))
                words.append(meant)
        elif len(entry) <= MAX_WORD_CHARS:
            words.append(entry)
        if len(words) >= MAX_USER_WORDS:
            break
    return words, rules


def conversation_terms(context: object, *, limit: int = 200) -> list[str]:
    """Names that came up in the conversation (code in backticks, identifiers, file names), the
    most recent first. ``context`` is the conversation's recent text, oldest first."""
    if not isinstance(context, str) or not context:
        return []
    text = context[-MAX_CONTEXT_CHARS:]
    found: list[tuple[int, str]] = []
    for match in _BACKTICKED.finditer(text):
        span = match.group(1).strip()
        if _usable(span) and _LATIN.search(span) and len(span.split()) <= 3:
            found.append((match.start(), span))
    for match in _IDENTIFIER.finditer(text):
        found.append((match.start(), match.group(0)))
    found.sort(key=lambda item: -item[0])
    return _unique((term for _, term in found), limit)


def workspace_terms(root: Path | str | None, *, limit: int = 300, depth: int = 3) -> list[str]:
    """File and folder names in the workspace (shallow ones first), and the stems of code files."""
    if root is None:
        return []
    base = Path(root)
    if not base.is_dir():
        return []
    names: list[str] = []
    seen = 0
    level = [base]
    for _ in range(depth):
        following: list[Path] = []
        for directory in level:
            try:
                entries = sorted(os.scandir(directory), key=lambda entry: entry.name.casefold())
            except OSError:
                continue
            for entry in entries:
                seen += 1
                if seen > 4_000:
                    return _unique(names, limit)
                name = entry.name
                if name.startswith(".") or not _LATIN.search(name):
                    continue
                try:
                    is_directory = entry.is_dir(follow_symlinks=False)
                except OSError:
                    continue
                if is_directory:
                    if name in _SKIP_DIRECTORIES:
                        continue
                    names.append(name)
                    following.append(Path(entry.path))
                else:
                    names.append(name)
                    stem = name.rsplit(".", 1)[0]
                    if stem != name and len(stem) >= 3 and _LATIN.search(stem):
                        names.append(stem)
        level = following
        if not level:
            break
    return _unique(names, limit)


def _unique(terms: Iterable[str], limit: int) -> list[str]:
    result: list[str] = []
    keys: set[str] = set()
    for term in terms:
        term = " ".join(term.split())
        if not _usable(term):
            continue
        key = term.casefold()
        if key in keys:
            continue
        keys.add(key)
        result.append(term)
        if len(result) >= limit:
            break
    return result


def vocabulary(
    *,
    user_words: Sequence[str] = (),
    context: object = None,
    workspace: Path | str | None = None,
    limit: int = 600,
) -> list[str]:
    """Every term to expect, the most specific first: the user's, the conversation's, the
    workspace's, then common coding terms."""
    return _unique(
        [
            *user_words,
            *conversation_terms(context),
            *workspace_terms(workspace),
            *CODING_TERMS,
        ],
        limit,
    )


def recognizer_hints(terms: Sequence[str], *, limit: int = 100) -> list[str]:
    """What to give a recognizer that takes a short list of phrases (iOS contextual strings,
    Android biasing strings): the first terms, each short enough to be said."""
    return [term for term in terms if len(term) <= 40][:limit]


def whisper_prompt(terms: Sequence[str], *, max_chars: int = 700) -> str:
    """A prompt for an OpenAI-compatible transcription endpoint. The model reads only the end of
    it, so the most specific terms come last."""
    chosen: list[str] = []
    size = 0
    for term in terms:
        if size + len(term) + 2 > max_chars:
            break
        chosen.append(term)
        size += len(term) + 2
    if not chosen:
        return ""
    return "Vocabulary: " + ", ".join(reversed(chosen)) + "."


def _literal(value: str) -> Callable[[re.Match[str]], str]:
    return lambda _match: value


def _apply_rules(text: str, rules: Sequence[tuple[str, str]]) -> str:
    for heard, meant in rules:
        if _LATIN.search(heard):
            # A function, so backslashes in the replacement stay as written.
            text = re.compile(re.escape(heard), re.IGNORECASE).sub(_literal(meant), text)
        else:
            text = text.replace(heard, meant)
    return text


def _name_character(character: str) -> bool:
    return character.isascii() and (character.isalnum() or character == "_")


def _replaceable(original: str, term: str, single: bool) -> bool:
    if original == term:
        return False
    if single:
        # One word only gains capitals the term needs ("github" → "GitHub", "api" → "API"); a word
        # like "react" or "go" stays as said.
        return term != term.casefold() and term != term[:1].upper() + term[1:].casefold()
    if original.casefold() == term.casefold() and term == term.casefold():
        return False
    return len(_key(term)) >= 4


def apply_vocabulary(text: str, terms: Sequence[str]) -> str:
    """Spoken forms of the terms put back as written: "use effect" → "useEffect",
    "index 点 html" → "index.html", "next js" → "Next.js". Up to four spoken parts make a term."""
    if not text or not terms:
        return text
    by_key: dict[str, str] = {}
    for term in terms:
        key = _key(term)
        if len(key) >= 2 and _LATIN.search(term) and key not in by_key:
            by_key[key] = term
    words = list(_WORD.finditer(text))
    if not words:
        return text
    pieces: list[str] = []
    position = 0
    index = 0
    while index < len(words):
        replaced = False
        for last in range(min(index + 3, len(words) - 1), index - 1, -1):
            if any(
                not _JOINER.fullmatch(text[words[part].end() : words[part + 1].start()])
                for part in range(index, last)
            ):
                continue
            key = "".join(words[part].group(0) for part in range(index, last + 1)).casefold()
            found = by_key.get(key)
            if found is None:
                continue
            start, end = words[index].start(), words[last].end()
            # A term inside a longer name ("my_useEffect2") stays as it is.
            if (start > 0 and _name_character(text[start - 1])) or (
                end < len(text) and _name_character(text[end])
            ):
                continue
            if not _replaceable(text[start:end], found, single=last == index):
                continue
            pieces.append(text[position:start])
            pieces.append(found)
            position = end
            index = last + 1
            replaced = True
            break
        if not replaced:
            index += 1
    pieces.append(text[position:])
    return "".join(pieces)


def polish(text: str, terms: Sequence[str], rules: Sequence[tuple[str, str]] = ()) -> str:
    """The user's corrections, then the vocabulary's written forms."""
    return apply_vocabulary(_apply_rules(text, rules), terms)


TIDY_SYSTEM: Final = "\n".join(
    (
        "You clean up a dictated message to a coding assistant."
        " The text came from speech recognition.",
        "- Fix words the recognizer got wrong. When a word sounds like a term in the vocabulary,"
        " write the term exactly as the vocabulary spells it.",
        '- When the speaker corrects themself ("不对，是…", "我是说…", "算了，改成…",'
        ' "I mean…", "actually, make it…"), keep only the final version.',
        "- Remove filler words and false starts that carry no meaning"
        " (嗯, 呃, 那个, 就是说, um, uh, like, you know).",
        "- Keep the speaker's language, wording, tone and meaning, and every requirement, number"
        " and detail. Do not translate, summarize, add, explain, answer or carry out anything.",
        '- Turn spoken symbols into symbols only inside code or file names ("index 点 html" →'
        ' "index.html").',
        "- Add punctuation and line breaks where they help reading. If the text is already fine,"
        " return it unchanged.",
        "Return only the cleaned message.",
    )
)


def tidy_messages(text: str, terms: Sequence[str], *, max_terms: int = 250) -> tuple[str, str]:
    """The system and user messages of the tidy request."""
    listed = ", ".join(terms[:max_terms])
    user = f"Vocabulary: {listed}\n\nDictated message:\n<<<\n{text[:MAX_TIDY_CHARS]}\n>>>"
    return TIDY_SYSTEM, user


def tidy_output_tokens(text: str) -> int:
    return min(4_000, len(text) * 2 + 200)


_LABEL = re.compile(
    r"^(?:cleaned(?: message| text)?|整理后(?:的(?:内容|文字))?)\s*[:：]\s*", re.IGNORECASE
)


def accept_tidied(original: str, answer: object) -> str | None:
    """The model's tidy answer when it looks like the same message; None when it does not."""
    if not isinstance(answer, str):
        return None
    cleaned = answer.strip()
    if cleaned.startswith("```") and cleaned.endswith("```"):
        cleaned = cleaned.strip("`").strip()
    cleaned = cleaned.removeprefix("<<<").removesuffix(">>>").strip()
    cleaned = _LABEL.sub("", cleaned).strip()
    if (
        len(cleaned) >= 2
        and cleaned[0] == cleaned[-1]
        and cleaned[0] in "\"'“”"
        and cleaned[0] not in original[:1]
    ):
        cleaned = cleaned[1:-1].strip()
    if not cleaned:
        return None
    size = len(original.strip())
    if len(cleaned) > size * 1.6 + 80:
        return None
    if size > 20 and len(cleaned) < size * 0.3:
        return None
    return cleaned


__all__ = [
    "CODING_TERMS",
    "MAX_CONTEXT_CHARS",
    "TIDY_SYSTEM",
    "accept_tidied",
    "apply_vocabulary",
    "conversation_terms",
    "parse_user_words",
    "polish",
    "recognizer_hints",
    "tidy_messages",
    "tidy_output_tokens",
    "vocabulary",
    "whisper_prompt",
    "workspace_terms",
]
