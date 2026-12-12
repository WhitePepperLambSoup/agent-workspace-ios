"""Stored paths that still name the app's previous data folder after an update.

iOS keeps an app's files in a container, ``/var/mobile/Containers/Data/Application/<UUID>/``, and
an update from the App Store (or an install over the app) may move them to a container with a new
UUID: the files come along, the path changes, and Apple documents that apps must not keep it. The
engine keeps absolute paths in many places (the folder of every conversation, the workspace list,
tasks, extension approvals, file history, the knowledge base, schedules), and after such a move a
conversation started before the update could not be opened: "No such file or directory" on the
old container, shown as an internal error.

Two parts:

* ``move_stored_paths`` runs before every engine start. Each SQLite database and JSON file the
  engine keeps (under ``agent-data`` and ``settings``, never the user's workspace) gets every path
  in an earlier container of this app moved to the current one, wherever it occurs: whole columns,
  paths inside JSON columns, JSON files at any depth. Nothing is listed by name, so a store added
  later is covered as well. Rows that may never change (the event log, review snapshots) keep their
  text. A note in ``agent-data`` records the container the data was last moved to, so the walk
  runs once after each move (or again after a restore from a backup made in another container).
* ``current`` translates one path, for where a stored path enters the engine (a conversation's
  folder, the workspace list, workspace path checks: ``adjustments``), so a path the walk could
  not change (one in the event log, a store that could not be opened) still names the files.
"""

from __future__ import annotations

import os
import re
import sqlite3
import threading
from collections.abc import Iterator
from pathlib import Path
from typing import Any

MARKER = "container.txt"
STORE_FOLDERS = ("agent-data", "settings")
_UUID = re.compile(r"[0-9A-Fa-f]{8}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{12}")
# How a separator may be written: "/", "\/" in JSON text, and on Windows (the tests) "\" or "\\".
_SEPARATOR = r"(?:\\/|\\\\|/|\\)"
_DATABASE_SUFFIXES = (".db", ".sqlite", ".sqlite3")
_MAX_JSON_BYTES = 16 * 1024 * 1024
_MAX_ENTRIES = 200_000
_MAX_DEPTH = 10

_lock = threading.Lock()
_current: Path | None = None
_pattern: re.Pattern[str] | None = None



def container_of(path: str | os.PathLike[str]) -> Path | None:
    """The app container a path lies in (``…/Containers/Data/Application/<UUID>``), or None."""
    candidate = Path(path)
    for folder in (candidate, *candidate.parents):
        parent = folder.parent
        if (
            _UUID.fullmatch(folder.name)
            and parent.name == "Application"
            and parent.parent.name == "Data"
            and parent.parent.parent.name == "Containers"
        ):
            return folder
    return None


def _components(path: Path) -> list[str]:
    # "/private/var" → ["", "private", "var"]; "C:\\Users" → ["C:", "Users"].
    return [path.anchor.rstrip("/\\"), *path.parts[1:]] if path.anchor else list(path.parts)


def configure(container: Path) -> None:
    """Sets the current container: paths in other containers beside it are moved to it."""
    global _current, _pattern
    parent = _components(container.parent)
    spellings = [parent]
    # /var is a link to /private/var: a path may be written either way.
    if parent[:3] == ["", "private", "var"]:
        spellings.append(["", *parent[2:]])
    elif parent[:2] == ["", "var"]:
        spellings.append(["", "private", *parent[1:]])
    alternatives = "|".join(
        _SEPARATOR.join(re.escape(part) for part in spelling) for spelling in spellings
    )
    with _lock:
        _current = container
        _pattern = re.compile(f"(?:{alternatives}){_SEPARATOR}({_UUID.pattern})(?![0-9A-Za-z-])")


def configured() -> Path | None:
    return _current


def reset() -> None:
    """Forgets the current container (tests)."""
    global _current, _pattern
    with _lock:
        _current = _pattern = None


def translate_text(text: str) -> str:
    """``text`` with every path in an earlier container written in the current one."""
    pattern, current = _pattern, _current
    if pattern is None or current is None or "Application" not in text:
        return text

    def moved(match: re.Match[str]) -> str:
        if match.group(1).lower() == current.name.lower():
            return match.group(
                0
            )  # the current container, maybe spelled /var/… instead of /private/var/…
        separator = re.search(_SEPARATOR, match.group(0))
        return (separator.group(0) if separator else os.sep).join(_components(current))

    return pattern.sub(moved, text)


def current[T](value: T) -> T:
    """A path (str or Path) as it is now, when it names an earlier container of this app."""
    if isinstance(value, str):
        return translate_text(value)  # type: ignore[return-value]
    if isinstance(value, Path):
        text = str(value)
        moved = translate_text(text)
        return value if moved == text else type(value)(moved)  # type: ignore[return-value]
    return value


def move_stored_paths(files_dir: str | os.PathLike[str]) -> dict[str, Any] | None:
    """Moves stored paths from earlier containers to the current one, once per move.

    None when the data folder is not in an app container (Android, the tests' own folders);
    otherwise what was done. The note is written only when every store was gone through, so a store
    that could not be opened is tried again at the next start.
    """
    root = Path(files_dir).resolve()
    container = container_of(root)
    if container is None:
        return None
    configure(container)
    data = root / "agent-data"
    marker = data / MARKER
    try:
        if marker.read_text(encoding="utf-8").strip() == str(container):
            return {"moved": False}
    except OSError:
        pass
    report: dict[str, Any] = {"moved": True, "rows": 0, "files": 0, "databases": 0, "failed": []}
    for path in _stored_files(root):
        try:
            if path.suffix.lower() in _DATABASE_SUFFIXES:
                rows = _move_database(path)
                if rows is not None:
                    report["databases"] += 1
                    report["rows"] += rows
            elif _move_json(path):
                report["files"] += 1
        except (OSError, sqlite3.Error, UnicodeError) as exc:
            report["failed"].append(
                f"{path.relative_to(root).as_posix()}: {type(exc).__name__}: {exc}"[:300]
            )
    if not report["failed"]:
        data.mkdir(parents=True, exist_ok=True)
        _write_atomic(marker, f"{container}\n")
    return report


def _stored_files(root: Path) -> Iterator[Path]:
    seen = 0
    for name in STORE_FOLDERS:
        top = root / name
        if not top.is_dir() or top.is_symlink():
            continue
        stack = [(top, 0)]
        while stack:
            folder, depth = stack.pop()
            try:
                entries = list(os.scandir(folder))
            except OSError:
                continue
            for entry in entries:
                seen += 1
                if seen > _MAX_ENTRIES:
                    return
                if entry.is_symlink():
                    continue
                if entry.is_dir(follow_symlinks=False):
                    if depth < _MAX_DEPTH:
                        stack.append((Path(entry.path), depth + 1))
                elif entry.is_file(follow_symlinks=False) and not entry.name.endswith(".moving"):
                    suffix = os.path.splitext(entry.name)[1].lower()
                    if suffix == ".json" or suffix in _DATABASE_SUFFIXES:
                        yield Path(entry.path)


def _write_atomic(path: Path, text: str) -> None:
    temporary = path.with_name(f".{path.name}.{os.getpid()}.moving")
    try:
        with temporary.open("w", encoding="utf-8", newline="") as stream:
            stream.write(text)
            stream.flush()
            os.fsync(stream.fileno())
        os.replace(temporary, path)
    finally:
        temporary.unlink(missing_ok=True)


def _move_json(path: Path) -> bool:
    if path.stat().st_size > _MAX_JSON_BYTES:
        return False
    try:
        text = path.read_bytes().decode("utf-8")
    except UnicodeDecodeError:
        return False
    moved = translate_text(text)
    if moved == text:
        return False
    _write_atomic(path, moved)
    return True


def _quote(name: str) -> str:
    return '"' + name.replace('"', '""') + '"'


def _moved_value(value: object) -> object:
    return translate_text(value) if isinstance(value, str) else value


def _move_database(path: Path) -> int | None:
    with path.open("rb") as handle:
        if handle.read(16) != b"SQLite format 3\x00":
            return None
    connection = sqlite3.connect(path, timeout=15, isolation_level=None)
    changed = 0
    try:
        connection.create_function("aw_moved", 1, _moved_value, deterministic=True)
        tables = connection.execute(
            "SELECT name, sql FROM sqlite_master WHERE type = 'table'"
        ).fetchall()
        virtual = [
            name
            for name, sql in tables
            if (sql or "").lstrip().upper().startswith("CREATE VIRTUAL")
        ]
        connection.execute("BEGIN IMMEDIATE")
        try:
            for name, _sql in tables:
                # Full-text indexes follow their tables through triggers; their own tables stay.
                if name.startswith("sqlite_") or any(
                    name == table or name.startswith(table + "_") for table in virtual
                ):
                    continue
                table = _quote(name)
                columns = [row[1] for row in connection.execute(f"PRAGMA table_info({table})")]
                for column in columns:
                    quoted = _quote(column)
                    try:
                        changed += connection.execute(
                            f"UPDATE OR IGNORE {table} SET {quoted} = aw_moved({quoted}) "
                            f"WHERE {quoted} LIKE '%Containers%Data%Application%' "
                            f"AND aw_moved({quoted}) IS NOT {quoted}"
                        ).rowcount
                    except sqlite3.DatabaseError:
                        # Rows that may not change (the event log, review snapshots) keep their
                        # text; current() reads their paths in the current container.
                        continue
            connection.execute("COMMIT")
        except BaseException:
            connection.execute("ROLLBACK")
            raise
    finally:
        connection.close()
    return changed
