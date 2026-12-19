"""POST /api/verify — SaldoProof verification endpoint (Vercel Python function).

Accepts ``multipart/form-data`` (field ``file``) or a raw ``application/pdf``
body. The PDF is held in memory only (``io.BytesIO``) and is never written to
disk, logged or stored.

Optional header ``X-SaldoProof-License`` unlocks all rows (Pro).
"""

from __future__ import annotations

import json
import os
import sys
from http.server import BaseHTTPRequestHandler

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

from _engine import ENGINE_VERSION, EngineError, analyze_pdf  # noqa: E402
from _engine.http import MAX_UPLOAD_BYTES, extract_pdf, licence_is_valid  # noqa: E402


class handler(BaseHTTPRequestHandler):
    server_version = "SaldoProof"
    sys_version = ""

    # ---------------------------------------------------------- plumbing
    def _send(self, status: int, payload: dict) -> None:
        body = json.dumps(payload, ensure_ascii=False).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.send_header("Cache-Control", "no-store, max-age=0")
        self.send_header("X-Content-Type-Options", "nosniff")
        self.send_header("X-SaldoProof-Retention", "none")
        self.end_headers()
        self.wfile.write(body)

    def _error(self, status: int, code: str, message: str) -> None:
        self._send(status, {"verified": False, "status": "error", "error": {"code": code, "message": message}})

    def log_message(self, format, *args):  # noqa: A002 - signature fixed by BaseHTTPRequestHandler
        # Never log request contents; only the status line for operability.
        sys.stderr.write("verify %s\n" % (args[1] if len(args) > 1 else ""))

    # ---------------------------------------------------------- methods
    def do_GET(self):
        self._send(200, {
            "service": "saldoproof-verify",
            "engine_version": ENGINE_VERSION,
            "accepts": ["multipart/form-data (field: file)", "application/pdf"],
            "max_upload_bytes": MAX_UPLOAD_BYTES,
            "retention": "none",
        })

    def do_POST(self):
        try:
            length = int(self.headers.get("Content-Length") or 0)
        except ValueError:
            length = 0
        if length <= 0:
            return self._error(400, "EMPTY_BODY", "Upload a PDF in the 'file' field.")
        if length > MAX_UPLOAD_BYTES:
            return self._error(413, "TOO_LARGE", "PDF exceeds the 4.4 MB upload limit.")

        body = self.rfile.read(length)
        pdf = extract_pdf(self.headers.get("Content-Type", ""), body)
        del body
        if not pdf:
            return self._error(400, "NO_FILE", "No PDF found. Send multipart/form-data with a 'file' field.")

        unlocked = licence_is_valid(self.headers.get("X-SaldoProof-License"))
        try:
            result = analyze_pdf(pdf, unlocked=unlocked)
        except EngineError as exc:
            return self._error(exc.status, exc.code, exc.message)
        except Exception:  # pragma: no cover - defensive; never leak internals
            return self._error(500, "ENGINE_FAILURE", "The verification engine failed on this document.")
        finally:
            del pdf
        self._send(200, result)
