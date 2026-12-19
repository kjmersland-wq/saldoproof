"""POST /api/activate-license — validate a Polar.sh licence key (stateless).

Request:  ``{"key": "XXXX-..."}``
Response: ``{"valid": true, "plan": "pro", "mode": "polar", "display_key": "****-ABC123"}``
          ``{"valid": false, "reason": "NOT_FOUND" | "NOT_CONFIGURED" | "UPSTREAM_ERROR" | "INVALID_FORMAT"}``

No database: Polar is the source of truth. See _engine/licensing.py.
"""

from __future__ import annotations

import json
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

from _engine.http import JsonHandler  # noqa: E402
from _engine.licensing import validate_license  # noqa: E402

MAX_BODY = 4096


class handler(JsonHandler):
    def do_GET(self):
        configured = bool(os.environ.get("POLAR_ORGANIZATION_ID"))
        self.send_json(200, {"service": "saldoproof-activate-license", "provider": "polar", "configured": configured})

    def do_POST(self):
        raw = self.read_body(MAX_BODY)
        if raw is None:
            return self.send_json(400, {"valid": False, "reason": "INVALID_FORMAT"})
        try:
            key = json.loads(raw).get("key")
        except (ValueError, AttributeError):
            return self.send_json(400, {"valid": False, "reason": "INVALID_FORMAT"})
        if not isinstance(key, str):
            return self.send_json(400, {"valid": False, "reason": "INVALID_FORMAT"})

        result = validate_license(key)
        status = 200 if result.valid or result.reason in ("NOT_FOUND", "INVALID_FORMAT") else 503
        if result.reason == "NOT_CONFIGURED":
            status = 503
        self.send_json(status, result.to_json())
