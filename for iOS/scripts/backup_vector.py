"""The locked-backup format of the Android app (BackupCrypto.kt) in Python, for the CI check of
App/Native/BackupCrypto.swift: the Swift side must write the same bytes and open these files.

    backup_vector.py make <folder>             plain.bin and python.awbackup (fixed salt and nonce)
    backup_vector.py open <in> <out> <phrase>  decrypts a locked backup
"""

from __future__ import annotations

import hashlib
import struct
import sys
from pathlib import Path

from cryptography.hazmat.primitives.ciphers.aead import AESGCM

MAGIC = b"AWBKENC1"
VERSION = 1
CHUNK = 1 << 20
PASSPHRASE = "backup 口令 check"
ITERATIONS = 10_000
SALT = bytes(range(16))
PREFIX = bytes(range(100, 108))


def _key(passphrase: str, salt: bytes, iterations: int) -> bytes:
    return hashlib.pbkdf2_hmac("sha256", passphrase.encode("utf-8"), salt, iterations, 32)


def encrypt(plain: bytes, passphrase: str, iterations: int, salt: bytes, prefix: bytes) -> bytes:
    header = MAGIC + bytes([VERSION]) + struct.pack(">I", iterations) + salt + prefix
    aead = AESGCM(_key(passphrase, salt, iterations))
    out = bytearray(header)
    # Reading one chunk ahead (Kotlin), the last full chunk is marked last; only an empty file
    # has an empty chunk.
    chunks = [plain[i : i + CHUNK] for i in range(0, len(plain), CHUNK)] or [b""]
    for index, chunk in enumerate(chunks):
        last = index == len(chunks) - 1
        aad = header + struct.pack(">I", index) + bytes([1 if last else 0])
        sealed = aead.encrypt(prefix + struct.pack(">I", index), chunk, aad)
        out += bytes([1 if last else 0]) + struct.pack(">I", len(sealed)) + sealed
    return bytes(out)


def decrypt(data: bytes, passphrase: str) -> bytes:
    header = data[:37]
    if header[:8] != MAGIC or header[8] != VERSION:
        raise ValueError("not a locked backup of this version")
    (iterations,) = struct.unpack(">I", header[9:13])
    salt, prefix = header[13:29], header[29:37]
    aead = AESGCM(_key(passphrase, salt, iterations))
    plain = bytearray()
    offset, index = 37, 0
    while True:
        last = data[offset] == 1
        (length,) = struct.unpack(">I", data[offset + 1 : offset + 5])
        sealed = data[offset + 5 : offset + 5 + length]
        aad = header + struct.pack(">I", index) + bytes([1 if last else 0])
        plain += aead.decrypt(prefix + struct.pack(">I", index), sealed, aad)
        offset += 5 + length
        if last:
            break
        index += 1
    if offset != len(data):
        raise ValueError("data after the last chunk")
    return bytes(plain)


def main() -> None:
    command = sys.argv[1]
    if command == "make":
        folder = Path(sys.argv[2])
        folder.mkdir(parents=True, exist_ok=True)
        # Two and a half chunks, so the chunk numbers and the last flag are all exercised.
        plain = hashlib.shake_256(b"agent workspace backup").digest(CHUNK * 2 + CHUNK // 2 + 7)
        (folder / "plain.bin").write_bytes(plain)
        (folder / "python.awbackup").write_bytes(encrypt(plain, PASSPHRASE, ITERATIONS, SALT, PREFIX))
        assert decrypt((folder / "python.awbackup").read_bytes(), PASSPHRASE) == plain
        print(f"made {len(plain)} bytes")
    elif command == "open":
        Path(sys.argv[3]).write_bytes(decrypt(Path(sys.argv[2]).read_bytes(), sys.argv[4]))
    else:
        raise SystemExit(__doc__)


if __name__ == "__main__":
    main()
