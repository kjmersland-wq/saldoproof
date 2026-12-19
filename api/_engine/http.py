"""Transport helpers: multipart parsing and licence checks (stdlib only)."""

from __future__ import annotations

import hmac
import os
from email import policy
from email.parser import BytesParser

MAX_UPLOAD_BYTES = 4_400_000  # Vercel request bodies are capped at 4.5 MB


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
    """Pro entitlement hook.

    Today: compares against ``SALDOPROOF_PRO_LICENSE_KEYS`` (comma separated).
    Later: replace with a Lemon Squeezy ``/v1/licenses/validate`` call or a
    signed Stripe-session token check. Constant-time comparison throughout.
    """
    if not key:
        return False
    allowed = [k.strip() for k in os.environ.get("SALDOPROOF_PRO_LICENSE_KEYS", "").split(",") if k.strip()]
    return any(hmac.compare_digest(key.strip(), k) for k in allowed)
