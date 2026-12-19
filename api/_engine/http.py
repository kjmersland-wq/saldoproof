"""Transport helpers shared by the Python functions (stdlib only)."""

from __future__ import annotations

import json
import sys
from email import policy
from email.parser import BytesParser
from http.server import BaseHTTPRequestHandler

from .licensing import validate_license

MAX_UPLOAD_BYTES = 4_400_000  # Vercel request bodies are capped at 4.5 MB


class JsonHandler(BaseHTTPRequestHandler):
    """Base for the /api functions: JSON responses, no-store caching, no request logging."""

    server_version = "SaldoProof"
    sys_version = ""

    def send_json(self, status: int, payload: dict) -> None:
        body = json.dumps(payload, ensure_ascii=False).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.send_header("Cache-Control", "no-store, max-age=0")
        self.send_header("X-Content-Type-Options", "nosniff")
        self.send_header("X-SaldoProof-Retention", "none")
        self.end_headers()
        self.wfile.write(body)

    def send_error_json(self, status: int, code: str, message: str) -> None:
        self.send_json(status, {"verified": False, "status": "error", "error": {"code": code, "message": message}})

    def read_body(self, limit: int) -> bytes | None:
        try:
            length = int(self.headers.get("Content-Length") or 0)
        except ValueError:
            length = 0
        if length <= 0 or length > limit:
            return None
        return self.rfile.read(length)

    def log_message(self, format, *args):  # noqa: A002 - signature fixed by BaseHTTPRequestHandler
        # Never log request contents or licence keys; only the status code.
        sys.stderr.write("%s %s\n" % (self.__class__.__module__, args[1] if len(args) > 1 else ""))


def extract_pdf(content_type: str, body: bytes) -> bytes | None:
    """Return the PDF bytes from a multipart/form-data or raw application/pdf body."""
    ctype = (content_type or "").lower()
    if ctype.startswith("application/pdf") or ctype.startswith("application/octet-stream"):
        return body
    if not ctype.startswith("multipart/form-data"):
        return None
    head = f"Content-Type: {content_type}\r\nMIME-Version: 1.0\r\n\r\n".encode("latin-1")
    msg = BytesParser(policy=policy.HTTP).parsebytes(head + body)
    if not msg.is_multipart():
        return None
    fallback = None
    for part in msg.iter_parts():
        name = part.get_param("name", header="content-disposition")
        payload = part.get_payload(decode=True) or b""
        if name == "file" and payload:
            return payload
        if fallback is None and payload.startswith(b"%PDF"):
            fallback = payload
    return fallback


def licence_is_valid(key: str | None) -> bool:
    """Pro entitlement for /api/verify — see licensing.py for the Polar/static/mock modes."""
    if not key:
        return False
    return validate_license(key).valid
