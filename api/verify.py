"""POST /api/verify — SaldoProof verification endpoint (Vercel Python function).

Accepts ``multipart/form-data`` (field ``file``) or a raw ``application/pdf``
body. The PDF is held in memory only (``io.BytesIO``) and is never written to
disk, logged or stored.

Optional header ``X-SaldoProof-License`` (a Polar licence key) unlocks all rows.
"""

from __future__ import annotations

import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

from _engine import ENGINE_VERSION, EngineError, analyze_pdf  # noqa: E402
from _engine.http import MAX_UPLOAD_BYTES, JsonHandler, extract_pdf, licence_is_valid  # noqa: E402


class handler(JsonHandler):
    def do_GET(self):
        self.send_json(200, {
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
            return self.send_error_json(400, "EMPTY_BODY", "Upload a PDF in the 'file' field.")
        if length > MAX_UPLOAD_BYTES:
            return self.send_error_json(413, "TOO_LARGE", "PDF exceeds the 4.4 MB upload limit.")

        body = self.rfile.read(length)
        pdf = extract_pdf(self.headers.get("Content-Type", ""), body)
        del body
        if not pdf:
            return self.send_error_json(400, "NO_FILE", "No PDF found. Send multipart/form-data with a 'file' field.")

        unlocked = licence_is_valid(self.headers.get("X-SaldoProof-License"))
        try:
            result = analyze_pdf(pdf, unlocked=unlocked)
        except EngineError as exc:
            return self.send_error_json(exc.status, exc.code, exc.message)
        except Exception:  # pragma: no cover - defensive; never leak internals
            return self.send_error_json(500, "ENGINE_FAILURE", "The verification engine failed on this document.")
        finally:
            del pdf
        self.send_json(200, result)
