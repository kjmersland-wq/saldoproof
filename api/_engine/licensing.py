"""Stateless licence verification against Polar.sh (no database).

Modes, chosen from the environment at call time:

* ``polar``  — ``POLAR_ORGANIZATION_ID`` is set. Keys are validated against
  Polar's public licence-key endpoint
  ``POST {api}/v1/customer-portal/license-keys/validate`` with
  ``{"key", "organization_id"}``. Polar answers 200 for a granted key and 404
  for unknown, revoked, disabled or expired keys.
* ``static`` — keys listed in ``SALDOPROOF_PRO_LICENSE_KEYS`` (comma separated)
  are always accepted. Handy for partners, QA and support.
* ``mock``   — no Polar organisation configured and not a production deploy:
  the demo keys ``SALDOPROOF-PRO-DEMO`` and ``SALDOPROOF-FIRM-DEMO`` unlock the
  matching plan so the whole flow can be exercised locally.

Results are cached in-process for a few minutes so /api/verify does not call
Polar on every upload. Keys are never logged.
"""

from __future__ import annotations

import hashlib
import hmac
import json
import os
import time
import urllib.error
import urllib.request
from dataclasses import asdict, dataclass

MOCK_KEYS = {"SALDOPROOF-PRO-DEMO": "pro", "SALDOPROOF-FIRM-DEMO": "firm"}
VALID_TTL = 15 * 60
INVALID_TTL = 2 * 60
MAX_KEY_LENGTH = 200

_cache: dict[str, tuple[float, "LicenseResult"]] = {}


@dataclass
class LicenseResult:
    valid: bool
    plan: str | None = None  # "pro" | "firm"
    mode: str = "polar"  # polar | static | mock | none
    reason: str | None = None  # NOT_FOUND | NOT_CONFIGURED | UPSTREAM_ERROR | INVALID_FORMAT
    display_key: str | None = None
    expires_at: str | None = None

    def to_json(self) -> dict:
        return {k: v for k, v in asdict(self).items() if v is not None}


def _api_base() -> str:
    override = os.environ.get("POLAR_API_BASE")
    if override:
        return override.rstrip("/")
    if os.environ.get("POLAR_SERVER", "").lower() == "sandbox":
        return "https://sandbox-api.polar.sh"
    return "https://api.polar.sh"


def _mask(key: str) -> str:
    return f"****-{key[-6:]}" if len(key) > 6 else "****"


def _is_production() -> bool:
    return os.environ.get("VERCEL_ENV") == "production" and os.environ.get("SALDOPROOF_ALLOW_MOCK_LICENSES") != "1"


def _plan_for_benefit(benefit_id: str | None) -> str:
    firm = os.environ.get("POLAR_FIRM_BENEFIT_ID")
    if firm and benefit_id and hmac.compare_digest(benefit_id, firm):
        return "firm"
    return "pro"


def _validate_with_polar(key: str, org: str) -> LicenseResult:
    body = json.dumps({"key": key, "organization_id": org}).encode()
    req = urllib.request.Request(
        f"{_api_base()}/v1/customer-portal/license-keys/validate",
        data=body,
        headers={"Content-Type": "application/json", "Accept": "application/json", "User-Agent": "saldoproof-licensing/1.0"},
        method="POST",
    )
    try:
        with urllib.request.urlopen(req, timeout=8) as resp:
            data = json.loads(resp.read() or b"{}")
    except urllib.error.HTTPError as exc:
        if exc.code in (404, 422):
            return LicenseResult(False, mode="polar", reason="NOT_FOUND")
        return LicenseResult(False, mode="polar", reason="UPSTREAM_ERROR")
    except (urllib.error.URLError, TimeoutError, ValueError):
        return LicenseResult(False, mode="polar", reason="UPSTREAM_ERROR")

    if data.get("status") not in (None, "granted"):
        return LicenseResult(False, mode="polar", reason="NOT_FOUND")
    return LicenseResult(
        True,
        plan=_plan_for_benefit(data.get("benefit_id")),
        mode="polar",
        display_key=data.get("display_key") or _mask(key),
        expires_at=data.get("expires_at"),
    )


def validate_license(key: str | None, *, use_cache: bool = True) -> LicenseResult:
    key = (key or "").strip()
    if not key or len(key) > MAX_KEY_LENGTH or any(c.isspace() for c in key):
        return LicenseResult(False, mode="none", reason="INVALID_FORMAT")

    static = [k.strip() for k in os.environ.get("SALDOPROOF_PRO_LICENSE_KEYS", "").split(",") if k.strip()]
    if any(hmac.compare_digest(key, k) for k in static):
        return LicenseResult(True, plan="pro", mode="static", display_key=_mask(key))

    org = os.environ.get("POLAR_ORGANIZATION_ID", "").strip()
    if not org:
        if not _is_production():
            plan = MOCK_KEYS.get(key.upper())
            if plan:
                return LicenseResult(True, plan=plan, mode="mock", display_key=key.upper())
            return LicenseResult(False, mode="mock", reason="NOT_FOUND")
        return LicenseResult(False, mode="none", reason="NOT_CONFIGURED")

    cache_key = hashlib.sha256(f"{org}:{key}".encode()).hexdigest()
    now = time.monotonic()
    if use_cache and cache_key in _cache:
        expires, cached = _cache[cache_key]
        if expires > now:
            return cached

    result = _validate_with_polar(key, org)
    if result.reason != "UPSTREAM_ERROR":  # never cache transient failures
        _cache[cache_key] = (now + (VALID_TTL if result.valid else INVALID_TTL), result)
    return result
