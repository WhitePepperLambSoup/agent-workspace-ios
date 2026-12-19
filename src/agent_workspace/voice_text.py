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

Chinese dictation gets more: Chinese coding terms among the hints (遍历 rather than 便利), a few
fixes for coding words a recognizer writes as words that sound the same (回掉函数 → 回调函数),
line numbers, ports and sizes in digits (第一百二十行 → 第120行), English names inside Chinese text
with their capitals (用react写 → 用React写), and a transcription prompt in Chinese, which keeps
Whisper-style models in Simplified (or Traditional) characters with Chinese punctuation.
"""

from __future__ import annotations

import os
import re
from collections.abc import Callable, Iterable, Sequence
from pathlib import Path
from typing import Final, Literal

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

# The same for Chinese speech: words a recognizer may write as more common words that sound alike
# (遍历/便利, 异步/一步, 数组/树组), so they go to recognizers as hints and to the tidy request.
CHINESE_CODING_TERMS: Final[tuple[str, ...]] = (
    # Code
    "函数", "变量", "常量", "数组", "字符串", "布尔值", "整数", "浮点数", "对象", "实例", "方法",
    "属性", "参数", "返回值", "回调函数", "异步", "同步", "递归", "遍历", "循环", "索引",
    "键值对", "哈希表", "链表", "队列", "二叉树", "指针", "空指针", "枚举", "泛型", "接口",
    "继承", "封装", "多态", "构造函数", "闭包", "正则表达式", "线程", "进程", "协程", "并发",
    "死锁", "内存泄漏", "异常", "报错", "调试", "断点", "日志", "注释", "重构", "单元测试",
    # Apps and the web
    "组件", "子组件", "组件库", "状态", "钩子", "路由", "中间件", "渲染", "样式", "布局", "弹窗",
    "按钮", "输入框", "下拉菜单", "前端", "后端", "数据库", "字段", "主键", "外键", "缓存",
    "请求", "响应", "状态码", "跨域", "鉴权", "令牌", "接口文档", "依赖", "编译", "打包", "部署",
    "服务器", "端口", "环境变量", "配置文件", "代码库", "仓库", "提交", "分支", "合并", "冲突",
    "回滚", "版本",
    # Game making
    "碰撞", "碰撞箱", "跳跃", "二段跳", "重力", "帧率", "精灵图", "关卡", "存档", "血量", "角色",
    "敌人", "道具", "背包", "技能", "冷却时间", "刷怪", "生成点", "摄像机", "视角", "动画",
    "特效", "音效", "物理引擎", "寻路",
)

# What Chinese recognizers write for a coding word when a common word sounds the same, or for an
# English name in Chinese sounds. Only forms that make no sense in a coding request: 便利 alone
# stays (it is a word), 便利数组 does not.
CHINESE_FIXES: Final[tuple[tuple[str, str], ...]] = (
    ("回掉函数", "回调函数"), ("便利数组", "遍历数组"), ("便利列表", "遍历列表"),
    ("便利一遍", "遍历一遍"), ("重够", "重构"), ("调式模式", "调试模式"),
    ("不二值", "布尔值"), ("字符创", "字符串"),
    ("变亮名", "变量名"), ("组建库", "组件库"), ("子组建", "子组件"), ("组建化", "组件化"),
    ("渲然", "渲染"), ("正责表达式", "正则表达式"), ("空值针", "空指针"), ("部属到", "部署到"),
    ("断电调试", "断点调试"), ("打个断电", "打个断点"),
    ("编一错误", "编译错误"), ("派森", "Python"), ("加瓦斯克里普特", "JavaScript"),
    ("加瓦斯克瑞普特", "JavaScript"), ("泰普斯克里普特", "TypeScript"),
    ("泰普斯克瑞普特", "TypeScript"), ("吉特哈布", "GitHub"), ("瑞艾克特", "React"),
)
# fmt: on

SpeechLanguage = Literal["zh-Hans", "zh-Hant", "en"]


def speech_language(value: object) -> SpeechLanguage | None:
    """The language a dictation is spoken (and written) in, from a setting or a UI language:
    Chinese in Simplified or Traditional characters, English, or None for "let the recognizer
    tell"."""
    if not isinstance(value, str):
        return None
    tag = value.strip().replace("_", "-").casefold()
    if tag.startswith("yue"):
        # Cantonese: written in Simplified characters on the mainland (yue-CN), else Traditional.
        return "zh-Hans" if tag.endswith(("-cn", "-hans")) else "zh-Hant"
    if tag in {"zh-hant", "zh-tw", "zh-hk", "zh-mo", "zh-hant-tw", "zh-hant-hk"}:
        return "zh-Hant"
    if tag == "zh" or tag.startswith(("zh-", "cmn")):
        return "zh-Hans"
    if tag == "en" or tag.startswith("en-"):
        return "en"
    return None


def _chinese(language: str | None) -> bool:
    return language in {"zh-Hans", "zh-Hant"}


def general_terms(language: str | None = None) -> tuple[str, ...]:
    """Common coding terms; for Chinese speech the Chinese ones too, the two lists taking turns."""
    if not _chinese(language):
        return CODING_TERMS
    mixed: list[str] = []
    for index in range(max(len(CODING_TERMS), len(CHINESE_CODING_TERMS))):
        if index < len(CHINESE_CODING_TERMS):
            mixed.append(CHINESE_CODING_TERMS[index])
        if index < len(CODING_TERMS):
            mixed.append(CODING_TERMS[index])
    return tuple(mixed)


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
_JOINER = re.compile(r"\s+|\s*(?:[.\-_/。．－＿／]|点|杠|横杠|下划线|斜杠)\s*")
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
    language: str | None = None,
    limit: int = 600,
) -> list[str]:
    """Every term to expect, the most specific first: the user's, the conversation's, the
    workspace's, then common coding terms (Chinese ones too for Chinese speech)."""
    return _unique(
        [
            *user_words,
            *conversation_terms(context),
            *workspace_terms(workspace),
            *general_terms(language),
        ],
        limit,
    )


def recognizer_hints(
    terms: Sequence[str], *, limit: int = 100, language: str | None = None
) -> list[str]:
    """What to give a recognizer that takes a short list of phrases (iOS contextual strings,
    Android biasing strings), each short enough to be said: the specific terms first, with room
    kept for common ones (a third of the list), which matter most for Chinese speech."""
    usable = [term for term in terms if len(term) <= 40]
    common = {term.casefold() for term in general_terms(language)}
    specific = [term for term in usable if term.casefold() not in common]
    general = [term for term in usable if term.casefold() in common]
    room = max(0, limit - min(len(general), limit // 3))
    chosen = specific[:room]
    chosen += general[: limit - len(chosen)]
    if len(chosen) < limit:
        chosen += specific[room : room + limit - len(chosen)]
    return chosen


# Whisper-style models follow the prompt's script and punctuation: a Chinese prompt keeps Mandarin
# in Simplified (or Traditional) characters with Chinese punctuation, where they would otherwise
# often write Traditional characters without punctuation.
_CHINESE_PROMPTS: Final = {
    "zh-Hans": "以下是普通话的编程口述，夹杂英文的代码名和术语，使用简体中文和标点。常用词：",
    "zh-Hant": "以下是國語的程式口述，夾雜英文的程式碼名稱和術語，使用繁體中文和標點。常用詞：",
}


def whisper_prompt(
    terms: Sequence[str], *, max_chars: int = 700, language: str | None = None
) -> str:
    """A prompt for an OpenAI-compatible transcription endpoint. The model reads only the end of
    it, so the most specific terms come last. For Chinese speech it is written in Chinese and
    kept shorter, since Chinese text takes more of the model's prompt length."""
    lead = _CHINESE_PROMPTS.get(language or "")
    budget = min(max_chars, 320) if lead else max_chars
    chosen: list[str] = []
    size = 0
    for term in terms:
        if size + len(term) + 2 > budget:
            break
        chosen.append(term)
        size += len(term) + 2
    if lead:
        if not chosen:
            return lead.removesuffix("常用词：").removesuffix("常用詞：")
        return lead + "、".join(reversed(chosen)) + "。"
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


def _cjk(character: str) -> bool:
    return "\u4e00" <= character <= "\u9fff" or "\u3400" <= character <= "\u4dbf"


def _inside_chinese(text: str, start: int, end: int) -> bool:
    """Whether text[start:end] is an English word set in Chinese text: the nearest characters on
    both sides (past spaces) are Chinese, punctuation or the ends, and at least one is Chinese."""
    before = text[:start].rstrip()[-1:]
    after = text[end:].lstrip()[:1]
    sides = [character for character in (before, after) if character]
    return any(_cjk(character) for character in sides) and not any(
        character.isascii() and character.isalnum() for character in sides
    )


def _replaceable(original: str, term: str, single: bool, in_chinese: bool = False) -> bool:
    if original == term:
        return False
    if single:
        # One word only gains capitals the term needs ("github" → "GitHub", "api" → "API"); a word
        # like "react" or "go" stays as said. Inside Chinese text an English word is a name, so
        # it takes the term's capitals too ("用react写" → "用React写").
        if in_chinese:
            return term != term.casefold()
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
            if not _replaceable(
                text[start:end], found, last == index, _inside_chinese(text, start, end)
            ):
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


_CHINESE_DIGITS: Final = {
    "零": 0,
    "〇": 0,
    "一": 1,
    "二": 2,
    "两": 2,
    "兩": 2,
    "三": 3,
    "四": 4,
    "五": 5,
    "六": 6,
    "七": 7,
    "八": 8,
    "九": 9,
}
_CHINESE_UNITS: Final = {"十": 10, "百": 100, "千": 1_000}
_NUMERAL = "[零〇一二两兩三四五六七八九十百千万萬]+"
_LINE_NUMBER = re.compile(rf"第({_NUMERAL})(?:([到至])第?({_NUMERAL}))?([行列])")
_MEASURE = re.compile(rf"(?<![零〇一二两兩三四五六七八九十百千万萬])({_NUMERAL})(毫秒|像素|帧)")
# 树组 → 数组, but not in 树组件 (a tree component) or 树组织.
_TREE_ARRAY = re.compile("树组(?![件织])")
# 一步函数 → 异步函数, but not 下一步 / 这一步 (the next step, this step).
_ASYNC = re.compile("(?<![下上第每这那哪进退再])一步(?=函数|请求|调用|任务)")
# A port has two digits or more, so 端口一直 stays.
_PORT_NUMERAL = "[零〇一二两兩三四五六七八九十百千万萬]{2,}"
_PORT = re.compile(
    rf"(端口号?(?:是|为|改成|改为|设为|设成|用)?)({_PORT_NUMERAL})|({_PORT_NUMERAL})(端口)"
)


def chinese_number(numeral: str) -> int | None:
    """The value of a Chinese numeral: 一百二十三 → 123, 十六 → 16, 两千零四十 → 2040; digits
    said one by one (八零八零) → 8080. None when it is not one."""
    known = (*_CHINESE_DIGITS, *_CHINESE_UNITS, "万", "萬")
    if not numeral or any(character not in known for character in numeral):
        return None
    if all(character in _CHINESE_DIGITS for character in numeral):
        if len(numeral) > 1 and numeral[0] in "两兩":
            return None
        return int("".join(str(_CHINESE_DIGITS[character]) for character in numeral))
    total = section = number = 0
    for character in numeral:
        if character in _CHINESE_DIGITS:
            number = _CHINESE_DIGITS[character]
        elif character in _CHINESE_UNITS:
            section += (number or (1 if character == "十" else 0)) * _CHINESE_UNITS[character]
            if number == 0 and character != "十":
                return None
            number = 0
        else:  # 万
            total += (section + number) * 10_000
            section = number = 0
    return total + section + number


def chinese_numbers(text: str) -> str:
    """Line and column numbers, ports and sizes said in Chinese, written in digits: 第一百二十行
    → 第120行, 第三到第五行 → 第3到5行, 端口八零八零 → 端口8080, 三百毫秒 → 300毫秒. Other
    numbers stay as said (一行代码, 二段跳)."""

    def digits(numeral: str) -> str:
        value = chinese_number(numeral)
        return numeral if value is None else str(value)

    def line(match: re.Match[str]) -> str:
        first, joiner, second, unit = match.groups()
        return f"第{digits(first)}" + (f"{joiner}{digits(second)}" if second else "") + unit

    def port(match: re.Match[str]) -> str:
        if match.group(1):
            return match.group(1) + digits(match.group(2))
        return digits(match.group(3)) + match.group(4)

    text = _LINE_NUMBER.sub(line, text)
    # 每一帧 stays as said.
    text = _MEASURE.sub(
        lambda match: (
            match.group(0) if match.group(1) == "一" else digits(match.group(1)) + match.group(2)
        ),
        text,
    )
    return _PORT.sub(port, text)


def _apply_chinese_fixes(text: str) -> str:
    if not any(_cjk(character) for character in text):
        return text
    for heard, meant in CHINESE_FIXES:
        text = text.replace(heard, meant)
    text = _ASYNC.sub("异步", _TREE_ARRAY.sub("数组", text))
    return chinese_numbers(text)


def polish(text: str, terms: Sequence[str], rules: Sequence[tuple[str, str]] = ()) -> str:
    """The user's corrections, then for Chinese text the built-in fixes and digits, then the
    vocabulary's written forms."""
    return apply_vocabulary(_apply_chinese_fixes(_apply_rules(text, rules)), terms)


TIDY_SYSTEM: Final = "\n".join(
    (
        "You clean up a dictated message to a coding assistant."
        " The text came from speech recognition.",
        "- Fix words the recognizer got wrong. When a word sounds like a term in the vocabulary,"
        " write the term exactly as the vocabulary spells it.",
        '- When the speaker corrects themself ("不对，是…", "不是…是…", "我是说…", "应该是…",'
        ' "说错了", "算了，改成…", "I mean…", "actually, make it…"), keep only the final version.',
        "- Remove filler words and false starts that carry no meaning"
        " (嗯, 呃, 啊, 那个, 就是说, 然后呢, 对吧, um, uh, like, you know).",
        "- Chinese recognizers often write a coding word as a common word that sounds the same"
        " (便利→遍历, 一步→异步, 回掉→回调, 主件/组建→组件, 寒暑→函数, 变亮→变量) or an English"
        " name in Chinese sounds (派森→Python, 瑞艾克特→React). Fix these where the request is"
        " about code. Keep Chinese words in Chinese: 函数 stays 函数.",
        "- Write line numbers, ports, versions, sizes and durations in digits"
        " (第一百二十行 → 第120行, 端口八零八零 → 端口8080).",
        "- Use Chinese punctuation (，。？) in Chinese sentences; code, file names and"
        " commands keep half-width characters.",
        "- Example: 嗯那个把跳跃改成二段跳不对三段跳然后便利一下敌人数组 →"
        " 把跳跃改成三段跳，然后遍历一下敌人数组。",
        "- Keep the speaker's language, wording, tone and meaning, and every requirement, number"
        " and detail. Do not translate, summarize, add, explain, answer or carry out anything.",
        '- Turn spoken symbols into symbols only inside code or file names ("index 点 html" →'
        ' "index.html").',
        "- Add punctuation and line breaks where they help reading. If the text is already fine,"
        " return it unchanged.",
        "Return only the cleaned message.",
    )
)


_SCRIPT_NOTES: Final = {
    "zh-Hans": "Write Chinese in Simplified characters.\n",
    "zh-Hant": "Write Chinese in Traditional characters.\n",
}


def tidy_messages(
    text: str, terms: Sequence[str], *, max_terms: int = 250, language: str | None = None
) -> tuple[str, str]:
    """The system and user messages of the tidy request. The system message never changes, so a
    provider's prompt cache keeps it; the script to write Chinese in goes with the message."""
    listed = ", ".join(terms[:max_terms])
    note = _SCRIPT_NOTES.get(language or "", "")
    user = f"Vocabulary: {listed}\n{note}\nDictated message:\n<<<\n{text[:MAX_TIDY_CHARS]}\n>>>"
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
    "CHINESE_CODING_TERMS",
    "CHINESE_FIXES",
    "CODING_TERMS",
    "MAX_CONTEXT_CHARS",
    "TIDY_SYSTEM",
    "accept_tidied",
    "apply_vocabulary",
    "chinese_number",
    "chinese_numbers",
    "conversation_terms",
    "general_terms",
    "parse_user_words",
    "polish",
    "recognizer_hints",
    "speech_language",
    "tidy_messages",
    "tidy_output_tokens",
    "vocabulary",
    "whisper_prompt",
    "workspace_terms",
]
